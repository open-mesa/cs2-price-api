# POST /v1/archive/csfloat

> https://cs2.sh/zh-cn/docs/archive-csfloat

CS2 饰品的 CSFloat 平均成交价和成交量，频率为 1d，数据始于 2020 年 4 月。

返回 CSFloat 的每日平均成交价和成交量。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求最多接受 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据每天约更新 1-2 次。历史始于 2020 年 4 月，2022 年之前的日子较稀疏。间隔为 `1d`。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

[POST /v1/sales/csfloat](sales-csfloat.md) 返回 CSFloat 的单笔成交，带有磨损和印花。

## 请求

`POST https://api.cs2.sh/v1/archive/csfloat`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/csfloat \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2024-01-01",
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
    "items": ["USP-S | Printstream (Factory New)"],
    "start": "2024-01-01",
    "end": "2026-11-30",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/csfloat",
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

const response = await fetch("https://api.cs2.sh/v1/archive/csfloat", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2024-01-01",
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
            "USP-S | Printstream (Factory New)",
        },
        "start": "2024-01-01",
        "end": "2026-11-30",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/csfloat", bytes.NewReader(body))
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
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/csfloat") |>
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
| `start` | `string` | 否 | 开始日期/时间（YYYY-MM-DD 或 RFC3339），包含。默认 2020-01-01。 |
| `end` | `string` | 否 | 结束日期/时间（YYYY-MM-DD 或 RFC3339），不含。默认现在。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

## 响应

```json
{
  "response_time": "2026-11-30T05:56:26.445103258Z",
  "currency": "USD",
  "start": "2026-09-01T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 89,
      "data": [
        {
          "date": "2026-09-01",
          "price": 130.91,
          "volume": 9
        },
        {
          "date": "2026-09-02",
          "price": 110.71,
          "volume": 11
        }
      ]
    }
  }
}
```

## 响应字段

[ArchiveCSFloatResponse](objects.md#archivecsfloatresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到日边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到日边界。不含。 |
| `items` | [`Record<string, ArchiveCSFloatItem>`](objects.md#archivecsfloatitem) | 是 | `market_hash_name` 到 CSFloat 成交时间序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

## 每日数据

| 字段 | 描述 |
| --- | --- |
| `items.<name>.count` | 每日聚合的数量。 |
| `items.<name>.data[]` | 每日聚合。 |
| `data[].date` | 日期，`YYYY-MM-DD`，UTC。 |
| `data[].price` | 当天所有成交价的算术平均值，美元。 |
| `data[].volume` | 当天的成交数量。 |
| `items.<name>.variants` | 每个变体的相同结构。 |

- 返回的每日聚合上都存在 `date`、`price` 和 `volume`。如果该日期有成交量但没有可用价格，`price` 可以是 `null`。
- 当该变体存在 CSFloat 归档数据时，变体出现在 `variants` 下。
- 没有 CSFloat 归档数据的有效请求饰品返回 `not_in_archive`。

完整结构：[ArchiveCSFloatItem](objects.md#archivecsfloatitem)、[ArchiveCSFloatBucket](objects.md#archivecsfloatbucket)。

### ArchiveCSFloatItem

单个饰品的 CSFloat 成交时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的天数。 |
| `data` | [ArchiveCSFloatBucket[]](objects.md#archivecsfloatbucket) | 是 | 按时间顺序排列的每日成交聚合。 |
| `variants` | [`Record<string, ArchiveCSFloatVariant>`](objects.md#archivecsfloatvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 CSFloat 成交时间序列。按显示名称作为键。 |

### ArchiveCSFloatBucket

CSFloat 上一天的成交数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `date` | `string` | 是 | `YYYY-MM-DD` 格式的日期（UTC）。 |
| `price` | `number \| null` | 是 | 当天所有成交价格的算术平均值（USD）。 |
| `volume` | `integer` | 是 | 当天成交次数。 |

## 错误

`404 not_found` 表示请求中的有效饰品均没有 CSFloat 归档数据。部分结果返回 `200` 和 `errors[]`；饰品错误代码包括 `unknown_item`、`invalid_format` 和 `not_in_archive`。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
