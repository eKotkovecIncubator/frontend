import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import bookmarkIcon from '@/shared/assets/icons/bookmark-outline.svg';
import homeIcon from '@/shared/assets/icons/home-outline.svg';
import logoutIcon from '@/shared/assets/icons/log-out-outline.svg';
import messageIcon from '@/shared/assets/icons/message-circle-outline.svg';
import personIcon from '@/shared/assets/icons/person-outline.svg';
import searchIcon from '@/shared/assets/icons/search-outline.svg';
import statisticsIcon from '@/shared/assets/icons/trending-up-outline.svg';
import createIcon from '@/shared/assets/icons/plus-square-outline.svg';
import { Icon } from './Icon';
import styles from './Icon.stories.module.css';

const icons = [
    { label: 'Feed', src: homeIcon },
    { label: 'Create', src: createIcon },
    { label: 'My Profile', src: personIcon },
    { label: 'Messenger', src: messageIcon },
    { label: 'Search', src: searchIcon },
    { label: 'Statistics', src: statisticsIcon },
    { label: 'Favorites', src: bookmarkIcon },
    { label: 'Log Out', src: logoutIcon },
];

const meta = {
    title: 'Components/Icon',
    component: Icon,
    args: { src: homeIcon, size: 24, color: 'var(--color-light-100)' },
    argTypes: {
        src: { table: { disable: true } },
        className: { table: { disable: true } },
        color: { control: 'color' },
    },
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const SidebarIcons: Story = {
    render: () => (
        <div className={styles.grid}>
            {icons.map((icon) => (
                <div className={styles.item} key={icon.label}>
                    <Icon src={icon.src} size={20} color="var(--color-light-100)" />
                    <span>{icon.label}</span>
                </div>
            ))}
        </div>
    ),
};
