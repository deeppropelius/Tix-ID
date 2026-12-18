import { createClient } from '@/utils/supabase/client';

export interface MovieRecord {
  id: string;
  name: string;
  description: string | null;
  director: string | null;
  image_path: string | null;
  banner_path: string | null;
  genre: string[];
  price: number;
  rating: number | null;
  release_date: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export async function searchMovies<T = Partial<MovieRecord>>(
  columns: (keyof MovieRecord)[],
  movieName: string,
  limit = 10,
): Promise<T[]> {
  if (!movieName.trim()) {
    return [];
  }

  const supabase = createClient();
  const { data, error } = await supabase
    .from('movies')
    .select(columns.join(', '))
    .ilike('name', `%${movieName.trim()}%`)
    .limit(limit);

  if (error) {
    console.error(error.message);
    return [];
  }

  return (data as unknown as T[]) ?? [];
}