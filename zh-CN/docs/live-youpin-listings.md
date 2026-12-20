# POST /v1/live/youpin/listings

> https://cs2.sh/zh-cn/docs/live-youpin-listings

Youpin（youpin898）上 CS2 饰品的当前挂单，带磨损、图案模板、相位和印花：一口价、租赁、拍卖和预售，以 CNY 计。

返回 Youpin 上单个饰品的当前挂单，每个挂单包含价格、磨损、图案模板、相位或等级、印花和卖家。

所有套餐均可使用，[Developer 每分钟 6 次请求，Scale 每分钟 36 次](pricing.md#实时限额)。每个请求针对一件饰品，每页最多 20 个挂单。

价格以 CNY 计，不做换算。数据是实时的。

## 输入

发送 `market_hash_name` 和 `item_id` 二者恰好其一。其余字段均为可选。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `market_hash_name` | `string` | 饰品。名称中带相位或等级时，只返回该变体。 |
| `item_id` | `string` | 饰品的 Youpin [模板 ID](live-youpin.md#id)。 |
| `listing_type` | `string` | `buy_now`、`rental`、`auction` 或 `pre_sale`。见[挂单类型](live-youpin.md#挂单类型)。省略时，请求返回一口价挂单。 |
| `filters` | `object` | 见[筛选条件](#筛选条件)。 |
| `sort` | `object` | 见[排序](#排序)。 |
| `raw_response` | `boolean` | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)。省略时，`data` 为 Youpin 自身的 JSON。 |

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": { "max_float": 0.2, "max_price": 300 },
  "sort": { "field": "price" }
}
```

## 筛选条件

所有筛选条件都是可选的。一口价挂单接受以下全部筛选条件，租金和押金筛选条件除外。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_price`、`max_price` | `number` | 挂单价格，以 CNY 计，包含两端。 |
| `min_float`、`max_float` | `number` | 磨损值，0 到 1，包含两端。两者都可以单独发送。 |
| `min_fade`、`max_fade` | `number` | 渐变百分比，0 到 100，适用于有渐变的饰品。 |
| `paint_seeds` | `integer[]` | 图案模板。Youpin 每个请求只接受恰好一个。 |
| `phase` | `string` | 饰品具有的 Doppler 相位或宝石，例如 `Phase 2` 或 `Ruby`。 |
| `tier` | `string` | 饰品具有的等级，例如 `Tier 1`。不能与 `phase` 一起发送。 |
| `stickers` | `object` | 饰品上的印花。见[印花、布章与挂件](#印花布章与挂件)。 |
| `patches` | `object` | 饰品上的布章。 |
| `charms` | `object` | 是否挂有挂件。 |
| `has_name_tag` | `boolean` | 饰品是否有名称标签。 |
| `charm_pattern` | `integer` | 仅限挂件饰品。挂件的确切图案值。 |
| `min_charm_pattern`、`max_charm_pattern` | `integer` | 仅限挂件饰品。图案值区间。两者都要发送。 |
| `pattern_preset` | `string` | 仅限挂件饰品。Youpin 为该饰品命名的图案分组之一。 |
| `fast_delivery` | `true` | 只返回 Youpin 标记为快速发货的挂单。 |
| `group_identical` | `boolean` | Youpin 把相同的挂单合并为一行。 |
| `min_short_daily_rent`、`max_short_daily_rent` | `number` | 仅限租赁。短租日租金，以 CNY 计。 |
| `min_long_daily_rent`、`max_long_daily_rent` | `number` | 仅限租赁。长租日租金，以 CNY 计。发送上限时需要一个大于 0 的下限。 |
| `min_deposit`、`max_deposit` | `number` | 仅限租赁。押金，以 CNY 计。 |

其他挂单类型接受的筛选条件较少：

| `listing_type` | 筛选条件 |
| --- | --- |
| `rental` | 一口价接受的全部筛选条件，`min_price`、`max_price` 和 `group_identical` 除外，另加租金和押金筛选条件。 |
| `auction` | `min_price`、`max_price`、`min_float`、`max_float`、`paint_seeds`、`has_name_tag`、`charms`，以及仅按 `name` 指定的 `stickers`。 |
| `pre_sale` | `min_price`、`max_price`、`min_float`、`max_float`、`paint_seeds`、`phase`、`has_name_tag`、`charms`，以及仅按 `presence` 指定的 `stickers`。 |

`weapon`、`finish`、`wear` 和 `quality` 也会被接受，但 cs2.sh 只用它们核对饰品，不一致时返回 `400`。

Youpin 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

### 印花、布章与挂件

`filters.stickers` 接受以下三种形式之一：

| 形式 | 含义 |
| --- | --- |
| `entries` | 最多 5 个印花，每个按 `name`（例如 `Sticker \| Crown (Foil)`）或按 `category` 指定。挂单必须全部具备。 |
| `preset` | Youpin 的预设印花组合之一：`four_holo`、`four_foil`、`four_gold`、`four_shining`、`five_holographic`、`five_gold_sticker`、`five_bright` 或 `five_shining`。 |
| `presence` | `present` 表示有任意印花，`absent` 表示没有印花。 |

条目可以带 `count`（该印花的张数）或 `slot`（0 到 4，即其位置），但不能两者都带。要么每个条目都给出 `slot`，要么都不给。`"unscraped": true` 要求饰品上的每个印花都未被刮擦。

预设印花组合匹配四张或五张该类型的印花，不一定是同一种印花。

`filters.patches` 接受 `presence`，或最多 5 个按 `name` 指定的 `entries`，每个可带 `count`。`filters.charms` 只接受 `presence`，因为 Youpin 无法按所挂的是哪个挂件来筛选。

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "stickers": { "entries": [{ "name": "Sticker | Crown (Foil)", "slot": 0 }] },
    "charms": { "presence": "absent" }
  }
}
```

## 排序

`sort.direction` 会反转字段的默认方向。省略 `sort` 时，挂单按 Youpin 的默认顺序返回。

| `listing_type` | `sort.field` |
| --- | --- |
| `buy_now` | `price`、`float`、`charm_pattern`（默认升序），`created_at` 和 `heat`（仅降序） |
| `rental` | `short_daily_rent`、`long_daily_rent`、`deposit`、`float`（默认升序），`heat`（仅降序） |
| `auction` | `bid_count`（默认降序），`expires_at`（默认升序） |
| `pre_sale` | `price`、`float`、`delivery_time`、`compensation`（默认升序） |

`heat` 是 Youpin 的热度排序。`charm_pattern` 需要挂件饰品，而且并非每件饰品的租赁挂单都提供 `float` 排序。饰品没有的排序返回 `400`。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/listings`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/listings \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "max_float": 0.2,
    "max_price": 300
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
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "filters": {
        "max_float": 0.2,
        "max_price": 300,
    },
    "sort": {
        "field": "price",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/listings",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/listings", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "filters": {
      "max_float": 0.2,
      "max_price": 300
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
        "market_hash_name": "AK-47 | Redline (Field-Tested)",
        "filters": map[string]any{
            "max_float": 0.2,
            "max_price": 300,
        },
        "sort": map[string]any{
            "field": "price",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/listings", bytes.NewReader(body))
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
    max_float = 0.2,
    max_price = 300
  ),
  sort = list(
    field = "price"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/listings") |>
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
        "id": "2116522522",
        "listing_type": "buy_now",
        "price": 260,
        "currency": "CNY",
        "seller_id": "7649752",
        "created_at": null,
        "item": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "variant": null,
          "float": 0.19043979048728943,
          "paint_seed": 581,
          "paint_index": 282,
          "stickers": [
            {
              "name": "Sticker | Bad News Eagles (Glitter) | Antwerp 2022",
              "slot": 0,
              "wear": null
            },
            {
              "name": "Sticker | Bad News Eagles (Glitter) | Antwerp 2022",
              "slot": 1,
              "wear": null
            },
            {
              "name": "Sticker | Killjoy",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | Battle Scarred",
              "slot": 3,
              "wear": null
            },
            {
              "name": "Sticker | NiKo (Glitter) | Shanghai 2024",
              "slot": 1,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/b3103b2cbf0047c690397e3111a71e51.png"
        },
        "detail_query": {
          "path": "/v1/live/youpin/listing_detail",
          "body": {
            "listing": {
              "listing_id": "2116522522"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/youpin/store",
          "body": {
            "seller_id": "7649752"
          }
        }
      },
      {
        "id": "2118425424",
        "listing_type": "buy_now",
        "price": 260,
        "currency": "CNY",
        "seller_id": "3536737",
        "created_at": null,
        "item": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "variant": null,
          "float": 0.19628873467445374,
          "paint_seed": 831,
          "paint_index": 282,
          "stickers": [
            {
              "name": "Sticker | donk (Champion) | Shanghai 2024",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | FaZe Clan (Holo) | Paris 2023",
              "slot": 3,
              "wear": null
            },
            {
              "name": "Sticker | FaZe Clan (Holo) | Paris 2023",
              "slot": 0,
              "wear": null
            },
            {
              "name": "Sticker | FaZe Clan (Holo) | Paris 2023",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | FaZe Clan (Holo) | Paris 2023",
              "slot": 2,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/b3103b2cbf0047c690397e3111a71e51.png"
        },
        "detail_query": {
          "path": "/v1/live/youpin/listing_detail",
          "body": {
            "listing": {
              "listing_id": "2118425424"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/youpin/store",
          "body": {
            "seller_id": "3536737"
          }
        }
      },
      "..."
    ],
    "warnings": []
  },
  "market": "youpin",
  "operation": "listings",
  "page": {
    "page_size": 20,
    "has_next": true,
    "next_cursor": "eyJ2IjoxLCJrIjoi...",
    "total_count": 153,
    "total_exact": false,
    "cursor_expires_at": "2026-12-19T16:41:33Z"
  },
  "response_time": "2026-12-19T16:26:33.587535608Z"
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

`raw_response: false` 时，`data.listings[]` 中每个挂单对应一个 [LiveListing](objects.md#livelisting)：

| 字段 | 描述 |
| --- | --- |
| `id` | 挂单 ID。 |
| `listing_type` | `buy_now`、`rental`、`auction` 或 `pre_sale`。 |
| `price`、`currency` | 以 CNY 计的价格，租赁挂单为 `null`。 |
| `seller_id` | 卖家的 Youpin 用户 ID。 |
| `item` | 饰品，为一个 [LiveItem](objects.md#liveitem)：`market_hash_name`、`variant`、`float`、`paint_seed`、`paint_index`、`stickers[]`、`charms[]`、`patches[]`、`name_tag` 等。 |
| `rental` | 仅限租赁：`short_daily_rent`、`long_daily_rent`、`deposit`、`max_days`。 |
| `auction` | 仅限拍卖：`starting_price`、`current_bid`、`buyout_price`、`bid_count`、`expires_at`。 |
| `pre_sale` | 仅限预售：`delivery_time`、`compensation`。 |
| `detail_query` | 该挂单的[挂单详情](live-youpin-listing-detail.md)请求。 |
| `store_query` | 其卖家的[店铺](live-youpin-store.md)请求。 |

## 说明

挂单数据行是 Youpin 对饰品的简略形式。它的 `detail_query` 返回完整的挂单。

数据行的 `item.asset_id` 和 `item.inspect_link` 为 `null`。[检视链接](live-youpin-inspect-links.md)会按数据行的 `id` 返回这两项。

拍卖数据行没有挂单详情，因此其 `detail_query` 为 `null`。它们的 `id` 是拍卖的 ID，印花的 `slot` 为 `null`。拍卖的 `price` 是起拍价与当前出价中较高的一个，买断价为 `auction.buyout_price`。

租赁给出的是日租金，cs2.sh 不会按租期计算总价。

`pre_sale.delivery_time` 为 UTC 时间。Youpin 以中国时间显示它且不带年份，因此 cs2.sh 取最接近当前的年份。

最后一页的行数可能不足一页，也可能为空。

## 错误

当名称不在 [schema](schema.md) 中，或饰品没有你发送的相位、等级或预设时，请求返回 `400`，`details.code` 为 `unknown_value`。cs2.sh 知道饰品的可选值时，`details.allowed_values` 会列出它们。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/listings/options

返回挂单请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。以下字段有可选值：

| `field` | 可选值 | 需要指定饰品 |
| --- | --- | --- |
| `filters.phase`、`filters.tier` | 饰品具有的相位、宝石或等级 | 是 |
| `filters.pattern_preset` | Youpin 为挂件饰品提供的图案分组 | 是 |
| `filters.stickers.entries[].name` | 印花名称 | 否 |
| `filters.stickers.entries[].category` | 印花系列 | 否 |
| `filters.stickers.preset` | 饰品具有的预设印花组合 | 是 |
| `filters.patches.entries[].name` | 布章名称 | 是 |
| `sort` | 可用的排序 | 否 |
| `listing_type` | 挂单类型 | 否 |

要获取某一种挂单类型的可选值，请把 `listing_type` 与 `field` 一起发送。每个选项的 `query` 是应用了该选项的完整挂单请求，印花选项会追加到你请求中已有的印花上。

```json
{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "field": "filters.phase"
}
```

印花名称的可选值是建议值，因此 `completeness` 为 `partial`。Youpin 按印花的完整英文名称匹配，包括不在列表中的名称。

### 请求

`POST https://api.cs2.sh/v1/live/youpin/listings/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/listings/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "field": "filters.phase"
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
    "field": "filters.phase",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/listings/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/listings/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "★ Karambit | Doppler (Factory New)",
    "field": "filters.phase"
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
        "field": "filters.phase",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/listings/options", bytes.NewReader(body))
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
  field = "filters.phase"
)

resp <- request("https://api.cs2.sh/v1/live/youpin/listings/options") |>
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
  "field": "filters.phase",
  "market": "youpin",
  "metadata": {
    "fetched_at": "2026-12-19T15:06:41.241140+00:00",
    "expires_at": "2026-12-19T21:06:41.241140+00:00"
  },
  "operation": "listings",
  "options": [
    {
      "label": "Phase 1",
      "field": "filters.phase",
      "query": {
        "path": "/v1/live/youpin/listings",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "filters": {
            "phase": "P1"
          }
        }
      }
    },
    {
      "label": "Phase 2",
      "field": "filters.phase",
      "query": {
        "path": "/v1/live/youpin/listings",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "filters": {
            "phase": "P2"
          }
        }
      }
    },
    {
      "label": "Phase 3",
      "field": "filters.phase",
      "query": {
        "path": "/v1/live/youpin/listings",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "filters": {
            "phase": "P3"
          }
        }
      }
    },
    "..."
  ],
  "page": {
    "page_size": 50,
    "has_next": false,
    "next_cursor": null,
    "total_count": 7,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:34.071380333Z"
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
