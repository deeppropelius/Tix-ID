'use client';

import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

export default function AuthShell({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const isSignup = pathname?.startsWith('/signup');

	return (
		<div className="relative flex h-screen w-full items-center justify-center overflow-hidden bg-black p-6 md:justify-end md:p-12 lg:p-16">
			{/* Crossfading backgrounds with subtle zoom */}
			<div
				aria-hidden="true"
				className={cn(
					'absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out',
					isSignup ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
				)}
				style={{ backgroundImage: 'url(/images/signin/bg_signin.png)' }}
			/>
			<div
				aria-hidden="true"
				className={cn(
					'absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out',
					isSignup ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
				)}
				style={{ backgroundImage: 'url(/images/signup/bg_signup.png)' }}
			/>

			<Link
				href="/"
				className="group absolute top-6 left-6 z-10 inline-flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-80 md:top-10 md:left-10">
				<ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
				<span>Back</span>
			</Link>

			<div className="relative z-10 flex w-full max-w-[540px] flex-col justify-between overflow-hidden bg-white px-8 py-10 shadow-xl transition-all duration-300 md:min-h-[560px] md:px-14 md:py-12">
				<div
					key={pathname}
					className={cn(
						'flex-1 animate-in fade-in zoom-in-[0.99] duration-300 ease-out',
						isSignup ? 'slide-in-from-right-4' : 'slide-in-from-left-4'
					)}>
					{children}
				</div>
				<p className="mt-10 text-[11px] text-gray-500">
					2021 TIX ID - PT Nusantara Elang Sejahtera.
				</p>
			</div>
		</div>
	);
}
