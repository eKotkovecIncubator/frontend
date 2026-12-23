'use client';

import { Radio as BaseRadio, RadioGroup as BaseRadioGroup } from '@base-ui/react';
import type { ComponentProps, ReactNode } from 'react';
import styles from './RadioGroup.module.css';

export type RadioGroupOrientation = 'vertical' | 'horizontal';

export type RadioGroupProps = Omit<ComponentProps<typeof BaseRadioGroup>, 'className'> & {
    className?: string;
    orientation?: RadioGroupOrientation;
};

export type RadioGroupItemProps = Omit<ComponentProps<typeof BaseRadio.Root>, 'className'> & {
    className?: string;
    label?: ReactNode;
};

export function RadioGroupItem({ className, label, disabled, ...props }: RadioGroupItemProps) {
    const radioClassNames = [styles.radio, className].filter(Boolean).join(' ');

    const radioElement = (
        <BaseRadio.Root className={radioClassNames} disabled={disabled} {...props}>
            <span className={styles.circle}>
                <BaseRadio.Indicator className={styles.indicator} />
            </span>
        </BaseRadio.Root>
    );

    if (!label) {
        return radioElement;
    }

    return (
        <label className={styles.wrapper} data-disabled={disabled ? '' : undefined}>
            {radioElement}
            <span className={styles.label}>{label}</span>
        </label>
    );
}

export function RadioGroup({
    className,
    orientation = 'vertical',
    children,
    ...props
}: RadioGroupProps) {
    const groupClassNames = [
        styles.group,
        orientation === 'horizontal' && styles.groupHorizontal,
        className,
    ]
        .filter(Boolean)
        .join(' ');

    return (
        <BaseRadioGroup className={groupClassNames} {...props}>
            {children}
        </BaseRadioGroup>
    );
}

