// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    site: 'https://scrmux.dev',
    integrations: [
        starlight({
            title: 'Scrmux',
            description: 'The unified, zero-client streaming hub for all your screens—built for both humans and AI agents.',
            favicon: '/favicon.svg',
            logo: {
                src: './src/assets/logo.svg',
            },
			customCss: ['./src/styles/custom.css'],
            expressiveCode: {
                themes: ['github-dark-default', 'github-light-default'],
                styleOverrides: {
                    borderRadius: '0.75rem',
                    borderColor: 'var(--sl-color-hairline-shade)',
                    frames: {
                        shadowColor: 'rgba(0, 0, 0, 0.04)',
                    },
                },
            },
            social: [
                { icon: 'github', label: 'GitHub', href: 'https://github.com/scrmux/scrmux' },
            ],
            // 若未来想做中英双语，取消下面 locales 注释并建 src/content/docs/zh-cn/ 即可
            // defaultLocale: 'root',
            // locales: {
            //     root: { label: 'English', lang: 'en' },
            //     'zh-cn': { label: '简体中文', lang: 'zh-CN' },
            // },
            sidebar: [
                {
                    label: 'Getting Started',
                    items: [
                        { label: 'Overview & Prerequisites', slug: 'getting-started/overview' },
                        { label: 'Installation', slug: 'getting-started/installation' },
                    ],
                },
                {
                    label: 'Backends',
                    items: [
                        { label: 'Android (scrcpy)', slug: 'backends/android' },
                        { label: 'GameStream (Sunshine / Wolf)', slug: 'backends/gamestream' },
                        { label: 'Linux Desktop & VNC', slug: 'backends/linux-vnc' },
                        { label: 'RK3588 HDMI-IN', slug: 'backends/rk3588-hdmirx' },
                    ],
                },
                {
                    label: 'Guides',
                    items: [
                        { label: 'Configuration (config.yml)', slug: 'guides/configuration' },
                        { label: 'Security, Passkeys & Reverse Proxy', slug: 'guides/security' },
                        { label: 'AI, Sharing & Stats', slug: 'guides/features' },
                    ],
                },
                {
                    label: 'Plugins & SDK',
                    items: [
                        { label: 'Plugin Store', slug: 'plugins/store' },
                        { label: 'Plugin SDK', slug: 'plugins/sdk' },
                    ],
                },
            ],
        }),
    ],
});