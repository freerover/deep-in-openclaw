# 扩展机制

OpenClaw 提供了灵活的扩展机制，允许你定制和扩展各种功能。

## 扩展点

### 1. 自定义工具

创建自定义工具：

```typescript
import { Tool, ToolResult } from '@openclaw/core';

export class CustomTool implements Tool {
  name = 'my-tool';
  description = '我的自定义工具';

  parameters = [
    {
      name: 'input',
      type: 'string',
      required: true,
      description: '输入参数'
    }
  ];

  async execute(params: { input: string }): Promise<ToolResult> {
    try {
      // 自定义逻辑
      const result = await this.processInput(params.input);

      return {
        success: true,
        data: result
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }

  private async processInput(input: string): Promise<string> {
    // 你的处理逻辑
    return `Processed: ${input}`;
  }
}
```

注册工具：

```typescript
import { ToolRegistry } from '@openclaw/core';

const registry = new ToolRegistry();
registry.register(new CustomTool());
```

### 2. 自定义技能

创建技能目录：

```bash
mkdir -p ~/.openclaw/skills/my-skill
cd ~/.openclaw/skills/my-skill
```

编写 SKILL.md：

```markdown
---
name: my-skill
description: 我的自定义技能
version: 1.0.0
---

# My Skill

这是一个自定义技能的说明。
```

添加功能脚本：

```typescript
// scripts/execute.ts
export async function execute(context: SkillContext, params: Record<string, any>) {
  // 技能执行逻辑
  return {
    success: true,
    result: 'Task completed'
  };
}
```

### 3. 自定义网关

实现网关接口：

```typescript
import { Gateway, Message } from '@openclaw/core';

export class CustomGateway implements Gateway {
  private server: any;

  async start(): Promise<void> {
    // 启动自定义服务器
    this.server = new CustomServer();
    this.server.on('message', this.handleMessage.bind(this));
    await this.server.start();
  }

  async stop(): Promise<void> {
    await this.server.stop();
  }

  async send(message: Message): Promise<void> {
    await this.server.send(message.channelId, message.text);
  }

  onMessage(callback: (message: Message) => void): void {
    this.messageCallback = callback;
  }

  private handleMessage(rawMessage: any): void {
    const message: Message = {
      id: rawMessage.id,
      text: rawMessage.text,
      channel: 'custom',
      from: {
        id: rawMessage.userId,
        name: rawMessage.userName
      },
      channelId: rawMessage.channelId,
      timestamp: Date.now()
    };

    if (this.messageCallback) {
      this.messageCallback(message);
    }
  }

  private messageCallback?: (message: Message) => void;
}
```

注册网关：

```typescript
import { GatewayManager } from '@openclaw/core';

const manager = new GatewayManager();
manager.register('custom', new CustomGateway());
```

### 4. 自定义模型提供者

实现模型接口：

```typescript
import { ModelProvider, CompleteOptions, ChatMessage } from '@openclaw/core';

export class CustomModelProvider implements ModelProvider {
  private apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async complete(prompt: string, options?: CompleteOptions): Promise<string> {
    const response = await fetch('https://api.custom-model.com/v1/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: options?.model || 'default-model',
        prompt: prompt
      })
    });

    const data = await response.json();
    return data.choices[0].text;
  }

  async *stream(prompt: string, options?: CompleteOptions): AsyncGenerator<string> {
    // 流式实现
  }

  async chat(messages: ChatMessage[], options?: ChatOptions): Promise<string> {
    // 聊天实现
  }
}
```

注册模型提供者：

```typescript
import { ModelManager } from '@openclaw/core';

const manager = new ModelManager();
manager.registerProvider('custom', new CustomModelProvider(apiKey));
```

### 5. 自定义记忆后端

```typescript
import { MemoryStore, MemoryEntry } from '@openclaw/core';

export class CustomMemoryStore implements MemoryStore {
  async save(entry: MemoryEntry): Promise<void> {
    // 保存到自定义存储
  }

  async get(key: string): Promise<MemoryEntry | null> {
    // 从自定义存储读取
  }

  async search(embedding: number[], limit: number): Promise<MemoryEntry[]> {
    // 向量搜索
  }

  async delete(key: string): Promise<void> {
    // 删除记忆
  }
}
```

## 插件系统

OpenClaw 支持插件机制：

### 创建插件

```typescript
import { Plugin } from '@openclaw/core';

export class MyPlugin implements Plugin {
  name = 'my-plugin';
  version = '1.0.0';

  async install(context: PluginContext): Promise<void> {
    // 注册工具
    context.tools.register(new CustomTool());

    // 注册技能
    await context.skills.load('path/to/skill');

    // 注册中间件
    context.middleware.use(async (req, res, next) => {
      // 中间件逻辑
      await next();
    });
  }

  async uninstall(context: PluginContext): Promise<void> {
    // 清理资源
  }
}
```

### 安装插件

```typescript
import { PluginManager } from '@openclaw/core';

const manager = new PluginManager();
await manager.install(new MyPlugin());
```

## 中间件

OpenClaw 支持请求/响应中间件：

```typescript
export class LoggingMiddleware {
  async use(req: Request, res: Response, next: Function) {
    console.log(`[${new Date().toISOString()}] Request: ${req.message}`);

    const startTime = Date.now();
    await next();

    const duration = Date.now() - startTime;
    console.log(`[${new Date().toISOString()}] Response: ${duration}ms`);
  }
}
```

注册中间件：

```typescript
agent.use(new LoggingMiddleware());
```

## 配置扩展

在配置文件中添加自定义配置：

```json
{
  "extensions": {
    "my-extension": {
      "enabled": true,
      "config": {
        "apiKey": "xxx",
        "endpoint": "https://api.example.com"
      }
    }
  }
}
```

## 最佳实践

1. **单一职责** - 每个扩展只做一件事
2. **清晰命名** - 使用描述性的名称
3. **完整文档** - 提供详细的使用说明
4. **错误处理** - 优雅地处理错误
5. **性能优化** - 避免阻塞操作
6. **安全考虑** - 验证所有输入

## 贡献扩展

如果你想分享你的扩展：

1. 发布到 npm
2. 提交到 ClawHub
3. 或直接提交到 OpenClaw 仓库

## 示例

查看 OpenClaw 仓库中的示例：

- [自定义工具示例](https://github.com/openclaw/openclaw/tree/main/examples/custom-tool)
- [自定义网关示例](https://github.com/openclaw/openclaw/tree/main/examples/custom-gateway)
- [插件示例](https://github.com/openclaw/openclaw/tree/main/examples/plugin)

## 下一步

你已经了解了 OpenClaw 的所有核心内容，现在可以：

- 开始构建你自己的应用
- 参与开源贡献
- 分享你的经验和最佳实践

感谢使用本教程！