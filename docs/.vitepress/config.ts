import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Deep in OpenClaw',
  description: '深入 OpenClaw 的学习教程',
  lang: 'zh-CN',
  base: '/',

  head: [
    ['link', { rel: 'icon', href: '/favicon.ico' }]
  ],

  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '快速开始', link: '/cn/getting-started/introduction' },
      { text: '进阶实践', link: '/cn/advanced/architecture' },
      { text: '应用案例', link: '/cn/examples/index' },
      {
        text: 'GitHub',
        link: 'https://github.com/freerover/deep-in-openclaw'
      }
    ],

    sidebar: {
      '/cn/': [
        {
          text: '快速开始',
          items: [
            { text: '简介', link: '/cn/getting-started/introduction' },
            { text: '环境搭建', link: '/cn/getting-started/installation' },
            { text: '基础配置', link: '/cn/getting-started/configuration' },
            { text: '核心概念', link: '/cn/getting-started/concepts' }
          ]
        },
        {
          text: '进阶实践',
          items: [
            { text: '架构设计', link: '/cn/advanced/architecture' },
            { text: '技能系统', link: '/cn/advanced/skills' },
            { text: '消息网关', link: '/cn/advanced/gateways' },
            { text: '多模型支持', link: '/cn/advanced/models' },
            { text: '自动化任务', link: '/cn/advanced/automation' }
          ]
        },
        {
          text: '应用案例',
          items: [
            { text: '个人助理', link: '/cn/examples/personal-assistant' },
            { text: '开发提效', link: '/cn/examples/developer-tools' },
            { text: '内容创作', link: '/cn/examples/content-creation' }
          ]
        },
        {
          text: '源码解析',
          items: [
            { text: '项目结构', link: '/cn/source-code/structure' },
            { text: '核心模块', link: '/cn/source-code/core-modules' },
            { text: '扩展机制', link: '/cn/source-code/extensions' }
          ]
        }
      ],
      '/en/': [
        {
          text: 'Getting Started',
          items: [
            { text: 'Introduction', link: '/en/getting-started/introduction' },
            { text: 'Installation', link: '/en/getting-started/installation' },
            { text: 'Configuration', link: '/en/getting-started/configuration' },
            { text: 'Core Concepts', link: '/en/getting-started/concepts' }
          ]
        },
        {
          text: 'Advanced',
          items: [
            { text: 'Architecture', link: '/en/advanced/architecture' },
            { text: 'Skills System', link: '/en/advanced/skills' },
            { text: 'Message Gateways', link: '/en/advanced/gateways' },
            { text: 'Multi-Model Support', link: '/en/advanced/models' },
            { text: 'Automation', link: '/en/advanced/automation' }
          ]
        },
        {
          text: 'Use Cases',
          items: [
            { text: 'Personal Assistant', link: '/en/examples/personal-assistant' },
            { text: 'Developer Tools', link: '/en/examples/developer-tools' },
            { text: 'Content Creation', link: '/en/examples/content-creation' }
          ]
        },
        {
          text: 'Source Code',
          items: [
            { text: 'Project Structure', link: '/en/source-code/structure' },
            { text: 'Core Modules', link: '/en/source-code/core-modules' },
            { text: 'Extensions', link: '/en/source-code/extensions' }
          ]
        }
      ]
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/freerover/deep-in-openclaw' }
    ],

    search: {
      provider: 'local'
    },

    footer: {
      message: 'Released under the MIT License.',
      copyright: 'Copyright © 2026-present freerover'
    }
  },

  markdown: {
    math: true
  }
})