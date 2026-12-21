import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useEffect, useRef, useState } from 'react';
import styles from './Tabs.module.css';
import { Tab, Tabs } from './Tabs';

const meta = {
    title: 'Shared UI/Tabs',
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

type DefaultArgs = React.ComponentProps<typeof Tabs> & {
    value: string;
    tabVariant: 'active' | 'inactive';
};

export const Default: StoryObj<DefaultArgs> = {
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
                    className={
                        args.tabVariant === 'inactive' && item.value === args.value
                            ? styles.tabInactiveDemo
                            : undefined
                    }
                >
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
    render: () => {
        const [value, setValue] = useState('general');
        return (
            <Tabs value={value} onValueChange={(next) => next && setValue(next)}>
                {items.map((item) => (
                    <Tab key={item.value} value={item.value}>
                        {item.label}
                    </Tab>
                ))}
            </Tabs>
        );
    },
};

export const Focus: Story = {
    render: () => {
        const [value, setValue] = useState('general');
        const ref = useRef<HTMLButtonElement>(null);

        useEffect(() => {
            ref.current?.focus();
        }, []);

        return (
            <Tabs value={value} onValueChange={(next) => next && setValue(next)}>
                {items.map((item) => (
                    <Tab
                        key={item.value}
                        value={item.value}
                        ref={item.value === 'devices' ? ref : undefined}
                    >
                        {item.label}
                    </Tab>
                ))}
            </Tabs>
        );
    },
};

export const Disabled: Story = {
    render: () => {
        const [value, setValue] = useState('general');
        return (
            <Tabs value={value} onValueChange={(next) => next && setValue(next)}>
                {items.map((item) => (
                    <Tab key={item.value} value={item.value} disabled={item.value === 'devices'}>
                        {item.label}
                    </Tab>
                ))}
            </Tabs>
        );
    },
};
