import { Suspense } from 'react';
import Carouselwrapper from '@/components/home/carouselwrapper';
import Carouselbanner from '@/components/home/carouselbanner';
import ProjectorLoader from '@/components/ui/projector-loader';

export default function Home() {
	return (
		<div className="flex min-h-[60vh] flex-wrap items-center justify-center gap-12 bg-white px-0 py-4 sm:px-6 sm:py-8">
			<Suspense
				fallback={
					<div className="flex min-h-[40vh] w-full items-center justify-center">
						<ProjectorLoader />
					</div>
				}>
				<Carouselwrapper />
			
			<Carouselbanner />
			</Suspense>
		</div>
	);
}