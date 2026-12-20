# POST /v1/live/csfloat/listings

> https://cs2.sh/zh-cn/docs/live-csfloat-listings

CSFloat 上单个饰品、一个分组或最多 50 个名称的当前挂单，可按磨损、图案模板、相位、印花、挂件和价格筛选。一口价或拍卖。

返回 CSFloat 上单个饰品、一组饰品或整个市场的当前挂单，每个挂单包含价格、磨损、图案模板、印花、挂件和卖家。它也是 CSFloat 的搜索：发送筛选条件而不带 `market_hash_name` 即可。

所有套餐均可使用，[Developer 每分钟 6 次请求，Scale 每分钟 36 次](pricing.md#实时限额)。每个请求针对一件饰品或一个分组、一个最多 50 个名称的列表，或整个市场，每页最多 50 个挂单。

价格以 USD 计，不做换算。数据是实时的。

## 输入

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `market_hash_name` | 否 | 一件饰品、一个[分组](live-csfloat.md#饰品名称)，或 1-50 个名称的列表。省略时，请求仅按筛选条件搜索整个 CSFloat。 |
| `listing_type` | 否 | `buy_now` 或 `auction`。见[挂单类型](live-csfloat.md#挂单类型)。省略时，请求返回一口价挂单。 |
| `filters` | 否 | 见[筛选条件](#筛选条件)。 |
| `sort` | 否 | 见[排序](#排序)。 |
| `raw_response` | 否 | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)，而不是 CSFloat 的 JSON。 |

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": { "max_float": 0.2, "max_price": 50 },
  "sort": { "field": "price" }
}
```

## 筛选条件

所有筛选条件都是可选的，挂单必须全部匹配。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_price`、`max_price` | `number` | 挂单价格，以 USD 计，包含两端。仅限一口价挂单。 |
| `min_float`、`max_float` | `number` | 磨损值，0 到 1，包含两端。两者都可以单独发送。 |
| `paint_seeds` | `integer[]` | 要匹配的图案模板，每个为 0 到 1000。 |
| `phase` | `string` | Doppler 或 Gamma Doppler 的相位或宝石，例如 `Phase 2` 或 `Ruby`。在 `market_hash_name` 中写完整的变体名称效果相同。 |
| `min_fade`、`max_fade` | `number` | 渐变百分比，0 到 100，适用于有渐变的饰品。 |
| `min_blue`、`max_blue` | `number` | 蓝色百分比，0 到 100，适用于 Case Hardened 饰品。 |
| `weapon` | `string` 或 `string[]` | 一个武器名称（例如 `AK-47`），或最多 50 个名称的列表。 |
| `finish` | `string` 或 `string[]` | 一个涂装名称（例如 `Redline`），或最多 50 个名称的列表。 |
| `wear` | `string` 或 `string[]` | 一个磨损名称（例如 `Factory New`），或一个列表。 |
| `quality` | `string` 或 `string[]` | `normal`、`stattrak`、`souvenir` 或 `highlight`，单个或列表。 |
| `rarity`、`collection` | `string` | 按名称指定的一个稀有度或一个收藏品系列。 |
| `item_type` | `string` | `skin`、`sticker`、`charm`、`patch`、`agent`、`container`、`collectible` 或 `music_kit`。 |
| `paint_indexes` | `integer[]` | 要匹配的涂装编号（paint index）。大多数情况下用 `finish` 名称即可，无需它们。 |
| `seller_id` | `string` | 卖家的 SteamID64。只返回该卖家的挂单。 |
| `stickers` | `object` | 饰品上的印花。见[印花、布章与挂件](#印花布章与挂件)。 |
| `patches` | `object` | 饰品上的布章。 |
| `charms` | `object` | 饰品上挂的一个挂件。 |
| `min_charm_pattern`、`max_charm_pattern` | `integer` | 仅限挂件饰品。图案值区间，0 到 100000。 |
| `curated` | `string` | `unique` 返回 CSFloat 精选的独特饰品。 |
| `sticker_target` | `string` | 印花筛选条件针对皮肤（`skins`）还是纪念品包（`packages`）。 |

`weapon`、`finish`、`wear` 和 `quality` 用于分组请求和全市场请求，因为完整的饰品名称已经确定了它们。

CSFloat 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

### 印花、布章与挂件

`filters.stickers` 接受以下两种形式之一：

| 形式 | 含义 |
| --- | --- |
| `entries` | 最多 20 个印花。挂单必须全部具备。 |
| `preset` | `four_identical`：同一种印花四张及以上，不论是哪种印花。 |

每个条目以恰好一种方式指定它匹配的对象：

| 条目字段 | 含义 |
| --- | --- |
| `name` | 完整的印花名称（`Sticker \| Crown (Foil)`）。 |
| `id` | CSFloat 对该印花的 ID，来自可选值路径，用于匹配多个印花的名称。 |
| `category` | 来自可选值路径的印花系列 ID，匹配该系列的任意印花。 |
| `slot_only` | `true` 并配合 `slot`：该位置上的任意印花。 |

条目还可以带 `count`（1 到 20，该印花的张数）或 `slot`（0 到 6，即其位置），但不能两者都带。

`filters.patches` 以相同形式接受 `entries`。`filters.charms` 接受一个按 `name` 或 `id` 指定的条目，可带 `min_pattern` 和 `max_pattern`（0 到 100000），作用于所挂挂件的图案值。

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "stickers": { "entries": [{ "name": "Sticker | Crown (Foil)", "count": 2 }] },
    "charms": { "entries": [{ "name": "Charm | Lil' Zen" }] }
  }
}
```

## 排序

`sort.direction` 会反转有默认方向的字段。省略 `sort` 时，一口价挂单按价格从低到高返回。

| `sort.field` | 方向 | 顺序 |
| --- | --- | --- |
| `price` | 默认升序 | 按价格。仅限一口价。 |
| `float` | 默认升序 | 按磨损。 |
| `created_at` | 仅降序 | 最新的挂单在前。 |
| `best_deal` | 仅降序 | CSFloat 的最划算排序。 |
| `discount` | 仅降序 | 折扣最大的在前，按 CSFloat 的计算方式。 |
| `float_rank` | 仅升序 | 按 CSFloat 的磨损排名。 |
| `expires_at` | 仅升序 | 最快结束的在前。用于拍卖。 |
| `bid_count` | 仅降序 | 出价次数最多的在前。用于拍卖。 |

## 请求

`POST https://api.cs2.sh/v1/live/csfloat/listings`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/listings \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "max_float": 0.2,
    "max_price": 50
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
        "max_price": 50,
    },
    "sort": {
        "field": "price",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/listings",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/listings", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "filters": {
      "max_float": 0.2,
      "max_price": 50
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
            "max_price": 50,
        },
        "sort": map[string]any{
            "field": "price",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/listings", bytes.NewReader(body))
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
    max_price = 50
  ),
  sort = list(
    field = "price"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/listings") |>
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
        "id": "1054381046449178290",
        "listing_type": "buy_now",
        "price": 37.13,
        "currency": "USD",
        "seller_id": null,
        "created_at": "2026-12-19T12:53:50.926470Z",
        "item": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "variant": null,
          "float": 0.19984400272369385,
          "paint_seed": 996,
          "paint_index": 282,
          "stickers": [
            {
              "name": "Sticker | MOUZ (Holo) | Paris 2023",
              "slot": 0,
              "wear": null
            },
            {
              "name": "Sticker | Into The Breach (Holo) | Paris 2023",
              "slot": 1,
              "wear": null
            },
            {
              "name": "Sticker | FaZe Clan (Holo) | Paris 2023",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | forZe eSports (Holo) | Paris 2023",
              "slot": 3,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": "54868692513",
          "inspect_link": "steam://rungame/730/76561202255233023/+csgo_econ_action_preview%200010A19CB7B3CC011807209A022805300438E8C7B2F20340E4076214080010A2341D000000003D0014713A45A0B3063C620A080110EA331D00000000621408021096341D000000003DE076823C45005C68BA6214080310FA331D000000003D00C52FBC4500DC233BCC88026C",
          "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzOtyufRkASq2lkxx4W-HnNyqJC3FZwYoC5p0Q7FfthW6wdWxPu-371Pdit5HnyXgznQeHYY5wyA"
        },
        "detail_query": {
          "path": "/v1/live/csfloat/listing_detail",
          "body": {
            "listing": {
              "listing_id": "1054381046449178290"
            }
          }
        },
        "store_query": null
      },
      {
        "id": "1053294652909816593",
        "listing_type": "buy_now",
        "price": 37.37,
        "currency": "USD",
        "seller_id": "76561198993431789",
        "created_at": "2026-12-16T12:56:54.522118Z",
        "item": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "variant": null,
          "float": 0.18949246406555176,
          "paint_seed": 286,
          "paint_index": 282,
          "stickers": [
            {
              "name": "Sticker | TYLOO (Holo) | 2020 RMR",
              "slot": 3,
              "wear": null
            },
            {
              "name": "Sticker | TYLOO (Holo) | 2020 RMR",
              "slot": 2,
              "wear": null
            },
            {
              "name": "Sticker | TYLOO (Holo) | 2020 RMR",
              "slot": 1,
              "wear": null
            },
            {
              "name": "Sticker | TYLOO (Holo) | 2020 RMR",
              "slot": 0,
              "wear": null
            }
          ],
          "charms": [
            {
              "name": "Souvenir Charm | Budapest 2025 Highlight | broky Boiler cleanup",
              "slot": 0,
              "pattern": null
            }
          ],
          "patches": [],
          "name_tag": null,
          "asset_id": "54282059411",
          "inspect_link": "steam://rungame/730/76561202255233023/+csgo_econ_action_preview%20001093FDD99BCA011807209A022805300438D09488F203409E02620A080310BA251D00000000620A080210BA251D00000000620A080110BA251D00000000620A080010BA251D00000000A2011B080010531D000000003D6B463A4145366AEE3E4D4387784058DA047D1CD5AC",
          "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzOtyufRkASq2lkxx4W-HnNyqJC3FZwYoC5p0Q7FfthW6wdWxPu-371Pdit5HnyXgznQeHYY5wyA"
        },
        "detail_query": {
          "path": "/v1/live/csfloat/listing_detail",
          "body": {
            "listing": {
              "listing_id": "1053294652909816593"
            }
          }
        },
        "store_query": {
          "path": "/v1/live/csfloat/store",
          "body": {
            "seller_id": "76561198993431789"
          }
        }
      },
      "..."
    ],
    "warnings": []
  },
  "market": "csfloat",
  "operation": "listings",
  "page": {
    "page_size": 50,
    "has_next": true,
    "next_cursor": "eyJ2IjoxLCJrIjoi...",
    "total_count": null,
    "total_exact": false,
    "cursor_expires_at": "2026-12-19T16:41:44Z"
  },
  "response_time": "2026-12-19T16:26:44.06511766Z"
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

