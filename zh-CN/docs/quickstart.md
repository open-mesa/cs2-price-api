# 快速开始

> https://cs2.sh/zh-cn/docs/quickstart

用 AI 编程智能体基于 cs2.sh 进行开发：获取 API 密钥，用一行文字把文档交给智能体，然后开始构建。

用 Claude Code 或 Codex 等 AI 编程智能体基于 cs2.sh 进行开发。

## 获取 API 密钥

订阅一个[套餐](pricing.md)，然后从[仪表盘](https://cs2.sh/zh-cn/dashboard)复制你的密钥。如果想先试用 API，请注册并在你的[仪表盘](https://cs2.sh/zh-cn/dashboard)上点击获取演示密钥，获得免费的 24 小时 Developer 密钥。

## SDK

cs2.sh 提供 Python、TypeScript 和 Go 的 SDK。源码和示例在 GitHub 上的 [open-mesa/cs2sh-sdks](https://github.com/open-mesa/cs2sh-sdks)。

| 语言 | 安装 |
| --- | --- |
| Python | `pip install cs2sh` |
| TypeScript | `npm install @cs2sh/client` |
| Go | `go get github.com/open-mesa/cs2sh-sdks/go` |

每个 SDK 都从 `CS2SH_API_KEY` 环境变量读取你的密钥。

## 把文档交给你的智能体

把下面这句话粘贴给你的智能体：

```text
阅读 https://cs2.sh/zh-cn/docs/quickstart.md 并使用 cs2.sh API。
```

然后告诉它你想构建什么。

## 连接文档 MCP 服务器

位于 `https://cs2.sh/mcp` 的文档 MCP 服务器让你的智能体可以搜索和阅读这些文档。它不需要 API 密钥。

Claude Code：

```bash
claude mcp add --transport http cs2sh-docs https://cs2.sh/mcp
```

Codex：

```bash
codex mcp add cs2sh-docs --url https://cs2.sh/mcp
```

## 面向智能体的文档

| 资源 | 内容 |
| --- | --- |
| [`llms.txt`](https://cs2.sh/zh-cn/llms.txt) | 所有文档页面的索引，附带 Markdown 链接。 |
| [`llms-full.txt`](https://cs2.sh/zh-cn/llms-full.txt) | 汇集所有文档页面的单个 Markdown 文件，包括示例和 API 对象。 |
| [`openapi.zh-CN.yaml`](https://cs2.sh/openapi.zh-CN.yaml) | OpenAPI 3.1 规范。 |
| 任意文档 URL 加上 `.md` | 该页面的 Markdown 版本，例如 [data-coverage.md](data-coverage.md)。 |
| [`agent-card.json`](https://cs2.sh/.well-known/agent-card.json) | 基础 URL、认证方式、速率限制，以及每个 `/v1` 端点和可以调用它的套餐。 |
| [`GET /v1/live/capabilities`](live-capabilities.md) | 每个实时请求和响应的 JSON Schema，以及每个操作的筛选条件、排序字段和示例请求体。 |

## 给智能体的指示

- 向 `https://api.cs2.sh` 发送请求，并带上 `Authorization: Bearer <key>` 和 `Accept-Encoding: gzip`。
- 把密钥保存在服务器上。不要把它放进浏览器或客户端代码。
- 先调用 [`GET /v1/account`](account.md)。它返回密钥的套餐、限额以及可以调用的端点。
- 在 [llms.txt](https://cs2.sh/zh-cn/llms.txt) 中找到任务需要的端点。
- 根据 `GET /v1/live/capabilities?market=<market>&operation=<operation>` 构建每个实时请求的请求体。
- 按状态码处理错误：
  - `400`：`message` 和 `details` 会说明需要修正什么。
  - `401`：密钥缺失、格式错误、无效或已过期。
  - `403` 且 `error` 为 `forbidden`：套餐不包含该端点。
  - 实时端点返回的 `429`：等待 `details.retry_after_seconds` 后重试。
  - 其他任何 `429`：以有上限的延迟重试。
