# POST /v1/sales/csfloat

> https://cs2.sh/zh-cn/docs/sales-csfloat

CS2 饰品在 CSFloat 上的单笔成交：成交价与成交时间、磨损、图案模板、带磨损和位置的印花、挂件，以及饰品的挂单方式，每页 100 笔。

返回单个饰品已记录的 [CSFloat 单笔成交](individual-sales.md)，按时间从新到旧排列，每笔包含价格、成交时间、挂单方式，以及饰品的磨损、图案模板、印花和挂件。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求针对一个饰品，每页最多 100 笔成交。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据持续更新。历史约始于 2026 年 11 月 1 日。支持 Doppler 和 Gamma Doppler 相位。

## 请求字段

| 字段 | 类型 | 必填 | 含义 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 饰品的精确名称，与 [GET /v1/schema](schema.md) 中列出的一致。一次请求针对一个饰品。 |
| `start` | `string` | 否 | 时间窗口的起点（包含），格式为 `YYYY-MM-DD` 日期或 RFC3339 时间戳。省略时，窗口从 `end` 之前 7 天开始。 |
| `end` | `string` | 否 | 时间窗口的终点（不包含），格式为 `YYYY-MM-DD` 日期或 RFC3339 时间戳。它不能是未来的时间。省略时，窗口到当前时间为止。 |
| `currency` | `string` | 否 | `price` 使用的货币：`AUD`、`CAD`、`CHF`、`CNY`、`EUR`、`GBP`、`JPY`、`NZD`、`SGD` 或 `USD`。省略时，`price` 以 `USD` 计。 |
| `cursor` | `string` | 否 | 上一页的 `page.next_cursor`，作为唯一字段发送，用于获取下一[页](individual-sales.md#分页)。 |

请求体只接受这五个字段。

## 变体

CSFloat 成交接受 Doppler 和 Gamma Doppler 相位作为变体名称：Phase 1-4、Ruby、Sapphire、Black Pearl 和 Emerald。完整的变体名称（例如 `★ Karambit | Doppler (Factory New) | Phase 2`）只返回该相位的成交。基础名称返回所有相位的成交，放在一个[单独的列表](individual-sales.md#变体)中，`item.variant` 标明每笔成交的相位。

CSFloat 成交不涵盖 Case Hardened 等级。要查找某个等级的成交，请请求基础名称，并按 `item.paint_seed` 筛选。

## 请求

`POST https://api.cs2.sh/v1/sales/csfloat`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/sales/csfloat \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "start": "2026-11-01",
  "end": "2026-11-29"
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
    "market_hash_name": "★ Karambit | Doppler (Factory New)",
    "start": "2026-11-01",
    "end": "2026-11-29",
}

response = requests.post(
    "https://api.cs2.sh/v1/sales/csfloat",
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

const response = await fetch("https://api.cs2.sh/v1/sales/csfloat", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "★ Karambit | Doppler (Factory New)",
    "start": "2026-11-01",
    "end": "2026-11-29"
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
        "market_hash_name": "★ Karambit | Doppler (Factory New)",
        "start": "2026-11-01",
        "end": "2026-11-29",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/sales/csfloat", bytes.NewReader(body))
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
  market_hash_name = "★ Karambit | Doppler (Factory New)",
  start = "2026-11-01",
  end = "2026-11-29"
)

resp <- request("https://api.cs2.sh/v1/sales/csfloat") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_body_json(payload) |>
  req_perform()

data <- resp_body_json(resp)
```

## 响应

```json
{
  "market": "csfloat",
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "currency": "USD",
  "start": "2026-11-01T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "sales": [
    {
      "sale_id": "1029657306968752538",
      "time": "2026-11-28T23:32:45.75Z",
      "price": 922.47,
      "item": {
        "asset_id": "52659553163",
        "float": 0.015220259316265583,
        "paint_seed": 78,
        "paint_index": 420,
        "variant": "Phase 3",
        "stickers": null,
        "charms": null,
        "patches": null
      },
      "listing_type": "buy_now",
      "listed_at": "2026-10-12T07:30:32.089Z"
    },
    {
      "sale_id": "1043657769078623357",
      "time": "2026-11-28T22:29:57.726Z",
      "price": 955.35,
      "item": {
        "asset_id": "54528377778",
        "float": 0.007167335133999586,
        "paint_seed": 419,
        "paint_index": 418,
        "variant": "Phase 1",
        "stickers": null,
        "charms": null,
        "patches": null
      },
      "listing_type": "buy_now",
      "listed_at": "2026-11-19T22:43:22.372Z"
    },
    "..."
  ],
  "page": {
    "page_size": 100,
    "has_next": true,
    "next_cursor": "eyJ2IjoyLCJxIjp7...",
    "cursor_expires_at": "2026-12-20T16:26:31Z",
    "total_count": null,
    "total_exact": false
  },
  "response_time": "2026-12-19T16:26:31.853808098Z"
}
```

## 响应字段

[SalesResponse](objects.md#salesresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场：`csfloat`。 |
| `market_hash_name` | `string` | 否 | 所请求的饰品。 |
| `currency` | `string` | 否 | 所有 `price` 的货币。 |
| `start` | `string (date-time)` | 否 | 所查询窗口的起点（UTC），即你发送的值或默认值。 |
| `end` | `string (date-time)` | 否 | 所查询窗口的终点（UTC），即你发送的值或默认值。 |
| `sales` | [Sale[]](objects.md#sale) | 否 | 最多 100 笔成交，按时间从新到旧。`[]` 表示 cs2.sh 在该窗口内未采集到成交，并不表示没有成交。 |
| `page` | [LivePage](objects.md#livepage) | 否 | 下一次请求的分页信息。`page_size` 始终为 100，`total_count` 始终为 `null`，`total_exact` 始终为 `false`。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

## 成交

| 字段 | 说明 |
| --- | --- |
| `sales[].sale_id` | 成交的那个 CSFloat 挂单的 ID。 |
| `sales[].time` | 饰品成交的时间，UTC，精确到毫秒。 |
| `sales[].price` | 以响应 `currency` 计的成交价，由 CSFloat 的 USD 价格按成交当天的汇率换算而来。cs2.sh 没有当天的汇率时为 `null`。 |
| `sales[].listing_type` | 饰品的挂单方式，`buy_now` 或 `auction`。CSFloat 未提供时为 `null`。 |
| `sales[].listed_at` | 挂单的创建时间。CSFloat 未提供时为 `null`。 |
| `sales[].item` | 成交的饰品，带有两个市场共用的[饰品字段](individual-sales.md#成交与饰品字段)。 |
| `sales[].item.stickers[].offset_x`、`offset_y`、`rotation` | 印花在饰品上的位置。仅在 CSFloat 提供了位置时出现。 |

CSFloat 的印花带有 `name`、`slot` 和 `wear`，布章在 `patches` 中返回，而不在 `stickers` 中。

完整 schema：[SalesResponse](objects.md#salesresponse)、[Sale](objects.md#sale)、[SaleItem](objects.md#saleitem)。

## 错误

没有成交的时间窗口返回 `200`，并带有 `sales: []`。Developer 密钥返回 `403 forbidden`。

无效的请求体返回 `400 validation_error`。`details.field` 指出有问题的字段，`details.code` 给出原因：

| `details.code` | 含义 | 如何处理 |
| --- | --- | --- |
| `missing_field` | 请求没有 `market_hash_name`。 | 加上它。 |
| `unknown_item` | 该名称不是 [GET /v1/schema](schema.md) 中的饰品。 | 使用精确的 `market_hash_name`。 |
| `unsupported_variant` | CSFloat 成交不涵盖这个变体，因为它不是 Doppler 或 Gamma Doppler 相位。 | 改为请求基础名称。 |
| `unsupported_field` | 请求体含有上述五个字段之外的字段，例如 `items` 或 `limit`。 | 去掉它。`details.allowed_values` 列出可接受的字段。 |
| `invalid_field` | 某个值为 `null`、为空或不是字符串，某个日期无法解析，或者 `end` 是未来的时间。 | 可选字段请直接省略，不要发送 `null`。 |
| `invalid_range` | `start` 不早于 `end`。 | 修正时间窗口。 |
| `unknown_value` | cs2.sh 不支持该 `currency`。 | 从 `details.allowed_values` 中选择一个。 |
| `conflicting_fields` | `cursor` 与其他字段一起发送。 | 只发送 `cursor`。 |
| `cursor_mismatch` | 该 cursor 来自另一个成交路径。 | 把它发送到 `details.path` 中的路径。 |
| `cursor_expired` | 该 cursor 已超过 24 小时，或者饰品 schema 在第一页之后发生了变化。第二种情况下，`details.reason` 为 `metadata_changed`。 | 重新发起请求。 |
| `invalid_cursor` | 该 cursor 格式错误，或属于另一个账户。 | 重新发起请求。 |
| `invalid_json` | 请求体不是有效的 JSON，或者其中有重复的键。 | 发送一个 JSON 对象，每个键只出现一次。 |
| `invalid_shape` | 请求体是有效的 JSON，但不是对象，例如数组或 `null`。 | 发送一个 JSON 对象。 |
| `body_too_large` | 请求体超过 16 KiB。`details.maximum_bytes` 给出以字节计的上限。 | 发送更小的请求体。 |
| `invalid_body` | cs2.sh 无法读取请求体。 | 重新发送请求。 |

遇到 `503 service_unavailable` 时，请稍等片刻再重试。其他状态码见[请求错误](using-the-api.md#请求错误)。
