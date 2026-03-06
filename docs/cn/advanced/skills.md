# 技能系统

## 技能的本质

技能是 OpenClaw 的可扩展功能模块，类似于软件的插件。每个技能都是一个包含配置和文档的独立单元。

## 技能结构

```
skill-name/
├── SKILL.md          # 技能主文件（必需）
├── scripts/          # 辅助脚本（可选）
│   ├── install.sh    # 安装脚本
│   └── uninstall.sh  # 卸载脚本
├── templates/        # 模板文件（可选）
└── assets/           # 资源文件（可选）
```

## SKILL.md 格式

```markdown
---
name: my-skill
description: 简短描述技能功能
version: 1.0.0
---

# 技能名称

详细描述技能的功能、使用方法和注意事项。
```

## 内置技能

OpenClaw 自带以下技能：

- **clawhub** - 技能市场管理
- **coding-agent** - 编程任务代理
- **github** - GitHub 操作
- **weather** - 天气查询
- **healthcheck** - 安全审计
- **skill-creator** - 技能开发

## 技能生命周期

### 1. 技能发现

OpenClaw 在启动时扫描以下路径：

```bash
/usr/local/lib/node_modules/openclaw/skills/
~/.openclaw/skills/
```

### 2. 技能加载

读取 SKILL.md，解析元数据，注册技能。

### 3. 技能匹配

根据用户请求和技能描述，选择最合适的技能。

### 4. 技能激活

当需要使用技能时，激活并加载相关配置。

## 开发自定义技能

### 步骤 1：创建技能目录

```bash
mkdir ~/.openclaw/skills/my-skill
cd ~/.openclaw/skills/my-skill
```

### 步骤 2：编写 SKILL.md

```markdown
---
name: my-skill
description: 我的第一个技能
version: 1.0.0
---

# My Skill

这个技能做什么以及如何使用。
```

### 步骤 3：添加功能

根据需求添加脚本、模板或其他文件。

### 步骤 4：测试

重启 OpenClaw 并测试技能是否正常加载。

## 技能开发最佳实践

1. **命名规范** - 使用 kebab-case 命名技能
2. **清晰的描述** - 让技能易于被匹配
3. **错误处理** - 处理边界情况和错误
4. **文档完善** - 提供详细的使用说明
5. **测试覆盖** - 编写测试用例

## 技能市场

使用 ClawHub 安装和管理技能：

```bash
# 搜索技能
clawhub search <keyword>

# 安装技能
clawhub install <skill-name>

# 更新技能
clawhub update <skill-name>

# 卸载技能
clawhub uninstall <skill-name>

# 列出已安装技能
clawhub list
```

## 高级技巧

### 技能依赖

一个技能可以依赖其他技能：

```markdown
---
name: advanced-skill
description: 需要基础技能的进阶技能
dependencies:
  - base-skill
---
```

### 技能配置

在配置文件中为技能设置参数：

```json
{
  "skills": {
    "my-skill": {
      "enabled": true,
      "config": {
        "apiKey": "xxx",
        "timeout": 5000
      }
    }
  }
}
```

### 技能组合

多个技能可以协同工作，通过 Agent 的推理能力自动选择和组合。

## 下一步

了解技能系统后，可以：

- 学习 [消息网关](./gateways.md)
- 探索 [多模型支持](./models.md)
- 查看 [应用案例](../examples/index.md)