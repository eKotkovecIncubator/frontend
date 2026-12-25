import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useEffect, useRef } from 'react';
import styles from './Tabs.module.css';
import { Tab, Tabs } from './Tabs';

const meta = {
    title: 'Components/Tabs',
    component: Tabs,
    parameters: {
        layout: 'centered',
    },
    decorators: [
        (Story) => (
            <div style={{ width: 600 }}>
                <Story />
            </div>
        ),
    ],
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

const items = [
    { value: 'general', label: 'General information' },
    { value: 'devices', label: 'Devices' },
    { value: 'account', label: 'Account Management' },
    { value: 'payments', label: 'My payments' },
];

const hiddenArgs = {
    defaultValue: { table: { disable: true } },
    orientation: { table: { disable: true } },
    onValueChange: { table: { disable: true } },
    render: { table: { disable: true } },
    style: { table: { disable: true } },
    className: { table: { disable: true } },
    children: { table: { disable: true } },
};

export const Default: Story = {
    args: {
        value: 'general',
    },
    argTypes: {
        value: {
            control: 'inline-radio',
            options: ['general', 'devices', 'account', 'payments'],
        },
        ...hiddenArgs,
    },
    render: (args) => (
        <Tabs value={args.value} onValueChange={() => {}}>
            {items.map((item) => (
                <Tab key={item.value} value={item.value}>
                    {item.label}
                </Tab>
            ))}
        </Tabs>
    ),
};

export const Active: Story = {
    args: {
        value: 'payments',
    },
    argTypes: {
        value: {
            control: 'inline-radio',
            options: ['general', 'devices', 'account', 'payments'],
        },
        ...hiddenArgs,
    },
    render: (args) => (
        <Tabs value={args.value} onValueChange={() => {}}>
            {items.map((item) => (
                <Tab
                    key={item.value}
                    value={item.value}
                    className={item.value === args.value ? styles.tabActiveBg : undefined}
                >
                    {item.label}
                </Tab>
            ))}
        </Tabs>
    ),
};

export const Hover: Story = {
    parameters: {
        pseudo: {
            hover: '#tabs-hover-target',
        },
    },
    args: {
        value: 'general',
    },
    argTypes: {
        value: {
            control: 'inline-radio',
            options: ['general', 'devices', 'account', 'payments'],
        },
        ...hiddenArgs,
    },
    render: (args) => (
        <Tabs value={args.value} onValueChange={() => {}}>
            {items.map((item) => (
                <Tab
                    key={item.value}
                    value={item.value}
                    id={item.value === args.value ? 'tabs-hover-target' : undefined}
                >
                    {item.label}
                </Tab>
            ))}
        </Tabs>
    ),
};

export const Focus: Story = {
    parameters: {
        pseudo: {
            focus: '#tabs-focus-target',
        },
    },
    args: {
        value: 'devices',
    },
    argTypes: {
        value: {
            control: 'inline-radio',
            options: ['general', 'devices', 'account', 'payments'],
        },
        ...hiddenArgs,
    },
    render: (args) => {
        const ref = useRef<HTMLButtonElement>(null);

        useEffect(() => {
            ref.current?.focus();
        }, [args.value]);

        return (
            <Tabs value={args.value} onValueChange={() => {}}>
                {items.map((item) => (
                    <Tab
                        key={item.value}
                        value={item.value}
                        id={item.value === args.value ? 'tabs-focus-target' : undefined}
                        ref={item.value === args.value ? ref : undefined}
                    >
                        {item.label}
                    </Tab>
                ))}
            </Tabs>
        );
    },
};

export const Disabled: Story = {
    args: {
        value: 'devices',
    },
    argTypes: {
        value: {
            control: 'inline-radio',
            options: ['general', 'devices', 'account', 'payments'],
        },
        ...hiddenArgs,
    },
    render: (args) => (
        <Tabs value={args.value} onValueChange={() => {}}>
            {items.map((item) => (
                <Tab
                    key={item.value}
                    value={item.value}
                    disabled
                    className={item.value === args.value ? styles.tabDisabledActive : undefined}
                >
                    {item.label}
                </Tab>
            ))}
        </Tabs>
    ),
};
