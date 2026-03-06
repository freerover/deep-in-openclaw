# 核心模块

深入理解 OpenClaw 的核心模块实现。

## Agent 核心

### 推理引擎（Reasoning）

推理引擎负责理解用户意图并制定行动计划：

```typescript
export class Reasoning {
  private model: ModelProvider;

  async understand(message: Message): Promise<Intent> {
    const prompt = this.buildPrompt(message);
    const response = await this.model.complete(prompt);

    return this.parseIntent(response);
  }

  private buildPrompt(message: Message): string {
    return `
分析以下用户消息，提取意图和参数：

消息：${message.text}
历史：${this.formatHistory(message.history)}

返回 JSON 格式：
{
  "intent": "string",
  "parameters": {},
  "requiredTools": [],
  "complexity": "low|medium|high"
}
    `;
  }
}
```

### 任务规划器（Planner）

将意图转化为可执行的计划：

```typescript
export class Planner {
  async createPlan(intent: Intent): Promise<Plan> {
    const steps = await this.decomposeTask(intent);
    const dependencies = this.analyzeDependencies(steps);

    return {
      steps,
      dependencies,
      priority: this.calculatePriority(intent)
    };
  }

  private async decomposeTask(intent: Intent): Promise<Step[]> {
    // 将复杂任务分解为小步骤
    const prompt = `
任务：${intent.intent}
参数：${JSON.stringify(intent.parameters)}

将这个任务分解为可执行的步骤，每个步骤应该：
1. 使用一个工具或技能
2. 有明确的输入输出
3. 可以独立验证结果

返回步骤列表。
    `;

    const response = await this.model.complete(prompt);
    return this.parseSteps(response);
  }
}
```

### 执行器（Executor）

执行计划并处理结果：

```typescript
export class Executor {
  private tools: ToolRegistry;
  private skills: SkillLoader;

  async execute(plan: Plan): Promise<ExecutionResult[]> {
    const results: ExecutionResult[] = [];

    for (const step of plan.steps) {
      try {
        const result = await this.executeStep(step);
        results.push(result);

        // 检查是否需要调整后续步骤
        if (result.shouldReplan) {
          const newPlan = await this.replan(plan, results);
          return this.execute(newPlan);
        }
      } catch (error) {
        const handled = await this.handleError(error, step);
        if (!handled) {
          throw error;
        }
      }
    }

    return results;
  }

  private async executeStep(step: Step): Promise<ExecutionResult> {
    if (step.tool) {
      return await this.tools.execute(step.tool, step.parameters);
    } else if (step.skill) {
      return await this.skills.execute(step.skill, step.parameters);
    }
  }
}
```

## 工具系统

### 工具接口

```typescript
export interface Tool {
  name: string;
  description: string;
  parameters: ToolParameter[];
  execute(params: Record<string, any>): Promise<ToolResult>;
}
```

### 工具注册表

```typescript
export class ToolRegistry {
  private tools: Map<string, Tool> = new Map();

  register(tool: Tool): void {
    this.tools.set(tool.name, tool);
  }

  get(name: string): Tool | undefined {
    return this.tools.get(name);
  }

  async execute(name: string, params: Record<string, any>): Promise<ToolResult> {
    const tool = this.get(name);
    if (!tool) {
      throw new Error(`Tool not found: ${name}`);
    }

    // 参数验证
    this.validateParams(tool.parameters, params);

    // 执行工具
    return await tool.execute(params);
  }

  private validateParams(parameters: ToolParameter[], params: Record<string, any>): void {
    // 参数验证逻辑
  }
}
```

### 内置工具示例：ReadTool

```typescript
export class ReadTool implements Tool {
  name = 'read';
  description = '读取文件内容';

  parameters = [
    {
      name: 'path',
      type: 'string',
      required: true,
      description: '文件路径'
    },
    {
      name: 'encoding',
      type: 'string',
      required: false,
      default: 'utf-8',
      description: '文件编码'
    }
  ];

  async execute(params: { path: string; encoding?: string }): Promise<ToolResult> {
    try {
      const content = await fs.readFile(params.path, params.encoding || 'utf-8');
      return {
        success: true,
        data: content
      };
    } catch (error) {
      return {
        success: false,
        error: error.message
      };
    }
  }
}
```

## 技能系统

### 技能加载器

