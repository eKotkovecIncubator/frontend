import { definePreview } from '@storybook/nextjs-vite';
import addonA11y from '@storybook/addon-a11y';
import addonDocs from '@storybook/addon-docs';
import { inter } from '../src/shared/styles/font';
import '@/shared/styles/tokens.css';
import '@/app/global.css';

export default definePreview({
    addons: [addonA11y(), addonDocs()],
    decorators: [
        (Story) => (
            <div className={inter.className}>
                <Story />
            </div>
        ),
    ],
    parameters: {
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i,
            },
        },
    },
    tags: ['autodocs'],
});
