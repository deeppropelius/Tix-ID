import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface AuthWrapperProps {
	children: React.ReactNode;
	backgroundImage?: string;
	backHref?: string;
}

const AuthWrapper = ({
	children,
	backgroundImage,
	backHref = '/',
}: AuthWrapperProps) => {
	return (
		<div
			className="relative flex h-screen w-full items-center justify-center 	 bg-cover bg-center p-6 md:justify-end md:p-12 lg:p-16 "
			style={
				backgroundImage ? { backgroundImage: `url(${backgroundImage})` } : undefined
			}>
			<Link
				href={backHref}
				className="absolute top-6 left-6 inline-flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-80 md:top-10 md:left-10">
				<ArrowLeft className="h-4 w-4" />
				<span>Back</span>
			</Link>

			<div className="flex w-full max-w-[540px]  rounded-l-[20px] rounded-r-[2px] flex-col justify-end	 bg-white px-8 py-10 shadow-xl md:min-h-[560px] md:px-14 md:py-12">
				<div className="flex-1">{children}</div>
				<p className="mt-10 text-[11px] text-gray-500">
					2021 TIX ID - PT Nusantara Elang Sejahtera.
				</p>
			</div>
		</div>
	);
};

export default AuthWrapper;
