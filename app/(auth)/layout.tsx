import AuthWrapper from '@/components/auth/authwrapper';

export default function AuthLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return <AuthWrapper>{children}</AuthWrapper>;
}
