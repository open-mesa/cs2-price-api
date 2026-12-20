# POST /v1/live/youpin/store

> https://cs2.sh/zh-cn/docs/live-youpin-store

按用户 ID 获取 Youpin（youpin898）单个卖家的挂单：出售、出租或预售的饰品，带磨损和印花，以 CNY 计。

返回 Youpin 单个卖家的挂单，无论是出售、出租还是预售。

所有套餐均可使用，[Developer 每分钟 6 次请求，Scale 每分钟 36 次](pricing.md#实时限额)。每个请求针对一个卖家，每页最多 100 个挂单。

价格以 CNY 计，不做换算。数据是实时的。

## 输入

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `seller_id` | `string` | 必填。卖家的 Youpin 用户 ID，为纯数字字符串。 |
| `listing_type` | `string` | `buy_now`、`rental` 或 `pre_sale`。省略时，请求返回该卖家的一口价挂单。 |
| `search` | `string` | Youpin 用来匹配该卖家饰品[中文名称](live-youpin.md#文本搜索)的文本。 |
| `filters` | `object` | 见[筛选条件](#筛选条件)。 |
| `sort` | `object` | 见[排序](#排序)。 |
| `raw_response` | `boolean` | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)。省略时，`data` 为 Youpin 自身的 JSON。 |

```json
{
  "seller_id": "6674377",
  "filters": { "weapon": "AK-47", "max_price": 500 },
  "sort": { "field": "price" }
}
```

该 ID 是结构化挂单数据行的 `seller_id`，该数据行的 `store_query` 就是这个请求。

店铺无法缩小到单件饰品，因此 `market_hash_name` 和 `item_id` 返回 `400`。请用 `search` 或 `weapon` 筛选条件缩小范围。

## 筛选条件

店铺的筛选条件比 [listings](live-youpin-listings.md) 少，且取决于挂单类型。

| 筛选条件 | 类型 | 挂单类型 | 含义 |
| --- | --- | --- | --- |
| `weapon` | `string` 或 `string[]` | `buy_now` | 一个武器名称，或最多 20 个，例如 `AK-47`。 |
| `min_price`、`max_price` | `number` | `buy_now` | 挂单价格，以 CNY 计，包含两端。 |
| `min_short_daily_rent`、`max_short_daily_rent` | `number` | `rental` | 短租日租金，以 CNY 计。 |
| `min_long_daily_rent`、`max_long_daily_rent` | `number` | `rental` | 长租日租金，以 CNY 计。发送上限时需要一个大于 0 的下限。 |

预售店铺不接受筛选条件，`search` 适用于全部三种挂单类型。

## 排序

| `listing_type` | `sort.field` |
| --- | --- |
| `buy_now` | `price` |
| `rental` | `short_daily_rent`、`long_daily_rent`、`deposit` |
| `pre_sale` | 无 |

所有排序默认升序。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/store`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/store \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "seller_id": "6674377",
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
    "seller_id": "6674377",
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/store",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/store", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "seller_id": "6674377",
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
        "seller_id": "6674377",
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/store", bytes.NewReader(body))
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
  seller_id = "6674377",
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/store") |>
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
    "listings": [
      {
        "id": "2119918268",
        "listing_type": "buy_now",
        "price": 996.49,
        "currency": "CNY",
        "seller_id": "6674377",
        "created_at": null,
        "item": {
          "market_hash_name": "★ Sport Gloves | Omega (Field-Tested)",
          "variant": null,
          "float": 0.3788034915924072,
          "paint_seed": 251,
          "paint_index": 10047,
          "stickers": [],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/2f2c7598b7d34898a2199b6f0740f8d8.png"
        },
        "detail_query": {
          "path": "/v1/live/youpin/listing_detail",
          "body": {
            "listing": {
              "listing_id": "2119918268"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/youpin/store",
          "body": {
            "seller_id": "6674377"
          }
        }
      },
      {
        "id": "2117603516",
        "listing_type": "buy_now",
        "price": 4983.74,
        "currency": "CNY",
        "seller_id": "6674377",
        "created_at": null,
        "item": {
          "market_hash_name": "StatTrak™ M4A1-S | Printstream (Factory New)",
          "variant": null,
          "float": 0.06977815926074982,
          "paint_seed": 77,
          "paint_index": 984,
          "stickers": [
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | s1mple (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/37119f5ac98349f0b6d6a2a8382ff637.png"
        },
        "detail_query": {
          "path": "/v1/live/youpin/listing_detail",
          "body": {
            "listing": {
              "listing_id": "2117603516"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/youpin/store",
          "body": {
            "seller_id": "6674377"
          }
        }
      },
      "..."
    ],
    "warnings": [
      {
        "index": 54,
        "field": "item.variant",
        "code": "unknown_variant"
      }
    ]
  },
  "market": "youpin",
  "operation": "store",
  "page": {
    "page_size": 100,
    "has_next": false,
    "next_cursor": null,
    "total_count": 65,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:42.057535402Z"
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

`raw_response: false` 时，`data.listings[]` 中每个挂单对应一个 [LiveListing](objects.md#livelisting)，与 [listings](live-youpin-listings.md#响应数据) 返回的结构相同。租赁数据行带有 `rental` 对象，预售数据行带有 `pre_sale` 对象。没有任何挂单的卖家返回 `200`，不含数据行。

## 说明

店铺没有拍卖挂单类型。卖家的拍卖会出现在该饰品带 `"listing_type": "auction"` 的 [listings](live-youpin-listings.md) 中。

## 错误

店铺请求返回[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/store/options

返回店铺请求中某个字段的有效[可选值](live-overview.md#筛选可选值)，不需要指定卖家。以下字段有可选值：

| `field` | 可选值 |
| --- | --- |
| `filters.weapon` | 店铺可用于筛选的武器名称 |
| `sort` | 该挂单类型可用的排序 |
| `listing_type` | 挂单类型 |

要获取某一种挂单类型的可选值，请把 `listing_type` 与 `field` 一起发送。每个选项的 `query` 是应用了该选项的店铺请求。可选值请求中没有 `seller_id` 时，请在 POST 之前把它加到 `query.body` 中。

```json
{
  "listing_type": "rental",
  "field": "sort"
}
```

### 请求

`POST https://api.cs2.sh/v1/live/youpin/store/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/store/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "listing_type": "rental",
  "field": "sort"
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
    "listing_type": "rental",
    "field": "sort",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/store/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/store/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "listing_type": "rental",
    "field": "sort"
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
        "listing_type": "rental",
        "field": "sort",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/store/options", bytes.NewReader(body))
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
  listing_type = "rental",
  field = "sort"
)

resp <- request("https://api.cs2.sh/v1/live/youpin/store/options") |>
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
  "constraints": {
    "description": "Choose a ranking field; direction defaults to that field's documented direction. Item and listing-type restrictions apply.",
    "oneOf": [
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "short_daily_rent"
          },
          "direction": {
            "const": "asc",
            "default": "asc"
          }
        },
        "required": [
          "field"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "short_daily_rent"
          },
          "direction": {
            "const": "desc"
          }
        },
        "required": [
          "field",
          "direction"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "long_daily_rent"
          },
          "direction": {
            "const": "asc",
            "default": "asc"
          }
        },
        "required": [
          "field"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "long_daily_rent"
          },
          "direction": {
            "const": "desc"
          }
        },
        "required": [
          "field",
          "direction"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "deposit"
          },
          "direction": {
            "const": "asc",
            "default": "asc"
          }
        },
        "required": [
          "field"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "deposit"
          },
          "direction": {
            "const": "desc"
          }
        },
        "required": [
          "field",
          "direction"
        ]
      }
    ]
  },
  "market": "youpin",
  "operation": "store",
  "options": [
    {
      "label": "short_daily_rent asc",
      "query": {
        "path": "/v1/live/youpin/store",
        "body": {
          "sort": {
            "field": "short_daily_rent",
            "direction": "asc"
          },
          "listing_type": "rental"
        }
      }
    },
    {
      "label": "short_daily_rent desc",
      "query": {
        "path": "/v1/live/youpin/store",
        "body": {
          "sort": {
            "field": "short_daily_rent",
            "direction": "desc"
          },
          "listing_type": "rental"
        }
      }
    },
    {
      "label": "long_daily_rent asc",
      "query": {
        "path": "/v1/live/youpin/store",
        "body": {
          "sort": {
            "field": "long_daily_rent",
            "direction": "asc"
          },
          "listing_type": "rental"
        }
      }
    },
    "..."
  ],
  "response_time": "2026-12-19T16:26:42.534386224Z"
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
