# POST /v1/live/youpin/buy_orders

> https://cs2.sh/zh-cn/docs/live-youpin-buy-orders

Youpin（youpin898）上 CS2 饰品的当前求购订单：每个订单以 CNY 计的价格、数量，以及磨损、相位或渐变条件。

返回 Youpin 上单个饰品当前有效的求购订单，每个订单包含价格、数量，以及它对饰品提出的条件，例如磨损区间、相位或渐变区间。

所有套餐均可使用，[Developer 每分钟 4 次请求，Scale 每分钟 20 次](pricing.md#实时限额)。每个请求针对一件饰品，每页最多 100 个订单。

价格以 CNY 计，不做换算。数据是实时的。

## 输入

发送 `market_hash_name` 和 `item_id` 二者恰好其一。其余字段均为可选。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `market_hash_name` | `string` | 饰品。 |
| `item_id` | `string` | 饰品的 Youpin [模板 ID](live-youpin.md#id)。 |
| `filters` | `object` | 见[筛选条件](#筛选条件)。 |
| `raw_response` | `boolean` | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)。省略时，`data` 为 Youpin 自身的 JSON。 |

```json
{
  "market_hash_name": "AWP | Asiimov (Field-Tested)"
}
```

求购订单没有挂单类型，也不能排序，按 Youpin 的顺序返回。

## 筛选条件

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_float`、`max_float` | `number` | 磨损条件[恰好为该区间](#磨损筛选条件匹配精确区间)的订单，0 到 1。两者都要发送。 |
| `fade_bucket` | `object` | 恰好针对该渐变区间的订单，以 `min` 和 `max` 表示，0 到 100。该区间必须是 Youpin 为该饰品提供的区间之一。 |
| `phase` | `string` | 针对某一个 Doppler 相位或宝石（例如 `Ruby`）的订单。响应中也可能包含接受任意相位的订单。 |

`weapon`、`finish`、`wear` 和 `quality` 也会被接受，但 cs2.sh 只用它们核对饰品，不一致时返回 `400`。

Youpin 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/buy_orders`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/buy_orders \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AWP | Asiimov (Field-Tested)",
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
    "market_hash_name": "AWP | Asiimov (Field-Tested)",
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/buy_orders",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/buy_orders", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AWP | Asiimov (Field-Tested)",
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
        "market_hash_name": "AWP | Asiimov (Field-Tested)",
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/buy_orders", bytes.NewReader(body))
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
  market_hash_name = "AWP | Asiimov (Field-Tested)",
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/buy_orders") |>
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
        "id": "2026121962773167347",
        "price": 610,
        "currency": "CNY",
        "quantity": 1,
        "market_hash_name": "AWP | Asiimov (Field-Tested)",
        "conditions": null,
        "created_at": null
      },
      {
        "id": "2026121962773538395",
        "price": 609,
        "currency": "CNY",
        "quantity": 1,
        "market_hash_name": "AWP | Asiimov (Field-Tested)",
        "conditions": null,
        "created_at": null
      },
      {
        "id": "2026121962773185388",
        "price": 608,
        "currency": "CNY",
        "quantity": 1,
        "market_hash_name": "AWP | Asiimov (Field-Tested)",
        "conditions": null,
        "created_at": null
      },
      "..."
    ],
    "warnings": []
  },
  "market": "youpin",
  "operation": "buy_orders",
  "page": {
    "page_size": 100,
    "has_next": false,
    "next_cursor": null,
    "total_count": null,
    "total_exact": false,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:36.992648445Z"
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

`raw_response: false` 时，`data.buy_orders[]` 中每个订单对应一个 [LiveBuyOrder](objects.md#livebuyorder)：

| 字段 | 描述 |
| --- | --- |
| `id` | 订单 ID。 |
| `price`、`currency` | 买家为每件饰品支付的价格，以 CNY 计。 |
| `quantity` | 买家想要的数量。 |
| `market_hash_name` | 订单对应的饰品。 |
| `conditions` | 订单对饰品的要求：`min_float` 和 `max_float`、`min_fade` 和 `max_fade`，或 `variant`。`null` 表示订单接受该饰品的任意一件。 |
| `created_at` | 始终为 `null`：Youpin 不提供下单时间。 |

`conditions` 为 `{}` 且 `data.warnings` 中有 `unmapped_condition` 条目的订单，带有 cs2.sh 无法读取的条件。请把它当作有限制的订单，而不是接受任意一件的订单。

在 `phase` 请求中，接受任意相位的订单在其 `conditions` 中没有 `variant`。

## 磨损筛选条件匹配精确区间

`min_float` 和 `max_float` 返回磨损条件恰好为该区间的订单，而不是所有会接受该区间内磨损值的订单。接受 0.06 到 0.07 磨损值的订单会在以下请求中返回：

```json
{
  "market_hash_name": "AK-47 | Red Laminate (Factory New)",
  "filters": { "min_float": 0.06, "max_float": 0.07 }
}
```

在 `0.063` 到 `0.067` 时它不会返回，尽管这个区间位于它之内。磨损筛选条件还可能漏掉没有磨损条件的订单。

在 [CSFloat](live-csfloat-buy-orders.md) 上，磨损区间返回所有会接受它的订单。买家在某件饰品上使用的磨损区间，可以从下面的可选值路径获取，也可以从不带磨损筛选条件的请求中每个订单的 `conditions` 获取。

## 错误

请求只发送了 `min_float` 和 `max_float` 中的一个，或发送了 Youpin 没有为该饰品提供的 `fade_bucket` 时，返回 `400`。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/buy_orders/options

返回求购订单请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。每个字段都需要指定饰品：

| `field` | 可选值 |
| --- | --- |
| `filters.min_float`、`filters.max_float` | Youpin 为该饰品建议的磨损区间，成对给出 |
| `filters.fade_bucket` | Youpin 为该饰品提供的渐变区间 |
| `filters.phase` | 饰品具有的相位和宝石 |

每个选项的 `query` 是应用了该选项的完整求购订单请求。

```json
{
  "market_hash_name": "AK-47 | Red Laminate (Factory New)",
  "field": "filters.min_float"
}
```

磨损区间是建议值，因此 `completeness` 为 `partial`。任何有效的一对值都可以使用，有些饰品没有建议值。列出的渐变区间是该筛选条件唯一接受的区间。

### 请求

`POST https://api.cs2.sh/v1/live/youpin/buy_orders/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/buy_orders/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Red Laminate (Factory New)",
  "field": "filters.min_float"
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
    "market_hash_name": "AK-47 | Red Laminate (Factory New)",
    "field": "filters.min_float",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/buy_orders/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/buy_orders/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Red Laminate (Factory New)",
    "field": "filters.min_float"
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
        "market_hash_name": "AK-47 | Red Laminate (Factory New)",
        "field": "filters.min_float",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/buy_orders/options", bytes.NewReader(body))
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
  market_hash_name = "AK-47 | Red Laminate (Factory New)",
  field = "filters.min_float"
)

resp <- request("https://api.cs2.sh/v1/live/youpin/buy_orders/options") |>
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
  "completeness": "partial",
  "constraints": {
    "type": [
      "number",
      "string"
    ],
    "minimum": 0,
    "maximum": 1,
    "description": "Exact lower bound of the buy order condition; supply max_float too. Menu choices are suggestions, not a whitelist.",
    "x-discovery-requires": [
      "market_hash_name"
    ],
    "pattern": "^[+-]?(?:[0-9]+(?:\\.[0-9]*)?|\\.[0-9]+)(?:[eE][+-]?[0-9]+)?$",
    "maxLength": 128
  },
  "field": "filters.min_float",
  "market": "youpin",
  "metadata": {
    "source": "public_query_schema_and_adopted_catalog",
    "generation": "f75ae4d1a783a09346b075dc",
    "fetched_at": null,
    "expires_at": null
  },
  "operation": "buy_orders",
  "options": [
    {
      "label": "Any",
      "query": {
        "path": "/v1/live/youpin/buy_orders",
        "body": {
          "market_hash_name": "AK-47 | Red Laminate (Factory New)",
          "filters": {
            "min_float": 0,
            "max_float": 1
          }
        }
      }
    },
    {
      "label": "0-0.01",
      "query": {
        "path": "/v1/live/youpin/buy_orders",
        "body": {
          "market_hash_name": "AK-47 | Red Laminate (Factory New)",
          "filters": {
            "min_float": 0,
            "max_float": 0.01
          }
        }
      }
    },
    {
      "label": "0.01-0.02",
      "query": {
        "path": "/v1/live/youpin/buy_orders",
        "body": {
          "market_hash_name": "AK-47 | Red Laminate (Factory New)",
          "filters": {
            "min_float": 0.01,
            "max_float": 0.02
          }
        }
      }
    },
    "..."
  ],
  "page": {
    "page_size": 20,
    "has_next": false,
    "next_cursor": null,
    "total_count": 6,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:37.467722355Z"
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
