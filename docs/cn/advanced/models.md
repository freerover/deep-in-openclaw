# 多模型支持

## 为什么要支持多模型？

不同的任务需要不同的模型：

- **复杂推理** - 使用强大的模型（如 GPT-4、Claude 3）
- **简单对话** - 使用快速便宜的模型（如 GPT-3.5）
- **成本优化** - 根据预算选择合适的模型
- **高可用** - 主模型故障时切换到备用模型

## 配置多个提供商

### 通义千问（通义）

```bash
# 配置通义模型
openclaw config set providers.bailian.apiKey YOUR_API_KEY
openclaw config set model.default bailian/glm-4.7

# 可用模型
# - bailian/glm-4.7 (最强)
# - bailian/glm-4 (平衡)
# - bailian/glm-3.5-flash (快速)
```

### OpenAI

```bash
# 配置 OpenAI
openclaw config set providers.openai.apiKey YOUR_OPENAI_API_KEY

# 可用模型
# - gpt-4-turbo
# - gpt-4
# - gpt-3.5-turbo
```

### Anthropic Claude

```bash
# 配置 Anthropic
openclaw config set providers.anthropic.apiKey YOUR_ANTHROPIC_API_KEY

# 可用模型
# - claude-3-opus-20240229
# - claude-3-sonnet-20240229
# - claude-3-haiku-20240307
```

### 本地模型（Ollama）

```bash
# 安装 Ollama
brew install ollama

# 拉取模型
ollama pull llama2
ollama pull mistral

# 在 OpenClaw 中配置
openclaw config set providers.ollama.base_url http://localhost:11434
openclaw config set providers.ollama.models ["llama2", "mistral"]
```

## 模型选择策略

### 默认模型

```json
{
  "model": {
    "default": "bailian/glm-4.7"
  }
}
```

### 备用模型

```json
{
  "model": {
    "default": "bailian/glm-4.7",
    "fallback": ["bailian/glm-4", "bailian/glm-3.5-flash"]
  }
}
```

当默认模型失败时，自动切换到备用模型。

### 按任务类型选择

OpenClaw 可以根据任务复杂度自动选择：

```json
{
  "model": {
    "routing": {
      "complex": "bailian/glm-4.7",
      "simple": "bailian/glm-3.5-flash",
      "coding": "claude-3-opus-20240229"
    }
  }
}
```

## 模型对比

| 模型 | 推理能力 | 速度 | 成本 | 适用场景 |
|------|---------|------|------|---------|
| GLM-4.7 | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐⭐ | 复杂任务 |
| GLM-4 | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | 通用场景 |
| GLM-3.5-Flash | ⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | 快速对话 |
| Claude 3 Opus | ⭐⭐⭐⭐⭐ | ⭐⭐ | ⭐⭐ | 高质量输出 |
| GPT-4 Turbo | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ⭐⭐ | 平衡选择 |

## 成本优化

### 配额管理

```bash
# 查看当前配额使用
openclaw quota show

# 设置每日限额
openclaw quota set daily 1000000
```

### 缓存机制

OpenClaw 会缓存相似问题的结果：

```json
{
  "model": {
    "cache": {
      "enabled": true,
      "ttl": 86400
    }
  }
}
```

### 流式响应

减少等待时间，提升体验：

```json
{
  "model": {
    "stream": true
  }
}
```

## 监控和调试

### 查看模型使用情况

```bash
openclaw model stats
```

### 切换模型

```bash
# 临时切换（当前会话）
openclaw model set bailian/glm-3.5-flash

# 永久切换
openclaw config set model.default bailian/glm-3.5-flash
```

### 测试模型

```bash
# 测试模型响应
openclaw model test "Hello, world!"
```

## 最佳实践

1. **按需选择** - 根据任务复杂度选择合适的模型
2. **设置备用** - 配置多个备用模型保证高可用
3. **监控成本** - 定期检查 API 费用
4. **缓存优化** - 启用缓存减少重复请求
5. **本地部署** - 敏感数据使用本地模型

## 下一步

了解多模型支持后，可以：

- 学习 [自动化任务](./automation.md)
- 查看 [应用案例](../examples/index.md)
- 阅读 [源码解析](../source-code/structure.md)