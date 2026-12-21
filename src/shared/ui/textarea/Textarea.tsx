'use client';

import { Field } from '@base-ui/react/field';
import type { ComponentProps } from 'react';
import styles from './Textarea.module.css';

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'className'> & {
    className?: string;
    label?: string;
    error?: string;
};

export function Textarea({ className, label, error, ...props }: TextareaProps) {
    return (
        <Field.Root className={styles.root}>
            {label && <Field.Label className={styles.label}>{label}</Field.Label>}
            <textarea
                className={[styles.textarea, error ? styles.error : '', className]
                    .filter(Boolean)
                    .join(' ')}
                aria-invalid={error ? true : undefined}
                {...props}
            />
            {error && <Field.Error className={styles.errorText}>{error}</Field.Error>}
        </Field.Root>
    );
}
