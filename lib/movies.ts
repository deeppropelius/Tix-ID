import { createClient } from '@/utils/supabase/client';

export interface CreateMovieInput {
  name: string;
  description?: string;
  director?: string;
  price: number;
  rating?: number | null;
  releaseDate?: string;
  image?: File | null;
}

async function uploadMoviePoster(image: File): Promise<string> {
  const supabase = createClient();
  const ext = image.name.split('.').pop() || 'png';
  const filePath = `posters/${crypto.randomUUID()}.${ext}`;

  const { error: uploadError } = await supabase.storage
    .from('movies')
    .upload(filePath, image, { upsert: false });

  if (uploadError) {
    throw new Error(uploadError.message);
  }

  const { data } = supabase.storage.from('movies').getPublicUrl(filePath);
  return data.publicUrl;
}

export async function createMovie(input: CreateMovieInput) {
  const supabase = createClient();

  let imageUrl: string | null = null;
  if (input.image) {
    imageUrl = await uploadMoviePoster(input.image);
  }

  const { data, error } = await supabase
    .from('movies')
    .insert({
      name: input.name.trim(),
      description: input.description?.trim() || null,
      director: input.director?.trim() || null,
      image_url: imageUrl,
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
