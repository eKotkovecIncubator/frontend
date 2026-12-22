import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import styles from './Textarea.module.css';
import { Textarea } from './Textarea';

const meta = {
    title: 'Shared UI/Textarea',
    component: Textarea,
    parameters: {
        layout: 'centered',
    },
    decorators: [
        (Story) => (
            <div style={{ width: 284 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        label: 'Text-area',
        placeholder: 'Text-area',
    },
};

export const Active: Story = {
    args: {
        label: 'Text-area',
        placeholder: 'Text-area',
        defaultValue: 'Text-area',
    },
    render: (args) => <Textarea {...args} className={styles.activeDemo} />,
};

export const Error: Story = {
    args: {
        label: 'Text-area',
        placeholder: 'Text-area',
        defaultValue: 'Text-area',
        error: 'Error text',
    },
};

export const Hover: Story = {
    args: {
        label: 'Text-area',
        placeholder: 'Text-area',
    },
};

export const Focus: Story = {
    args: {
        label: 'Text-area',
        placeholder: 'Text-area',
        defaultValue: 'Text-area',
    },
    render: (args) => <Textarea {...args} className={styles.focusDemo} />,
};

export const Disabled: Story = {
    args: {
        label: 'Text-area',
        placeholder: 'Text-area',
        disabled: true,
    },
};
