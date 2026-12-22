# 快速开始

> https://cs2.sh/zh-cn/docs/quickstart

获取免费的 cs2.sh 演示密钥，并把本页交给你的 AI 编程智能体来接入 CS2 价格 API：文档、OpenAPI 规范、SDK 和文档 MCP 服务器。

获取 API 密钥，然后把本页交给 Claude Code 或 Codex 等 AI 编程智能体，让它接入 cs2.sh。

## 获取 API 密钥

要获得免费的 24 小时[演示密钥](pricing.md#演示密钥)，请先注册，然后在 cs2.sh 的 [Discord](https://discord.gg/5AJemzwBtq) 中开启 demo key 工单，并输入你的[仪表盘](https://cs2.sh/zh-cn/dashboard)上的账户 ID。演示密钥有 200 次请求（100 次常规端点请求；100 次实时请求），每次请求最多 10 个饰品，并且只能读取最近 30 天的历史。

## 让你的智能体接入

把下面这句话粘贴给你的智能体：

```text
阅读 https://cs2.sh/zh-cn/docs/quickstart.md 并接入 cs2.sh。
```

然后告诉它你想构建什么。

## API 与文档

| 资源 | 内容 |
| --- | --- |
| [`llms.txt`](https://cs2.sh/zh-cn/llms.txt) | 所有文档页面的索引，附带 Markdown 链接。 |
| [`llms-full.txt`](https://cs2.sh/zh-cn/llms-full.txt) | 汇集所有文档页面的单个 Markdown 文件，包括示例和 API 对象。 |
| [`openapi.zh-CN.yaml`](https://cs2.sh/openapi.zh-CN.yaml) | OpenAPI 3.1 规范。 |
| 任意文档 URL 加上 `.md` | 该页面的 Markdown 版本，例如 [data-coverage.md](data-coverage.md)。 |
| [`agent-card.json`](https://cs2.sh/.well-known/agent-card.json) | 基础 URL、认证方式、速率限制，以及每个 `/v1` 端点和可以调用它的套餐。 |
| [`GET /v1/live/capabilities`](live-capabilities.md) | 每个实时请求和响应的 JSON Schema，以及每个操作的筛选条件、排序字段和示例请求体。 |

## SDK

cs2.sh 提供 Python、TypeScript 和 Go 的 SDK。源码和示例在 GitHub 上的 [open-mesa/cs2sh-sdks](https://github.com/open-mesa/cs2sh-sdks)。

| 语言 | 软件包 | 安装 |
| --- | --- | --- |
| Python | [PyPI](https://pypi.org/project/cs2sh/) | `pip install cs2sh` |
| TypeScript | [npm](https://www.npmjs.com/package/@cs2sh/client) | `npm install @cs2sh/client` |
| Go | [pkg.go.dev](https://pkg.go.dev/github.com/open-mesa/cs2sh-sdks/go) | `go get github.com/open-mesa/cs2sh-sdks/go` |

每个 SDK 都从 `CS2SH_API_KEY` 环境变量读取你的密钥。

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

## 给智能体的指示

- 向 `https://api.cs2.sh` 发送请求，并带上 `Authorization: Bearer <key>` 和 `Accept-Encoding: gzip`。
- 把密钥保存在服务器上。不要把它放进浏览器或客户端代码。
- 先调用 [`GET /v1/account`](account.md)。它返回密钥的套餐、限额以及可以调用的端点。
- 使用[演示密钥](pricing.md#演示密钥)时，`plan` 为 `DEMO`。让任务在 `demo.remaining` 次请求内完成，每次最多 10 个饰品，`start` 不早于 `demo.earliest_start`。`GET /v1/account` 不占用请求次数，因此需要时可以随时再次查看。
- 在 [llms.txt](https://cs2.sh/zh-cn/llms.txt) 中找到任务需要的端点。
- 根据 `GET /v1/live/capabilities?market=<market>&operation=<operation>` 构建每个实时请求的请求体。
- 按状态码处理错误：
  - `400`：`message` 和 `details` 会说明需要修正什么。
  - `401`：密钥缺失、格式错误、无效或已过期。
  - `403` 且 `error` 为 `forbidden`：套餐不包含该端点。
  - `403` 且 `details.code` 为 `demo_exhausted` 或 `live_demo_exhausted`：演示密钥已用完全部请求次数或实时请求次数。
  - 实时端点返回的 `429`：等待 `details.retry_after_seconds` 后重试。
  - 其他任何 `429`：以有上限的延迟重试。
