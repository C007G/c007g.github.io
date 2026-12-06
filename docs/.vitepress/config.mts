import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'cheney · 技术札记',
  description: '关于 Java 后端、跨境支付与多租户系统的工程笔记。',
  base: '/',
  head: [['link', { rel: 'icon', type: 'image/svg+xml', href: '/mark.svg' }]],
  themeConfig: {
    nav: [
      { text: '技术文章', link: '/posts/', activeMatch: '^/posts/' },
    ],
    sidebar: {
      '/posts/': [
        {
          text: '支付系统',
          items: [
            { text: '海外银行 API 超时', link: '/posts/overseas-bank-api-timeout' },
          ],
        },
      ],
    },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一篇', next: '下一篇' },
    darkModeSwitchLabel: '切换深浅色',
    sidebarMenuLabel: '文章导航',
    returnToTopLabel: '返回顶部',
    search: {
      provider: 'local',
      options: {
        translations: {
          button: { buttonText: '搜索', buttonAriaLabel: '搜索技术札记' },
          modal: {
            noResultsText: '没有找到匹配的内容',
            resetButtonTitle: '清空搜索',
            backButtonTitle: '返回',
            footer: { selectText: '打开', navigateText: '选择', closeText: '关闭' },
          },
        },
      },
    },
    socialLinks: [{ icon: 'github', link: 'https://github.com/C007G' }],
    footer: { message: 'cheney · Java 后端与全栈开发' },
  },
})
