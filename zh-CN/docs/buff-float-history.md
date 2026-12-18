# POST /v1/market/buff/history

> https://cs2.sh/zh-cn/docs/buff-float-history

CS2 饰品按磨损区间和渐变区间划分的 BUFF163 OHLC 价格历史，频率为 30m-1d，数据始于 2026 年 5 月 19 日。

返回 BUFF 磨损区间和渐变区间的 OHLC 历史。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求最多接受 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据每 10 分钟更新一次。历史始于 2026 年 5 月 19 日。间隔为 `30m`（单次请求最多 90 天）、`1h`（365 天）和 `1d`（不限）。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

[GET /v1/market/buff/latest](buff-float-latest.md) 中的每个区间都有自己的时间序列，包括变体的区间。OHLC 针对 `ask`、`avg_ask` 和 `bid` 计算；`ask_volume` 和 `bid_volume` 是该间隔内最后观测到的值。

## 支持的间隔

| 间隔 | 最大范围 |
| --- | --- |
| `30m` | 90 天 |
| `1h` | 365 天 |
| `1d` | 不限 |

`bucket` 是 UTC 间隔的开始时间。`open_time` 与 `close_time` 是间隔内实际首次和最后一次观测的时间。`updated_at` 是该分桶所代表的 BUFF 最后更新时间，`collected_at` 是该分桶所代表的 cs2.sh 采集时间。

## 请求

