import { Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CardwrapperProps {
  title: string;
  imageUrl: string;
  cinemas: string[];
  rating?: number | null;
}

const badgeElements = (badgeText: string[]) => {
  return badgeText.map((text, index) => (
    <Badge key={index} variant="secondary" className="text-xs font-medium">
      {text}
    </Badge>
  ));
};

const Cardwrapper = ({ title, imageUrl, cinemas, rating }: CardwrapperProps) => {
  return (
    <Card className="w-full gap-4 rounded-none bg-transparent py-0 shadow-none ring-0">
      <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl bg-muted shadow-md dark:border dark:border-[#D4AF37]/20 dark:shadow-[0_10px_30px_rgba(212,175,55,0.08)]">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="line-clamp-1 text-xl font-bold text-gray-900 dark:text-[#F5F3EE]">{title}</h2>
        <div className="flex flex-wrap justify-center gap-2" id="badge">
          {badgeElements(cinemas)}
          {rating !== null && rating !== undefined && (
            <Badge variant="secondary" className="gap-1 text-xs font-medium dark:border dark:border-[#D4AF37]/30 dark:bg-[#1E1E27] dark:text-[#F5D061]">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
              {rating}
            </Badge>
          )}
        </div>
      </div>
    </Card>
  );
};

export default Cardwrapper;
