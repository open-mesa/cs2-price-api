# POST /v1/live/youpin/search

> https://cs2.sh/zh-cn/docs/live-youpin-search

按武器、收藏品系列、稀有度、磨损、颜色、价格或印花在 Youpin（youpin898）上搜索 CS2 饰品，返回每件饰品以 CNY 计的最低价和挂单数。

返回与搜索匹配的 Youpin 饰品，每件饰品包含其最低价和挂单数。

所有套餐均可使用，[Developer 每分钟 6 次请求，Scale 每分钟 36 次](pricing.md#实时限额)。每个请求是一次搜索，每页最多 20 件饰品。

价格以 CNY 计，不做换算。数据是实时的。

## 输入

所有字段都是可选的。发送 `search`、`filters`，或两者都发。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `search` | `string` | Youpin 用来匹配其[中文饰品名称](live-youpin.md#文本搜索)的文本。 |
| `listing_type` | `string` | `buy_now`、`rental` 或 `auction`。省略时，搜索范围为一口价挂单。 |
| `filters` | `object` | 见[筛选条件](#筛选条件)。 |
| `sort` | `object` | 见[排序](#排序)。 |
| `raw_response` | `boolean` | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)。省略时，`data` 为 Youpin 自身的 JSON。 |

拍卖搜索还可以接受 `market_hash_name` 或 `item_id`，以返回单件饰品的拍卖。

```json
{
  "filters": {
    "weapon": "AK-47",
    "collection": "The Gallery Collection",
    "max_price": 500
  },
  "sort": { "field": "price" }
}
```

## 筛选条件

筛选条件用英文搜索 Youpin。每个筛选条件接受单个值，或最多 50 个值的列表。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `weapon` | `string` 或 `string[]` | 武器，例如 `AK-47`。不能与 `item_type` 一起发送。 |
| `item_type` | `string` 或 `string[]` | 饰品种类，用于不是武器的饰品。 |
| `quality` | `string` 或 `string[]` | 类别，例如 `normal` 或 `stattrak`。两者都包含 ★ 饰品。 |
| `rarity` | `string` 或 `string[]` | 饰品的稀有度。 |
| `wear` | `string` 或 `string[]` | 磨损，例如 `Field-Tested`。 |
| `collection` | `string` 或 `string[]` | 收藏品系列的英文名称，例如 `The Gallery Collection`。 |
| `color` | `string` 或 `string[]` | Youpin 自己对饰品的颜色分组。 |
| `knife_finish` | `string` 或 `string[]` | 刀的涂装。 |
| `sticker_slab` | `string` 或 `string[]` | 印花板（sticker slab）饰品。它不筛选武器上的印花。 |
| `min_price`、`max_price` | `number` | 饰品的最低挂单价格，以 CNY 计，包含两端。 |
| `stickers` | `object` | 有挂单带这些印花的饰品，形式与 [listings](live-youpin-listings.md#印花布章与挂件) 上相同。 |
| `min_short_daily_rent`、`max_short_daily_rent` | `number` | 仅限租赁。短租日租金，以 CNY 计。 |
| `min_long_daily_rent`、`max_long_daily_rent` | `number` | 仅限租赁。长租日租金，以 CNY 计。发送上限时需要一个大于 0 的下限。 |
| `min_deposit`、`max_deposit` | `number` | 仅限租赁。押金，以 CNY 计。 |

一口价搜索接受以上全部筛选条件，租金和押金筛选条件除外。其他挂单类型接受的较少：

| `listing_type` | 筛选条件 |
| --- | --- |
| `rental` | 一口价接受的全部筛选条件，`min_price`、`max_price` 和 `stickers` 除外，另加租金和押金筛选条件。 |
| `auction` | `weapon`、`min_price`、`max_price`，以及按 `name` 指定一个印花的 `stickers`。 |

[可选值路径](#post-v1liveyoupinsearchoptions)列出每个筛选条件接受的值。Youpin 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

## 排序

| `listing_type` | `sort.field` |
| --- | --- |
| `buy_now` | `price`、`listing_count`（默认升序），`ranking`（仅降序） |
| `rental` | `short_daily_rent`、`long_daily_rent`、`deposit`（默认升序），`ranking`（仅降序） |
| `auction` | `price`、`watcher_count`（默认升序），`bid_count`（默认降序） |

`ranking` 是 Youpin 自己的排序，也是省略 `sort` 时的默认排序。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/search`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/search \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "filters": {
    "weapon": "AK-47",
    "collection": "The Gallery Collection",
    "max_price": 500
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
    "filters": {
        "weapon": "AK-47",
        "collection": "The Gallery Collection",
        "max_price": 500,
    },
    "sort": {
        "field": "price",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/search",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/search", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "filters": {
      "weapon": "AK-47",
      "collection": "The Gallery Collection",
      "max_price": 500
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
        "filters": map[string]any{
            "weapon": "AK-47",
            "collection": "The Gallery Collection",
            "max_price": 500,
        },
        "sort": map[string]any{
            "field": "price",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/search", bytes.NewReader(body))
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
  filters = list(
    weapon = "AK-47",
    collection = "The Gallery Collection",
    max_price = 500
  ),
  sort = list(
    field = "price"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/search") |>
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
        "market_hash_name": "AK-47 | The Outsiders (Battle-Scarred)",
        "item_id": "109756",
        "lowest_price": 31,
        "listing_count": 75,
        "highest_buy_order": null,
        "buy_order_quantity": null,
        "currency": "CNY",
        "rental": {
          "short_daily_rent": 0.01,
          "long_daily_rent": 0.03,
          "deposit": 42.48,
          "listing_count": 12
        },
        "listings_query": {
          "path": "/v1/live/youpin/listings",
          "body": {
            "market_hash_name": "AK-47 | The Outsiders (Battle-Scarred)"
          }
        }
      },
      {
        "market_hash_name": "AK-47 | The Outsiders (Well-Worn)",
        "item_id": "109596",
        "lowest_price": 34,
        "listing_count": 98,
        "highest_buy_order": null,
        "buy_order_quantity": null,
        "currency": "CNY",
        "rental": {
          "short_daily_rent": 0.02,
          "long_daily_rent": 0.02,
          "deposit": 60,
          "listing_count": 24
        },
        "listings_query": {
          "path": "/v1/live/youpin/listings",
          "body": {
            "market_hash_name": "AK-47 | The Outsiders (Well-Worn)"
          }
        }
      },
      "..."
    ],
    "warnings": []
  },
  "market": "youpin",
  "operation": "search",
  "page": {
    "page_size": 20,
    "has_next": false,
    "next_cursor": null,
    "total_count": 10,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:35.006555285Z"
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

`raw_response: false` 时，`data.items[]` 中每件饰品对应一个 [LiveSearchItem](objects.md#livesearchitem)：

| 字段 | 描述 |
| --- | --- |
| `market_hash_name` | 饰品名称，可用于任何其他请求。 |
| `item_id` | 饰品的 Youpin 模板 ID。 |
| `lowest_price`、`listing_count` | 最便宜挂单的价格（以 CNY 计），以及挂单数。 |
| `highest_buy_order`、`buy_order_quantity` | 最优求购订单，以及买家想要的数量。 |
| `rental` | 仅限租赁搜索：`short_daily_rent`、`long_daily_rent`、`deposit`、`listing_count`。 |
| `listings_query` | 该饰品的 [listings](live-youpin-listings.md) 请求。 |

拍卖搜索返回的是拍卖而不是饰品，放在 `data.listings[]` 中。每个拍卖都是一个带有 `auction` 对象的 [LiveListing](objects.md#livelisting)。

## 说明

`stickers` 筛选条件与 `min_price`、`max_price` 或 `sort` 一起发送会返回 `400`，因为 Youpin 在印花筛选之前应用价格和排序，组合后的结果会是错的。要同时按印花和价格筛选，请对单件饰品使用 [listings](live-youpin-listings.md)。

拍卖搜索读取的是 Youpin 即将结束的拍卖列表，而不是 Youpin 上的所有拍卖。带 `"listing_type": "auction"` 的 [listings](live-youpin-listings.md) 可能返回搜索没有返回的某件饰品的拍卖。

预售无法搜索。请用 [listings](live-youpin-listings.md) 按饰品读取，或用 [store](live-youpin-store.md) 按卖家读取。

这里的 `page.total_count` 不精确，`page.total_exact` 为 `false`。

## 错误

Youpin 没有的筛选值返回 `400`，`details.code` 为 `unknown_value`。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/search/options

返回搜索请求中某个字段的有效[可选值](live-overview.md#筛选可选值)，不需要指定饰品。以下字段有可选值：

| `field` | 可选值 |
| --- | --- |
| `filters.weapon`、`filters.item_type`、`filters.quality`、`filters.rarity`、`filters.wear` | Youpin 的类别，为英文 |
| `filters.collection`、`filters.color`、`filters.knife_finish`、`filters.sticker_slab` | Youpin 的分组，为英文 |
| `filters.stickers.entries[].name`、`filters.stickers.entries[].category` | 印花名称和印花系列 |
| `filters.stickers.preset` | Youpin 的预设印花组合 |
| `sort` | 可用的排序 |
| `listing_type` | 挂单类型 |

要获取某一种挂单类型的可选值，请把 `listing_type` 与 `field` 一起发送。每个选项的 `query` 是应用了该选项的完整搜索请求。

```json
{
  "field": "filters.collection",
  "contains": "Gallery"
}
```

### 请求

`POST https://api.cs2.sh/v1/live/youpin/search/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/search/options \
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
    "https://api.cs2.sh/v1/live/youpin/search/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/search/options", {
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
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/search/options", bytes.NewReader(body))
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

resp <- request("https://api.cs2.sh/v1/live/youpin/search/options") |>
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
  "market": "youpin",
  "metadata": {
    "source": "public_query_schema_and_adopted_catalog",
    "generation": "f75ae4d1a783a09346b075dc",
    "fetched_at": null,
    "expires_at": null
  },
  "operation": "search",
  "options": [
    {
      "label": "The Gallery Collection",
      "query": {
        "path": "/v1/live/youpin/search",
        "body": {
          "filters": {
            "collection": "The Gallery Collection"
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
  "response_time": "2026-12-19T16:26:35.484599907Z"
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