`POST https://api.cs2.sh/v1/market/buff/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/market/buff/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "★ Bayonet | Fade (Factory New)",
    "AK-47 | Case Hardened (Field-Tested)"
  ],
  "start": "2026-11-26",
  "end": "2026-11-29",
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
    "items": ["★ Bayonet | Fade (Factory New)", "AK-47 | Case Hardened (Field-Tested)"],
    "start": "2026-11-26",
    "end": "2026-11-29",
    "interval": "1h",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/market/buff/history",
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

const response = await fetch("https://api.cs2.sh/v1/market/buff/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "★ Bayonet | Fade (Factory New)",
      "AK-47 | Case Hardened (Field-Tested)"
    ],
    "start": "2026-11-26",
    "end": "2026-11-29",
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
            "★ Bayonet | Fade (Factory New)",
            "AK-47 | Case Hardened (Field-Tested)",
        },
        "start": "2026-11-26",
        "end": "2026-11-29",
        "interval": "1h",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/market/buff/history", bytes.NewReader(body))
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
    "★ Bayonet | Fade (Factory New)",
    "AK-47 | Case Hardened (Field-Tested)"
  ),
  start = "2026-11-26",
  end = "2026-11-29",
  interval = "1h",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/market/buff/history") |>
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
| `interval` | `string` | 否 | 默认值: `30m`. 允许值: `30m`, `1h`, `1d`. 分桶间隔。`30m` 最多 90 天，`1h` 最多 365 天；`1d` 不限。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

## 响应

```json
{
  "response_time": "2026-11-30T05:56:32.252834562Z",
  "currency": "USD",
  "start": "2026-11-26T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "interval": "1h",
  "items": {
    "★ Bayonet | Fade (Factory New)": {
      "market_hash_name": "★ Bayonet | Fade (Factory New)",
      "buckets": [
        {
          "bucket_id": "base",
          "bucket_type": "base",
          "data": [
            {
              "bucket": "2026-11-26T00:00:00Z",
              "updated_at": "2026-11-26T00:46:28Z",
              "collected_at": "2026-11-26T00:50:51.001Z",
              "open_ask": 257.56,
              "high_ask": 257.56,
              "low_ask": 256.61,
              "close_ask": 256.61,
              "open_avg_ask": 267.39,
              "high_avg_ask": 267.64,
              "low_avg_ask": 266.07,
              "close_avg_ask": 266.07,
              "open_bid": 241.08,
              "high_bid": 242.4,
              "low_bid": 240.9,
              "close_bid": 242.4,
              "ask_volume": 143,
              "bid_volume": 10,
              "open_time": "2026-11-26T00:00:56.463Z",
              "close_time": "2026-11-26T00:50:51.001Z"
            }
          ]
        }
      ]
    }
  }
}
```

## 响应字段

[BUFFMarketFloatHistoryResponse](objects.md#buffmarketfloathistoryresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `30m`, `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, BUFFMarketFloatHistoryItem>`](objects.md#buffmarketfloathistoryitem) | 是 | `market_hash_name` 到逐饰品 BUFF 历史的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 部分成功响应中按饰品的错误列表。 |

## 区间历史

| 字段 | 描述 |
| --- | --- |
| `items.<name>.buckets[]` | 该饰品的价格区间，其标识（`bucket_id`、`bucket_type`、`float`/`fade`）与 `GET /v1/market/buff/latest` 一致。 |
| `buckets[].data[]` | 该区间的 OHLC 数据点。 |
| `data[].bucket` | UTC 间隔边界。 |
| `data[].open_time`、`close_time` | 分桶内真实的第一次和最后一次观测时间戳。 |
| `data[].ask`、`avg_ask`、`bid` | OHLC 值。 |
| `data[].ask_volume`、`bid_volume` | 分桶内最后观测的成交量。 |
| `items.<name>.variants` | 按变体显示名称嵌套的相同区间历史。 |

- `float` 出现在 `float` 和 `float_fade` 区间上；`fade` 出现在 `fade` 和 `float_fade` 区间上。

完整结构：[BUFFMarketFloatHistoryItem](objects.md#buffmarketfloathistoryitem)、[BUFFMarketFloatHistoryBucket](objects.md#buffmarketfloathistorybucket)、[BUFFMarketFloatHistoryPoint](objects.md#buffmarketfloathistorypoint)。

### BUFFMarketFloatHistoryItem

单件饰品的 BUFF 市场磨损/渐变 OHLC 历史。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `buckets` | [BUFFMarketFloatHistoryBucket[]](objects.md#buffmarketfloathistorybucket) | 否 | 基础饰品挂单各区间的 OHLC 历史。 |
| `variants` | [`Record<string, BUFFMarketFloatHistoryVariant>`](objects.md#buffmarketfloathistoryvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 OHLC 历史。按显示名称作为键。 |

### BUFFMarketFloatHistoryBucket

单个 BUFF 市场区间的 OHLC 历史。`data` 按时间顺序排列，每项对应一个间隔。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket_id` | `string` | 是 | 稳定的区间标识（例如 `fade:99:100`、`variant:p2\|float:0.00:0.01`）。 |
| `bucket_type` | `string` | 是 | 允许值: `base`, `float`, `fade`, `float_fade`. 区间分层，参见 `BUFFMarketFloatLatestBucket.bucket_type`。 |
| `float` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `fade` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `data` | [BUFFMarketFloatHistoryPoint[]](objects.md#buffmarketfloathistorypoint) | 是 | 该区间的 OHLC 观测，按时间顺序排列。 |

### BUFFMarketFloatHistoryPoint

BUFF 市场磨损/渐变区间历史中的单个 OHLC 观测点。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | OHLC 间隔的开始时间（UTC 对齐到间隔边界）。 |
| `updated_at` | `string (date-time)` | 否 | BUFF 在此间隔内最后一次刷新该区间的时间。 |
| `collected_at` | `string (date-time)` | 否 | cs2.sh 在此间隔内采集源数据行的时间。 |
| `open_ask` | `number` | 否 | 间隔内首次观测的挂单价（USD）。 |
| `high_ask` | `number` | 否 | 间隔内最高挂单价（USD）。 |
| `low_ask` | `number` | 否 | 间隔内最低挂单价（USD）。 |
| `close_ask` | `number` | 否 | 间隔内最后一次挂单价（USD）。 |
| `open_avg_ask` | `number` | 否 | 间隔内首次观测的 `avg_ask` 值。 |
| `high_avg_ask` | `number` | 否 | 间隔内最高 `avg_ask` 值。 |
| `low_avg_ask` | `number` | 否 | 间隔内最低 `avg_ask` 值。 |
| `close_avg_ask` | `number` | 否 | 间隔内最后一次 `avg_ask` 值。 |
| `open_bid` | `number` | 否 | 间隔内首次观测的求购价（USD）。 |
| `high_bid` | `number` | 否 | 间隔内最高求购价（USD）。 |
| `low_bid` | `number` | 否 | 间隔内最低求购价（USD）。 |
| `close_bid` | `number` | 否 | 间隔内最后一次求购价（USD）。 |
| `ask_volume` | `integer` | 否 | 间隔内最后一次观测的挂单数量。 |
| `bid_volume` | `integer` | 否 | 间隔内最后一次观测的求购单数量。 |
| `open_time` | `string (date-time)` | 是 | 间隔内首次观测的时间戳。与 `bucket`（间隔边界）不同。 |
| `close_time` | `string (date-time)` | 是 | 间隔内最后一次观测的时间戳。与 `bucket`（间隔边界）不同。 |

## 错误

`404 not_found` 表示请求中的有效饰品均没有 BUFF 区间历史。部分结果返回 `200` 和 `errors[]`；饰品错误代码包括 `unknown_item`、`invalid_format` 和 `not_in_cache`。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
