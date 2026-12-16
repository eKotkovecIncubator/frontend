'use client';

import {Button as BaseButton} from '@base-ui/react/button';
import type {ComponentProps} from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'text';

export type ButtonProps = Omit<ComponentProps<typeof BaseButton>, 'className'> & {
    variant?: ButtonVariant;
    className?: string;
};

export function Button({
                           variant = 'primary',
                           className,
                           children = 'Button',
                           ...props
                       }: ButtonProps) {
    const classNames = [styles.button, styles[variant], className].filter(Boolean).join(' ');

    return (
        <BaseButton className={classNames} {...props}>
            {children}
        </BaseButton>
    );
}
