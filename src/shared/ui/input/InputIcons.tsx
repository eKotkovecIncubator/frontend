import type { SVGProps } from 'react';

/* Paths are exported from the Figma icons `eye-outline` and `search-outline`. */

export function EyeIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            {...props}
        >
            <path d="M21.87 11.5c-.64-1.11-4.16-6.68-10.14-6.5C6.2 5.14 3 10 2.13 11.5a1 1 0 0 0 0 1c.63 1.09 4 6.5 9.89 6.5h.25c5.53-.14 8.74-5 9.6-6.5a1 1 0 0 0 0-1ZM12.22 17c-4.31.1-7.12-3.59-8-5 1-1.61 3.61-4.9 7.61-5 4.29-.11 7.11 3.59 8 5-1.03 1.61-3.61 4.9-7.61 5Z" />
            <path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm0 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3Z" />
        </svg>
    );
}

export function SearchIcon(props: SVGProps<SVGSVGElement>) {
    return (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="currentColor"
            aria-hidden="true"
            focusable="false"
            {...props}
        >
            <path d="m17.26 16.08-2.84-2.83a6.6 6.6 0 0 0 1.41-4.08 6.67 6.67 0 1 0-6.66 6.66 6.6 6.6 0 0 0 4.08-1.41l2.82 2.84a.83.83 0 0 0 1.19 0 .83.83 0 0 0 0-1.18ZM4.17 9.17a5 5 0 1 1 10 0 5 5 0 0 1-10 0Z" />
        </svg>
    );
}
