import { defineMain } from '@storybook/nextjs-vite/node';

export default defineMain({
    stories: ['../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
    addons: ['@storybook/addon-a11y', '@storybook/addon-docs', 'storybook-addon-pseudo-states'],
    framework: '@storybook/nextjs-vite',
});
