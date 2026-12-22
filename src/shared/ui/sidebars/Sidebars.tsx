import bookmarkIcon from '@/shared/assets/icons/bookmark-outline.svg';
import createIcon from '@/shared/assets/icons/plus-square-outline.svg';
import homeIcon from '@/shared/assets/icons/home-outline.svg';
import logoutIcon from '@/shared/assets/icons/log-out-outline.svg';
import messageIcon from '@/shared/assets/icons/message-circle-outline.svg';
import personIcon from '@/shared/assets/icons/person-outline.svg';
import searchIcon from '@/shared/assets/icons/search-outline.svg';
import statisticsIcon from '@/shared/assets/icons/trending-up-outline.svg';
import {Icon, type IconSource} from '@/shared/ui/icon/Icon';
import styles from './Sidebars.module.css';

export type SidebarItem = {
    label: string;
    href: string;
    icon: IconSource;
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
    {label: 'Feed', href: '#feed', icon: homeIcon},
    {label: 'Create', href: '#create', icon: createIcon},
    {label: 'My Profile', href: '#profile', icon: personIcon},
    {label: 'Messenger', href: '#messenger', icon: messageIcon},
    {label: 'Search', href: '#search', icon: searchIcon},
];

const defaultSecondaryItems: SidebarItem[] = [
    {label: 'Statistics', href: '#statistics', icon: statisticsIcon},
    {label: 'Favorites', href: '#favorites', icon: bookmarkIcon},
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

    const renderItem = ({label, href, icon}: SidebarItem) => {
        const isActive = label === activeItem;

        return (
            <li key={label}>
                <a
                    className={[styles.link, isActive && !isDisabled && styles.active].filter(Boolean).join(' ')}
                    href={href}
                    aria-current={isActive && !isDisabled ? 'page' : undefined}
                    aria-disabled={isDisabled || undefined}
                    tabIndex={isDisabled ? -1 : undefined}
                    onClick={isDisabled ? (event) => event.preventDefault() : undefined}
                >
                    <Icon className={styles.icon} src={icon}/>
                    <span>{label}</span>
                </a>
            </li>
        );
    };

    return (
        <nav className={classNames} aria-label="Main navigation" data-preview-state={state}>
            <ul className={styles.list}>
                {items.map(renderItem)}
            </ul>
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
                <Icon className={styles.icon} src={logoutIcon}/>
                <span>Log Out</span>
            </button>
        </nav>
    );
}
