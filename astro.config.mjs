// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    site: 'https://scrmux.dev',
    integrations: [
        starlight({
            title: 'Scrmux',
            description: 'Unified browser-based remote screen streaming hub with plugin ecosystem and MCP support.',
            social: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/scrmux/scrmux' },
            ],
            sidebar: [
                {
                    label: 'Guides',
                    items: [{ autogenerate: { directory: 'guides' } }],
                },
                {
                    label: 'Reference',
                    items: [{ autogenerate: { directory: 'reference' } }],
                },
            ],
        }),
    ],
});