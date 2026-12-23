import { Card } from '@/components/ui/card';
import type { NewsItem } from '@/lib/seed/news';

interface NewscardProps {
  item: NewsItem;
}

const Newscard = ({ item }: NewscardProps) => {
  return (
    <Card className="group gap-3 rounded-none bg-transparent py-0 shadow-none ring-0 transition-transform duration-200 hover:-translate-y-0.5">
      <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-muted shadow-sm dark:border dark:border-[#D4AF37]/20">
        <img
          src={item.imageUrl}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div>
        <span className="inline-block rounded border border-gray-300 px-2.5 py-0.5 text-xs font-medium text-gray-700 dark:border-[#D4AF37]/40 dark:bg-[#141419] dark:text-[#F5D061]">
          {item.category}
        </span>
      </div>

      <h3 className="line-clamp-2 text-base leading-snug font-semibold text-gray-900 transition-colors group-hover:text-[#1A2C50] sm:text-lg dark:text-[#F5F3EE] dark:group-hover:text-[#F5D061]">
        {item.title}
      </h3>

      <p className="text-xs text-gray-500 dark:text-[#A69F8E]">
        {item.date} | {item.source}
      </p>
    </Card>
  );
};

export default Newscard;