```typescript
export class SkillLoader {
  private skills: Map<string, Skill> = new Map();

  async load(paths: string[]): Promise<void> {
    for (const path of paths) {
      const skillFiles = await this.discoverSkills(path);

      for (const file of skillFiles) {
        const skill = await this.parseSkill(file);
        this.skills.set(skill.name, skill);
      }
    }
  }

  private async discoverSkills(path: string): Promise<string[]> {
    // 扫描目录，查找 SKILL.md
  }

  private async parseSkill(file: string): Promise<Skill> {
    const content = await fs.readFile(file, 'utf-8');

    // 解析 YAML frontmatter
    const { data, content: body } = matter(content);

    return {
      name: data.name,
      description: data.description,
      version: data.version,
      content: body,
      path: file
    };
  }
}
```

### 技能匹配器

```typescript
export class SkillMatcher {
  private skills: Map<string, Skill>;
  private model: ModelProvider;

  async match(userRequest: string): Promise<Skill | null> {
    // 1. 提取技能列表和描述
    const skillDescriptions = Array.from(this.skills.values())
      .map(s => `${s.name}: ${s.description}`)
      .join('\n');

    // 2. 使用模型匹配
    const prompt = `
用户请求：${userRequest}

可用技能：
${skillDescriptions}

选择最合适的技能，返回技能名称。如果没有合适的，返回 null。
    `;

    const response = await this.model.complete(prompt);
    const skillName = response.trim();

    return this.skills.get(skillName) || null;
  }
}
```

## 记忆系统

### 短期记忆

```typescript
export class ShortTermMemory {
  private messages: Message[] = [];
  private maxSize: number = 100;

  add(message: Message): void {
    this.messages.push(message);

    // 超过大小时删除最旧的
    if (this.messages.length > this.maxSize) {
      this.messages.shift();
    }
  }

  getRecent(count: number): Message[] {
    return this.messages.slice(-count);
  }

  getAll(): Message[] {
    return [...this.messages];
  }

  clear(): void {
    this.messages = [];
  }
}
```

### 长期记忆

```typescript
export class LongTermMemory {
  private store: MemoryStore;

  async write(key: string, content: string): Promise<void> {
    const entry: MemoryEntry = {
      key,
      content,
      timestamp: Date.now(),
      embedding: await this.generateEmbedding(content)
    };

    await this.store.save(entry);
  }

  async search(query: string, limit: number = 5): Promise<MemoryEntry[]> {
    const queryEmbedding = await this.generateEmbedding(query);

    return await this.store.search(queryEmbedding, limit);
  }

  private async generateEmbedding(text: string): Promise<number[]> {
    // 使用嵌入模型生成向量
  }
}
```

## 消息网关

### 网关接口

```typescript
export interface Gateway {
  start(): Promise<void>;
  stop(): Promise<void>;
  send(message: Message): Promise<void>;
  onMessage(callback: (message: Message) => void): void;
}
```

### Telegram 适配器

```typescript
export class TelegramAdapter implements Gateway {
  private bot: TelegramBot;
  private messageHandler?: (message: Message) => void;

  constructor(token: string) {
    this.bot = new TelegramBot(token, { polling: true });
  }

  async start(): Promise<void> {
    this.bot.on('message', this.handleTelegramMessage.bind(this));
  }

  async stop(): Promise<void> {
    this.bot.stopPolling();
  }

  async send(message: Message): Promise<void> {
    await this.bot.sendMessage(message.channelId, message.text);
  }

  onMessage(callback: (message: Message) => void): void {
    this.messageHandler = callback;
  }

  private handleTelegramMessage(telegramMessage: TelegramTypes.Message): void {
    if (this.messageHandler) {
      const message: Message = {
        id: telegramMessage.message_id.toString(),
        text: telegramMessage.text || '',
        channel: 'telegram',
        from: {
          id: telegramMessage.from!.id.toString(),
          name: telegramMessage.from!.first_name
        },
        channelId: telegramMessage.chat.id.toString(),
        timestamp: telegramMessage.date * 1000
      };

      this.messageHandler(message);
    }
  }
}
```

## 模型适配

### 模型提供者接口

```typescript
export interface ModelProvider {
  complete(prompt: string, options?: CompleteOptions): Promise<string>;
  stream(prompt: string, options?: CompleteOptions): AsyncGenerator<string>;
  chat(messages: ChatMessage[], options?: ChatOptions): Promise<string>;
}
```

### 通义千问适配器

```typescript
export class BailianProvider implements ModelProvider {
  private apiKey: string;
  private baseUrl: string;

  async complete(prompt: string, options?: CompleteOptions): Promise<string> {
    const response = await fetch(`${this.baseUrl}/v1/chat/completions`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${this.apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: options?.model || 'glm-4',
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();
    return data.choices[0].message.content;
  }

  async *stream(prompt: string, options?: CompleteOptions): AsyncGenerator<string> {
    // 流式实现
  }
}
```

## 下一步

理解核心模块后，继续阅读 [扩展机制](./extensions.md)。