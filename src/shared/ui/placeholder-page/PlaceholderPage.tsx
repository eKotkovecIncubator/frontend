import type { ReactNode } from 'react';
import Link from 'next/link';
import styles from './PlaceholderPage.module.css';

type PlaceholderPageProps = {
    title: string;
    description: string;
    children?: ReactNode;
};

export function PlaceholderPage({ title, description, children }: PlaceholderPageProps) {
    return (
        <main className={styles.page}>
            <Link href="/" className={styles.backLink}>
                На главную
            </Link>
            <section className={styles.card}>
                <h1>{title}</h1>
                <p>{description}</p>
                {children}
            </section>
        </main>
    );
}
