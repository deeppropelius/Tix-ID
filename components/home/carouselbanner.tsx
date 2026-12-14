import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

const Carouselbanner = () => {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-4 sm:px-6 sm:py-6">
      <Carousel className="w-full" opts={{ align: 'start', loop: true }}>
        <CarouselContent className="-ml-4">
          <CarouselItem className="basis-full pl-4">
            <div className="flex h-[20vh] min-h-[160px] items-center justify-center rounded-xl bg-blue-400">
              <h1 className="text-3xl font-bold text-white">Banner 1</h1>
            </div>
          </CarouselItem>
          <CarouselItem className="basis-full pl-4">
            <div className="flex h-[20vh] min-h-[160px] items-center justify-center rounded-xl bg-green-400">
              <h1 className="text-3xl font-bold text-white">Banner 2</h1>
            </div>
          </CarouselItem>
          <CarouselItem className="basis-full pl-4">
            <div className="flex h-[20vh] min-h-[160px] items-center justify-center rounded-xl bg-purple-400">
              <h1 className="text-3xl font-bold text-white">Banner 3</h1>
            </div>
          </CarouselItem>
        </CarouselContent>
        <CarouselPrevious className="left-4 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 shadow-md hover:bg-white" />
        <CarouselNext className="right-4 h-10 w-10 rounded-full border-0 bg-white/90 text-gray-700 shadow-md hover:bg-white" />
      </Carousel>
    </div>
  );
};

export default Carouselbanner;
