import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Sidebars } from './Sidebars';

const meta = {
    title: 'Components/Sidebars',
    component: Sidebars,
    args: {
        activeItem: '',
    },
    argTypes: {
        activeItem: { control: 'text' },
        state: { control: 'select', options: ['default', 'active', 'hover', 'focus', 'disabled'] },
        disabled: { control: 'boolean' },
        className: { table: { disable: true } },
        items: { table: { disable: true } },
        onLogout: { table: { disable: true } },
    },
    parameters: { layout: 'centered' },
    tags: ['autodocs'],
} satisfies Meta<typeof Sidebars>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { state: 'default' } };
export const Active: Story = { args: { state: 'active', activeItem: 'feed' } };
export const Hover: Story = { args: { state: 'hover' } };
export const Focus: Story = { args: { state: 'focus' } };
export const Disabled: Story = { args: { state: 'disabled', disabled: true } };
