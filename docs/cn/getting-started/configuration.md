# 基础配置

## 配置文件位置

OpenClaw 的配置文件位于：

- **主配置**：`~/.openclaw/config.json`
- **工作空间**：`~/.openclaw/workspace/`
- **技能目录**：`~/.openclaw/skills/`

## 核心配置项

### 模型配置

```json
{
  "model": {
    "default": "bailian/glm-4.7",
    "fallback": "bailian/glm-4"
  }
}
```

### 消息渠道配置

```json
{
  "channels": {
    "telegram": {
      "enabled": true,
      "token": "YOUR_BOT_TOKEN"
    },
    "whatsapp": {
      "enabled": false
    }
  }
}
```

### 技能配置

```json
{
  "skills": {
    "autoLoad": true,
    "paths": [
      "/usr/local/lib/node_modules/openclaw/skills",
      "~/.openclaw/skills"
    ]
  }
}
```

## 配置命令

OpenClaw 提供了便捷的配置命令：

```bash
# 查看所有配置
openclaw config list

# 设置单个配置项
openclaw config set model.default bailian/glm-4

# 删除配置项
openclaw config unset model.fallback

# 编辑配置文件
openclaw config edit
```

## 工作空间初始化

工作空间是 OpenClaw 存储会话、记忆和临时文件的地方：

```bash
# 查看工作空间路径
openclaw workspace path

# 进入工作空间
cd $(openclaw workspace path)
```

重要文件说明：

- **MEMORY.md** - 长期记忆，存储重要信息
- **USER.md** - 用户信息和使用偏好
- **SOUL.md** - Agent 的身份和行为设定
- **IDENTITY.md** - Agent 的个性配置
- **HEARTBEAT.md** - 心跳检查任务清单
- **memory/** - 每日记忆文件

## 安全配置

### API Key 管理

推荐使用环境变量存储敏感信息：

```bash
# 在 ~/.bashrc 或 ~/.zshrc 中添加
export OPENCLAW_BAILIAN_API_KEY="your_api_key_here"
```

然后在配置中引用：

```json
{
  "providers": {
    "bailian": {
      "apiKey": "${OPENCLAW_BAILIAN_API_KEY}"
    }
  }
}
```

### 权限控制

限制 OpenClaw 的执行权限：

```json
{
  "security": {
    "allowShell": true,
    "allowNetwork": true,
    "allowFileAccess": ["~/.openclaw", "~/Documents"]
  }
}
```

## 下一步

基础配置完成后，继续阅读 [核心概念](./concepts.md) 章节。