'use client';

import { Field } from '@base-ui/react/field';
import { Input as BaseInput } from '@base-ui/react/input';
import { type ComponentProps, type ReactNode, useRef, useState } from 'react';
import eyeIcon from '../../assets/icons/eye-outline.svg';
import eyeOffIcon from '../../assets/icons/eye-off-outline.svg';
import searchIcon from '../../assets/icons/search-outline.svg';
import styles from './Input.module.css';
import { Icon } from '@/shared/ui/icon/Icon';

export type InputType = 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number';

export type InputProps = Omit<ComponentProps<typeof BaseInput>, 'className' | 'type'> & {
    type?: InputType;
    label?: ReactNode;
    errorMessage?: ReactNode;
    className?: string;
};

export function Input({
    type = 'text',
    label,
    errorMessage,
    disabled,
    className,
    onPointerDown,
    onPointerUp,
    onPointerCancel,
    onFocus,
    onBlur,
    ...props
}: InputProps) {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);
    const [isKeyboardFocused, setIsKeyboardFocused] = useState(false);
    const isPointerDown = useRef(false);

    const isPassword = type === 'password';
    const isSearch = type === 'search';
    const isInvalid = Boolean(errorMessage);
    const inputType = isPassword && isPasswordVisible ? 'text' : type;

    const controlClassNames = [styles.control, isSearch && styles.search].filter(Boolean).join(' ');

    return (
        <Field.Root
            className={[styles.root, className].filter(Boolean).join(' ')}
            disabled={disabled}
            invalid={isInvalid}
        >
            {label && <Field.Label className={styles.label}>{label}</Field.Label>}
            <div className={controlClassNames} data-keyboard-focus={isKeyboardFocused || undefined}>
                {isSearch && <Icon className={styles.searchIcon} size={20} src={searchIcon} />}
                <BaseInput
                    {...props}
                    className={styles.input}
                    type={inputType}
                    onPointerDown={(event) => {
                        isPointerDown.current = true;
                        setIsKeyboardFocused(false);
                        onPointerDown?.(event);
                    }}
                    onPointerUp={(event) => {
                        isPointerDown.current = false;
                        onPointerUp?.(event);
                    }}
                    onPointerCancel={(event) => {
                        isPointerDown.current = false;
                        onPointerCancel?.(event);
                    }}
                    onFocus={(event) => {
                        // Text inputs always match :focus-visible, so track the focus source here.
                        setIsKeyboardFocused(!isPointerDown.current);
                        isPointerDown.current = false;
                        onFocus?.(event);
                    }}
                    onBlur={(event) => {
                        setIsKeyboardFocused(false);
                        onBlur?.(event);
                    }}
                />
                {isPassword && (
                    <button
                        type="button"
                        className={styles.iconButton}
                        aria-label={isPasswordVisible ? 'Скрыть пароль' : 'Показать пароль'}
                        aria-pressed={isPasswordVisible}
                        disabled={disabled}
                        onPointerDown={() => {
                            isPointerDown.current = true;
                            setIsKeyboardFocused(false);
                        }}
                        onPointerUp={() => {
                            isPointerDown.current = false;
                        }}
                        onFocus={() => {
                            setIsKeyboardFocused(!isPointerDown.current);
                            isPointerDown.current = false;
                        }}
                        onBlur={() => {
                            setIsKeyboardFocused(false);
                            isPointerDown.current = false;
                        }}
                        onClick={() => setIsPasswordVisible((visible) => !visible)}
                    >
                        <Icon
                            className={styles.eyeIcon}
                            size={24}
                            src={isPasswordVisible ? eyeOffIcon : eyeIcon}
                        />
                    </button>
                )}
            </div>
            {isInvalid && (
                <Field.Error className={styles.error} match>
                    {errorMessage}
                </Field.Error>
            )}
        </Field.Root>
    );
}
