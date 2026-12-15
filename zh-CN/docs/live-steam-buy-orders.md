# POST /v1/live/steam/buy_orders

> https://cs2.sh/zh-cn/docs/live-steam-buy-orders

Steam 社区市场上单件 CS2 饰品的当前订单簿：最高求购订单、最低出售订单、数量以及双方的价位，以 USD 计。

返回 Steam 上单个饰品的当前订单簿：最高求购订单、最低出售订单、每一方的总数量，以及双方的价位。如需每件饰品的订单簿（约每 3-10 分钟更新一次），请使用 [GET /v1/market/steam/latest](steam-orderbook-latest.md)。

所有套餐均可使用，[Developer 每分钟 30 次请求，Scale 每分钟 180 次](pricing.md#实时限额)。每个请求针对一件饰品。

价格以 USD 计，不做换算。数据是实时的。

## 输入

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `market_hash_name` | 是 | 饰品，使用带磨损的精确名称。 |
| `raw_response` | 否 | `false` 返回[结构化订单簿](live-overview.md#原始响应与结构化响应)，而不是 Steam 的 JSON。 |

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)"
}
```

Steam 求购订单不接受筛选条件和排序。Steam 以每个价格的总数报告订单簿，没有单独的订单，也没有磨损或印花条件。

## 请求

`POST https://api.cs2.sh/v1/live/steam/buy_orders`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/buy_orders \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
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
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/buy_orders",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/buy_orders", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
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
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/buy_orders", bytes.NewReader(body))
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer <<YOUR_API_KEY>>")
    req.Header.Set("Accept-Encoding", "gzip")

    resp, err := http.DefaultClient.Do(req)
    if err != nil { panic(err) }
    defer resp.Body.Close()

    if resp.StatusCode < 200 || resp.StatusCode >= 300 {
        body, _ := io.ReadAll(resp.Body)
        panic(fmt.Sprintf("HTTP %d: %s", resp.StatusCode, body))
    }

    var reader io.Reader = resp.Body
    if resp.Header.Get("Content-Encoding") == "gzip" {
        gz, err := gzip.NewReader(resp.Body)
        if err != nil { panic(err) }
        defer gz.Close()
        reader = gz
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
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/steam/buy_orders") |>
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
  "market": "string",
  "operation": "string",
  "data": null,
  "page": {
    "page_size": 0,
    "has_next": false,
    "next_cursor": "string",
    "cursor_expires_at": "string",
    "total_count": 0,
    "total_exact": false
  },
  "warnings": [
    {
      "code": "string",
      "field": "string",
      "message": "string"
    }
  ],
  "response_time": "string"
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

默认情况下，`data` 是 Steam 自身的 JSON。`raw_response: false` 时，`data` 是一个 [SteamBuyOrderBook](objects.md#steambuyorderbook)：

| 字段 | 描述 |
| --- | --- |
| `currency` | `USD`。 |
| `highest_buy_order` | 买家出价的最高价格。 |
| `lowest_sell_order` | 该饰品挂出的最低价格。 |
| `buy_order_quantity` | 所有求购订单中买家想要的饰品总数。 |
| `sell_order_quantity` | 挂出出售的饰品数量。 |
| `buy_levels[]`、`sell_levels[]` | 每一方的价位。每个价位有 `price`，以及仅该价格上的 `quantity`，而不是累计总数。 |

`lowest_sell_order` 和 `sell_levels[].price` 是 Steam 市场显示的挂单价格。

## 错误

分组 ID 返回 `400`，因为饰品必须是精确名称。Doppler 或 Gamma Doppler 的变体名称也返回 `400`，因为 Steam 对一件饰品的所有相位只保留一个订单簿。请改为发送基础名称。

如果 Steam 上没有该精确名称的饰品，请求返回 `404`，`details.field` 为 `market_hash_name`。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/steam/buy_orders/options

Steam 求购订单不接受筛选条件和排序，因此这个可选值路径没有可列的内容。饰品名称来自 [search](live-steam-search.md) 或 [schema](schema.md)。

### 请求

`POST https://api.cs2.sh/v1/live/steam/buy_orders/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/buy_orders/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "field": "string",
  "contains": "string",
  "cursor": "string"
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
    "field": "string",
    "contains": "string",
    "cursor": "string",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/buy_orders/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/buy_orders/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "field": "string",
    "contains": "string",
    "cursor": "string"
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
        "field": "string",
        "contains": "string",
        "cursor": "string",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/buy_orders/options", bytes.NewReader(body))
    req.Header.Set("Content-Type", "application/json")
    req.Header.Set("Authorization", "Bearer <<YOUR_API_KEY>>")
    req.Header.Set("Accept-Encoding", "gzip")

    resp, err := http.DefaultClient.Do(req)
    if err != nil { panic(err) }
    defer resp.Body.Close()

    if resp.StatusCode < 200 || resp.StatusCode >= 300 {
        body, _ := io.ReadAll(resp.Body)
        panic(fmt.Sprintf("HTTP %d: %s", resp.StatusCode, body))
    }

    var reader io.Reader = resp.Body
    if resp.Header.Get("Content-Encoding") == "gzip" {
        gz, err := gzip.NewReader(resp.Body)
        if err != nil { panic(err) }
        defer gz.Close()
        reader = gz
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
  field = "string",
  contains = "string",
  cursor = "string"
)

resp <- request("https://api.cs2.sh/v1/live/steam/buy_orders/options") |>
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
  "market": "string",
  "operation": "string",
  "field": "string",
  "availability": "string",
  "completeness": "string",
  "options": [
    {
      "label": "string",
      "query": {
        "path": "string",
        "body": null
      }
    }
  ],
  "metadata": null,
  "page": {
    "page_size": 0,
    "has_next": false,
    "next_cursor": "string",
    "cursor_expires_at": "string",
    "total_count": 0,
    "total_exact": false
  },
  "response_time": "string"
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
