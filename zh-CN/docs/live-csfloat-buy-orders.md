# POST /v1/live/csfloat/buy_orders

> https://cs2.sh/zh-cn/docs/live-csfloat-buy-orders

CSFloat 上单个饰品或单个挂单的当前求购订单，带价格、数量，以及每个订单的磨损、相位和印花条件。

返回 CSFloat 上单个饰品的当前求购订单，或与某个挂单匹配的求购订单。每个订单包含价格、数量，以及它对饰品提出的条件，例如磨损区间、相位、图案模板或印花。

所有套餐均可使用，[Developer 每分钟 6 次请求，Scale 每分钟 36 次](pricing.md#实时限额)。每个请求针对一件饰品或一个挂单。

价格以 USD 计，不做换算。数据是实时的。

CSFloat 返回该请求排在最前的订单，约 25 个，而不是完整的订单簿。如需所有饰品的求购订单（按计划更新），请使用 [GET /v1/market/csfloat/latest](csfloat-orderbook-latest.md)。

## 输入

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `market_hash_name` | 与 `listing` 二选一 | 饰品，使用精确名称。名称中带 Doppler 或 Gamma Doppler 相位时，返回该变体的订单。 |
| `listing` | 与 `market_hash_name` 二选一 | CSFloat 挂单，以 `listing.listing_id` 中的[挂单 ID](live-csfloat.md#id) 指定。返回该挂单匹配的求购订单。不能与 `filters` 一起发送。 |
| `filters` | 否 | 你想出售的饰品。见[筛选条件](#筛选条件)。只能与 `market_hash_name` 一起发送。 |
| `raw_response` | 否 | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)，而不是 CSFloat 的 JSON。 |

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": { "min_float": 0.15, "max_float": 0.18 }
}
```

## 筛选条件

筛选条件描述你想出售的饰品，CSFloat 返回会接受它的订单。所有筛选条件都是可选的。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_float`、`max_float` | `number` | 你出售的饰品的磨损区间，0 到 1。见[磨损匹配](#磨损匹配)。 |
| `phase` | `string` | Doppler 或 Gamma Doppler 的相位或宝石。接受任意相位的订单也可能返回。 |
| `paint_seeds` | `integer[]` | 最多 25 个图案模板，每个为 0 到 1000。 |
| `stickers` | `object` | 最多 5 个 `entries`，每个按 `name` 或 `id` 指定。条目可以加上 `count`（1 到 20）或 `slot`（0 到 4）。 |
| `charms` | `object` | 一个按 `name` 或 `id` 指定的条目。 |
| `min_charm_pattern`、`max_charm_pattern` | `integer` | 所挂挂件的图案值区间，1 到 99999。 |

CSFloat 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

## 排序

求购订单不接受 `sort`，按价格从高到低返回。

## 请求

`POST https://api.cs2.sh/v1/live/csfloat/buy_orders`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/buy_orders \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "min_float": 0.15,
    "max_float": 0.18
  },
  "raw_response": false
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
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "filters": {
        "min_float": 0.15,
        "max_float": 0.18,
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/buy_orders",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/buy_orders", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "filters": {
      "min_float": 0.15,
      "max_float": 0.18
    },
    "raw_response": false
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
        "market_hash_name": "AK-47 | Redline (Field-Tested)",
        "filters": map[string]any{
            "min_float": 0.15,
            "max_float": 0.18,
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/buy_orders", bytes.NewReader(body))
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
  market_hash_name = "AK-47 | Redline (Field-Tested)",
  filters = list(
    min_float = 0.15,
    max_float = 0.18
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/buy_orders") |>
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
  "data": {
    "buy_orders": [
      {
        "id": null,
        "price": 38.8,
        "currency": "USD",
        "quantity": 3,
        "market_hash_name": "AK-47 | Redline (Field-Tested)",
        "conditions": {
          "min_float": 0.15,
          "max_float": 0.18
        },
        "created_at": null
      },
      {
        "id": null,
        "price": 38.7,
        "currency": "USD",
        "quantity": 1,
        "market_hash_name": "AK-47 | Redline (Field-Tested)",
        "conditions": {
          "min_float": 0.15,
          "max_float": 0.18
        },
        "created_at": null
      },
      {
        "id": null,
        "price": 38.4,
        "currency": "USD",
        "quantity": 1,
        "market_hash_name": "AK-47 | Redline (Field-Tested)",
        "conditions": {
          "min_float": 0.15,
          "max_float": 0.18
        },
        "created_at": null
      },
      "..."
    ],
    "warnings": []
  },
  "market": "csfloat",
  "operation": "buy_orders",
  "page": null,
  "response_time": "2026-12-19T16:26:45.953327491Z"
}
```

## 响应字段

[LiveResponse](objects.md#liveresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场：`youpin`、`csfloat` 或 `steam`。 |
| `operation` | `string` | 否 | 所执行的操作，例如 `listings`。 |
| `data` | `object` | 否 | `raw_response: true`（默认）时为市场自身的 JSON，不做修改。`raw_response: false` 时为该操作的结构化对象，即 `LiveListingsData`、`LiveListingDetailData`、`LiveBuyOrdersData`、`SteamBuyOrderBook`、`LiveFloatRankData` 或 `LiveSearchData` 之一。 |
| `page` | [LivePage](objects.md#livepage) \| `null` | 否 | 下一次请求的分页信息。不分页的操作为 `null`。 |
| `warnings` | [LiveRequestWarning[]](objects.md#liverequestwarning) | 否 | 关于请求本身的提示。没有提示时不返回此字段。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

## 响应数据

默认情况下，`data` 是 CSFloat 自身的 JSON，价格以美分计。`raw_response: false` 时，`data.buy_orders[]` 中每个订单对应一个 [LiveBuyOrder](objects.md#livebuyorder)：

| 字段 | 描述 |
| --- | --- |
| `price`、`currency` | 以 USD 计的订单价格。 |
| `quantity` | 订单在该价格想要的饰品数量。 |
| `market_hash_name` | 订单对应的饰品。 |
| `conditions` | 订单的限制条件，以 `min_float`、`max_float`、`variant`、`paint_seeds` 和 `stickers` 表示。`null` 表示订单接受该饰品的任意一件。 |
| `id`、`created_at` | 始终为 `null`，因为 CSFloat 以价格和数量行的形式报告订单。 |

## 磨损匹配

磨损区间返回所接受区间完全覆盖该区间的订单，以及没有磨损条件的订单。`min_float` 为 0.15、`max_float` 为 0.18 时：

| 订单接受 | 是否返回 |
| --- | --- |
| 任意磨损 | 是 |
| 0.15 到 0.20 | 是 |
| 0.16 到 0.17 | 否。它没有覆盖整个区间。 |
| 0.17 到 0.25 | 否。它只是部分重叠。 |

要检查某个确切的磨损值，请把它同时作为上下限发送。在 [Youpin](live-youpin-buy-orders.md) 上则不同，上下限必须与订单自身的上下限相等。

## 说明

`conditions` 为 `{}` 且 `data.warnings` 中有 `unmapped_condition` 条目的订单，带有 cs2.sh 无法读取的条件。请把它当作有限制的订单，而不是接受任意一件的订单。

## 错误

如果 CSFloat 上没有 ID 为 `listing.listing_id` 的挂单，请求返回 `404`，`details.field` 为 `listing.listing_id`。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/csfloat/buy_orders/options

返回求购订单请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。筛选条件都是自由输入，例如磨损值、图案模板和名称，因此只有一个字段有可选值：

| `field` | 可选值 | 需要指定饰品 |
| --- | --- | --- |
| `market_hash_name` | 饰品的 Doppler 或 Gamma Doppler 变体 | 是 |

每个选项的 `query` 是针对该变体的完整求购订单请求。

```json
{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "field": "market_hash_name"
}
```

印花和挂件名称来自 [listings 的可选值路径](live-csfloat-listings.md#post-v1livecsfloatlistingsoptions)。

### 请求

`POST https://api.cs2.sh/v1/live/csfloat/buy_orders/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/buy_orders/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "field": "market_hash_name"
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
    "field": "market_hash_name",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/buy_orders/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/buy_orders/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "★ Karambit | Doppler (Factory New)",
    "field": "market_hash_name"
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
        "field": "market_hash_name",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/buy_orders/options", bytes.NewReader(body))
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
  field = "market_hash_name"
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/buy_orders/options") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_body_json(payload) |>
  req_perform()

data <- resp_body_json(resp)
```

### 参数

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `field` | `string` | 是 | 要列出可选值的请求字段，例如 `filters.weapon` 或 `filters.stickers.entries[].name`。 |
| `contains` | `string` | 否 | 选项标签必须包含的文本，不区分大小写。 |
| `cursor` | `string` | 否 | 上一页选项返回的 `page.next_cursor`，作为唯一字段发送。 |

### 响应

```json
{
  "availability": "available",
  "completeness": "complete",
  "field": "market_hash_name",
  "market": "csfloat",
  "metadata": {
    "source": "adopted_runtime_schema",
    "generation": "2937179926468589707-20261219T030555Z",
    "fetched_at": null,
    "expires_at": null
  },
  "operation": "buy_orders",
  "options": [
    {
      "label": "Black Pearl",
      "query": {
        "path": "/v1/live/csfloat/buy_orders",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New) | Black Pearl"
        }
      }
    },
    {
      "label": "Phase 1",
      "query": {
        "path": "/v1/live/csfloat/buy_orders",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New) | Phase 1"
        }
      }
    },
    {
      "label": "Phase 2",
      "query": {
        "path": "/v1/live/csfloat/buy_orders",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New) | Phase 2"
        }
      }
    },
    "..."
  ],
  "page": {
    "page_size": 20,
    "has_next": false,
    "next_cursor": null,
    "total_count": 7,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:46.432487329Z"
}
```

### 响应字段

[LiveOptionsResponse](objects.md#liveoptionsresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场。 |
| `operation` | `string` | 否 | 可选值所适用的数据操作。 |
| `field` | `string` | 否 | 可选值所对应的请求字段。 |
| `availability` | `string` | 否 | 是否能为此请求加载可选值。 |
| `completeness` | `string` | 否 | 列表包含全部可接受值时为 `complete`。列表为建议值时为 `partial`，其他值也可能有效。 |
| `options` | [LiveOption[]](objects.md#liveoption) | 否 | 可选值。 |
| `metadata` | `object` | 否 | 关于可选值列表的信息，例如获取时间。 |
| `page` | [LivePage](objects.md#livepage) | 否 | 长列表的分页信息。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |
