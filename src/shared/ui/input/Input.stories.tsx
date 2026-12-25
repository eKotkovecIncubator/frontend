import { useArgs } from 'storybook/preview-api';
import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect } from 'storybook/test';
import type { ReactNode } from 'react';
import { Input } from './Input';
import styles from './Input.module.css';

const passwordPlaceholder = '••••••';

function EmailStatesExample() {
    return (
        <StateGrid>
            <State label="Default">
                <Input label="Email" placeholder="user@email.com" type="email" />
            </State>
            <State label="Active">
                <Input
                    className="emailActive"
                    defaultValue="user@email.com"
                    label="Email"
                    type="email"
                />
            </State>
            <State label="Error">
                <Input
                    defaultValue="user@email.com"
                    errorMessage="Error text"
                    label="Email"
                    type="email"
                />
            </State>
            <State label="Hover">
                <Input
                    className="emailHover"
                    label="Email"
                    placeholder="user@email.com"
                    type="email"
                />
            </State>
            <State label="Focus">
                <Input autoFocus defaultValue="user@email.com" label="Email" type="email" />
            </State>
            <State label="Disabled">
                <Input disabled label="Email" placeholder="user@email.com" type="email" />
            </State>
        </StateGrid>
    );
}

function PasswordStatesExample() {
    return (
        <StateGrid>
            <State label="Default">
                <Input label="Password" placeholder={passwordPlaceholder} type="password" />
            </State>
            <State label="Active">
                <Input
                    className="passwordActive"
                    defaultValue="secret"
                    label="Password"
                    type="password"
                />
            </State>
            <State label="Error">
                <Input
                    defaultValue="secret"
                    errorMessage="Error text"
                    label="Password"
                    type="password"
                />
            </State>
            <State label="Hover">
                <Input
                    className="passwordHover"
                    defaultValue="secret"
                    label="Password"
                    type="password"
                />
            </State>
            <State label="Focus">
                <Input autoFocus defaultValue="secret" label="Password" type="password" />
            </State>
            <State label="Disabled">
                <Input
                    disabled
                    label="Password"
                    placeholder={passwordPlaceholder}
                    type="password"
                />
            </State>
        </StateGrid>
    );
}

function SearchStatesExample() {
    return (
        <StateGrid>
            <State label="Default">
                <Input aria-label="Поиск" placeholder="search" type="search" />
            </State>
            <State label="Active">
                <Input
                    aria-label="Поиск"
                    className="searchActive"
                    defaultValue="search"
                    type="search"
                />
            </State>
            <State label="Error">
                <Input
                    aria-label="Поиск"
                    defaultValue="search"
                    errorMessage="Error text"
                    type="search"
                />
            </State>
            <State label="Hover">
                <Input
                    aria-label="Поиск"
                    className="searchHover"
                    defaultValue="search"
                    type="search"
                />
            </State>
            <State label="Focus">
                <Input aria-label="Search" autoFocus defaultValue="search" type="search" />
            </State>
            <State label="Disabled">
                <Input aria-label="Поиск" disabled placeholder="search" type="search" />
            </State>
        </StateGrid>
    );
}

function StateGrid({ children }: { children: ReactNode }) {
    return (
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(6, minmax(0, 1fr))',
                gap: 24,
            }}
        >
            {children}
        </div>
    );
}

function State({ children, label }: { children: ReactNode; label: string }) {
    return (
        <div>
            <div style={{ marginBottom: 8 }}>{label}</div>
            {children}
        </div>
    );
}

const meta = {
    title: 'Components/Input',
    component: Input,
    args: {
        label: 'Email',
        placeholder: 'user@email.com',
        type: 'email',
        value: '',
    },
    argTypes: {
        type: { table: { disable: true } },
        value: { control: 'text' },
        errorMessage: { control: 'text' },
        disabled: { control: 'boolean' },
        className: { table: { disable: true } },
        render: { table: { disable: true } },
        style: { table: { disable: true } },
    },
    parameters: {
        layout: 'centered',
        controls: {
            include: ['value', 'errorMessage', 'disabled'],
        },
        width: 279,
    },
    decorators: [
        (Story, { parameters }) => (
            <div style={{ width: parameters.width as number }}>
                <Story />
            </div>
        ),
    ],
    render: function RenderInput(args) {
        const [, updateArgs] = useArgs();

        return (
            <Input
                {...args}
                onChange={(event) => updateArgs({ value: event.currentTarget.value })}
            />
        );
    },
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InputDefault: Story = {};

export const InputFilled: Story = {
    args: {
        value: 'user@email.com',
    },
};

export const InputWithError: Story = {
    args: {
        errorMessage: 'Error text',
        value: 'user@email.com',
    },
};

export const InputDisabled: Story = {
    args: {
        disabled: true,
    },
};

export const InputVariants: Story = {
    parameters: {
        width: 6 * 170 + 5 * 24,
        controls: {
            disable: true,
        },
        pseudo: {
            hover: [`.emailHover .${styles.control}`],
            focusWithin: [`.emailActive .${styles.control}`],
        },
    },
    render: () => <EmailStatesExample />,
};

export const PasswordDefault: Story = {
    args: {
        label: 'Password',
        placeholder: passwordPlaceholder,
        type: 'password',
        value: '',
    },
};

export const PasswordToggleVisibility: Story = {
    args: {
        label: 'Password',
        placeholder: passwordPlaceholder,
        type: 'password',
        value: 'secret-password',
    },
    play: async ({ canvas, userEvent }) => {
        const passwordInput = canvas.getByDisplayValue('secret-password');

        await expect(passwordInput).toHaveAttribute('type', 'password');
        await userEvent.click(canvas.getByRole('button', { name: 'Показать пароль' }));
        await expect(passwordInput).toHaveAttribute('type', 'text');
        await expect(canvas.getByRole('button', { name: 'Скрыть пароль' })).toHaveAttribute(
            'aria-pressed',
            'true',
        );
    },
};

export const PasswordVariants: Story = {
    parameters: {
        width: 6 * 170 + 5 * 24,
        controls: {
            disable: true,
        },
        pseudo: {
            hover: [`.passwordHover .${styles.control}`],
            focusWithin: [`.passwordActive .${styles.control}`],
        },
    },
    render: () => <PasswordStatesExample />,
};

export const SearchDefault: Story = {
    args: {
        'aria-label': 'Поиск',
        label: undefined,
        placeholder: 'search',
        type: 'search',
        value: '',
    },
};

export const SearchVariants: Story = {
    parameters: {
        width: 6 * 170 + 5 * 24,
        controls: {
            disable: true,
        },
        pseudo: {
            hover: [`.searchHover .${styles.control}`],
            focusWithin: [`.searchActive .${styles.control}`],
        },
    },
    render: () => <SearchStatesExample />,
};
