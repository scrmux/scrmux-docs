// astro.config.mjs
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
    site: 'https://scrmux.dev',
    integrations: [
        starlight({
            title: 'Scrmux',
            description: 'The unified, zero-client streaming hub for all your screens—built for both humans and AI agents.',
            defaultLocale: 'root',
            locales: {
                root: { label: 'English', lang: 'en' },
                'zh-cn': { label: '简体中文', lang: 'zh-CN' },
            },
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
                    translations: { 'zh-CN': '快速开始' },
                    items: [
                        'getting-started/overview',
                        'getting-started/installation',
                    ],
                },
                {
                    label: 'Backends',
                    translations: { 'zh-CN': '后端接入' },
                    items: [
                        'backends/android',
                        'backends/gamestream',
                        'backends/linux-vnc',
                        'backends/rk3588-hdmirx',
                    ],
                },
                {
                    label: 'Guides',
                    translations: { 'zh-CN': '使用指南' },
                    items: [
                        'guides/configuration',
                        'guides/security',
                        'guides/features',
                    ],
                },
                {
                    label: 'Plugins & SDK',
                    translations: { 'zh-CN': '插件与 SDK' },
                    items: [
                        'plugins/store',
                        'plugins/sdk',
                    ],
                },
            ],
        }),
    ],
});