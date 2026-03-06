# 核心概念

## Agent（智能体）

OpenClaw 的核心是 Agent，一个具有以下特性的智能体：

- **目标导向** - 通过理解用户意图完成复杂任务
- **工具调用** - 能调用各种工具（文件操作、网络请求、命令执行等）
- **上下文感知** - 理解对话历史和用户偏好
- **持续学习** - 通过记忆系统积累经验

## 会话（Session）

每次与 OpenClaw 的交互都是一个会话：

- **临时会话** - 一次性对话，结束后清除
- **持久会话** - 保存历史，可以继续之前的对话
- **子会话** - 可以在主会话中创建独立的工作会话

## 技能（Skill）

技能是可扩展的功能模块：

```markdown
---
name: weather
description: Get weather information for any location
---

# Weather Skill

This skill provides weather information using wttr.in API.
```

技能系统特点：

- **自动加载** - OpenClaw 自动扫描并加载技能
- **智能匹配** - 根据用户请求选择合适的技能
- **可组合** - 多个技能可以协同工作

## 消息网关（Message Gateway）

消息网关负责处理不同渠道的消息：

```
Telegram Bot → Gateway → Agent
WhatsApp     → Gateway → Agent
Discord      → Gateway → Agent
Webchat      → Gateway → Agent
```

特点：

- **统一接口** - 所有渠道使用相同的消息格式
- **双向通信** - 接收消息并发送回复
- **状态管理** - 维护会话状态和上下文

## 工具系统（Tool System）

工具是 Agent 执行动作的基础能力：

- **内置工具** - 文件操作、命令执行、网络请求等
- **技能工具** - 技能提供的专用工具
- **自定义工具** - 用户可以添加自己的工具

工具调用流程：

```
用户请求 → Agent 理解 → 选择工具 → 执行工具 → 返回结果 → Agent 总结
```

## 记忆系统（Memory System）

OpenClaw 拥有多层记忆：

1. **短期记忆** - 当前会话的对话历史
2. **中期记忆** - 每日记忆文件（memory/YYYY-MM-DD.md）
3. **长期记忆** - MEMORY.md 中的关键信息
4. **身份记忆** - SOUL.md 和 IDENTITY.md 中的 Agent 设定

记忆机制：

- **自动保存** - 重要信息自动记录
- **智能检索** - 根据语义搜索记忆
- **持续更新** - 定期整理和优化记忆

## 自动化（Automation）

OpenClaw 支持多种自动化：

### Cron 任务

```bash
# 每天早上 9 点发送简报
0 9 * * * openclaw run morning-briefing
```

### 心跳检查

定期执行检查任务：

```markdown
# HEARTBEAT.md
- Check email every hour
- Check calendar every 2 hours
- Update memory daily
```

### 工作流

串联多个任务：

```javascript
// 1. 读取邮件
// 2. 提取重要信息
// 3. 写入记忆
// 4. 发送摘要
```

## 多模型支持（Multi-Model）

OpenClaw 支持配置多个 LLM 提供商：

```json
{
  "model": {
    "default": "bailian/glm-4.7",
    "providers": {
      "bailian": {
        "models": ["glm-4.7", "glm-4", "glm-3.5-flash"]
      },
      "anthropic": {
        "models": ["claude-3-opus", "claude-3-sonnet"]
      }
    }
  }
}
```

特点：

- **自动降级** - 主要模型失败时切换到备用模型
- **成本优化** - 根据任务复杂度选择合适的模型
- **负载均衡** - 分发请求到不同的提供商

## 理解 OpenClaw 的设计哲学

1. **命令行优先** - 为开发者打造，融入现有工作流
2. **可组合性** - 小而专一的工具，通过组合实现复杂功能
3. **可扩展性** - 开放的插件架构，易于定制
4. **安全性** - 明确的权限控制，保护数据安全
5. **人性化** - 持续记忆，理解用户偏好

## 下一步

理解核心概念后，你可以：

- 进入 [进阶实践](../advanced/architecture.md) 学习高级特性
- 查看 [应用案例](../examples/index.md) 了解实际场景
- 阅读 [源码解析](../source-code/structure.md) 深入理解实现