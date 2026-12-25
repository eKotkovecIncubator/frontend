import { SelectBox } from './Select-box';
import { Meta, StoryObj } from '@storybook/nextjs-vite';
import { userEvent, within } from 'storybook/test';
import { ComponentProps } from 'react';

type StoryArgs = ComponentProps<typeof SelectBox> & {
    showLabel: boolean;
};

const defaultOptions = [
    { label: 'Variant 1', value: 'option1' },
    { label: 'Variant 2', value: 'option2 ' },
    { label: 'Variant 3', value: 'option3' },
];

const meta = {
    title: 'Components/SelectBox',
    component: SelectBox,
    args: {
        options: defaultOptions,
        label: 'Select variant',
        showLabel: true,
    },
    argTypes: {
        showLabel: {
            control: 'boolean',
            name: 'Показывать label',
        },
        label: {
            control: 'text',
            if: { arg: 'showLabel', truthy: true },
        },
    },
    render: ({ showLabel, label, ...args }) => (
        <SelectBox {...args} label={showLabel ? label : undefined} />
    ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Active: Story = {
    play: async ({ canvasElement }) => {
        const canvas = within(canvasElement);
        await userEvent.click(canvas.getByRole('combobox'));
    },
};

export const Disabled: Story = {
    args: {
        disabled: true,
    },
};

export const LongList: Story = {
    args: {
        options: Array.from({ length: 40 }, (_, index) => ({
            label: `Variant ${index + 1}`,
            value: `option-${index + 1}`,
        })),
    },
};
