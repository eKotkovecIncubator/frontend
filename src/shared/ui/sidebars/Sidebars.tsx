'use client';

import bookmarkIcon from '@/shared/assets/icons/bookmark-outline.svg';
import bookmarkActiveIcon from '@/shared/assets/icons/bookmark.svg';
import createIcon from '@/shared/assets/icons/plus-square-outline.svg';
import createActiveIcon from '@/shared/assets/icons/plus-square.svg';
import homeIcon from '@/shared/assets/icons/home-outline.svg';
import homeActiveIcon from '@/shared/assets/icons/home.svg';
import logoutIcon from '@/shared/assets/icons/log-out-outline.svg';
import messageIcon from '@/shared/assets/icons/message-circle-outline.svg';
import messageActiveIcon from '@/shared/assets/icons/message-circle.svg';
import personIcon from '@/shared/assets/icons/person-outline.svg';
import personActiveIcon from '@/shared/assets/icons/person.svg';
import searchIcon from '@/shared/assets/icons/search-outline.svg';
import searchActiveIcon from '@/shared/assets/icons/search.svg';
import statisticsIcon from '@/shared/assets/icons/trending-up-outline.svg';
import statisticsActiveIcon from '@/shared/assets/icons/trending-up.svg';
import { Icon, type IconSource } from '@/shared/ui/icon/Icon';
import styles from './Sidebars.module.css';

export type SidebarItem = {
    id: string;
    label: string;
    href: string;
    icon: IconSource;
    activeIcon?: IconSource;
};

export type SidebarState = 'default' | 'active' | 'hover' | 'focus' | 'disabled';

export type SidebarsProps = {
    activeItem?: string;
    disabled?: boolean;
    state?: SidebarState;
    className?: string;
    items?: SidebarItem[];
    secondaryItems?: SidebarItem[];
    onLogout?: () => void;
};

const defaultItems: SidebarItem[] = [
    { id: 'feed', label: 'Feed', href: '#feed', icon: homeIcon, activeIcon: homeActiveIcon },
    {
        id: 'create',
        label: 'Create',
        href: '#create',
        icon: createIcon,
        activeIcon: createActiveIcon,
    },
    {
        id: 'profile',
        label: 'My Profile',
        href: '#profile',
        icon: personIcon,
        activeIcon: personActiveIcon,
    },
    {
        id: 'messenger',
        label: 'Messenger',
        href: '#messenger',
        icon: messageIcon,
        activeIcon: messageActiveIcon,
    },
    {
        id: 'search',
        label: 'Search',
        href: '#search',
        icon: searchIcon,
        activeIcon: searchActiveIcon,
    },
];

const defaultSecondaryItems: SidebarItem[] = [
    {
        id: 'statistics',
        label: 'Statistics',
        href: '#statistics',
        icon: statisticsIcon,
        activeIcon: statisticsActiveIcon,
    },
    {
        id: 'favorites',
        label: 'Favorites',
        href: '#favorites',
        icon: bookmarkIcon,
        activeIcon: bookmarkActiveIcon,
    },
];

export function Sidebars({
    activeItem = '',
    disabled = false,
    state = 'default',
    className,
    items = defaultItems,
    secondaryItems = defaultSecondaryItems,
    onLogout,
}: SidebarsProps) {
    const isDisabled = disabled || state === 'disabled';
    const classNames = [styles.sidebar, className].filter(Boolean).join(' ');

    const renderItem = ({ id, label, href, icon, activeIcon }: SidebarItem) => {
        const isActive = id === activeItem;

        return (
            <li key={id}>
                <a
                    className={[styles.link, isActive && !isDisabled && styles.active]
                        .filter(Boolean)
                        .join(' ')}
                    href={href}
                    aria-current={isActive && !isDisabled ? 'page' : undefined}
                    aria-disabled={isDisabled || undefined}
                    tabIndex={isDisabled ? -1 : undefined}
                    onClick={isDisabled ? (event) => event.preventDefault() : undefined}
                >
                    <Icon
                        className={styles.icon}
                        src={isActive && activeIcon ? activeIcon : icon}
                    />
                    <span>{label}</span>
                </a>
            </li>
        );
    };

    return (
        <nav className={classNames} aria-label="Main navigation" data-preview-state={state}>
            <ul className={styles.list}>{items.map(renderItem)}</ul>
            {secondaryItems.length > 0 && (
                <ul className={`${styles.list} ${styles.secondaryList}`}>
                    {secondaryItems.map(renderItem)}
                </ul>
            )}
            <button
                className={styles.logout}
                type="button"
                disabled={isDisabled}
                onClick={onLogout}
            >
                <Icon className={styles.icon} src={logoutIcon} />
                <span>Log Out</span>
            </button>
        </nav>
    );
}
