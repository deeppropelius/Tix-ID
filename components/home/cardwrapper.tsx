import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface CardwrapperProps {
  title: string;
  imageUrl: string;
  cinemas: string[];
}

const badgeElements = (badgeText: string[]) => {
  return badgeText.map((text, index) => (
    <Badge key={index} variant="secondary" className="text-xs font-medium">
      {text}
    </Badge>
  ));
};

const Cardwrapper = ({ title, imageUrl, cinemas }: CardwrapperProps) => {
  return (
    <Card className="w-full gap-4 rounded-none bg-transparent py-0 shadow-none ring-0">
      <div className="aspect-[2/3] w-full overflow-hidden rounded-2xl bg-muted shadow-md">
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="flex flex-col items-center gap-2 text-center">
        <h2 className="line-clamp-1 text-xl font-bold text-gray-900">{title}</h2>
        <div className="flex flex-wrap justify-center gap-2" id="badge">
          {badgeElements(cinemas)}
        </div>
      </div>
    </Card>
  );
};

export default Cardwrapper;
