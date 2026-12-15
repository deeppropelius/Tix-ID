import React from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Cardwrapper from './cardwrapper';

const Carouselwrapper = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-14 sm:py-8">
      <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
        <CarouselContent className="-ml-4 sm:-ml-8">
          <CarouselItem className="basis-full pl-4 sm:pl-8 md:basis-1/2">
            <Cardwrapper
              title="Ghostbusters: Afterlife"
              imageUrl="https://gcaxbyxbbwdfxqajelob.supabase.co/storage/v1/object/public/images/sipderman.png"
              cinemas={['XXI', 'CGV', 'Cinépolis']}
            />
          </CarouselItem>
          <CarouselItem className="basis-full pl-4 sm:pl-8 md:basis-1/2">
            <Cardwrapper
              title="House of Gucci"
              imageUrl="/images/signup/bg_signup.png"
              cinemas={['XXI', 'CGV']}
            />
          </CarouselItem>
          <CarouselItem className="basis-full pl-4 sm:pl-8 md:basis-1/2">
            <Cardwrapper
              title="Movie 3"
              imageUrl="/images/signin/bg_signin.png"
              cinemas={['XXI', 'Cinépolis']}
            />
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious className="left-6 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 shadow-md hover:bg-white sm:-left-12 sm:h-11 sm:w-11 sm:bg-white" />
        <CarouselNext className="right-6 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 shadow-md hover:bg-white sm:-right-12 sm:h-11 sm:w-11 sm:bg-white" />
      </Carousel>
    </div>
  );
};

export default Carouselwrapper;
