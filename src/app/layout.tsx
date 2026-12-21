import type { Metadata } from 'next';
import { inter } from '@/shared/styles/font';
import { Providers } from './providers';
import './global.css';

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
