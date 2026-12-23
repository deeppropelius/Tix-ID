import Link from 'next/link';
import { NEWS_SEED_DATA } from '@/lib/seed/news';
import Newscard from './newscard';

const Newswrapper = () => {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-gray-900 sm:text-2xl dark:text-[#F5D061]">
            TIX ID News
          </h2>
          <p className="mt-1 text-sm text-gray-500 dark:text-[#A69F8E]">
            The latest movie world news for you!
          </p>
        </div>

        <Link
          href="/news"
          className="shrink-0 text-sm font-semibold text-sky-600 transition-colors hover:text-sky-700 hover:underline dark:text-[#D4AF37] dark:hover:text-[#F5D061]">
          View All
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {NEWS_SEED_DATA.map((item) => (
          <Newscard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Newswrapper;
