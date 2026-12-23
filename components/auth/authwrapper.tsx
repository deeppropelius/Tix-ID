'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import CinemaProjector from '@/components/ui/cinema-projector';
import { cn } from '@/lib/utils';

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
	const pathname = usePathname();
	const isSignup = pathname?.startsWith('/signup');
	const initialPathRef = useRef(pathname);
	const [isRouteSwitch, setIsRouteSwitch] = useState(false);

	useEffect(() => {
		if (pathname !== initialPathRef.current) {
			setIsRouteSwitch(true);
		}
	}, [pathname]);

	useEffect(() => {
		const savedTheme = localStorage.getItem('theme');
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
		const dark = savedTheme ? savedTheme === 'dark' : prefersDark;
		document.documentElement.classList.toggle('dark', dark);
	}, []);

	return (
		<div className="relative flex min-h-screen w-full items-center justify-center overflow-x-hidden overflow-y-auto bg-black px-4 py-14 sm:px-6 md:justify-end md:p-8 lg:p-12 xl:p-16 dark:bg-[#050507]">
			<style>{`
				@keyframes auth-dialog-illuminate {
					0%, 29% {
						opacity: 0;
						filter: brightness(0.05) blur(4px);
					}
					36% {
						opacity: 0.72;
						filter: brightness(0.8) blur(1px);
					}
					46% {
						opacity: 0.08;
						filter: brightness(0.15);
					}
					58% {
						opacity: 0.9;
						filter: brightness(0.98);
					}
					68% {
						opacity: 0.2;
						filter: brightness(0.3);
					}
					82% {
						opacity: 0.96;
						filter: brightness(1.04);
					}
					90% {
						opacity: 0.55;
						filter: brightness(0.7);
					}
					100% {
						opacity: 1;
						filter: brightness(1) blur(0px);
					}
				}
				@keyframes auth-card-switch-blink {
					0% { opacity: 0.95; }
					18% { opacity: 0.15; filter: brightness(0.25); }
					35% { opacity: 0.88; filter: brightness(0.95); }
					52% { opacity: 0.22; filter: brightness(0.35); }
					72% { opacity: 0.96; filter: brightness(1.04); }
					100% { opacity: 1; filter: brightness(1); }
				}
				@keyframes auth-card-flicker {
					0%, 100% { opacity: 0.98; }
					40% { opacity: 0.92; }
					70% { opacity: 1; }
				}
				@media (min-width: 768px) {
					.dark .auth-dialog-reveal {
						animation:
							auth-dialog-illuminate 1.7s ease-out both,
							auth-card-flicker 2.2s ease-in-out 1.7s infinite;
					}
					.dark .auth-dialog-switch {
						animation:
							auth-card-switch-blink 0.55s ease-out both,
							auth-card-flicker 2.2s ease-in-out 0.55s infinite;
					}
				}
			`}</style>

			{/* Light Mode Background Images (hidden in dark mode for pure black stage) */}
			<div
				aria-hidden="true"
				className={cn(
					'absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out dark:hidden',
					isSignup ? 'scale-105 opacity-0' : 'scale-100 opacity-100'
				)}
				style={{ backgroundImage: 'url(/images/signin/bg_signin.png)' }}
			/>
			<div
				aria-hidden="true"
				className={cn(
					'absolute inset-0 bg-cover bg-center transition-all duration-700 ease-out dark:hidden',
					isSignup ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
				)}
				style={{ backgroundImage: 'url(/images/signup/bg_signup.png)' }}
			/>

			{/* Dark Mode Cinema Projector (hidden in light mode; only beam blinks when switching signin/signup) */}
			<div
				aria-hidden="true"
				className="pointer-events-none fixed inset-y-0 left-0 hidden items-end dark:md:flex">
				<CinemaProjector
					startupGlitch={!isRouteSwitch}
					beamKey={isRouteSwitch ? pathname : undefined}
					className="w-[560px] max-w-none lg:w-[820px] xl:w-[1020px]"
				/>
			</div>

			<Link
				href="/"
				className="group absolute top-5 left-5 z-20 inline-flex items-center gap-2 text-sm font-medium text-white transition-opacity hover:opacity-80 md:top-8 md:left-8 lg:top-10 lg:left-10 dark:text-[#F5D061]">
				<ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
				<span>Back</span>
			</Link>

			<div
				key={pathname}
				className={cn(
					'relative z-10 flex w-full max-w-[460px] flex-col justify-between overflow-hidden bg-white px-6 py-8 shadow-xl transition-all duration-300 sm:px-8 md:max-w-[430px] md:px-10 md:py-9 lg:max-w-[500px] lg:px-12 lg:py-11 xl:max-w-[540px] xl:px-14 xl:py-12 dark:rounded-xl dark:border-0 dark:bg-[#101014] dark:shadow-[0_0_80px_rgba(212,175,55,0.2)]',
					isRouteSwitch ? 'auth-dialog-switch' : 'auth-dialog-reveal'
				)}>
				{/* Circular spotlight area where the projector beam lands on the card */}
				<div
					aria-hidden="true"
					className="pointer-events-none absolute top-1/2 -left-28 hidden h-[440px] w-[440px] -translate-y-1/2 rounded-full blur-2xl dark:block"
					style={{
						background:
							'radial-gradient(circle, rgba(245, 208, 97, 0.22) 0%, rgba(212, 175, 55, 0.08) 45%, transparent 72%)',
					}}
				/>
				<div
					className={cn(
						'relative z-10 flex-1 animate-in fade-in zoom-in-[0.99] duration-300 ease-out',
						isSignup ? 'slide-in-from-right-4' : 'slide-in-from-left-4'
					)}>
					{children}
				</div>
				<p className="relative z-10 mt-10 text-[11px] text-gray-500 dark:text-[#A69F8E]">
					2021 TIX ID - PT Nusantara Elang Sejahtera.
				</p>
			</div>
		</div>
	);
}
