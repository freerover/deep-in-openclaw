# 环境搭建

## 系统要求

- **操作系统**：macOS、Linux 或 Windows（推荐 WSL2）
- **Node.js**：v18 或更高版本
- **包管理器**：npm 或 pnpm
- **Git**：用于克隆仓库

## 安装步骤

### 1. 安装 Node.js

```bash
# 检查 Node.js 版本
node --version

# 如果未安装或版本过低，访问 https://nodejs.org 下载安装
```

### 2. 克隆 OpenClaw 仓库

```bash
# 克隆官方仓库
git clone https://github.com/openclaw/openclaw.git
cd openclaw

# 或通过 npm 全局安装
npm install -g openclaw
```

### 3. 初始化配置

```bash
# 初始化 OpenClaw
openclaw init

# 启动 OpenClaw
openclaw start
```

### 4. 配置 LLM API

OpenClaw 需要配置至少一个 LLM 提供商的 API：

```bash
# 配置默认模型
openclaw config set model.default bailian/glm-4

# 配置 API Key
openclaw config set providers.bailian.apiKey YOUR_API_KEY
```

## 验证安装

运行以下命令验证安装是否成功：

```bash
# 查看状态
openclaw status

# 测试对话
openclaw chat "Hello, OpenClaw!"
```

## 常见问题

### Node.js 版本过低

使用 [nvm](https://github.com/nvm-sh/nvm) 安装和管理 Node.js 版本：

```bash
nvm install 20
nvm use 20
```

### 权限问题

在某些系统上可能需要使用 sudo：

```bash
sudo npm install -g openclaw
```

## 下一步

环境搭建完成后，继续阅读 [基础配置](./configuration.md) 章节。