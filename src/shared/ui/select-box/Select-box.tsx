'use client';

import { Select as BaseSelect } from '@base-ui/react/select';
import styles from './Select-box.module.css';

export interface SelectOption {
    label: string;
    value: string;
    disabled?: boolean;
}

export interface SelectProps {
    options: SelectOption[];
    defaultValue?: string | null;
    placeholder?: string;
    disabled?: boolean;
    label?: string;
    onValueChange?: (value: string | null) => void;
}

export function SelectBox({
                              options,
                              placeholder = 'Select-box',
                              defaultValue,
                              disabled = false,
                              label,
                              onValueChange,
                          }: SelectProps) {
    return (
        <BaseSelect.Root
            items={options}
            defaultValue={defaultValue ?? null}
            disabled={disabled}
            onValueChange={onValueChange}
        >
            {label && <BaseSelect.Label className={styles.label}>{label}</BaseSelect.Label>}

            <BaseSelect.Trigger className={styles.trigger}>
                <BaseSelect.Value placeholder={placeholder} />
                <BaseSelect.Icon className={styles.icon}>
                    <svg viewBox="0 0 16 16" width="16" height="16">
                        <path
                            d="M3 6L8 11L13 6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                        />
                    </svg>
                </BaseSelect.Icon>
            </BaseSelect.Trigger>

            <BaseSelect.Portal>
                <BaseSelect.Positioner
                    className={styles.positioner}
                    sideOffset={0}
                    alignItemWithTrigger={false}
                >
                    <BaseSelect.Popup className={styles.popup}>
                        <BaseSelect.List className={styles.list}>
                            {options.map((option) => (
                                <BaseSelect.Item
                                    key={option.value}
                                    value={option.value}
                                    disabled={option.disabled}
                                    className={styles.item}
                                >
                                    <BaseSelect.ItemText>{option.label}</BaseSelect.ItemText>
                                </BaseSelect.Item>
                            ))}
                        </BaseSelect.List>
                    </BaseSelect.Popup>
                </BaseSelect.Positioner>
            </BaseSelect.Portal>
        </BaseSelect.Root>
    );
}
