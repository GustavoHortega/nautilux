
import { Space_Grotesk, Inter } from 'next/font/google';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
	subsets: ['latin'],
	variable: '--font-heading',
});

const inter = Inter({
	subsets: ['latin'],
	variable: '--font-body',
});

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="pt-BR">
			<body className={`${spaceGrotesk.variable} ${inter.variable}`}>
				{children}
			</body>
		</html>
	);
}
