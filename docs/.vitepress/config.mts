import { resolve } from 'node:path';

import type { VoidZeroThemeConfig } from '@voidzero-dev/vitepress-theme';
import { extendConfig } from '@voidzero-dev/vitepress-theme/config';
import { defineConfig, type HeadConfig } from 'vitepress';
const guideSidebar = [
  {
    text: 'Introduction',
    items: [
      { text: 'What is UNNE?', link: '/guide/' },
      { text: 'Try It on One Computer', link: '/guide/try' },
      { text: 'Getting Started', link: '/guide/getting-started' },
      { text: 'How It Works', link: '/guide/architecture' },
      { text: 'Moving from Version 3', link: '/guide/upgrading' },
      { text: 'Changelog', link: '/changelog' },
      { text: 'Privacy Policy', link: '/privacy' },
    ],
  },
];

const cliSidebar = [
  {
    text: 'UNNE CLI',
    items: [
      { text: 'Overview', link: '/cli/' },
      { text: 'Installation', link: '/cli/installation' },
      { text: 'Signing In', link: '/cli/sign-in' },
      { text: 'HTTP Tunnels', link: '/cli/http-tunnels' },
      { text: 'Port Tunnels', link: '/cli/tcp-tunnels' },
      { text: 'Background Tunnels', link: '/cli/background' },
      { text: 'Tunnels from the Website', link: '/cli/remote-control' },
      { text: 'Configuration', link: '/cli/configuration' },
      { text: 'Error Codes', link: '/cli/error-codes' },
    ],
  },
  {
    text: 'UNNE App',
    items: [{ text: 'Desktop App', link: '/app/' }],
  },
];

const serverSidebar = [
  {
    text: 'UNNE Server',
    items: [
      { text: 'Overview', link: '/server/' },
      { text: 'Installation', link: '/server/installation' },
      { text: 'Configuration', link: '/server/configuration' },
      { text: 'Identity Provider', link: '/server/identity-provider' },
    ],
  },
  {
    text: 'Administration',
    items: [
      { text: 'Website', link: '/server/admin-panel' },
      { text: 'Clients and Access', link: '/server/users' },
      { text: 'Reserved Addresses', link: '/server/addresses' },
      { text: 'Webhooks', link: '/server/webhooks' },
      { text: 'Notifications', link: '/server/notifications' },
      { text: 'Updates for Computers', link: '/server/updates' },
      { text: 'Error Pages', link: '/server/error-pages' },
    ],
  },
];

const apiSidebar = [
  {
    text: 'Server API',
    items: [
      { text: 'Overview', link: '/api/' },
      { text: 'Account and Tunnels', link: '/api/account' },
      { text: 'Webhooks', link: '/api/webhooks' },
      { text: 'Administration', link: '/api/admin' },
      { text: 'Objects', link: '/api/objects' },
    ],
  },
  {
    text: 'On the computer',
    items: [{ text: 'Local Agent API', link: '/api/agent' }],
  },
];

