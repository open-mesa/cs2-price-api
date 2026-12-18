# POST /v1/archive/youpin

> https://cs2.sh/zh-cn/docs/archive-youpin

CS2 饰品的 Youpin（youpin898）成交价，频率为 1h-12h，数据始于 2025 年 11 月 12 日。

返回三个独立时间间隔的 Youpin 成交价历史。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求最多接受 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据每天约更新 1-2 次。`12h` 历史始于 2025 年 11 月 12 日，`4h` 历史始于 2026 年 6 月 27 日，`1h` 历史始于 2026 年 7 月 20 日。间隔为 `1h`、`4h` 和 `12h`。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

Youpin 每个分桶只发布一笔成交（分桶可以是 `1h`、`4h` 或 `12h`）。例如，这意味着 `1h` 序列每天最多可以包含 24 个点。

如果饰品成交不频繁，同一笔成交*也*可能出现在多条序列中。因此，我建议把 `1h`、`4h` 和 `12h` 视为数据的独立视图。

```text
12:42 的成交
  -> 1h 序列:  分桶 12:00-13:00
  -> 4h 序列:  分桶 12:00-16:00
  -> 12h 序列: 分桶 12:00-00:00
```

支持几乎所有有成交历史的饰品。

## 支持的间隔

| 间隔 | 采样分桶 |
| --- | --- |
| `1h` | 每小时一笔成交 |
| `4h` | 每 4 小时一笔成交 |
| `12h` | 每 12 小时一笔成交 |

所有被观测到的间隔都在每件饰品的 `intervals` 映射下一并返回，各自是一条独立序列。

## 请求

`POST https://api.cs2.sh/v1/archive/youpin`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/youpin \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "★ Karambit | Doppler (Factory New)"
  ],
  "start": "2026-06-03",
  "end": "2026-11-30",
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
    "items": ["★ Karambit | Doppler (Factory New)"],
    "start": "2026-06-03",
    "end": "2026-11-30",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/youpin",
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

const response = await fetch("https://api.cs2.sh/v1/archive/youpin", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "★ Karambit | Doppler (Factory New)"
    ],
    "start": "2026-06-03",
    "end": "2026-11-30",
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
            "★ Karambit | Doppler (Factory New)",
        },
        "start": "2026-06-03",
        "end": "2026-11-30",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/youpin", bytes.NewReader(body))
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
    "★ Karambit | Doppler (Factory New)"
  ),
  start = "2026-06-03",
  end = "2026-11-30",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/youpin") |>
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
| `start` | `string` | 否 | 开始日期/时间（YYYY-MM-DD 或 RFC3339），包含。默认 180 天前；向下取整到整点。 |
| `end` | `string` | 否 | 结束日期/时间（YYYY-MM-DD 或 RFC3339），不含。默认现在；向上取整到整点。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

## 响应

```json
{
  "response_time": "2026-11-30T05:56:27.00686495Z",
  "currency": "USD",
  "start": "2026-06-03T00:00:00Z",
  "end": "2026-11-30T00:00:00Z",
  "items": {
    "★ Karambit | Doppler (Factory New)": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "intervals": {
        "1h": {
          "count": 2346,
          "data": [
            {
              "bucket": "2026-07-21T16:00:00Z",
              "time": "2026-07-21T16:52:38.307Z",
              "price": 1314.88
            },
            {
              "bucket": "2026-07-21T18:00:00Z",
              "time": "2026-07-21T18:49:58.613Z",
              "price": 8125.64
            }
          ]
        },
        "4h": {
          "count": 908,
          "data": [
            {
              "bucket": "2026-06-27T16:00:00Z",
              "time": "2026-06-27T18:37:02.696Z",
              "price": 1971.09
            },
            {
              "bucket": "2026-06-27T20:00:00Z",
              "time": "2026-06-27T23:59:41.06Z",
              "price": 1995.59
            }
          ]
        },
        "12h": {
          "count": 360,
          "data": [
            {
              "bucket": "2026-06-03T04:00:00Z",
              "time": "2026-06-03T15:51:51.803Z",
              "price": 6785.94
            },
            {
              "bucket": "2026-06-03T16:00:00Z",
              "time": "2026-06-04T03:42:33.318Z",
              "price": 1192.94
            }
          ]
        }
      },
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "intervals": {
            "1h": {
              "count": 1123,
              "data": [
                {
                  "bucket": "2026-07-22T22:00:00Z",
                  "time": "2026-07-22T22:01:51.055Z",
                  "price": 1902.37
                }
              ]
            },
            "4h": {
              "count": 732,
              "data": [
                {
                  "bucket": "2026-06-29T00:00:00Z",
                  "time": "2026-06-29T01:20:49.596Z",
                  "price": 2156.42
                }
              ]
            },
            "12h": {
              "count": 348,
              "data": [
                {
                  "bucket": "2026-06-03T04:00:00Z",
                  "time": "2026-06-03T14:12:49.5Z",
                  "price": 1681.62
                }
              ]
            }
          }
        }
      }
    }
  }
}
```

