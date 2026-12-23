'use client';

import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import type { ComponentProps, ReactNode } from 'react';
import styles from './Checkbox.module.css';

export type CheckboxProps = Omit<ComponentProps<typeof BaseCheckbox.Root>, 'className'> & {
    className?: string;
    label?: ReactNode;
};

function CheckIcon() {
    return (
        <svg
            className={styles.icon}
            viewBox="0 0 18 18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M16 0H2C0.89 0 0 0.9 0 2V16C0 17.1 0.89 18 2 18H16C17.11 18 18 17.1 18 16V2C18 0.9 17.11 0 16 0ZM7 14L2 9L3.41 7.59L7 11.17L14.59 3.58L16 5L7 14Z"
                fill="currentColor"
            />
        </svg>
    );
}

export function Checkbox({ className, label, disabled, ...props }: CheckboxProps) {
    const rootClassNames = [styles.checkbox, className].filter(Boolean).join(' ');

    const checkboxElement = (
        <BaseCheckbox.Root className={rootClassNames} disabled={disabled} {...props}>
            <span className={styles.box}>
                <BaseCheckbox.Indicator className={styles.indicator}>
                    <CheckIcon />
                </BaseCheckbox.Indicator>
            </span>
        </BaseCheckbox.Root>
    );

    if (!label) {
        return checkboxElement;
    }

    const wrapperClassNames = [styles.wrapper, disabled && styles.wrapperDisabled]
        .filter(Boolean)
        .join(' ');

    return (
        <label className={wrapperClassNames}>
            {checkboxElement}
            <span className={styles.label}>{label}</span>
        </label>
    );
}
