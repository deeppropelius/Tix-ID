'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';
import { createClient } from '@/utils/supabase/client';0
import { toast } from '@/components/ui/toast';
const Signin = () => {
	const router = useRouter();
	const [email, setEmail] = useState('');
	const [phone, setPhone] = useState('');
	const [password, setPassword] = useState('');
	const [showPassword, setShowPassword] = useState(false);
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setEmail(e.target.value);
		if (error) setError('');
	};

	const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const digits = e.target.value.replace(/\D/g, '').slice(0, 12);
		setPhone(digits);
		if (error) setError('');
	};

	const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setPassword(e.target.value);
		if (error) setError('');
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!email.trim() || !password.trim()) {
			setError('Please enter your email and password');
			return;
		}

		setLoading(true);
		setError('');

		const supabase = createClient();
		const { data, error: signInError } = await supabase.auth.signInWithPassword({
			email: email.trim(),
			password,
		});

		if (signInError) {
			setLoading(false);
			setError(signInError.message);
			return;
		}

		if (data.user) {
			const updates: {
				logged_in_at: string;
				phone?: string;
				country_code?: string;
			} = {
				logged_in_at: new Date().toISOString(),
			};

			if (phone.trim()) {
				updates.phone = phone.trim();
				updates.country_code = '+91';
			}

			await supabase.from('users').update(updates).eq('id', data.user.id);
		}

		setLoading(false);
		toast.add({
  title: 'Welcome back!',
  description: 'You have signed in successfully.',
  type: 'success',
});
router.push('/');
router.refresh();
	};

	const hasError = Boolean(error);

	return (
		<div className="flex flex-col">
				<h1 className="mb-8 text-2xl font-bold text-gray-900 animate-in fade-in slide-in-from-bottom-1 duration-300 fill-mode-both md:text-[28px] dark:text-[#F5D061]">
					Sign In to TIX ID
				</h1>

				<form onSubmit={handleSubmit} className="flex flex-col gap-5">
					{/* Email */}
					<div className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-75 fill-mode-both">
						<label
							htmlFor="signin-email"
							className={cn(
								'text-xs font-medium tracking-wide uppercase',
								hasError ? 'text-red-500' : 'text-gray-700 dark:text-[#A69F8E]'
							)}>
							EMAIL
						</label>
						<div
							className={cn(
								'flex items-center border-b pb-2 transition-colors',
								hasError
									? 'border-red-400'
									: 'border-gray-300 focus-within:border-[#1A2C50] dark:border-[#D4AF37]/30 dark:focus-within:border-[#D4AF37]'
							)}>
							<input
								id="signin-email"
								type="email"
								value={email}
								onChange={handleEmailChange}
								placeholder="Enter Email"
								className={cn(
									'w-full bg-transparent text-sm outline-none',
									hasError
										? 'text-red-500 placeholder:text-red-400'
										: 'text-gray-900 placeholder:text-gray-400 dark:text-[#F5F3EE] dark:placeholder:text-[#A69F8E]/60'
								)}
							/>
						</div>
					</div>

					{/* Phone Number */}
					<div className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-100 fill-mode-both">
						<label
							htmlFor="signin-phone"
							className={cn(
								'text-xs font-medium tracking-wide uppercase',
								hasError ? 'text-red-500' : 'text-gray-700 dark:text-[#A69F8E]'
							)}>
							PHONE NUMBER
						</label>
						<div
							className={cn(
								'flex items-center border-b pb-2 transition-colors',
								hasError
									? 'border-red-400'
									: 'border-gray-300 focus-within:border-[#1A2C50] dark:border-[#D4AF37]/30 dark:focus-within:border-[#D4AF37]'
							)}>
							<span
								className={cn(
									'pr-3 text-sm',
									hasError ? 'text-red-400' : 'text-gray-400 dark:text-[#D4AF37]'
								)}>
								+91
							</span>
							<span
								aria-hidden="true"
								className={cn(
									'mr-3 h-4 w-px',
									hasError ? 'bg-red-300' : 'bg-gray-300 dark:bg-[#D4AF37]/30'
								)}
							/>
							<input
								id="signin-phone"
								type="tel"
								inputMode="numeric"
								value={phone}
								onChange={handlePhoneChange}
								placeholder="Enter Phone Number"
								className={cn(
									'w-full bg-transparent text-sm outline-none',
									hasError
										? 'text-red-500 placeholder:text-red-400'
										: 'text-gray-900 placeholder:text-gray-400 dark:text-[#F5F3EE] dark:placeholder:text-[#A69F8E]/60'
								)}
							/>
						</div>
					</div>

					{/* Password */}
					<div className="flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-150 fill-mode-both">
						<label
							htmlFor="signin-password"
							className={cn(
								'text-xs font-medium tracking-wide uppercase',
								hasError ? 'text-red-500' : 'text-gray-700 dark:text-[#A69F8E]'
							)}>
							PASSWORD
						</label>
						<div
							className={cn(
								'flex items-center border-b pb-2 transition-colors',
								hasError
									? 'border-red-400'
									: 'border-gray-300 focus-within:border-[#1A2C50] dark:border-[#D4AF37]/30 dark:focus-within:border-[#D4AF37]'
							)}>
							<input
								id="signin-password"
								type={showPassword ? 'text' : 'password'}
								value={password}
								onChange={handlePasswordChange}
								placeholder="Enter Password"
								className={cn(
									'w-full bg-transparent text-sm outline-none',
									hasError
										? 'text-red-500 placeholder:text-red-400'
										: 'text-gray-900 placeholder:text-gray-400 dark:text-[#F5F3EE] dark:placeholder:text-[#A69F8E]/60'
								)}
							/>
							<button
								type="button"
								onClick={() => setShowPassword((prev) => !prev)}
								aria-label={showPassword ? 'Hide password' : 'Show password'}
								className={cn(
									'ml-2 shrink-0 transition-all duration-150 active:scale-90',
									hasError
										? 'text-red-400 hover:text-red-500'
										: 'text-gray-400 hover:text-gray-600'
								)}>
								{showPassword ? (
									<EyeOff className="h-4 w-4" />
								) : (
									<Eye className="h-4 w-4" />
								)}
							</button>
						</div>
						{hasError && (
							<p className="text-[11px] text-red-500 animate-in fade-in slide-in-from-top-1 duration-200">{error}</p>
						)}
					</div>

					{/* Actions */}
					<div className="mt-2 flex flex-col gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300 delay-200 fill-mode-both">
						<button
							type="submit"
							disabled={hasError || loading}
							className={cn(
								'w-full rounded-md py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.98]',
								hasError || loading
									? 'cursor-not-allowed bg-slate-200 text-slate-400 active:scale-100 dark:bg-[#1E1E27] dark:text-[#A69F8E]'
									: 'cursor-pointer bg-[#1A2C50] text-white hover:bg-[#14223E] dark:bg-[#D4AF37] dark:text-[#0B0B0E] dark:hover:bg-[#E5C158]'
							)}>
							{loading ? 'Signing In...' : 'Sign In'}
						</button>

						<p className="text-center text-[11px] text-gray-500 dark:text-[#A69F8E]">
							Don&apos;t have an account?
						</p>

						<Link
							href="/signup"
							className={cn(
								'w-full rounded-md border border-gray-300 py-3 text-center text-sm font-semibold text-[#1A2C50] transition-all duration-150 hover:bg-gray-50 active:scale-[0.98] dark:border-[#D4AF37]/40 dark:text-[#F5D061] dark:hover:bg-[#1E1E27]',
							)}>
							Sign Up
						</Link>
					</div>
				</form>
			</div>
	);
};
export default Signin;