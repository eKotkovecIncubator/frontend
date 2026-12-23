'use client';

import checkmarkIcon from '@/shared/assets/icons/checkmark-outline.svg';
import { Icon } from '@/shared/ui/icon/Icon';
import { Checkbox as BaseCheckbox } from '@base-ui/react/checkbox';
import { useId, type ComponentProps, type ReactNode } from 'react';
import styles from './Checkbox.module.css';

export type CheckboxProps = Omit<ComponentProps<typeof BaseCheckbox.Root>, 'className'> & {
    className?: string;
    label?: ReactNode;
};

function CheckIcon() {
    return <Icon className={styles.icon} src={checkmarkIcon} size={14} />;
}

export function Checkbox({ className, label, disabled, ...props }: CheckboxProps) {
    const labelId = useId();
    const hasLabel = label !== undefined && label !== null;
    const ariaLabelledBy =
        [props['aria-labelledby'], hasLabel ? labelId : undefined].filter(Boolean).join(' ') ||
        undefined;
    const rootClassNames = [styles.checkbox, className].filter(Boolean).join(' ');

    const checkboxElement = (
        <BaseCheckbox.Root
            className={rootClassNames}
            disabled={disabled}
            {...props}
            aria-labelledby={ariaLabelledBy}
        >
            <span className={styles.box}>
                <BaseCheckbox.Indicator className={styles.indicator}>
                    <CheckIcon />
                </BaseCheckbox.Indicator>
            </span>
        </BaseCheckbox.Root>
    );

    if (!hasLabel) {
        return checkboxElement;
    }

    const wrapperClassNames = [styles.wrapper, disabled && styles.wrapperDisabled]
        .filter(Boolean)
        .join(' ');

    return (
        <label className={wrapperClassNames}>
            {checkboxElement}
            <span id={labelId} className={styles.label}>
                {label}
            </span>
        </label>
    );
}
