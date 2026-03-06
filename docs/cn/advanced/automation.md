# 自动化任务

## Cron 定时任务

OpenClaw 支持通过 Cron 表达式定义定时任务。

### 基本 Cron 语法

```
* * * * * *
│ │ │ │ │ │
│ │ │ │ │ └─ 星期几 (0-7, 0或7是周日)
│ │ │ │ └─── 月份 (1-12)
│ │ │ └───── 日期 (1-31)
│ │ └─────── 小时 (0-23)
│ └───────── 分钟 (0-59)
└─────────── 秒 (可选)
```

### 示例

```bash
# 每天早上 9 点发送简报
0 9 * * * openclaw run morning-briefing

# 每小时检查邮件
0 * * * * openclaw run check-email

# 每周一早上 8 点整理记忆
0 8 * * 1 openclaw run organize-memory

# 每 30 分钟心跳检查
*/30 * * * * openclaw heartbeat
```

### 配置 Cron 任务

```bash
# 添加 Cron 任务
openclaw cron add "0 9 * * * morning-briefing"

# 列出所有 Cron 任务
openclaw cron list

# 删除 Cron 任务
openclaw cron remove <id>

# 编辑 Cron 任务
openclaw cron edit <id>
```

## 心跳检查（Heartbeat）

心跳是 OpenClaw 定期执行检查任务的机制。

### 配置心跳任务

在 `HEARTBEAT.md` 中定义检查清单：

```markdown
# HEARTBEAT.md

## 每次心跳检查

- 检查未读邮件
- 查看即将到来的日程
- 检查天气（如果需要出门）
- 更新记忆系统
```

### 心跳间隔

在配置中设置心跳频率：

```json
{
  "heartbeat": {
    "interval": "30m",
    "enabled": true
  }
}
```

### 心跳响应

Agent 收到心跳信号后会：

1. 读取 `HEARTBEAT.md`
2. 执行检查任务
3. 发现重要事项时主动通知
4. 没有事时回复 `HEARTBEAT_OK`

### 心跳 vs Cron

| 特性 | 心跳 | Cron |
|------|------|------|
| 定时精度 | 灵活（可波动） | 精确 |
| 上下文 | 有完整会话历史 | 独立执行 |
| 适用场景 | 多个检查任务 | 单一固定任务 |
| 交互性 | 可与用户对话 | 静默执行 |

## 工作流（Workflow）

工作流是串联多个任务的自动化流程。

### 定义工作流

在 `~/.openclaw/workflows/` 目录创建工作流文件：

```markdown
---
name: morning-routine
description: 早上例行任务
---

# 早上例行任务

1. 查看天气
2. 检查日程
3. 查看邮件
4. 生成今日计划
```

### 执行工作流

```bash
# 手动执行
openclaw workflow run morning-routine

# 定时执行
openclaw cron add "0 8 * * * workflow run morning-routine"
```

### 工作流脚本

使用 JavaScript 编写复杂工作流：

```javascript
// workflows/morning-routine.js

module.exports = async (openclaw) => {
  // 1. 获取天气
  const weather = await openclaw.skill('weather').get('Beijing');

  // 2. 检查日程
  const calendar = await openclaw.skill('calendar').getEvents();

  // 3. 生成摘要
  const summary = `
早上好！🌅

今天天气：${weather}

今日日程：
${calendar.map(event => `- ${event.time}: ${event.title}`).join('\n')}

祝你有美好的一天！
  `;

  // 4. 发送通知
  await openclaw.send(summary);
};
```

## 自动化场景

### 早间简报

```bash
# Cron 配置
0 8 * * * openclaw run morning-briefing
```

功能：
- 天气预报
- 今日日程
- 重要邮件摘要
- 待办事项提醒

### 邮件处理

```bash
# 每 2 小时检查
0 */2 * * * openclaw run process-emails
```

功能：
- 自动分类邮件
- 提取重要信息
- 写入记忆系统
- 发送紧急提醒

### 记忆整理

```bash
# 每天晚上整理
0 22 * * * openclaw run organize-memory
```

功能：
- 查看当日记忆
- 提取重要信息
- 更新 MEMORY.md
- 清理临时记忆

### 备份

```bash
# 每周备份
0 3 * * 0 openclaw run backup
```

功能：
- 备份工作空间
- 备份配置文件
- 上传到云存储
- 发送确认通知

## 最佳实践

1. **任务幂等** - 重复执行不会造成问题
2. **错误处理** - 失败时有清晰的日志
3. **资源控制** - 避免过度消耗资源
4. **通知机制** - 重要事件主动通知
5. **监控日志** - 记录执行情况

## 下一步

了解自动化任务后，可以：

- 查看 [应用案例](../examples/index.md) 了解实际场景
- 阅读 [源码解析](../source-code/structure.md) 深入理解实现