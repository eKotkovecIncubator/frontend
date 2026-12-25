import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { RadioGroup, RadioGroupItem } from './RadioGroup';

const meta = {
    title: 'Components/RadioGroup',
    component: RadioGroup,
    args: {
        defaultValue: '1',
        orientation: 'vertical',
    },
    argTypes: {
        orientation: {
            control: 'inline-radio',
            options: ['vertical', 'horizontal'],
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
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: (args) => (
        <RadioGroup {...args}>
            <RadioGroupItem value="1" label="RadioGroup 1" />
            <RadioGroupItem value="2" label="RadioGroup 2" />
            <RadioGroupItem value="3" label="RadioGroup 3" />
        </RadioGroup>
    ),
};

export const Horizontal: Story = {
    args: {
        orientation: 'horizontal',
    },
    render: (args) => (
        <RadioGroup {...args}>
            <RadioGroupItem value="1" label="RadioGroup 1" />
            <RadioGroupItem value="2" label="RadioGroup 2" />
            <RadioGroupItem value="3" label="RadioGroup 3" />
        </RadioGroup>
    ),
};

export const Disabled: Story = {
    args: {
        disabled: true,
    },
    render: (args) => (
        <RadioGroup {...args}>
            <RadioGroupItem value="1" label="Disabled Selected" />
            <RadioGroupItem value="2" label="Disabled Unselected" />
        </RadioGroup>
    ),
};

export const WithoutLabel: Story = {
    render: (args) => (
        <RadioGroup {...args} orientation="horizontal">
            <RadioGroupItem value="1" aria-label="Option 1" />
            <RadioGroupItem value="2" aria-label="Option 2" />
        </RadioGroup>
    ),
};

export const Variants: Story = {
    render: (args) => (
        <div style={{ display: 'grid', gap: 24, justifyItems: 'start' }}>
            <div>
                <p style={{ color: 'var(--color-light-900)', marginBottom: 8, fontSize: 12 }}>
                    Vertical
                </p>
                <RadioGroup {...args} defaultValue="1">
                    <RadioGroupItem value="1" label="Selected" />
                    <RadioGroupItem value="2" label="Unselected" />
                </RadioGroup>
            </div>
            <div>
                <p style={{ color: 'var(--color-light-900)', marginBottom: 8, fontSize: 12 }}>
                    Horizontal
                </p>
                <RadioGroup {...args} defaultValue="1" orientation="horizontal">
                    <RadioGroupItem value="1" label="Option 1" />
                    <RadioGroupItem value="2" label="Option 2" />
                </RadioGroup>
            </div>
            <div>
                <p style={{ color: 'var(--color-light-900)', marginBottom: 8, fontSize: 12 }}>
                    Disabled
                </p>
                <RadioGroup {...args} defaultValue="1" disabled>
                    <RadioGroupItem value="1" label="Disabled Selected" />
                    <RadioGroupItem value="2" label="Disabled Unselected" />
                </RadioGroup>
            </div>
        </div>
    ),
};
