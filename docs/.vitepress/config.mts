import { defineConfig } from 'vitepress'
import llmstxt from 'vitepress-plugin-llms'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'saberPress',
  description: 'A cheat sheet built in bullet points.',
  lang: 'zh-TW',
  // Cloudflare Workers serves the site from the domain root, the other hosts from a sub-path
  base: process.env.WORKERS_CI ? '/' : '/saberPress/',
  // bitbucket.io does not serve `/topic` from `topic.html`, so keep `.html` in links there
  cleanUrls: !process.env.BITBUCKET_BUILD_NUMBER,
  lastUpdated: true,
  srcExclude: ['api-examples.md', 'markdown-examples.md'],
  vite: {
    // https://github.com/okineadev/vitepress-plugin-llms
    plugins: [
      llmstxt({
        ignoreFiles: ['*/index.md'],
        // Leave out the "Topics" links to the ignored files, which are warned about otherwise
        sidebar: (sidebar) =>
          Array.isArray(sidebar)
            ? sidebar.map((section) => ({
                ...section,
                items: section.items?.filter((item) => item.link !== '/'),
              }))
            : sidebar,
      }),
    ],
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    // nav: [
    //   { text: 'Home', link: '/' },
    //   { text: 'Examples', link: '/markdown-examples' }
    // ],
    sidebar: [
      {
        text: 'General',
        items: [
          { text: 'Topics', link: '/' },
          { text: 'Software Development Tips', link: '/software-development-tips' },
        ],
        collapsed: true,
        base: '/general',
      },
      {
        text: 'Golang',
        items: [
          { text: 'Topics', link: '/' },
          { text: 'Special Syntaxes', link: '/special-syntaxes' },
        ],
        collapsed: true,
        base: '/golang',
      },
      {
        text: 'Java',
        items: [
          { text: 'Topics', link: '/' },
          { text: 'Version Syntaxes', link: '/version-syntaxes' },
        ],
        collapsed: true,
        base: '/java',
      },
      {
        text: 'Rust',
        items: [
          { text: 'Topics', link: '/' },
          { text: 'Version Syntaxes', link: '/version-syntaxes' },
        ],
        collapsed: true,
        base: '/rust',
      },
      {
        text: 'C#',
        items: [
          { text: 'Topics', link: '/' },
          { text: 'Version Syntaxes', link: '/version-syntaxes' },
        ],
        collapsed: true,
        base: '/csharp',
      },
    ],
    search: {
      provider: 'local',
    },
    outline: {
      level: [2, 3],
    },
    footer: {
      message:
        'Released under the <a href="https://github.com/saberLiou/saberPress/blob/main/LICENSE">MIT License</a>.',
      copyright: 'Copyright © 2024-present saberLiou',
    },
    socialLinks: [
      { icon: 'github', link: 'https://github.com/saberLiou/saberPress' },
      { icon: 'gitlab', link: 'https://gitlab.com/saberliou/saberPress' },
      { icon: 'bitbucket', link: 'https://bitbucket.org/saberLiou/saberpress' },
    ],
  },
})
