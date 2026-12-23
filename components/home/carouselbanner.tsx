import { cookies } from 'next/headers';
import { connection } from 'next/server';
import { getMoviePosterUrl } from '@/lib/addmovies';
import { createClient } from '@/utils/supabase/server';
import BannerSlider from './banner-slider';

interface BannerRow {
  id: string;
  name: string;
  banner_path: string | null;
}

const fallbackBanners = [
  { id: 'banner-1', name: 'Banner 1', imageUrl: '/images/signin/bg_signin.png' },
  { id: 'banner-2', name: 'Banner 2', imageUrl: '/images/signup/bg_signup.png' },
];

const Carouselbanner = async () => {
  await connection();
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: movies, error } = await supabase
    .from('movies')
    .select('id, name, banner_path')
    .not('banner_path', 'is', null)
    .order('created_at', { ascending: true });

  if (error) {
    console.error(error.message);
  }

  const banners =
    movies && movies.length > 0
      ? (movies as BannerRow[]).map((movie) => ({
          id: movie.id,
          name: movie.name,
          imageUrl: getMoviePosterUrl(movie.banner_path),
        }))
      : fallbackBanners;

  return <BannerSlider banners={banners} />;
};

export default Carouselbanner;
