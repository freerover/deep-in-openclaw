import { defineConfig } from 'vitepress'

const baseConfig = '/deep-in-openclaw/'

export default defineConfig({
  base: baseConfig,
  ignoreDeadLinks: [
    /^http:\/\/localhost/,
  ],
  markdown: {
    math: true
  },
  locales: {
    root: {
      label: '简体中文',
      lang: 'zh-CN',
      title: "Deep in OpenClaw",
      description: "深入理解 OpenClaw 的实践指南：从入门到精通，探索 AI 命令行助手的无限可能",
      themeConfig: {
        outline: {
          level: [2, 3],
          label: '目录'
        },
        nav: [
          { text: 'GitHub', link: 'https://github.com/freerover/deep-in-openclaw' },
        ],
        search: {
          provider: 'local',
          options: {
            translations: {
              button: {
                buttonText: '搜索文档',
                buttonAriaLabel: '搜索文档'
              },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换'
                }
              }
            }
          }
        },
        sidebar: {
          '/cn/getting-started/': [
            {
              text: '快速开始',
              items: [
                { text: '引言', link: '/cn/getting-started/' },
                { text: '第1章 简介', link: '/cn/getting-started/introduction' },
                { text: '第2章 环境搭建', link: '/cn/getting-started/installation' },
                { text: '第3章 基础配置', link: '/cn/getting-started/configuration' },
                { text: '第4章 核心概念', link: '/cn/getting-started/concepts' }
              ]
            }
          ],
          '/cn/advanced/': [
            {
              text: '进阶实践',
              items: [
                { text: '引言', link: '/cn/advanced/' },
                { text: '第1章 架构设计', link: '/cn/advanced/architecture' },
                { text: '第4章 多模型支持', link: '/cn/advanced/models' },
                { text: '第5章 技能系统', link: '/cn/advanced/skills' },
                { text: '第3章 消息网关', link: '/cn/advanced/gateways' },
                { text: '第2章 自动化任务', link: '/cn/advanced/automation' }              
              ]
            }
          ],
          '/cn/examples/': [
            {
              text: '应用案例',
              items: [
                { text: '引言', link: '/cn/examples/' },
                { text: '第1章 个人助理', link: '/cn/examples/personal-assistant' },
                { text: '第2章 开发提效', link: '/cn/examples/developer-tools' },
                { text: '第3章 内容创作', link: '/cn/examples/content-creation' }
              ]
            }
          ],
          '/cn/source-code/': [
            {
              text: '源码解析',
              items: [
                { text: '引言', link: '/cn/source-code/' },
                { text: '第1章 项目结构', link: '/cn/source-code/structure' },
                { text: '第2章 核心模块', link: '/cn/source-code/core-modules' },
                { text: '第3章 扩展机制', link: '/cn/source-code/extensions' }
              ]
            }
          ]
        },
        socialLinks: [
          { icon: 'github', link: 'https://github.com/freerover/deep-in-openclaw' }
        ],
        editLink: {
          pattern: 'https://github.com/freerover/deep-in-openclaw/blob/main/docs/:path'
        }
      }
    }
  }
})
