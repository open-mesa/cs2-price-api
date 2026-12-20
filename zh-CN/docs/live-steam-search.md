# POST /v1/live/steam/search

> https://cs2.sh/zh-cn/docs/live-steam-search

按文本、武器、收藏品系列、稀有度、赛事等搜索整个 Steam 社区市场。返回每件饰品以 USD 计的最低价和挂单数。

按文本或类别搜索整个 Steam 社区市场，每件饰品返回一行，包含其最低价和挂单数。

所有套餐均可使用，[Developer 每分钟 40 次请求，Scale 每分钟 240 次](pricing.md#实时限额)。每个请求是一次搜索，每页最多 30 件饰品。

价格以 USD 计，不做换算。数据是实时的。

## 输入

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `search` | 否 | 要搜索的文本，最多 256 个字符。 |
| `filters` | 否 | 见[筛选条件](#筛选条件)。 |
| `sort` | 否 | 见[排序](#排序)。 |
| `raw_response` | 否 | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)，而不是 Steam 的 JSON。 |

```json
{
  "search": "Redline",
  "filters": { "weapon": "AK-47" },
  "sort": { "field": "price" }
}
```

搜索不接受 `market_hash_name` 或 `item_id`，它们用于 [listings](live-steam-listings.md)。

## 筛选条件

所有筛选条件都是可选的，饰品必须全部匹配。每个类别筛选条件接受单个值，或最多 50 个值的列表。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_price`、`max_price` | `number` | 饰品的最低挂单价格，以 USD 计，包含两端。 |
| `weapon` | `string` 或 `string[]` | 武器，例如 `AK-47`。 |
| `wear` | `string` 或 `string[]` | 磨损，例如 `Field-Tested`。 |
| `quality` | `string` 或 `string[]` | `normal`、`stattrak` 或 `souvenir`。`normal` 和 `stattrak` 包含 ★ 饰品。 |
| `rarity` | `string` 或 `string[]` | 稀有度。 |
| `collection` | `string` 或 `string[]` | 收藏品系列。 |
| `item_type` | `string` 或 `string[]` | 饰品类型。 |
| `tournament`、`team`、`player` | `string` 或 `string[]` | 赛事、战队或职业选手。 |
| `sticker_capsule`、`sticker_category` | `string` 或 `string[]` | 作为饰品出售的印花所属的胶囊或类别。 |
| `charm_capsule` | `string` 或 `string[]` | 挂件所属的胶囊。 |
| `patch_capsule`、`patch_category` | `string` 或 `string[]` | 布章所属的胶囊或类别。 |
| `graffiti_capsule`、`graffiti_category`、`graffiti_color` | `string` 或 `string[]` | 涂鸦所属的胶囊、类别或颜色。 |

类别取值是 Steam 自己的标签，由[可选值路径](#post-v1livesteamsearchoptions)列出。Steam 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

## 排序

`sort.field` 为 `price`、`name`、`popularity` 或 `listing_count`，均默认升序，`sort.direction` 会反转方向。省略 `sort` 时，饰品按 Steam 的默认顺序返回。

## 请求

`POST https://api.cs2.sh/v1/live/steam/search`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/search \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "search": "Redline",
  "filters": {
    "weapon": "AK-47"
  },
  "sort": {
    "field": "price"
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
    "search": "Redline",
    "filters": {
        "weapon": "AK-47",
    },
    "sort": {
        "field": "price",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/search",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/search", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "search": "Redline",
    "filters": {
      "weapon": "AK-47"
    },
    "sort": {
      "field": "price"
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
        "search": "Redline",
        "filters": map[string]any{
            "weapon": "AK-47",
        },
        "sort": map[string]any{
            "field": "price",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/search", bytes.NewReader(body))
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
  search = "Redline",
  filters = list(
    weapon = "AK-47"
  ),
  sort = list(
    field = "price"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/steam/search") |>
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
    "items": [
      {
        "market_hash_name": "AK-47 | Redline",
        "item_id": "G1807209A023004",
        "lowest_price": 21.54,
        "listing_count": 1542,
        "highest_buy_order": null,
        "buy_order_quantity": null,
        "currency": "USD",
        "rental": null,
        "listings_query": {
          "path": "/v1/live/steam/listings",
          "body": {
            "item_id": "G1807209A023004"
          }
        }
      }
    ],
    "warnings": []
  },
  "market": "steam",
  "operation": "search",
  "page": {
    "page_size": 30,
    "has_next": false,
    "next_cursor": null,
    "total_count": 1,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:54.094797606Z"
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

默认情况下，`data` 是 Steam 自身的 JSON。`raw_response: false` 时，`data.items[]` 中每件饰品对应一个 [LiveSearchItem](objects.md#livesearchitem)：

| 字段 | 描述 |
| --- | --- |
| `market_hash_name` | 饰品名称，分组行上为分组名称。 |
| `item_id` | 分组行上为 Steam 分组 ID，否则为 `null`。 |
| `lowest_price`、`currency` | 最低挂单价格，以 USD 计。 |
| `listing_count` | 挂单数。 |
| `listings_query` | 该行的 [listings](live-steam-listings.md) 请求。 |
| `highest_buy_order`、`buy_order_quantity`、`rental` | 在 Steam 上始终为 `null`。饰品的求购订单来自 [buy_orders](live-steam-buy-orders.md)。 |

## 说明

Steam 把一个皮肤的各种磨损归为一行。分组行的 `market_hash_name` 是分组名称（例如 `AK-47 | Redline`），`item_id` 是其分组 ID，`lowest_price` 和 `listing_count` 涵盖所有磨损。`item_id` 为 `null` 的行是以精确名称表示的单件饰品。`listings_query` 对两种行都有效。

搜索返回的是饰品，而不是挂单。要按印花、布章或挂件查找挂单，或搜索饰品描述，请发送[不指定饰品的 listings 请求](live-steam-listings.md#不指定饰品的请求)。

## 错误

Steam 没有的类别值返回 `400`，`details.code` 为 `unknown_value`，`details.allowed_values` 列出 Steam 有的值。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/steam/search/options

返回搜索请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。以下字段有可选值：

| `field` | 可选值 |
| --- | --- |
| `filters.weapon`、`filters.wear`、`filters.quality`、`filters.rarity`、`filters.collection`、`filters.item_type` | Steam 对该类别的标签 |
| `filters.tournament`、`filters.team`、`filters.player` | 赛事、战队和职业选手 |
| 胶囊和类别筛选条件 | Steam 对该类别的标签 |
| `sort` | 可用的排序 |

每个选项的 `query` 是应用了该选项的完整搜索请求。

```json
{
  "field": "filters.collection",
  "contains": "Gallery"
}
```

### 请求

`POST https://api.cs2.sh/v1/live/steam/search/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/search/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "field": "filters.collection",
  "contains": "Gallery"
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
    "field": "filters.collection",
    "contains": "Gallery",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/search/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/search/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "field": "filters.collection",
    "contains": "Gallery"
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
        "field": "filters.collection",
        "contains": "Gallery",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/search/options", bytes.NewReader(body))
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
  field = "filters.collection",
  contains = "Gallery"
)

resp <- request("https://api.cs2.sh/v1/live/steam/search/options") |>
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
  "field": "filters.collection",
  "market": "steam",
  "metadata": {
    "source": "adopted_steam_metadata",
    "adopted_at": "2026-12-19T13:43:28.988Z",
    "fetched_at": "2026-12-19T13:43:28.988Z",
    "expires_at": "2026-12-19T19:43:28.988Z",
    "generation": "faa9fe58a0412705dfcc0e52"
  },
  "operation": "search",
  "options": [
    {
      "label": "The Gallery Collection",
      "field": "filters.collection",
      "query": {
        "path": "/v1/live/steam/search",
        "body": {
          "filters": {
            "collection": "set_community_34"
          }
        }
      }
    }
  ],
  "page": {
    "page_size": 20,
    "has_next": false,
    "next_cursor": null,
    "total_count": 1,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:54.666723717Z"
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
