import type {Meta, StoryObj} from '@storybook/nextjs-vite';
import {Button} from './Button';

const meta = {
    title: 'Shared UI/Button',
    component: Button,
    args: {
        children: 'Button',
    },
    argTypes: {
        children: {
            control: 'text',
        },
        variant: {
            control: 'inline-radio',
            options: ['primary', 'secondary', 'outline', 'text'],
        },
        disabled: {
            control: 'boolean',
        },
        className: {table: {disable: true}},
        focusableWhenDisabled: {table: {disable: true}},
        nativeButton: {table: {disable: true}},
        render: {table: {disable: true}},
        style: {table: {disable: true}},
    },
    parameters: {
        layout: 'centered',
    },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
    args: {
        variant: 'primary',
    },
};

export const Secondary: Story = {
    args: {
        variant: 'secondary',
    },
};

export const Outline: Story = {
    args: {
        variant: 'outline',
    },
};

export const Text: Story = {
    args: {
        variant: 'text',
    },
};

export const Disabled: Story = {
    args: {
        variant: 'primary',
        disabled: true,
    },
};

export const Variants: Story = {
    render: (args) => (
        <div style={{display: 'grid', gap: 16, justifyItems: 'start'}}>
            {(['primary', 'secondary', 'outline', 'text'] as const).map((variant) => (
                <Button key={variant} {...args} variant={variant}>
                    Button
                </Button>
            ))}
        </div>
    ),
};
