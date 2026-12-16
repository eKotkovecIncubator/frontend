import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Providers } from './providers';
import './global.css';

const inter = Inter({
    subsets: ['latin', 'cyrillic'],
});

export const metadata: Metadata = {
    title: 'Frontend project',
    description: 'Frontend application',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
    return (
        <html lang="ru" className={inter.className}>
            <body>
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
