'use client';

import { Field, type FieldControlProps } from '@base-ui/react/field';
import type { ComponentProps } from 'react';
import styles from './Textarea.module.css';

export type TextareaProps = Omit<ComponentProps<'textarea'>, 'className'> & {
    className?: string;
    label?: string;
    error?: string;
};

export function Textarea({ className, label, error, disabled, ...props }: TextareaProps) {
    return (
        <Field.Root className={styles.root} invalid={Boolean(error)} disabled={disabled}>
            {label && <Field.Label className={styles.label}>{label}</Field.Label>}
            <Field.Control
                render={<textarea />}
                className={[styles.textarea, error ? styles.error : '', className]
                    .filter(Boolean)
                    .join(' ')}
                {...(props as unknown as FieldControlProps)}
            />
            {error && (
                <Field.Error className={styles.errorText} match>
                    {error}
                </Field.Error>
            )}
        </Field.Root>
    );
}