const v3Sidebar = [
  {
    text: 'Version 3',
    items: [
      { text: 'What is Unne?', link: '/v3/guide/' },
      { text: 'Getting Started', link: '/v3/guide/getting-started' },
      { text: 'Architecture', link: '/v3/guide/architecture' },
      { text: 'Changelog', link: '/v3/changelog' },
    ],
  },
  {
    text: 'Version 3: App',
    items: [
      { text: 'Overview', link: '/v3/cli/' },
      { text: 'Desktop App', link: '/v3/cli/desktop' },
      { text: 'Installation', link: '/v3/cli/installation' },
      { text: 'Configuration', link: '/v3/cli/configuration' },
      { text: 'HTTP Tunnels', link: '/v3/cli/http-tunnels' },
      { text: 'TCP Tunnels', link: '/v3/cli/tcp-tunnels' },
      { text: 'TUI Dashboard', link: '/v3/cli/tui' },
      { text: 'Web Inspector', link: '/v3/cli/web-inspector' },
      { text: 'Autostart', link: '/v3/cli/autostart' },
      { text: 'Proxy Support', link: '/v3/cli/proxy' },
      { text: 'Error Codes', link: '/v3/cli/error-codes' },
      { text: 'Changelog', link: '/v3/cli/changelog' },
    ],
  },
  {
    text: 'Version 3: Server',
    items: [
      { text: 'Overview', link: '/v3/server/' },
      { text: 'Installation', link: '/v3/server/installation' },
      { text: 'Setup', link: '/v3/server/setup' },
      { text: 'Configuration', link: '/v3/server/configuration' },
      { text: 'User Management', link: '/v3/server/users' },
      { text: 'Token Management', link: '/v3/server/tokens' },
      { text: 'Admin Panel', link: '/v3/server/admin-panel' },
      { text: 'Limits & Quotas', link: '/v3/server/limits' },
      { text: 'Error Pages', link: '/v3/server/error-pages' },
      { text: 'API Reference', link: '/v3/server/api' },
      { text: 'Changelog', link: '/v3/server/changelog' },
    ],
  },
];

const mainNav = [
  { text: 'Guide', link: '/guide/', activeMatch: '^/guide/' },
  { text: 'CLI', link: '/cli/', activeMatch: '^/(cli|app)/' },
  { text: 'Server', link: '/server/', activeMatch: '^/server/' },
  { text: 'API', link: '/api/', activeMatch: '^/api/' },
];

const v3Nav = [
  ...mainNav,
  {
    text: 'Version 3',
    activeMatch: '^/v3/',
    items: [
      { text: 'Changelog', link: '/v3/changelog' },
      { text: 'Moving to version 4', link: '/guide/upgrading' },
      { text: 'Version 4 documentation', link: '/guide/' },
    ],
  },
];

export default extendConfig(
  defineConfig({
    title: 'UNNE',
    titleTemplate: ':title | Self-Hosted Tunnel Solution',
    description: 'Self-Hosted Tunnel Solution',
    cleanUrls: true,
    head: [
      ['link', { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
      ['meta', { name: 'theme-color', content: '#0029CC' }],
      ['meta', { property: 'og:type', content: 'website' }],
      ['meta', { property: 'og:site_name', content: 'UNNE' }],
    ],
    vite: {
      resolve: {
        tsconfigPaths: true,
        alias: [
          { find: '@local-assets', replacement: resolve(__dirname, 'theme/assets') },
          { find: '@layouts', replacement: resolve(__dirname, 'theme/layouts') },
        ],
      },
    },
    additionalConfig: { '/v3/': { themeConfig: { nav: v3Nav } } },
    themeConfig: {
      variant: 'viteplus' as VoidZeroThemeConfig['variant'],
      nav: [
        ...mainNav,
        {
          text: 'Version 4',
          activeMatch: '^/changelog',
          items: [
            { text: 'Changelog', link: '/changelog' },
            { text: 'Moving from version 3', link: '/guide/upgrading' },
            { text: 'Version 3 documentation', link: '/v3/guide/' },
          ],
        },
      ],
      sidebar: {
        '/guide/': guideSidebar,
        '/changelog': guideSidebar,
        '/privacy': guideSidebar,
        '/cli/': cliSidebar,
        '/app/': cliSidebar,
        '/server/': serverSidebar,
        '/api/': apiSidebar,
        '/v3/': v3Sidebar,
      },
      socialLinks: [
        { icon: 'github', link: 'https://github.com/unne-cli/core' },
      ],
      outline: {
        level: [2, 3],
      },
      search: {
        provider: 'local',
        options: {
          miniSearch: {
            // Pages of the current version come first.
            searchOptions: { boostDocument: (id: string) => (id.startsWith('/v3/') ? 0.2 : 1) },
          },
        },
      },
      footer: {
        copyright: `© ${new Date().getFullYear()} UNNE. Released under the MIT License.`,
        // nav: [],
        // social: [
        //   { icon: "github", link: "https://github.com/unne-cli/core" },
        // ],
      }
    },
  }),
);
