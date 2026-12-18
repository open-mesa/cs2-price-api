# POST /v1/prices/history

> https://cs2.sh/zh-cn/docs/prices-history

Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上每件 CS2 饰品的 OHLC 价格历史，频率为 5m-1d，数据始于 2025 年 12 月 24 日。

返回高频 OHLC（开盘价、最高价、最低价、收盘价）价格历史。它是 cs2.sh 的主要历史端点。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求最多接受 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据持续更新。历史始于 2025 年 12 月 24 日。间隔为 `5m`（单次请求最多 14 天）、`30m`（90 天）、`1h`（365 天）和 `1d`（不限）。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

它的 [OHLC 分桶](prices-overview.md#ohlc-分桶)由与[最新价格](prices-latest.md)相同的数据构建。更早的价格请使用 [POST /v1/archive/history](archive-history.md)。

变体饰品在响应中包含 `variants` 对象。

## 支持的间隔

| 间隔 | 最大范围 |
| --- | --- |
| `5m` | 14 天 |
| `30m` | 90 天 |
| `1h` | 365 天 |
| `1d` | 不限 |

## 支持的来源

| 来源 | 字段 |
| --- | --- |
| `youpin` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `buff` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csfloat` | `ask`, `bid`, `ask_volume` |
| `steam` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `skinport` | `ask`, `ask_volume` |
| `c5game` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csmoney` | `ask`, `bid`, `ask_volume` |
| `csmoney_trade` | `ask`, `bid`, `ask_volume` |

在 CS.MONEY P2P Market `csmoney` 上，`bid` 是 CS.MONEY 的 [Instant Sell 价格](prices-overview.md#askbid-与数量)（即 CS.MONEY 以现金收购该饰品的价格）。在 `csmoney_trade` 上，`bid` 是以旧换新价值。

CSFloat 的 `bid` 历史始于 2026 年 7 月 17 日。更早的 CSFloat 分桶中，bid 字段为 `null`。

默认返回全部来源。

`bucket` 是 UTC 间隔边界。`open_time` 和 `close_time` 是分桶内实际第一次和最后一次观测时间；见[使用 API](using-the-api.md#历史响应分桶)。

## 请求

`POST https://api.cs2.sh/v1/prices/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/prices/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2026-11-26",
  "end": "2026-11-29",
  "sources": [
    "buff",
    "csfloat"
  ],
  "interval": "1h",
  "currency": "USD"
}'
```

**Python**

```python
import requests

headers = {
    "Authorization": "Bearer <<YOUR_API_KEY>>",
    "Accept-Encoding": "gzip",
    "Content-Type": "application/json",
}

payload = {
    "items": ["USP-S | Printstream (Factory New)"],
    "start": "2026-11-26",
    "end": "2026-11-29",
    "sources": ["buff", "csfloat"],
    "interval": "1h",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/prices/history",
    headers=headers,
    json=payload,
)

response.raise_for_status()
data = response.json()
```

**Node**

```javascript
const headers = {
  "Authorization": "Bearer <<YOUR_API_KEY>>",
  "Accept-Encoding": "gzip",
  "Content-Type": "application/json",
};

const response = await fetch("https://api.cs2.sh/v1/prices/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2026-11-26",
    "end": "2026-11-29",
    "sources": [
      "buff",
      "csfloat"
    ],
    "interval": "1h",
    "currency": "USD"
  }),
});

if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();
```

**Go**

```go
package main

import (
    "bytes"
    "compress/gzip"
    "encoding/json"
    "fmt"
    "io"
    "net/http"
)

func main() {
    payload := map[string]any{
        "items": []any{
            "USP-S | Printstream (Factory New)",
        },
        "start": "2026-11-26",
        "end": "2026-11-29",
        "sources": []any{
            "buff",
            "csfloat",
        },
        "interval": "1h",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/prices/history", bytes.NewReader(body))
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer <<YOUR_API_KEY>>")
    req.Header.Set("Accept-Encoding", "gzip")

    resp, err := http.DefaultClient.Do(req)
    if err != nil { panic(err) }
    defer resp.Body.Close()

    var reader io.Reader = resp.Body
    if resp.Header.Get("Content-Encoding") == "gzip" {
        gz, err := gzip.NewReader(resp.Body)
        if err != nil { panic(err) }
        defer gz.Close()
        reader = gz
    }

    if resp.StatusCode < 200 || resp.StatusCode >= 300 {
        body, _ := io.ReadAll(reader)
        panic(fmt.Sprintf("HTTP %d: %s", resp.StatusCode, body))
    }

    var data any
    if err := json.NewDecoder(reader).Decode(&data); err != nil { panic(err) }
    fmt.Printf("%#v\n", data)
}
```

**R**

```r
library(httr2)

payload <- list(
  items = list(
    "USP-S | Printstream (Factory New)"
  ),
  start = "2026-11-26",
  end = "2026-11-29",
  sources = list(
    "buff",
    "csfloat"
  ),
  interval = "1h",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/prices/history") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_body_json(payload) |>
  req_perform()

data <- resp_body_json(resp)
```

## 参数

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `items` | `string[]` | 是 | `market_hash_name` 值列表（最多 100 个）。 |
| `start` | `string` | 否 | 开始日期/时间（YYYY-MM-DD 或 RFC3339），包含。省略时，请求覆盖从 `end` 往前该间隔允许的最大范围，`1d` 则覆盖全部历史。 |
| `end` | `string` | 否 | 结束日期/时间（YYYY-MM-DD 或 RFC3339），不含。默认现在。 |
| `sources` | `string[]` | 否 | 筛选特定来源。默认全部来源。 |
| `interval` | `string` | 否 | 默认值: `5m`. 允许值: `5m`, `30m`, `1h`, `1d`. 分桶间隔。`5m` 最多 14 天，`30m` 最多 90 天，`1h` 最多 365 天；`1d` 不限。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

## 响应

```json
{
  "response_time": "2026-11-30T05:56:14.28425111Z",
  "currency": "USD",
  "start": "2026-11-26T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "interval": "1h",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 72,
      "data": [
        {
          "bucket": "2026-11-26T00:00:00Z",
          "buff": {
            "open_ask": 72.57,
            "high_ask": 72.58,
            "low_ask": 72.57,
            "close_ask": 72.57,
            "ask_volume": 382,
            "open_bid": 65.69,
            "high_bid": 65.99,
            "low_bid": 65.69,
            "close_bid": 65.99,
            "bid_volume": 46,
            "sample_count": 75,
            "open_time": "2026-11-26T00:00:57Z",
            "close_time": "2026-11-26T00:58:52Z"
          },
          "youpin": {
            "open_ask": 68.68,
            "high_ask": 68.68,
            "low_ask": 68.6,
            "close_ask": 68.6,
            "ask_volume": 470,
            "open_bid": 66.73,
            "high_bid": 66.73,
            "low_bid": 66.73,
            "close_bid": 66.73,
            "bid_volume": 50,
            "sample_count": 8,
            "open_time": "2026-11-26T00:07:27.26Z",
            "close_time": "2026-11-26T00:52:26.359Z"
          },
          "csfloat": {
            "open_ask": 73.28,
            "high_ask": 73.28,
            "low_ask": 73,
            "close_ask": 73,
            "ask_volume": 244,
            "open_bid": 62.2,
            "high_bid": 62.2,
            "low_bid": 62.2,
            "close_bid": 62.2,
            "sample_count": 60,
            "open_time": "2026-11-26T00:00:09.238Z",
            "close_time": "2026-11-26T00:53:07.101Z"
          },
          "skinport": {
            "open_ask": 70.58,
            "high_ask": 70.58,
            "low_ask": 70.58,
            "close_ask": 70.58,
            "ask_volume": 42,
            "sample_count": 60,
            "open_time": "2026-11-26T00:00:12.658Z",
            "close_time": "2026-11-26T00:59:12.649Z"
          },
          "steam": {
            "open_ask": 87.13,
            "high_ask": 87.13,
            "low_ask": 87.13,
            "close_ask": 87.13,
            "ask_volume": 70,
            "open_bid": 79.67,
            "high_bid": 79.67,
            "low_bid": 79.67,
            "close_bid": 79.67,
            "bid_volume": 2200,
            "sample_count": 20,
            "open_time": "2026-11-26T00:02:19.833Z",
            "close_time": "2026-11-26T00:57:54.187Z"
          },
          "c5game": {
            "open_ask": 73.17,
            "high_ask": 73.17,
            "low_ask": 73.17,
            "close_ask": 73.17,
            "ask_volume": 172,
            "open_bid": 66.73,
            "high_bid": 66.73,
            "low_bid": 66.73,
            "close_bid": 66.73,
            "bid_volume": 15,
            "sample_count": 12,
            "open_time": "2026-11-26T00:00:06.381Z",
            "close_time": "2026-11-26T00:16:12.213Z"
          }
        }
      ]
    }
  }
}
```

## 响应字段

[HistoryResponse](objects.md#historyresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `5m`, `30m`, `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, HistoryItem>`](objects.md#historyitem) | 是 | `market_hash_name` 到 OHLC 时间序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

## 分桶

| 字段 | 描述 |
| --- | --- |
| `items.<name>.count` | 有数据的分桶数。 |
| `items.<name>.data[]` | OHLC 分桶。 |
| `data[].bucket` | UTC 对齐的间隔边界。 |
| `data[].<source>` | OHLC 值，加上真实观测窗口（`open_time`/`close_time`）和 `sample_count`。 |
| `items.<name>.variants` | 每个变体的相同分桶结构。 |

- 每个历史分桶上都存在 `bucket`。
- 基础饰品的分桶包含全部八个来源的对象。在该分桶中没有数据的来源，其值为 `null`，`sample_count` 为 `0`。
- 在变体分桶中，以及当 `sources` 排除了任何来源时，分桶仅包含在其中有数据的来源。
- `csfloat`、`csmoney` 与 `csmoney_trade` 包含 ask 与 bid OHLC，但没有 `bid_volume`；`skinport` 仅有卖价。
- 在请求区间内没有分桶的有效请求饰品会从 `items` 中省略。

完整结构：[HistoryItem](objects.md#historyitem)、[HistoryBucket](objects.md#historybucket)，以及 [OHLC 来源数据](objects.md#ohlc-来源数据) 下的各来源类型。

### HistoryItem

单个饰品的 OHLC 时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [HistoryBucket[]](objects.md#historybucket) | 是 | 按时间顺序排列的 OHLC 分桶。 |
| `variants` | [`Record<string, HistoryVariant>`](objects.md#historyvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 OHLC 时间序列。按显示名称作为键。 |

### HistoryBucket

单个 OHLC 时间分桶。`bucket` 是间隔边界（UTC 对齐、确定性）；每个按来源对象上的 `open_time`/`close_time` 是其中实际第一次/最后一次观测时间戳。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 时间分桶的开始时间。UTC 对齐到间隔边界（例如 `1h` 分桶的 `2026-01-08T19:00:00Z`）。确定性。 |
| `buff` | [BUFFOHLCSourceData](objects.md#buffohlcsourcedata) | 否 | BUFF 价格的 OHLC 分桶。 |
| `youpin` | [YoupinOHLCSourceData](objects.md#youpinohlcsourcedata) | 否 | Youpin 价格的 OHLC 分桶。 |
| `csfloat` | [CsfloatOHLCSourceData](objects.md#csfloatohlcsourcedata) | 否 | CSFloat ask 与 bid 价格的 OHLC 分桶。 |
| `skinport` | [SkinportOHLCSourceData](objects.md#skinportohlcsourcedata) | 否 | Skinport ask 价格的 OHLC 分桶。 |
| `c5game` | [C5GameOHLCSourceData](objects.md#c5gameohlcsourcedata) | 否 | C5Game ask 和 bid 价格的 OHLC 分桶。 |
| `steam` | [SteamOHLCSourceData](objects.md#steamohlcsourcedata) | 否 | Steam Community Market ask 和 bid 价格的 OHLC 分桶。 |
| `csmoney` | [CsmoneyOHLCSourceData](objects.md#csmoneyohlcsourcedata) | 否 | CS.MONEY Market ask 与 Instant Sell bid 价格的 OHLC 分桶。 |
| `csmoney_trade` | [CsmoneyTradeOHLCSourceData](objects.md#csmoneytradeohlcsourcedata) | 否 | CS.MONEY Trade 商店价格（ask）与以旧换新价值（bid）的 OHLC 分桶。 |

## OHLC 来源数据

### YoupinOHLCSourceData

Youpin 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### BUFFOHLCSourceData

BUFF 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### CsfloatOHLCSourceData

CSFloat ask 与 bid 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### SteamOHLCSourceData

Steam Community Market ask 和 bid 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### SkinportOHLCSourceData

Skinport ask 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### C5GameOHLCSourceData

C5Game ask 和 bid 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

## 错误

如果只有部分饰品名称失败，端点仍返回 `200`，其中包含成功的序列和 `errors[]`。请求范围内没有分桶的有效饰品会被省略，不会产生饰品错误。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
