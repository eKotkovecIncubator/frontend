'use client';

import { Tabs as BaseTabs } from '@base-ui/react/tabs';
import type { ComponentProps, ReactNode } from 'react';
import styles from './Tabs.module.css';

export type TabsProps = Omit<ComponentProps<typeof BaseTabs.Root>, 'className' | 'children'> & {
    className?: string;
    children?: ReactNode;
};

export function Tabs({ className, children, ...props }: TabsProps) {
    return (
        <BaseTabs.Root className={className} {...props}>
            <BaseTabs.List className={styles.list}>{children}</BaseTabs.List>
        </BaseTabs.Root>
    );
}

export type TabProps = Omit<ComponentProps<typeof BaseTabs.Tab>, 'className'> & {
    className?: string;
};

export function Tab({ className, ...props }: TabProps) {
    return (
        <BaseTabs.Tab className={[styles.tab, className].filter(Boolean).join(' ')} {...props} />
    );
}
