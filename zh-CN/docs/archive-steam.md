# POST /v1/archive/steam

> https://cs2.sh/zh-cn/docs/archive-steam

CS2 饰品在 Steam 社区市场的中位成交价和成交量，频率为 1h-1d，数据始于 2013 年 4 月 26 日。

返回 Steam 社区市场的中位成交价和购买数量，采用 Steam 自身的历史分桶。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求最多接受 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据每天约更新 1-4 次。`1d` 历史始于 2013 年 4 月 26 日，`1h` 历史始于 2026 年 5 月 9 日。间隔为 `1h` 和 `1d`，单次请求没有范围限制。不支持变体。

要获取 Steam 在社区市场使用的汇率，请使用 [GET /v1/fx/steam](fx-steam.md)。

`1d` 历史止于约 30 天前，因为 Steam 要等一天过去约一个月后，才会把它报告为一个每日数值。更近的日期请使用 `1h`。

这与 Steam 社区市场饰品页面价格图中显示的数据相同。

## 支持的间隔

| 间隔 | 最大范围 |
| --- | --- |
| `1h` | 不限 |
| `1d` | 不限 |

## 请求

`POST https://api.cs2.sh/v1/archive/steam`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/steam \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2025-01-01",
  "end": "2025-02-01",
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
    "start": "2025-01-01",
    "end": "2025-02-01",
    "interval": "1d",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/steam",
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

const response = await fetch("https://api.cs2.sh/v1/archive/steam", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2025-01-01",
    "end": "2025-02-01",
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
        "start": "2025-01-01",
        "end": "2025-02-01",
        "interval": "1d",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/steam", bytes.NewReader(body))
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
  start = "2025-01-01",
  end = "2025-02-01",
  interval = "1d",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/steam") |>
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
| `items` | `string[]` | 是 | 常规 `market_hash_name` 值列表（最多 100 个）。不支持变体。 |
| `start` | `string` | 否 | 开始日期/时间（YYYY-MM-DD 或 RFC3339），包含。省略时，`1h` 请求覆盖从 `end` 往前 365 天，`1d` 请求覆盖全部历史。 |
| `end` | `string` | 否 | 结束日期/时间（YYYY-MM-DD 或 RFC3339），不含。默认现在。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 原生 Steam 分桶间隔。两种间隔的范围均不限。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

## 响应

```json
{
  "response_time": "2026-11-30T05:56:28.01316111Z",
  "currency": "USD",
  "start": "2025-01-01T00:00:00Z",
  "end": "2025-02-01T00:00:00Z",
  "interval": "1d",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 31,
      "data": [
        {
          "bucket": "2025-01-01T00:00:00Z",
          "price": 150.23,
          "raw_price": 150.225,
          "volume": 7
        }
      ]
    }
  }
}
```

## 响应字段

[ArchiveSteamResponse](objects.md#archivesteamresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, ArchiveSteamItem>`](objects.md#archivesteamitem) | 是 | `market_hash_name` 到原生 Steam 成交历史分桶的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 部分成功响应中按饰品的错误列表。 |

## 分桶

| 字段 | 描述 |
| --- | --- |
| `items.<name>.count` | 有数据的分桶数。 |
| `items.<name>.data[]` | 原生 Steam 成交历史分桶。 |
| `data[].bucket` | 分桶边界。 |
| `data[].price` | Steam 的成交中位价，美元。 |
| `data[].volume` | 该分桶内的购买数量。 |

- 每个分桶上都存在 `bucket`。
- 当 Steam 的原生分桶缺少相应值时，`price` 或 `volume` 可以是 `null`。
- 不支持变体饰品。
- 没有 Steam 历史数据的有效请求饰品返回 `not_in_archive`；如果每个有效饰品都没有，则端点返回 `404 not_found`。

完整结构：[ArchiveSteamItem](objects.md#archivesteamitem)、[ArchiveSteamBucket](objects.md#archivesteambucket)。

### ArchiveSteamItem

单个常规饰品的原生 Steam 成交历史分桶。不返回变体。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [ArchiveSteamBucket[]](objects.md#archivesteambucket) | 是 | 按时间顺序排列的分桶。 |

### ArchiveSteamBucket

一个原生 Steam 成交历史分桶。`price` 是 Steam 成交中位价，`volume` 是 Steam 报告的购买次数。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 原生 Steam 分桶开始时间。 |
| `price` | `number \| null` | 是 | Steam USD 成交中位价。 |
| `raw_price` | `number \| null` | 否 | 取整到分之前的 `price`，即 Steam 报告的原始值。 |
| `volume` | `integer \| null` | 是 | Steam 报告的购买次数。 |

## 错误

`404 not_found` 表示请求中的有效常规饰品均没有 Steam 归档数据。部分结果返回 `200` 和 `errors[]`；变体请求使用 `unsupported_variant`。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
