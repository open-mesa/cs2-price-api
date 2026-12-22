# 使用 API

> https://cs2.sh/zh-cn/docs/using-the-api

cs2.sh 每个端点的工作方式：API 密钥认证、market_hash_name 饰品命名、Doppler 与 Case Hardened 变体、货币、分页、错误和限制。

本页介绍 cs2.sh API 各端点共享的约定，包括认证、请求类型、饰品、变体、响应对象、时间戳、缺失数据、部分成功、货币、分页、错误和限制。

- 想在指引下发起第一个请求，请从[快速开始](quickstart.md)开始。
- 关于市场字段、刷新频率和历史覆盖范围，见[数据覆盖范围](data-coverage.md)。
- 各端点页面记录了各自精确的参数和响应字段。

## 认证

公开 API 基础 URL 为 `https://api.cs2.sh`。

所有 `/v1` 端点都需要 Bearer API 密钥。每个请求都应发送 `Accept-Encoding: gzip`，每个 POST 请求都应发送 `Content-Type: application/json`：

| 请求头 | 值 | 随以下请求发送 |
| --- | --- | --- |
| `Authorization` | `Bearer YOUR_API_KEY` | 所有 `/v1` 端点 |
| `Accept-Encoding` | `gzip` | 所有端点 |
| `Content-Type` | `application/json` | POST 端点 |

发送 `Accept-Encoding: gzip` 后，响应会经过 gzip 压缩，完整的 `GET /v1/prices/latest` 快照从约 66 MB 减少到约 5 MB。部分错误响应也会被压缩。大多数 HTTP 客户端会自动解压这两种响应。

在仪表盘中轮换 API 密钥会生成一个新密钥，并在约 10 秒内使旧密钥失效。在此之前，旧密钥仍可使用，而新密钥会返回 `401`。

