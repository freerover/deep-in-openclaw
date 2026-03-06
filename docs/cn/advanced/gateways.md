# 消息网关

## 什么是消息网关？

消息网关是 OpenClow 与外部消息渠道通信的桥梁，它将不同渠道的消息转换为统一的格式，并处理消息的发送和接收。

## 支持的渠道

### Telegram

OpenClaw 支持通过 Telegram Bot 进行远程控制：

```bash
# 创建 Telegram Bot
# 1. 联系 @BotFather
# 2. 发送 /newbot
# 3. 按照提示创建机器人
# 4. 获取 Bot Token

# 在 OpenClaw 中配置
openclaw config set channels.telegram.token YOUR_BOT_TOKEN
openclaw config set channels.telegram.enabled true
```

### WhatsApp

通过 WhatsApp Business API 集成：

```bash
openclaw config set channels.whatsapp.enabled true
openclaw config set channels.whatsapp.phone YOUR_PHONE_NUMBER
```

### Discord

支持 Discord Bot 集成：

```bash
openclaw config set channels.discord.enabled true
openclaw config set channels.discord.token YOUR_BOT_TOKEN
openclaw config set channels.discord.clientId YOUR_CLIENT_ID
```

### Webchat

内置的 Web 聊天界面，适合本地开发：

```bash
# 启动 Webchat
openclaw gateway start webchat

# 访问 http://localhost:3000
```

## 消息处理流程

```
外部渠道消息
    ↓
网关接收
    ↓
格式化
    ↓
路由到 Agent
    ↓
Agent 处理
    ↓
生成回复
    ↓
网关格式化
    ↓
发送到外部渠道
```

## 消息格式

OpenClaw 使用统一的消息格式：

```typescript
interface Message {
  id: string;
  text: string;
  channel: string;
  from: {
    id: string;
    name: string;
  };
  metadata: Record<string, any>;
}
```

## 渠道特性

### Telegram

- 支持 Markdown 格式
- 支持文件发送
- 支持 Inline Buttons
- 支持命令

### WhatsApp

- 支持富文本消息
- 支持文件和图片
- 支持群组聊天

### Discord

- 支持 Embed 消息
- 支持 Reacts
- 支持 Slash Commands
- 支持 Webhook

### Webchat

- 实时消息
- 支持 Markdown
- 文件上传
- 历史记录

## 自定义网关

如果你想添加新的消息渠道，可以：

1. 实现 Gateway 接口
2. 注册到 OpenClaw
3. 配置启用

```typescript
class CustomGateway implements Gateway {
  async start(): Promise<void> {
    // 启动网关
  }

  async stop(): Promise<void> {
    // 停止网关
  }

  async send(message: Message): Promise<void> {
    // 发送消息
  }

  onMessage(callback: (message: Message) => void): void {
    // 接收消息回调
  }
}
```

## 最佳实践

1. **错误处理** - 网关错误不应影响 Agent
2. **重试机制** - 消息发送失败自动重试
3. **限流控制** - 防止被渠道限流
4. **安全验证** - 验证消息来源
5. **日志记录** - 记录所有消息

## 下一步

了解消息网关后，可以：

- 学习 [多模型支持](./models.md)
- 探索 [自动化任务](./automation.md)
- 查看 [应用案例](../examples/index.md)