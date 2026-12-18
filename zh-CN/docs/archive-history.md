# POST /v1/archive/history

> https://cs2.sh/zh-cn/docs/archive-history

来自 Youpin、BUFF 和 C5Game 的长期 CS2 挂单价格、供应量和成交量历史，频率为 1h-1d，数据始于 2022 年 12 月。

返回 Youpin、BUFF、C5Game 以及 `aggregate` 序列的长期挂单价格历史。[价格历史](prices-history.md)始于 2025 年 12 月 24 日，在此之前的价格请使用此端点。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求最多接受 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据每天约更新 1-2 次。历史始于 2022 年 12 月 25 日。间隔为 `1h` 和 `1d`。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

`aggregate` 合并了 Youpin 和 BUFF，取两者中较低的卖价和较高的买价。它是唯一带有 `hourly_volume` 和 `total_supply` 的序列。

在每个分桶内，价格、挂单数量和 `total_supply` 均为最后观测到的值。`hourly_volume` 是近似成交数量：在 `1h` 响应中为每小时估算值，在每个 `1d` 分桶中为这些小时估算值之和。

## 支持的间隔

| 间隔 | 分桶 |
| --- | --- |
| `1h` | 小时归档分桶 |
| `1d` | 日归档分桶 |

## 支持的来源

| 来源 | 字段 |
| --- | --- |
| `aggregate` | `ask`, `bid`, `ask_volume`, `bid_volume`, `hourly_volume`, `total_supply` |
| `youpin` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `buff` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `c5game` | `ask`, `bid`, `ask_volume`, `bid_volume` |

默认仅返回 `aggregate`。

## 请求

`POST https://api.cs2.sh/v1/archive/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2024-01-01",
  "end": "2026-11-30",
  "sources": [
    "aggregate",
    "buff"
  ],
  "interval": "1d",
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
    "start": "2024-01-01",
    "end": "2026-11-30",
    "sources": ["aggregate", "buff"],
    "interval": "1d",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/history",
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

const response = await fetch("https://api.cs2.sh/v1/archive/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2024-01-01",
    "end": "2026-11-30",
    "sources": [
      "aggregate",
      "buff"
    ],
    "interval": "1d",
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
        "start": "2024-01-01",
        "end": "2026-11-30",
        "sources": []any{
            "aggregate",
            "buff",
        },
        "interval": "1d",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/history", bytes.NewReader(body))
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
  start = "2024-01-01",
  end = "2026-11-30",
  sources = list(
    "aggregate",
    "buff"
  ),
  interval = "1d",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/history") |>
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
| `start` | `string` | 否 | 开始日期/时间（YYYY-MM-DD 或 RFC3339），包含。省略时，`1h` 请求覆盖从 `end` 往前 365 天，`1d` 请求覆盖全部历史。 |
| `end` | `string` | 否 | 结束日期/时间（YYYY-MM-DD 或 RFC3339），不含。默认现在。 |
| `sources` | `string[]` | 否 | 筛选特定来源。默认仅 `aggregate`。 |
| `interval` | `string` | 否 | 默认值: `1d`. 允许值: `1h`, `1d`. 分桶间隔。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

## 响应

```json
{
  "response_time": "2026-11-30T05:56:16.259098528Z",
  "currency": "USD",
  "start": "2026-09-01T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "interval": "1d",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 89,
      "data": [
        {
          "bucket": "2026-09-01T00:00:00Z",
          "aggregate": {
            "time": "2026-09-01T23:59:08Z",
            "ask": 99.31,
            "ask_volume": 1256,
            "bid": 99.91,
            "bid_volume": 115,
            "hourly_volume": 19,
            "total_supply": 32057,
            "sample_count": 24
          },
          "buff": {
            "time": "2026-09-01T23:53:35Z",
            "ask": 99.31,
            "ask_volume": 381,
            "bid": 96.34,
            "bid_volume": 35,
            "sample_count": 23
          },
          "youpin": {
            "time": "2026-09-01T23:59:08Z",
            "ask": 100.95,
            "ask_volume": 486,
            "bid": 99.91,
            "bid_volume": 60,
            "sample_count": 23
          },
          "c5game": {
            "time": "2026-09-01T23:59:07Z",
            "ask": 101.38,
            "ask_volume": 167,
            "bid": null,
            "bid_volume": null,
            "sample_count": 24
          }
        }
      ]
    }
  }
}
```

## 响应字段

[ArchiveHistoryResponse](objects.md#archivehistoryresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, ArchiveHistoryItem>`](objects.md#archivehistoryitem) | 是 | `market_hash_name` 到归档时间序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

## 分桶

| 字段 | 描述 |
| --- | --- |
| `items.<name>.count` | 有数据的分桶数。 |
| `items.<name>.data[]` | 小时或日分桶。 |
| `data[].bucket` | 分桶边界。 |
| `data[].<platform>` | 最后观测的 `ask`/`bid` 和 `ask_volume`/`bid_volume`，附带 `time` 和 `sample_count`。平台：`aggregate`、`buff`、`youpin`、`c5game`。 |
| `data[].aggregate.hourly_volume` | 该分桶内的大致成交数量。`1h` 为小时值，`1d` 为当天各小时的总和。 |
| `data[].aggregate.total_supply` | 该饰品的大致累计供应量。仅 `aggregate`。 |

- 每个分桶上都有 `bucket`。
- 平台对象仅在该平台在该分桶中有数据时出现。
- 在此端点上没有数据的有效请求饰品返回 `not_in_archive`。
- 高于同一来源 `ask` 的 `bid` 会以 `null` 返回。
- 当 Youpin 和 BUFF 的数据不一致时，`aggregate` 的 `bid` 可能高于它的 `ask`。

完整结构：[ArchiveHistoryItem](objects.md#archivehistoryitem)、[ArchiveHistoryBucket](objects.md#archivehistorybucket)、[ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata)。

### ArchiveHistoryItem

单个饰品的长期归档时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [ArchiveHistoryBucket[]](objects.md#archivehistorybucket) | 是 | 按时间顺序排列的归档分桶。 |
| `variants` | [`Record<string, ArchiveHistoryVariant>`](objects.md#archivehistoryvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体归档时间序列。按显示名称作为键。 |

### ArchiveHistoryBucket

单个归档时间分桶。只有当该来源在此分桶中存在数据时，对应来源键才会出现。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 时间分桶的开始时间（UTC 对齐到间隔边界）。 |
| `aggregate` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |
| `buff` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |
| `youpin` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |
| `c5game` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |

### ArchiveHistoryPlatformData

归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | 是 | 分桶内最后一次观测的实际时间戳。不同于分桶边界。 |
| `ask` | `number \| null` | 是 | 分桶内最后观测到的 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 最后观测到的在售饰品数量。 |
| `bid` | `number \| null` | 是 | 分桶内最后观测到的 bid 价格（USD）。高于该来源 ask 时为 `null`。 |
| `bid_volume` | `integer \| null` | 是 | 最后观测到的求购单数量。 |
| `hourly_volume` | `number \| null` | 否 | 聚合交易量指标（仅 `aggregate` 来源）。 |
| `total_supply` | `number \| null` | 否 | 总市场供应量指标（仅 `aggregate` 来源）。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的观测数量。 |

## 错误

`404 not_found` 表示请求中的有效饰品均没有归档数据。部分结果返回 `200` 和 `errors[]`；饰品错误代码包括 `unknown_item`、`invalid_format` 和 `not_in_archive`。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
