import { cookies } from 'next/headers';
import { connection } from 'next/server';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { getMoviePosterUrl } from '@/lib/addmovies';
import { createClient } from '@/utils/supabase/server';
import Cardwrapper from './cardwrapper';

interface MovieRow {
  id: string;
  name: string;
  image_path: string | null;
  price: number;
  rating: number | null;
}

const fallbackMovies: {
  id: string;
  title: string;
  imageUrl: string;
  cinemas: string[];
  rating: number | null;
}[] = [
    {
      id: 'fallback-1',
      title: 'Ghostbusters: Afterlife',
      imageUrl: '/images/signin/bg_signin.png',
      cinemas: ['XXI', 'CGV', 'Cinépolis'],
      rating: null,
    },
    {
      id: 'fallback-2',
      title: 'House of Gucci',
      imageUrl: '/images/signup/bg_signup.png',
      cinemas: ['XXI', 'CGV'],
      rating: null,
    },
    {
      id: 'fallback-3',
      title: 'Movie 3',
      imageUrl: '/images/signin/bg_signin.png',
      cinemas: ['XXI', 'Cinépolis'],
      rating: null,
    },
  ];
const Carouselwrapper = async () => {
  await connection();
  const cookieStore = await cookies();
  const supabase = createClient(cookieStore);

  const { data: movies } = await supabase
    .from('movies')
    .select('id, name, image_path, price, rating')
    .order('created_at', { ascending: false });

  const items =
    movies && movies.length > 0
      ? (movies as MovieRow[]).map((movie) => ({
        id: movie.id,
        title: movie.name,
        imageUrl: getMoviePosterUrl(movie.image_path),
        cinemas: [`Rp ${Number(movie.price).toLocaleString()}`],
        rating: movie.rating,
      }))
      : fallbackMovies;
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-14 sm:py-8">
      <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
        <CarouselContent className="-ml-4 sm:-ml-8">
          {items.map((movie) => (
            <CarouselItem key={movie.id} className="basis-full pl-4 sm:pl-8 md:basis-1/2">
              <Cardwrapper
                title={movie.title}
                imageUrl={movie.imageUrl}
                cinemas={movie.cinemas}
                rating={movie.rating}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-6 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 shadow-md hover:bg-white sm:-left-12 sm:h-11 sm:w-11 sm:bg-white dark:border dark:border-[#D4AF37]/40 dark:bg-[#141419] dark:text-[#F5D061] dark:hover:bg-[#1E1E27]" />
        <CarouselNext className="right-6 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 shadow-md hover:bg-white sm:-right-12 sm:h-11 sm:w-11 sm:bg-white dark:border dark:border-[#D4AF37]/40 dark:bg-[#141419] dark:text-[#F5D061] dark:hover:bg-[#1E1E27]" />
      </Carousel>
    </div>
  );
};

export default Carouselwrapper;
