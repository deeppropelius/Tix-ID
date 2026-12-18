'use client';

import { useEffect, useState } from 'react';
import {    
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { cn } from '@/lib/utils';

export interface BannerSlide {
  id: string;
  name: string;
  imageUrl: string;
}

export default function BannerSlider({ banners }: { banners: BannerSlide[] }) {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!api) return;

    const onSelect = () => {
      setCurrent(api.selectedScrollSnap());
    };

    onSelect();
    api.on('select', onSelect);
    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || banners.length <= 1) return;

    const interval = setInterval(() => {
      api.scrollNext();
    }, 4000);

    return () => clearInterval(interval);
  }, [api, paused, banners.length]);

  return (
    <div
      className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}>
      <Carousel
        setApi={setApi}
        className="group w-full"
        opts={{ align: 'start', loop: true }}>
        <CarouselContent className="-ml-4">
          {banners.map((banner) => (
            <CarouselItem key={banner.id} className="basis-full pl-4">
              <div className="relative aspect-[16/6] min-h-[180px] max-h-[380px] w-full overflow-hidden rounded-xl bg-muted shadow-md dark:border dark:border-[#D4AF37]/25">
                <img
                  src={banner.imageUrl}
                  alt={banner.name}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-4 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 hover:scale-105 hover:bg-white dark:border dark:border-[#D4AF37]/40 dark:bg-[#141419]/90 dark:text-[#F5D061] dark:hover:bg-[#1E1E27]" />
        <CarouselNext className="right-4 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 opacity-0 shadow-md transition-all duration-200 group-hover:opacity-100 hover:scale-105 hover:bg-white dark:border dark:border-[#D4AF37]/40 dark:bg-[#141419]/90 dark:text-[#F5D061] dark:hover:bg-[#1E1E27]" />

        {banners.length > 1 && (
          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-1.5">
            {banners.map((banner, index) => (
              <button
                key={banner.id}
                type="button"
                aria-label={`Go to banner ${index + 1}`}
                onClick={() => api?.scrollTo(index)}
                className={cn(
                  'h-2 cursor-pointer rounded-full transition-all duration-300',
                  current === index
                    ? 'w-6 bg-white dark:bg-[#D4AF37]'
                    : 'w-2 bg-white/50 hover:bg-white/80 dark:bg-[#D4AF37]/40 dark:hover:bg-[#D4AF37]/80',
                )}
              />
            ))}
          </div>
        )}
      </Carousel>
    </div>
  );
}
