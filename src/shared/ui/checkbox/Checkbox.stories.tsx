import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Checkbox } from './Checkbox';

const meta = {
    title: 'Shared UI/Checkbox',
    component: Checkbox,
    args: {
        label: 'Check-box',
    },
    argTypes: {
        label: {
            control: 'text',
        },
        checked: {
            control: 'boolean',
        },
        defaultChecked: {
            control: 'boolean',
        },
        disabled: {
            control: 'boolean',
        },
        className: { table: { disable: true } },
        render: { table: { disable: true } },
        style: { table: { disable: true } },
    },
    parameters: {
        layout: 'centered',
    },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        defaultChecked: false,
    },
};

export const Checked: Story = {
    args: {
        defaultChecked: true,
    },
};

export const WithoutLabel: Story = {
    args: {
        label: undefined,
        defaultChecked: false,
    },
};

export const Disabled: Story = {
    args: {
        defaultChecked: false,
        disabled: true,
    },
};

export const DisabledChecked: Story = {
    args: {
        defaultChecked: true,
        disabled: true,
    },
};

export const Variants: Story = {
    render: (args) => (
        <div style={{ display: 'grid', gap: 16, justifyItems: 'start' }}>
            <Checkbox {...args} label="Unchecked" defaultChecked={false} />
            <Checkbox {...args} label="Checked" defaultChecked={true} />
            <Checkbox {...args} label="Disabled Unchecked" disabled defaultChecked={false} />
            <Checkbox {...args} label="Disabled Checked" disabled defaultChecked={true} />
        </div>
    ),
};