默认情况下，`data` 是 CSFloat 自身的 JSON，价格以美分计。`raw_response: false` 时，`data.listings[]` 中每个挂单对应一个 [LiveListing](objects.md#livelisting)：

| 字段 | 描述 |
| --- | --- |
| `id` | [挂单 ID](live-csfloat.md#id)，为字符串。 |
| `listing_type` | `buy_now` 或 `auction`。 |
| `price`、`currency` | 以 USD 计的价格。 |
| `seller_id` | 卖家的 SteamID64。 |
| `created_at` | 挂单创建的时间。 |
| `item` | 所挂的饰品，为一个 [LiveItem](objects.md#liveitem)，包含 `market_hash_name`、`variant`、`float`、`paint_seed`、`paint_index`、`stickers[]`、`charms[]`、`patches[]`、`name_tag` 等。 |
| `auction` | 拍卖挂单的 `starting_price`、`current_bid`、`bid_count` 和 `expires_at`。 |
| `detail_query` | 该挂单的[挂单详情](live-csfloat-listing-detail.md)请求。 |
| `store_query` | 其卖家的[店铺](live-csfloat-store.md)请求。 |

## 说明

拍卖的 `price` 是它的当前价格，`auction.starting_price` 是卖家的保留价。

CSFloat 不提供挂单总数，因此 `page.total_count` 为 `null`。

## 错误

超出饰品自身磨损区间的磨损上下限返回 `400`，`details.code` 为 `invalid_range`。例如，`AK-47 | Redline (Field-Tested)` 配合 `max_float: 0.1` 会失败，因为 Field-Tested 从 0.15 开始。要跨磨损搜索，请使用分组名称，例如 `AK-47 | Redline`。

`listing_type` 为 `auction` 时，`min_price`、`max_price` 以及值为 `price` 的 `sort.field` 返回 `400`，因为拍卖不能按价格筛选或排序。

在 CSFloat 上匹配到多个对象的印花、布章或挂件名称返回 `400`，并附带 `details.candidates`，每个候选都有修正后的 `query`。

其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/csfloat/listings/options

返回挂单请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。以下字段有可选值：

| `field` | 可选值 |
| --- | --- |
| `market_hash_name` | 饰品和分组名称 |
| `filters.weapon`、`filters.finish`、`filters.wear` | 武器、涂装和磨损名称 |
| `filters.phase` | Doppler 和 Gamma Doppler 的相位和宝石 |
| `filters.paint_indexes` | 涂装及其涂装编号 |
| `filters.collection`、`filters.rarity` | 收藏品系列和稀有度 |
| `filters.stickers.entries[].name` | 印花名称 |
| `filters.stickers.entries[].category` | 印花系列 |
| `filters.patches.entries[].name` | 布章名称 |
| `filters.charms.entries[].name` | 挂件名称 |
| `sort` | 可用的排序 |

每个选项的 `query` 是应用了该选项的完整挂单请求。印花、布章和挂件的选项在 query 中用 CSFloat 的 ID 代替名称，印花选项会追加到你请求中已有的印花上。

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "field": "filters.stickers.entries[].name",
  "contains": "Crown"
}
```

### 请求

`POST https://api.cs2.sh/v1/live/csfloat/listings/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/listings/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "field": "filters.stickers.entries[].name",
  "contains": "Crown"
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
    "field": "filters.stickers.entries[].name",
    "contains": "Crown",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/listings/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/listings/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "field": "filters.stickers.entries[].name",
    "contains": "Crown"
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
        "field": "filters.stickers.entries[].name",
        "contains": "Crown",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/listings/options", bytes.NewReader(body))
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
  field = "filters.stickers.entries[].name",
  contains = "Crown"
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/listings/options") |>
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
  "field": "filters.stickers.entries[].name",
  "market": "csfloat",
  "metadata": {
    "source": "adopted_csfloat_schema",
    "adopted_at": "2026-12-19T15:44:27.631Z",
    "fetched_at": "2026-12-19T15:44:27.731Z",
    "expires_at": "2026-12-19T19:44:27.731Z",
    "generation": "f82e5df5ffcc2c4999dfad54"
  },
  "operation": "listings",
  "options": [
    {
      "label": "Sticker | Crown (Foil)",
      "field": "filters.stickers.entries[].name",
      "query": {
        "path": "/v1/live/csfloat/listings",
        "body": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "filters": {
            "stickers": {
              "entries": [
                {
                  "id": "37"
                }
              ]
            }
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
  "response_time": "2026-12-19T16:26:44.737009265Z"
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