## 响应字段

[ArchiveYoupinResponse](objects.md#archiveyoupinresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到 1h 边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到 1h 边界。不含。 |
| `items` | [`Record<string, ArchiveYoupinItem>`](objects.md#archiveyoupinitem) | 是 | `market_hash_name` 到 Youpin 成交序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果并存的按饰品失败（部分成功）。 |

## 序列

| 字段 | 描述 |
| --- | --- |
| `items.<name>.intervals` | 以 `1h`、`4h`、`12h` 为键的映射；每个键是一条独立序列。 |
| `intervals.<width>.count` | 该时间窗内的成交点数量。 |
| `intervals.<width>.data[]` | 成交点。 |
| `data[].bucket` | 采样分桶边界。 |
| `data[].time` | 实际成交时间。 |
| `data[].price` | 成交价，USD，按成交日期的汇率转换。 |
| `items.<name>.variants` | 每个变体的相同结构。 |

- 只有当该宽度在时间窗内被观测过时，对应的间隔键才会出现；`count: 0` 表示已观测但没有成交。
- `count` 是该条序列中的数据点数量，不是成交量。
- 请求的有效饰品若没有 Youpin 成交历史则返回 `not_in_archive`。

完整结构：[ArchiveYoupinItem](objects.md#archiveyoupinitem)、[ArchiveYoupinSeries](objects.md#archiveyoupinseries)、[ArchiveYoupinPoint](objects.md#archiveyoupinpoint)。

### ArchiveYoupinItem

单个饰品的 Youpin 成交历史，每个抽样间隔一条序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `intervals` | `object` | 是 | 按抽样间隔（`1h`、`4h`、`12h`）键控的序列。只有该间隔在请求窗口内被观测过时键才存在。 |
| `variants` | [`Record<string, ArchiveYoupinVariant>`](objects.md#archiveyoupinvariant) | 否 | 具备 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 Youpin 成交历史。以显示名称为键，为空时省略。变体序列绝不会回退到基础历史。 |

### ArchiveYoupinSeries

单一抽样间隔下的 Youpin 成交。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `count` | `integer` | 是 | 该条序列中的点数量（即 `data` 的长度），不是成交量。`0` 加空 `data` 表示该间隔被观测过且无成交。 |
| `data` | [ArchiveYoupinPoint[]](objects.md#archiveyoupinpoint) | 是 | 该间隔的成交，按时间顺序排列。 |

### ArchiveYoupinPoint

Youpin 上的一笔成交。Youpin 对每个抽样分桶只保留一笔成交，因此点是一笔真实成交，不是聚合值。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 抽样分桶的起点。 |
| `time` | `string (date-time)` | 是 | 分桶内的实际成交时间。 |
| `price` | `number \| null` | 是 | 成交价（USD），按成交日期各自的历史汇率由 CNY 换算；当该日期的汇率无法解析时为 `null`。 |

## 错误

`404 not_found` 表示请求中的有效饰品在该时间范围内均没有 Youpin 历史。部分结果返回 `200` 和 `errors[]`；饰品错误代码包括 `unknown_item`、`invalid_format`、`not_in_archive`、`unsupported_source` 和 `unsupported_variant`。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
