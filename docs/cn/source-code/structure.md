# 项目结构

OpenClaw 采用模块化设计，清晰的目录结构便于理解和维护。

## 目录结构

```
openclaw/
├── packages/                    # monorepo 包
│   ├── core/                   # 核心包
│   │   ├── src/
│   │   │   ├── agent/         # Agent 核心
│   │   │   ├── session/       # 会话管理
│   │   │   ├── tools/         # 工具系统
│   │   │   ├── skills/        # 技能系统
│   │   │   ├── memory/        # 记忆系统
│   │   │   ├── gateway/       # 消息网关
│   │   │   └── models/        # 模型适配
│   │   ├── tests/             # 测试
│   │   └── package.json
│   ├── cli/                   # 命令行工具
│   ├── gateway/               # 网关服务
│   └── skills/                # 内置技能
├── skills/                     # 技能目录
├── docs/                       # 文档
├── scripts/                    # 脚本
├── .github/                    # GitHub 配置
├── package.json                # 根 package.json
├── pnpm-workspace.yaml         # monorepo 配置
└── tsconfig.json               # TypeScript 配置
```

## 核心包（packages/core）

### agent/

Agent 的核心实现：

```typescript
agent/
├── Agent.ts              # Agent 主类
├── Reasoning.ts          # 推理引擎
├── Planner.ts            # 任务规划器
├── Executor.ts           # 执行器
└── State.ts              # 状态管理
```

**Agent.ts** - Agent 主类：

```typescript
export class Agent {
  private tools: ToolRegistry;
  private skills: SkillLoader;
  private memory: MemorySystem;
  private model: ModelProvider;

  async process(message: Message): Promise<Response> {
    // 1. 理解意图
    const intent = await this.reasoning.understand(message);

    // 2. 规划任务
    const plan = await this.planner.createPlan(intent);

    // 3. 执行任务
    const results = await this.executor.execute(plan);

    // 4. 生成回复
    return await this.generateResponse(results);
  }
}
```

### session/

会话管理：

```typescript
session/
├── Session.ts            # 会话主类
├── SessionManager.ts     # 会话管理器
├── Context.ts            # 上下文
└── History.ts            # 历史记录
```

### tools/

工具系统：

```typescript
tools/
├── Tool.ts               # 工具接口
├── ToolRegistry.ts       # 工具注册表
├── BuiltinTools.ts       # 内置工具
│   ├── ReadTool.ts
│   ├── WriteTool.ts
│   ├── ExecTool.ts
│   └── ...
└── ToolExecutor.ts       # 工具执行器
```

### skills/

技能系统：

```typescript
skills/
├── Skill.ts              # 技能接口
├── SkillLoader.ts        # 技能加载器
├── SkillMatcher.ts       # 技能匹配器
├── SkillParser.ts        # SKILL.md 解析器
└── SkillExecutor.ts      # 技能执行器
```

### memory/

记忆系统：

```typescript
memory/
├── Memory.ts             # 记忆接口
├── MemorySystem.ts       # 记忆系统
├── ShortTermMemory.ts    # 短期记忆
├── LongTermMemory.ts     # 长期记忆
├── MemoryStore.ts        # 记忆存储
└── MemoryRetriever.ts    # 记忆检索
```

### gateway/

消息网关：

```typescript
gateway/
├── Gateway.ts            # 网关接口
├── GatewayManager.ts     # 网关管理器
├── MessageRouter.ts      # 消息路由
├── adapters/             # 渠道适配器
│   ├── TelegramAdapter.ts
│   ├── WhatsAppAdapter.ts
│   ├── DiscordAdapter.ts
│   └── WebchatAdapter.ts
└── MessageFormatter.ts   # 消息格式化
```

### models/

模型适配：

```typescript
models/
├── ModelProvider.ts      # 模型接口
├── ModelManager.ts       # 模型管理器
├── providers/            # 提供商适配
│   ├── BailianProvider.ts
│   ├── OpenAIProvider.ts
│   ├── AnthropicProvider.ts
│   └── OllamaProvider.ts
└── StreamHandler.ts      # 流式处理
```

## 命令行工具（packages/cli）

```typescript
cli/
├── commands/
│   ├── start.ts          # 启动命令
│   ├── chat.ts           # 聊天命令
│   ├── config.ts         # 配置命令
│   ├── skill.ts          # 技能命令
│   └── ...
├── utils/
│   └── ...
└── index.ts
```

## 网关服务（packages/gateway）

```typescript
gateway/
├── server.ts             # HTTP 服务
├── websocket.ts          # WebSocket 支持
├── api/                  # API 路由
│   ├── chat.ts
│   ├── sessions.ts
│   └── ...
└── middleware/           # 中间件
```

## 技能目录（skills/）

```
skills/
├── clawhub/              # 技能市场
├── coding-agent/         # 编程代理
├── github/               # GitHub 操作
├── weather/              # 天气查询
├── healthcheck/          # 安全审计
└── ...
```

## 配置文件

### package.json

Monorepo 配置，使用 pnpm workspaces：

```json
{
  "name": "openclaw",
  "private": true,
  "workspaces": [
    "packages/*"
  ],
  "scripts": {
    "dev": "pnpm --filter core dev",
    "build": "pnpm --filter \"./packages/**\" build",
    "test": "pnpm --filter \"./packages/**\" test"
  }
}
```

### tsconfig.json

TypeScript 配置：

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "strict": true,
    "esModuleInterop": true,
    "paths": {
      "@openclaw/core": ["./packages/core/src"],
      "@openclaw/cli": ["./packages/cli/src"]
    }
  }
}
```

## 测试结构

```
packages/
└── core/
    ├── tests/
    │   ├── unit/         # 单元测试
    │   ├── integration/  # 集成测试
    │   └── e2e/          # 端到端测试
    └── vitest.config.ts
```

## 关键设计模式

### 1. 依赖注入

```typescript
export class Agent {
  constructor(
    private tools: ToolRegistry,
    private skills: SkillLoader,
    private memory: MemorySystem
  ) {}
}
```

### 2. 工厂模式

```typescript
export class ToolFactory {
  static create(type: string, config: ToolConfig): Tool {
    switch (type) {
      case 'read':
        return new ReadTool(config);
      case 'write':
        return new WriteTool(config);
      // ...
    }
  }
}
```

### 3. 策略模式

```typescript
export class ModelStrategy {
  select(task: Task): Model {
    if (task.complexity === 'high') {
      return this.powerfulModel;
    }
    return this.fastModel;
  }
}
```

### 4. 观察者模式

```typescript
export class Session extends EventEmitter {
  async sendMessage(message: string) {
    this.emit('message', message);
    // ...
  }
}
```

## 数据流向

```
用户输入
  ↓
CLI 命令 / Gateway
  ↓
SessionManager
  ↓
Agent.process()
  ↓
Reasoning → Planning → Execution
  ↓
Tools / Skills
  ↓
Results
  ↓
Response Generation
  ↓
返回用户
```

## 下一步

理解项目结构后，继续阅读 [核心模块](./core-modules.md)。