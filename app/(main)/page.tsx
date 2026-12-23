import { Suspense } from 'react';
import Carouselwrapper from '@/components/home/carouselwrapper';
import Carouselbanner from '@/components/home/carouselbanner';
import Newswrapper from '@/components/home/newswrapper';
import ProjectorLoader from '@/components/ui/projector-loader';

export default function Home() {
	return (
		<div className="flex min-h-[60vh] flex-wrap items-center justify-center gap-12 bg-white px-0 py-4 transition-colors sm:px-6 sm:py-8 dark:bg-[#0B0B0E]">
			<Suspense
				fallback={
					<div className="flex min-h-[40vh] w-full items-center justify-center">
						<ProjectorLoader />
					</div>
				}>
				<Carouselwrapper />
			
			<Carouselbanner />
			</Suspense>
			<Newswrapper />
		</div>
	);
}