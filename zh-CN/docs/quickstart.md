# 快速开始

> https://cs2.sh/zh-cn/docs/quickstart

获取免费的 cs2.sh 演示密钥，用 curl、Python 或 TypeScript 发送第一个 CS2 价格请求，然后把文档和 MCP 服务器交给 AI 编程智能体。

用 curl、Python 或 TypeScript 发送你的第一个 cs2.sh 请求，然后把 Claude Code 或 Codex 等 AI 编程智能体连接到这些文档。

## 获取 API 密钥

注册并在你的[仪表盘](https://cs2.sh/zh-cn/dashboard)上点击获取演示密钥，获得免费的 24 小时[演示密钥](pricing.md#演示密钥)，它可以调用所有端点，总共有 100 次请求。订阅[套餐](pricing.md)后，你会在同一个仪表盘上获得正式密钥。

把密钥放进 `CS2SH_API_KEY` 环境变量，下面的示例和各个 SDK 都从这里读取它：

```bash
export CS2SH_API_KEY="<your key>"
```

## 发送请求

这个请求返回一件饰品在每个市场上的最新价格。每个套餐和演示密钥都可以发送它。

curl：

```bash
curl https://api.cs2.sh/v1/prices/latest \
  -H "Authorization: Bearer $CS2SH_API_KEY" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{"items": ["AK-47 | Redline (Field-Tested)"]}'
```

Python，使用 `cs2sh` SDK：

```bash
pip install cs2sh
```

```python
from cs2sh import Client

with Client() as client:
    resp = client.prices.latest(["AK-47 | Redline (Field-Tested)"])
    item = resp.items["AK-47 | Redline (Field-Tested)"]
    print(item.buff.ask, item.csfloat.ask)
```

TypeScript，使用 `@cs2sh/client` SDK：

```bash
npm install @cs2sh/client
```

```ts
import { Client } from "@cs2sh/client";

const client = new Client();
const resp = await client.prices.latest({ items: ["AK-47 | Redline (Field-Tested)"] });
const item = resp.items["AK-47 | Redline (Field-Tested)"];
console.log(item.buff?.ask, item.csfloat?.ask);
```

响应如下，只保留了八个来源中的两个：

```json
{
  "response_time": "2026-12-18T02:12:37.553642858Z",
  "currency": "USD",
  "items": {
    "AK-47 | Redline (Field-Tested)": {
      "market_hash_name": "AK-47 | Redline (Field-Tested)",
      "buff": {
        "updated_at": "2026-12-18T02:10:27Z",
        "collected_at": "2026-12-18T02:12:07.285Z",
        "ask": 22.93,
        "ask_volume": 8631,
        "bid": 21.76,
        "bid_volume": 167
      },
      "csfloat": {
        "updated_at": "2026-12-18T02:11:56.009Z",
        "collected_at": "2026-12-18T02:12:02.933Z",
        "ask": 21.7,
        "ask_volume": 3710,
        "bid": 21.4
      }
    }
  }
}
```

`ask` 是该市场的最低挂单价，`bid` 是最高求购价，单位为 USD。饰品名称、变体、货币和错误在每个端点上的用法都相同，见[使用 API](using-the-api.md)。每个市场的字段和刷新频率见[数据覆盖](data-coverage.md)。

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