免费的[演示密钥](pricing.md#演示密钥)以同样的方式认证。它在 24 小时后过期，并且在请求次数、饰品数量和历史范围上有自己的限制。

## GET 与 POST 请求

cs2.sh 使用两种主要的请求模式：

- GET 快照：获取某个端点完整的当前数据集。
- POST 查询：请求最多 100 件指定饰品的数据，并附带日期、来源或间隔等端点特定参数。

例如，下面的请求获取完整的当前价格快照：

```http
GET /v1/prices/latest
```

下面的请求获取两件指定饰品的当前价格：

```http
POST /v1/prices/latest
Content-Type: application/json

{
  "items": [
    "USP-S | Printstream (Factory New)",
    "AK-47 | Redline (Field-Tested)"
  ]
}
```

GET 快照可能很大，但很有用，因为你可以保存一次响应，之后在本地进行查询。当你需要针对一组已知饰品获得有界响应时，POST 请求更合适。历史端点也使用 POST 请求来限制响应大小。

[实时](live-overview.md)请求和[单笔成交](individual-sales.md)请求同样是 POST 请求。每个请求读取一个市场上的一件饰品、一个挂单、一个卖家或一次搜索，并返回[分页](#分页)结果：

```http
POST /v1/live/csfloat/listings
Content-Type: application/json

{
  "market_hash_name": "AK-47 | Redline (Field-Tested)"
}
```

## 饰品

POST 端点使用 `market_hash_name` 标识饰品：

```json
{
  "items": [
    "USP-S | Printstream (Factory New)"
  ]
}
```

[GET /v1/schema](schema.md) 按所有端点所接受的同一 `market_hash_name` 返回每一件受支持的饰品。它还包含饰品元数据、市场 id、图片、外观、磨损区间和变体。

带有 `items` 列表的 POST 端点在一次请求中最多接受 100 件饰品，[演示密钥](pricing.md#饰品数量与历史范围)最多 10 件。实时请求和单笔成交请求接受一个 `market_hash_name`。

## 变体

带有受支持的 Doppler、Gamma Doppler 或 Case Hardened 变体的饰品可以包含 `variants` 对象。

```json
{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "buff": {
    "ask": 918.65,
    "bid": 863.2
  },
  "variants": {
    "Ruby": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "name": "★ Karambit | Doppler (Factory New) | Ruby",
      "display_name": "Ruby",
      "version": "ruby",
      "buff": {
        "ask": 5977.67,
        "bid": 5170.22
      },
      "csfloat": {
        "ask": 5976.91,
        "bid": 5150
      }
    }
  }
}
```

在变体对象上：

| 字段 | 含义 |
| --- | --- |
| `market_hash_name` | 基础饰品的 market hash name。 |
| `name` | 完整的 cs2.sh 变体名称。 |
| `display_name` | 面向人类的变体标签。 |
| `version` | 稳定的变体代码。 |

实时请求和单笔成交请求把变体的完整名称作为 `market_hash_name`，例如 `★ Karambit | Doppler (Factory New) | Ruby`。各市场支持的变体不同。

### 版本代码

变体饰品支持的 `version` 代码：

| version 代码 | 变体系列 | 显示标签 |
| --- | --- | --- |
| `p1` | Doppler / Gamma Doppler | Phase 1 |
| `p2` | Doppler / Gamma Doppler | Phase 2 |
| `p3` | Doppler / Gamma Doppler | Phase 3 |
| `p4` | Doppler / Gamma Doppler | Phase 4 |
| `ruby` | Doppler | Ruby |
| `sapphire` | Doppler | Sapphire |
| `blackpearl` | Doppler | Black Pearl |
| `emerald` | Gamma Doppler | Emerald |
| `t1` | Case Hardened | Tier 1 |
| `t2` | Case Hardened | Tier 2 |
| `t3` | Case Hardened | Tier 3 |
| `t4` | Case Hardened | Tier 4 |
| `singleblue` | Case Hardened | Blue Gem |

变体的可用性取决于市场和端点。变体支持情况见[数据覆盖范围](data-coverage.md)，每件饰品所附带的变体见 [GET /v1/schema](schema.md)。

## 响应

大多数饰品端点返回一个以 `market_hash_name` 为键的 `items` 对象。

```json
{
  "response_time": "2026-07-26T18:54:04.041Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "buff": {
        "updated_at": "2026-07-26T18:50:53Z",
        "collected_at": "2026-07-26T18:53:10.67Z",
        "ask": 109.72,
        "ask_volume": 463,
        "bid": 106.17,
        "bid_volume": 41
      }
    }
  }
}
```

常见的顶层字段包括：

| 字段 | 含义 |
| --- | --- |
| `response_time` | API 生成响应的时间。在 `/latest` 端点上，它是 cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | 响应中所有价格的货币。除非请求了其他[货币](#货币)，否则为 `USD`。 |
| `items` | 饰品名称到返回数据的映射。 |
| `errors` | POST 端点中与成功饰品一起返回的逐饰品失败。 |

当前价格饰品对每个市场包含一个对象。历史端点使用相同的 `items` 映射，时间序列数据嵌套在每件饰品之内。

[实时](objects.md#liveresponse)响应和[单笔成交](objects.md#salesresponse)响应没有 `items` 映射，在可能还有更多结果时带有 [`page`](#分页) 对象。

完整的响应 schema 见 [API 对象](objects.md)。

## 时间戳

当前市场价格对象可以包含三个不同的时间戳：

| 字段 | 含义 |
| --- | --- |
| `response_time` | cs2.sh 构建该响应所依据的价格快照的时间。 |
| `updated_at` | 市场最后一次更新价格的时间。 |
| `collected_at` | cs2.sh 采集它的时间。 |

`response_time` 并不表示某个市场价格的采集时间。该市场对象内部的时间戳取自其 `ask` 和 `bid` 中较新的一个，因此另一个可能更旧。

刷新频率是近似值，并因市场而异。各端点和来源的预期刷新频率见[数据覆盖范围](data-coverage.md)。

## 历史响应分桶

`prices/history` 和 `market/buff/history` 返回固定的、UTC 对齐的 OHLC 分桶。分桶内的每个市场对象都包含以下观测字段：

| 字段 | 含义 |
| --- | --- |
| `bucket` | UTC 对齐区间的开始时间。 |
| `open_time` | 分桶内第一次观测的时间。 |
| `close_time` | 分桶内最后一次观测的时间。 |
| `sample_count` | 该分桶所代表的底层观测数量。 |

`ask_volume` 和 `bid_volume` 是分桶内最后观测到的值。

并非每个历史端点都返回 OHLC。`market/csfloat/history` 和 `market/steam/history` 返回采样的订单簿历史，每个 `/v1/archive/` 端点的页面说明了它自己的分桶。[OHLC 分桶](prices-overview.md#ohlc-分桶)解释了这些分桶是如何构建的。

## 缺失数据

缺失的价格不等于价格为零。

在当前价格的基础饰品上，市场对象可能存在，但不可用字段被设为 `null`：

```json
{
  "skinport": {
    "updated_at": null,
    "collected_at": null,
    "ask": null,
    "ask_volume": null
  }
}
```

变体和历史响应对象可能是稀疏的。当某个市场对该变体或区间没有数据时，该市场对象可能不存在。

某些历史端点在所请求范围内不存在数据时，会省略有效的饰品。相关端点页面记录了其精确的空数据行为。

## 部分成功

POST 端点会独立校验请求的饰品。一次请求可以在同一个 `200` 响应中返回成功的饰品和逐饰品错误。

```json
{
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)"
    }
  },
  "errors": [
    {
      "item": "Invalid Item Name",
      "code": "unknown_item",
      "message": "item not found in item schema"
    }
  ]
}
```

`errors` 中的条目仅适用于所请求的那件饰品。它不会使成功返回的饰品失效。

### 饰品错误码

| 代码 | 含义 |
| --- | --- |
| `unknown_item` | 请求的名称与任何已知饰品都不匹配。 |
| `invalid_format` | 提交的饰品值无效。 |
| `not_in_cache` | 饰品有效，但在相关的当前数据集中不可用。 |
| `not_in_archive` | 饰品有效，但在所请求的 `/v1/archive/` 端点上没有数据。 |
| `unsupported_source` | 该饰品在所请求的市场上没有对应标识。 |
| `unsupported_variant` | 该数据集不支持所请求的变体。 |

相关端点页面记录了它可能返回哪些饰品错误码。完整对象见 [ItemError](objects.md#itemerror)。

饰品错误与请求级错误不同。实时请求和单笔成交请求没有 `items` 列表，也没有部分成功。每个请求要么成功，要么返回一个[请求错误](#请求错误)。

## 货币

价格默认为 USD。如需以其他货币返回，请在 POST 请求体中设置 `currency`：

```json
{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "currency": "CNY"
}
```

GET 最新端点以查询参数的形式接受相同的值：

```http
GET /v1/prices/latest?currency=CNY
```

支持的货币为 `USD`、`EUR`、`GBP`、`CNY`、`JPY`、`CAD`、`AUD`、`CHF`、`NZD` 和 `SGD`。响应中的所有价格都会被换算，响应的 `currency` 字段显示所用货币。换算后的价格最多可有六位小数。

| 数据 | 所用汇率 |
| --- | --- |
| 最新价格 | 当前汇率，即 [GET /v1/fx](fx.md) 返回的汇率。 |
| 历史价格 | 每次观测所在 UTC 日的汇率。 |

Youpin、BUFF 和 C5Game 的价格从市场自身的 CNY 价格换算，因此 `CNY` 返回的就是该价格本身。`prices/history` 例外，它始终从 USD 换算。

Steam 的价格也按这些汇率换算。Steam 自己按另一套汇率换算，见 [GET /v1/fx/steam](fx-steam.md)。

`400 validation_error` 表示不支持该货币，或所请求的某个历史日期没有可用汇率。`503 service_unavailable` 表示汇率暂时不可用。

单笔成交接受同样的 `currency` 请求体字段。实时请求没有 `currency` 选项，返回的价格使用[市场自身的货币](live-overview.md#货币)。

## 分页

实时响应和单笔成交响应是分页的，每个操作有固定的每页行数，请求无法更改。每个分页响应都带有 `page` 对象：

| 字段 | 含义 |
| --- | --- |
| `page_size` | 该操作固定的每页行数。一页中的数据行可以更少。 |
| `has_next` | 是否还有下一页。 |
| `next_cursor` | 下一页的 cursor，最后一页为 `null`。 |
| `cursor_expires_at` | cursor 失效的时间，最后一页为 `null`。 |
| `total_count` | 已知时为结果总数，否则为 `null`。 |
| `total_exact` | `total_count` 是否精确。为 `false` 时，请以 `has_next` 为准，而不是 `total_count`。 |

要获取下一页，请把 `next_cursor` 作为 `cursor` 发回同一个路径，并作为请求体中唯一的字段：

```json
{
  "cursor": "<page.next_cursor>"
}
```

cursor 携带了完整的原始请求，包括饰品、筛选条件、排序和货币。请持续请求下一页，直到 `next_cursor` 为 `null`。

cursor 的有效期取决于端点：

| 端点 | cursor 有效期 |
| --- | --- |
| 实时 | 自第一次请求起 15 分钟 |
| 单笔成交 | 自第一次请求起 24 小时 |

同一请求的每一页都返回相同的 `cursor_expires_at`，因为请求更多页并不会延长它。过期的 cursor 返回 `400`，`details.code` 为 `cursor_expired`，实时 cursor 偶尔会在 `cursor_expires_at` 之前过期。发送到其他路径的 cursor 返回 `cursor_mismatch`，与其他字段一起发送的 cursor 返回 `conflicting_fields`。

遇到以上任何一种情况，都请重新发送原始请求，因此在拿到最后一页之前请保留它的请求体。每页行数以及不分页的实时操作见[实时](live-overview.md#分页)和[单笔成交](individual-sales.md#分页)页面。

## 请求错误

请求级错误使用共享的 JSON 对象：

```json
{
  "error": "validation_error",
  "message": "max 100 items per request",
  "request_id": "f363fbdb-3555-4b59-bfbf-c95f33a36e55",
  "details": {
    "field": "items",
    "got": 101,
    "max": 100
  }
}
```

`request_id` 标识失败的请求，联系支持时应一并提供。

部分错误还包含 `details` 对象。每个实时错误都有 `details.code`，`401` 除外。单笔成交错误只在与请求体有关的 `400` 上带有 `details.code`。请根据 `details` 而不是 `message` 来分支处理，`message` 是写给人看的，可能会变化：

| 字段 | 含义 |
| --- | --- |
| `details.code` | 确切的原因，例如 `missing_field`、`unsupported_field`、`unknown_item`、`cursor_expired` 或 `live_rate_limit`。 |
| `details.field` | 错误所涉及的请求字段。 |
| `details.allowed_values`、`required_fields`、`required_values`、`conflicts` | 该字段接受什么、缺少什么，或哪些字段相互冲突。适用时出现。 |
| `details.retry_after_seconds` | 重试前需要等待的秒数，出现在可重试的实时错误上。 |
| 其他字段 | 出错的限制或值，例如上例中的 `max` 和 `got`。不同错误的字段不同。 |

| 状态码 | 含义 |
| --- | --- |
| `400` | 请求参数缺失或无效、JSON 格式错误，或请求过大。 |
| `401` | API 密钥缺失、格式错误、无效或已过期。 |
| `403` | 请求的端点不包含在你的套餐中，或者演示密钥已用完全部请求次数或实时请求次数，此时 `details.code` 为 `demo_exhausted` 或 `live_demo_exhausted`。 |
| `404` | 未知路径，或所请求的饰品在相关数据集中均无数据。在实时请求上，表示该挂单、卖家或饰品在市场上不存在。使用 Developer 密钥时，套餐范围之外的路径会改为返回 `403`，即使该路径不存在。 |
| `405` | 该端点不支持所请求的 HTTP 方法。使用 Developer 密钥时，套餐范围之外的方法会改为返回 `403`。 |
| `429` | 请求超出了每秒限制或某项实时每分钟限额。 |
| `500` | 内部服务器错误。 |
| `502` | 仅实时请求。市场拒绝了请求、超时或没有返回可用的内容，`details.reason` 会说明是哪一种。 |
| `503` | 服务、数据库或所请求的快照暂时不可用。 |
| `504` | 请求或数据库查询超时。 |

请先修正 `400`、`401`、`403`、`404` 和 `405` 错误再重试。对 `429` 和临时性的 `5xx` 错误，请以有界延迟重试。

如果重试失败，请在每次新的尝试前加大延迟，并加入抖动。

实时请求的 `429` 会设置 `details.retry_after_seconds`。当该操作的每分钟限额用完时，它的 `details.code` 为 `live_rate_limit`；当你对该操作同时进行中的请求过多时，为 `live_concurrency_limit`。遇到 `live_concurrency_limit` 时，请等待其中一个请求完成。

各端点页面记录了该端点特有的其他错误行为。所有实时错误见[错误与重试](live-overview.md#错误与重试)，演示密钥特有的所有错误见[演示密钥错误](pricing.md#演示密钥错误)。

## 限制

| 限制 | 值 |
| --- | --- |
| 请求 | 每个用户每秒 10 个请求 |
| 实时请求 | 每个操作的[每分钟限额](pricing.md#实时限额) |
| 每个 POST 请求的饰品数 | 100，演示密钥为 10 |
| 请求体 | 1 MiB，实时请求为 96 KiB，单笔成交为 16 KiB |

任何套餐都没有请求配额。实时请求不计入每秒 10 次的请求限制，每个实时操作改为使用自己的每分钟限额。

[演示密钥](pricing.md#演示密钥)有 200 次请求（100 次常规端点请求；100 次实时请求），每次请求最多 10 个饰品，并且只能读取最近 30 天的历史。

历史端点还有按间隔划分的最大请求范围。这些记录在[数据覆盖范围](data-coverage.md)和相关端点页面中。

完整的 GET 快照可能很大。当你需要反复访问同一个当前数据集时，请缓存它们，并对更小的、针对指定饰品的请求使用 POST 端点。

## OpenAPI

完整的 OpenAPI 3.1 规范可在 [cs2.sh/openapi.zh-CN.yaml](https://cs2.sh/openapi.zh-CN.yaml) 获取。

它包含端点参考所使用的请求参数、响应 schema、枚举和示例。[GET /v1/live/capabilities](live-capabilities.md) 返回每个实时操作精确的 JSON schema。
