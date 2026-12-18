import { createClient } from '@/utils/supabase/client';

export const MOVIE_GENRES = [
  'action',
  'adventure',
  'animation',
  'biography',
  'comedy',
  'crime',
  'documentary',
  'drama',
  'family',
  'fantasy',
  'history',
  'horror',
  'musical',
  'mystery',
  'romance',
  'science_fiction',
  'sport',
  'thriller',
  'war',
  'western',
  'superhero',
  'psychological',
  'disaster',
  'music',
  'noir',
] as const;

export type MovieGenre = (typeof MOVIE_GENRES)[number];

export interface CreateMovieInput {
  name: string;
  description?: string;
  director?: string;
  genre?: MovieGenre[];
  price: number;
  rating?: number | null;
  releaseDate?: string;
  image?: File | null;
  banner?: File | null;
}

async function uploadMovieImage(file: File, folder: 'posters' | 'banners'): Promise<string> {
  const supabase = createClient();
  const ext = file.name.split('.').pop() || 'png';
  const filePath = `${folder}/${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('movies')
    .upload(filePath, file, { upsert: false });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  // Store only the relative storage path so URLs resolve dynamically per environment
  return filePath;
}

export function getMoviePosterUrl(
  path: string | null,
  fallback = '/images/signin/bg_signin.png',
): string {
  if (!path) return fallback;
  if (path.startsWith('http') || path.startsWith('/')) return path;

  const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, '');
  if (!baseUrl) return fallback;

  return `${baseUrl}/storage/v1/object/public/movies/${path}`;
}

export async function createMovie(input: CreateMovieInput) {
  const supabase = createClient();

  let {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    throw new Error('You must be signed in as an admin to add movies.');
  }

  if (session.user.app_metadata?.role !== 'admin') {
    const { data: refreshed } = await supabase.auth.refreshSession();
    session = refreshed.session;
  }

  if (session?.user.app_metadata?.role !== 'admin') {
    throw new Error('Admin role required. Please sign out and sign in again.');
  }

  const [imagePath, bannerPath] = await Promise.all([
    input.image ? uploadMovieImage(input.image, 'posters') : Promise.resolve(null),
    input.banner ? uploadMovieImage(input.banner, 'banners') : Promise.resolve(null),
  ]);

  const { data, error } = await supabase
    .from('movies')
    .insert({
      name: input.name.trim(),
      description: input.description?.trim() || null,
      director: input.director?.trim() || null,
      image_path: imagePath,
      banner_path: bannerPath,
      genre: input.genre ?? [],
      price: input.price,
      rating: input.rating ?? null,
      release_date: input.releaseDate || null,
    })
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
