import type { CSSProperties } from 'react';
import styles from './Icon.module.css';

export type IconSource = string | { src: string };

export type IconProps = {
    src: IconSource;
    size?: number;
    color?: string;
    label?: string;
    className?: string;
};

export function Icon({ src, size = 24, color, label, className }: IconProps) {
    const source = typeof src === 'string' ? src : src.src;
    const classNames = [styles.icon, className].filter(Boolean).join(' ');
    const maskSource = `url("${source}")`;
    const style = {
        maskImage: maskSource,
        WebkitMaskImage: maskSource,
        width: size,
        height: size,
        color,
    } as CSSProperties;

    return (
        <span
            className={classNames}
            style={style}
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
        />
    );
}
