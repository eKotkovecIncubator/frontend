import Link from 'next/link';
import styles from './page.module.css';

const routes = [
    { href: '/sign-up', label: 'Sign Up' },
    { href: '/sign-in', label: 'Sign In' },
    { href: '/profile', label: 'Profile' },
];

export default function HomePage() {
    return (
        <main className={styles.page}>
            <h1>Frontend project</h1>
            <p>Базовые страницы приложения.</p>
            <nav aria-label="Основные страницы">
                <ul className={styles.links}>
                    {routes.map(({ href, label }) => (
                        <li key={href}>
                            <Link href={href}>{label}</Link>
                        </li>
                    ))}
                </ul>
            </nav>
        </main>
    );
}
