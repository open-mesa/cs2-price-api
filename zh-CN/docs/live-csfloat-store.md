# POST /v1/live/csfloat/store

> https://cs2.sh/zh-cn/docs/live-csfloat-store

按 SteamID64 获取 CSFloat 单个卖家的当前挂单：一口价或拍卖挂单，带磨损、图案模板、印花和价格。

返回 CSFloat 单个卖家的当前挂单。

所有套餐均可使用，[Developer 每分钟 30 次请求，Scale 每分钟 180 次](pricing.md#实时限额)。每个请求针对一个卖家，每页最多 50 个挂单。

价格以 USD 计，不做换算。数据是实时的。

## 输入

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `seller_id` | 是 | [卖家的 SteamID64](live-csfloat.md#id)，为 17 位数字的字符串。 |
| `listing_type` | 否 | `buy_now` 或 `auction`。见[挂单类型](live-csfloat.md#挂单类型)。省略时，请求返回一口价挂单。 |
| `market_hash_name` | 否 | 一个精确的饰品名称。只返回店铺中的该饰品。 |
| `filters` | 否 | 见[筛选条件](#筛选条件)。 |
| `sort` | 否 | 见[排序](#排序)。 |
| `raw_response` | 否 | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)，而不是 CSFloat 的 JSON。 |

```json
{
  "seller_id": "76561198108734820",
  "filters": { "max_price": 100 },
  "sort": { "field": "price" }
}
```

该 ID 是结构化 [listings](live-csfloat-listings.md) 数据行的 `seller_id`，该数据行的 `store_query` 就是这个请求。

## 筛选条件

所有筛选条件都是可选的，挂单必须全部匹配。店铺接受的筛选条件比 [listings](live-csfloat-listings.md#筛选条件) 少。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_price`、`max_price` | `number` | 挂单价格，以 USD 计，包含两端。仅限一口价挂单。 |
| `min_float`、`max_float` | `number` | 磨损值，0 到 1，包含两端。 |
| `paint_seeds` | `integer[]` | 要匹配的图案模板。店铺每个请求只接受恰好一个。 |
| `stickers` | `object` | 最多 5 个 `entries`，每个按 `name` 或 `id` 指定，挂单必须全部具备。店铺不接受 `count`、`slot` 或 `category`。 |

此操作的 `market_parameters` 不接受任何参数。

## 排序

`sort.direction` 会反转有默认方向的字段。

| `sort.field` | 方向 | 顺序 |
| --- | --- | --- |
| `price` | 默认升序 | 按价格。仅限一口价。 |
| `float` | 默认升序 | 按磨损。 |
| `created_at` | 仅降序 | 最新的挂单在前。 |

## 请求

`POST https://api.cs2.sh/v1/live/csfloat/store`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/store \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "seller_id": "76561198108734820",
  "filters": {
    "max_price": 100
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
    "seller_id": "76561198108734820",
    "filters": {
        "max_price": 100,
    },
    "sort": {
        "field": "price",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/store",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/store", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "seller_id": "76561198108734820",
    "filters": {
      "max_price": 100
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
        "seller_id": "76561198108734820",
        "filters": map[string]any{
            "max_price": 100,
        },
        "sort": map[string]any{
            "field": "price",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/store", bytes.NewReader(body))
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
  seller_id = "76561198108734820",
  filters = list(
    max_price = 100
  ),
  sort = list(
    field = "price"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/store") |>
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
        "id": "1048314219952475745",
        "listing_type": "buy_now",
        "price": 0.3,
        "currency": "USD",
        "seller_id": "76561198108734820",
        "created_at": "2026-12-02T19:06:26.773805Z",
        "item": {
          "market_hash_name": "P90 | Grim (Well-Worn)",
          "variant": null,
          "float": 0.39755484461784363,
          "paint_seed": 123,
          "paint_index": 611,
          "stickers": [
            {
              "name": "Sticker | Patsi (Glitter) | Antwerp 2022",
              "slot": 0,
              "wear": null
            },
            {
              "name": "Sticker | Patsi (Glitter) | Antwerp 2022",
              "slot": 1,
              "wear": null
            },
            {
              "name": "Sticker | Patsi (Glitter) | Antwerp 2022",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | Patsi (Glitter) | Antwerp 2022",
              "slot": 3,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": "54316463799",
          "inspect_link": "steam://rungame/730/76561202255233023/+csgo_econ_action_preview%200010B7ED8DACCA01181320E3042803300438CF98AEF603407B620A080010F52C1D00000000620A080110F52C1D00000000620A080210F52C1D00000000620A080310F52C1D0000000047104918",
          "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhx8bf_jdk_6v-V6N_Kf2eMWqVxedjva9qGHHqk0l36jyEwomocnyRawMlCpEjROZZtxS_x9bvNOnqs1CKio1C02yg2ZRsFRzK"
        },
        "detail_query": {
          "path": "/v1/live/csfloat/listing_detail",
          "body": {
            "listing": {
              "listing_id": "1048314219952475745"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/csfloat/store",
          "body": {
            "seller_id": "76561198108734820"
          }
        }
      },
      {
        "id": "1038434487236693649",
        "listing_type": "buy_now",
        "price": 0.45,
        "currency": "USD",
        "seller_id": "76561198108734820",
        "created_at": "2026-11-05T12:47:54.937899Z",
        "item": {
          "market_hash_name": "StatTrak™ P250 | Iron Clad (Battle-Scarred)",
          "variant": null,
          "float": 0.48127955198287964,
          "paint_seed": 347,
          "paint_index": 592,
          "stickers": [
            {
              "name": "Sticker | Toxic Wave Rider",
              "slot": 0,
              "wear": null
            },
            {
              "name": "Sticker | Toxic Wave Rider",
              "slot": 1,
              "wear": null
            },
            {
              "name": "Sticker | Toxic Wave Rider",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | Toxic Wave Rider",
              "slot": 3,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": "54106758067",
          "inspect_link": "steam://rungame/730/76561202255233023/+csgo_econ_action_preview%200010B3B78EC8C901182420D0042803300938C6D4D9F70340DB02480050B90A620A080010F3251D00000000620A080110F3251D00000000620A080210F3251D00000000620A080310F3251D00000000BB31CEDC",
          "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLhzMOwwiVI0OL8PfRSLfWHD2uv0e94te16cCG2lAs-_W3Qn9ehdHOTaA51W5pwR-UP5xGww4C1MePg7gHeiI9ExCn6hykbvCp1o7FV59VacmE"
        },
        "detail_query": {
          "path": "/v1/live/csfloat/listing_detail",
          "body": {
            "listing": {
              "listing_id": "1038434487236693649"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/csfloat/store",
          "body": {
            "seller_id": "76561198108734820"
          }
        }
      },
      "..."
    ],
    "warnings": []
  },
  "market": "csfloat",
  "operation": "store",
  "page": {
    "page_size": 50,
    "has_next": true,
    "next_cursor": "eyJ2IjoxLCJrIjoi...",
    "total_count": 322,
    "total_exact": true,
    "cursor_expires_at": "2026-12-19T16:41:49Z"
  },
  "response_time": "2026-12-19T16:26:49.032441232Z"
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

默认情况下，`data` 是 CSFloat 自身的 JSON，价格以美分计。`raw_response: false` 时，`data.listings[]` 中每个挂单对应一个 [LiveListing](objects.md#livelisting)，字段与 [listings](live-csfloat-listings.md#响应数据) 数据行相同。拍卖数据行另有 `auction` 对象。

## 说明

CSFloat 可能在最后一批挂单之后仍返回 cursor，因此最后一页可能为空。

按 `float` 排序时，`page.total_count` 为 `null`。CSFloat 的总数包含没有磨损值的饰品，而按磨损排序会略去这些饰品。

## 错误

CSFloat 上不存在的卖家，或店铺设为私密的卖家，返回 `404`，`details.field` 为 `seller_id`。

`listing_type` 为 `auction` 时，`min_price`、`max_price` 以及值为 `price` 的 `sort.field` 返回 `400`，因为拍卖不能按价格筛选或排序。

其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/csfloat/store/options

返回店铺请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。以下字段有可选值：

| `field` | 可选值 | 需要指定卖家 |
| --- | --- | --- |
| `sort` | 可用的排序 | 否 |
| `listing_type` | 挂单类型 | 否 |

要获取某一种挂单类型的可选值，请把 `listing_type` 与 `field` 一起发送。每个选项的 `query` 是应用了该选项的店铺请求。可选值请求中没有 `seller_id` 时，请在 POST 之前把它加到 `query.body` 中。

```json
{
  "listing_type": "auction",
  "field": "sort"
}
```

印花名称来自 [listings 的可选值路径](live-csfloat-listings.md#post-v1livecsfloatlistingsoptions)。

### 请求

`POST https://api.cs2.sh/v1/live/csfloat/store/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/store/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "listing_type": "auction",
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
    "listing_type": "auction",
    "field": "sort",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/store/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/store/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "listing_type": "auction",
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
        "listing_type": "auction",
        "field": "sort",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/store/options", bytes.NewReader(body))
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
  listing_type = "auction",
  field = "sort"
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/store/options") |>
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
            "const": "price"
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
            "const": "price"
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
            "const": "float"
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
            "const": "float"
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
            "const": "created_at"
          },
          "direction": {
            "const": "desc",
            "default": "desc"
          }
        },
        "required": [
          "field"
        ]
      }
    ]
  },
  "market": "csfloat",
  "operation": "store",
  "options": [
    {
      "label": "price asc",
      "query": {
        "path": "/v1/live/csfloat/store",
        "body": {
          "sort": {
            "field": "price",
            "direction": "asc"
          },
          "listing_type": "auction"
        }
      }
    },
    {
      "label": "price desc",
      "query": {
        "path": "/v1/live/csfloat/store",
        "body": {
          "sort": {
            "field": "price",
            "direction": "desc"
          },
          "listing_type": "auction"
        }
      }
    },
    {
      "label": "float asc",
      "query": {
        "path": "/v1/live/csfloat/store",
        "body": {
          "sort": {
            "field": "float",
            "direction": "asc"
          },
          "listing_type": "auction"
        }
      }
    },
    "..."
  ],
  "response_time": "2026-12-19T16:26:49.518475422Z"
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
