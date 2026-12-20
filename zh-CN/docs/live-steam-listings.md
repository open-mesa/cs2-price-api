# POST /v1/live/steam/listings

> https://cs2.sh/zh-cn/docs/live-steam-listings

Steam 社区市场上单个饰品或其所有磨损的当前挂单，带磨损、图案模板、印花、挂件，以及以 USD 计的买家价格。

返回 Steam 上单个饰品、一个分组或整个市场的当前挂单，每个挂单包含买家支付的价格，以及饰品的磨损、图案模板、印花和挂件。每一行都包含挂单的全部详情，因此 Steam 不需要 `listing_detail` 请求。

所有套餐均可使用，[Developer 每分钟 40 次请求，Scale 每分钟 240 次](pricing.md#实时限额)。每个请求针对一件饰品、一个分组或整个市场，每页最多 20 个挂单，不指定饰品时最多 30 个。

价格以 USD 计，不做换算。数据是实时的。

## 输入

请求需要以下之一：`market_hash_name`、`item_id`、`search`，或印花、布章或挂件筛选条件。

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `market_hash_name` | 否 | 饰品，使用带磨损的精确名称。不带磨损的皮肤名称（例如 `AK-47 \| Redline`）返回[该皮肤的所有磨损](live-steam.md#饰品与分组)。名称中带 Doppler 或 Gamma Doppler 相位时，只返回该变体。 |
| `item_id` | 否 | [Steam 分组 ID](live-steam.md#饰品与分组)，例如 `G1807209A023004`，用于一起获取该饰品的所有磨损。 |
| `search` | 否 | Steam 在整个市场中用来匹配饰品名称和描述的文本。不能与 `market_hash_name` 或 `item_id` 一起发送。 |
| `filters` | 否 | 见[筛选条件](#筛选条件)。 |
| `sort` | 否 | 见[排序](#排序)。 |
| `raw_response` | 否 | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)，而不是 Steam 的 JSON。 |

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": { "max_float": 0.2 },
  "sort": { "field": "float" }
}
```

Steam 接受 `listing_type`，但 `buy_now` 是它唯一的挂单类型。

## 筛选条件

所有筛选条件都是可选的，挂单必须全部匹配。

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `min_price`、`max_price` | `number` | 买家总价，以 USD 计，包含两端。需要指定饰品。 |
| `min_float`、`max_float` | `number` | 磨损值，0 到 1，包含两端。需要指定饰品。 |
| `paint_seeds` | `integer[]` | 要匹配的图案模板。Steam 每个请求只接受恰好一个。需要指定饰品。 |
| `min_paint_seed`、`max_paint_seed` | `integer` | 图案模板区间。不能与 `paint_seeds` 一起发送。需要指定饰品。 |
| `paint_indexes` | `integer[]` | 要匹配的涂装编号（paint index）。Steam 每个请求只接受恰好一个。需要指定饰品。 |
| `min_charm_pattern`、`max_charm_pattern` | `integer` | 仅限挂件饰品。图案值区间。 |
| `stickers` | `object` | 饰品上的印花。见[印花、布章与挂件](#印花布章与挂件)。 |
| `patches` | `object` | 饰品上的布章。 |
| `charms` | `object` | 饰品上挂的挂件。 |
| `weapon`、`wear`、`quality`、`rarity`、`collection`、`item_type` | `string` 或 `string[]` | Steam 的饰品类别。每个最多 50 个值。 |
| `tournament`、`team`、`player` | `string` 或 `string[]` | 赛事、战队或职业选手。`team` 和 `player` 匹配饰品上的印花。 |
| `charm_capsule`、`patch_capsule`、`patch_category`、`graffiti_capsule`、`graffiti_category`、`graffiti_color` | `string` 或 `string[]` | Steam 的其他类别。 |

“需要指定饰品”表示请求必须带 `market_hash_name` 或 `item_id`，否则该筛选条件返回 `400`。

类别取值是 Steam 自己的标签，由[可选值路径](#post-v1livesteamlistingsoptions)列出。指定饰品时，`sticker_capsule` 和 `sticker_category` 返回 `400`，因为它们描述的是作为饰品出售的印花，而不是武器上的印花。它们可用于 [search](live-steam-search.md)。

Steam 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

### 印花、布章与挂件

`filters.stickers`、`filters.patches` 和 `filters.charms` 各自接受以下两种形式之一：

| 形式 | 含义 |
| --- | --- |
| `entries` | 最多 50 个名称。挂单具备其中任意一个即可。 |
| `presence` | `present` 表示至少有一个，`absent` 表示没有。 |

有两个或更多条目时，必须发送 `"match": "any"`，因为 Steam 无法要求全部具备。条目只有 `name`，没有 `count`、`slot` 或挂件图案值区间。不同种类之间是 AND 关系。

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "stickers": {
      "entries": [
        { "name": "Sticker | Crown (Foil)" },
        { "name": "Sticker | Howling Dawn" }
      ],
      "match": "any"
    }
  }
}
```

## 排序

所有字段默认升序，`sort.direction` 会反转方向。省略 `sort` 时，挂单按 Steam 的默认顺序返回。

| 请求 | `sort.field` |
| --- | --- |
| 指定饰品 | `price`、`float`、`paint_seed`、`paint_index`，挂件饰品还有 `charm_pattern` |
| 不指定饰品 | `float`、`paint_seed`、`paint_index` |

## 请求

`POST https://api.cs2.sh/v1/live/steam/listings`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/listings \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "max_float": 0.2
  },
  "sort": {
    "field": "float"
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
    },
    "sort": {
        "field": "float",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/listings",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/listings", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "AK-47 | Redline (Field-Tested)",
    "filters": {
      "max_float": 0.2
    },
    "sort": {
      "field": "float"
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
        },
        "sort": map[string]any{
            "field": "float",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/listings", bytes.NewReader(body))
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
    max_float = 0.2
  ),
  sort = list(
    field = "float"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/steam/listings") |>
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
        "id": "6065819514147167723",
        "listing_type": "buy_now",
        "price": 148.87,
        "currency": "USD",
        "seller_id": null,
        "created_at": null,
        "item": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "variant": null,
          "float": 0.15003645420074463,
          "paint_seed": 678,
          "paint_index": null,
          "stickers": [],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": "51766379783",
          "inspect_link": "steam://run/730//+csgo_econ_action_preview%208494030E156844859C83A41E86AC81B480BC2C42627487C42281ECDEF48C19E31504",
          "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzOtyufRkASq2lkxx4W-HnNyqJC3FZwYoC5p0Q7FfthW6wdWxPu-371Pdit5HnyXgznQeHYY5wyA"
        },
        "detail_query": null,
        "store_query": null
      },
      {
        "id": "7552689044911575752",
        "listing_type": "buy_now",
        "price": 114.58,
        "currency": "USD",
        "seller_id": null,
        "created_at": null,
        "item": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "variant": null,
          "float": 0.15025097131729126,
          "paint_seed": 315,
          "paint_index": null,
          "stickers": [
            {
              "name": "Sticker | Vitality (Foil) | 2020 RMR",
              "slot": null,
              "wear": 0
            },
            {
              "name": "Sticker | Vitality (Foil) | 2020 RMR",
              "slot": null,
              "wear": 0
            },
            {
              "name": "Sticker | Vitality (Foil) | 2020 RMR",
              "slot": null,
              "wear": 0
            },
            {
              "name": "Sticker | Vitality (Foil) | 2020 RMR",
              "slot": null,
              "wear": 0
            },
            {
              "name": "Sticker | GuardiaN | Berlin 2019",
              "slot": null,
              "wear": 1
            }
          ],
          "charms": [
            {
              "name": "Charm | Hot Hands",
              "slot": null,
              "pattern": 49227
            }
          ],
          "patches": [],
          "name_tag": "玫瑰盛开我仍在，梦中故人不再来",
          "asset_id": "50343025290",
          "inspect_link": "steam://run/730//+csgo_econ_action_preview%207464FEC1C2B1CF756C7354EE765C7144704C90C293847734CF7616717C7764AB5016717C7664AB5016717C7564AB5016717C7464AB50166D7C76648A54697474F44B59747434364994BE2CC831EC82444A1C40047CD675637C74646849BD10423531F1E09B4A3969680E3424BFF47702ED16B3",
          "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzOtyufRkASq2lkxx4W-HnNyqJC3FZwYoC5p0Q7FfthW6wdWxPu-371Pdit5HnyXgznQeHYY5wyA"
        },
        "detail_query": null,
        "store_query": null
      },
      "..."
    ],
    "warnings": [
      {
        "index": 16,
        "field": "item.stickers",
        "code": "unparsed_value"
      },
      {
        "index": 16,
        "field": "item.charms",
        "code": "unparsed_value"
      },
      {
        "index": 16,
        "field": "item.patches",
        "code": "unparsed_value"
      }
    ]
  },
  "market": "steam",
  "operation": "listings",
  "page": {
    "page_size": 20,
    "has_next": true,
    "next_cursor": "eyJ2IjoxLCJrIjoi...",
    "total_count": 214,
    "total_exact": true,
    "cursor_expires_at": "2026-12-19T16:41:52Z"
  },
  "response_time": "2026-12-19T16:26:52.113451336Z"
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

默认情况下，`data` 是 Steam 自身的 JSON，价格以美分计，挂单的买家总价为 `unPrice + unFee`。`raw_response: false` 时，`data.listings[]` 中每个挂单对应一个 [LiveListing](objects.md#livelisting)：

| 字段 | 描述 |
| --- | --- |
| `id` | Steam 挂单 ID，为字符串。 |
| `listing_type` | 始终为 `buy_now`。 |
| `price`、`currency` | 买家总价，含 Steam 手续费。 |
| `item` | 所挂的饰品，为一个 [LiveItem](objects.md#liveitem)，包含 `market_hash_name`、`variant`、`float`、`paint_seed`、`paint_index`、`stickers[]`、`charms[]`、`patches[]`、`name_tag` 等。 |
| `seller_id`、`created_at` | 始终为 `null`，因为 Steam 不显示卖家，也不显示挂单的创建时间。 |
| `detail_query`、`store_query` | 始终为 `null`，因为 Steam 没有挂单详情，也没有店铺。 |

## 不指定饰品的请求

带 `search` 的请求，或只带印花、布章或挂件筛选条件的请求，会读取整个市场的挂单。它与指定饰品的请求有三点不同：

- 每页最多 30 个挂单。
- 数据行可能以不同货币计价，各自见该行的 `currency`。
- 标为“需要指定饰品”的筛选条件，以及值为 `price` 的 `sort.field`，返回 `400`。

要按名称或类别查找饰品，请使用 [search](live-steam-search.md)，并发送某一行的 `listings_query`。

## 说明

在结构化数据行中，印花带有 `wear`，挂件带有 `pattern`。它们的 `slot` 始终为 `null`，因为 Steam 不说明配件所在的位置。

可选值路径中的印花选项有数量上限，不在其中的印花仍可按精确名称使用。

## 错误

如果 Steam 上没有该精确名称的饰品，请求返回 `404`，`details.field` 为 `market_hash_name`。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/steam/listings/options

返回挂单请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。以下字段有可选值：

| `field` | 可选值 |
| --- | --- |
| `filters.weapon`、`filters.wear`、`filters.quality`、`filters.rarity`、`filters.collection`、`filters.item_type` | Steam 对该类别的标签 |
| `filters.tournament`、`filters.team`、`filters.player` | 赛事、战队和职业选手 |
| 胶囊和类别筛选条件 | Steam 对该类别的标签 |
| `filters.stickers.entries[].name` | 印花名称 |
| `filters.patches.entries[].name` | 布章名称 |
| `filters.charms.entries[].name` | 挂件名称 |
| `sort` | 可用的排序 |

每个选项的 `query` 是应用了该选项的完整挂单请求，印花选项会追加到你请求中已有的印花上。

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "field": "filters.stickers.entries[].name",
  "contains": "Crown"
}
```

印花名称的可选值是建议值，因此其 `completeness` 为 `partial`。

### 请求

`POST https://api.cs2.sh/v1/live/steam/listings/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/listings/options \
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
    "https://api.cs2.sh/v1/live/steam/listings/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/listings/options", {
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
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/listings/options", bytes.NewReader(body))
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

resp <- request("https://api.cs2.sh/v1/live/steam/listings/options") |>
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
  "field": "filters.stickers.entries[].name",
  "market": "steam",
  "metadata": {
    "source": "adopted_steam_metadata",
    "adopted_at": "2026-12-19T13:43:28.740Z",
    "fetched_at": "2026-12-19T13:43:28.740Z",
    "expires_at": "2026-12-19T19:43:28.740Z",
    "generation": "dd8d3e6c56752bc78bc5710e"
  },
  "operation": "listings",
  "options": [
    {
      "label": "Sticker | Crown (Foil)",
      "field": "filters.stickers.entries[].name",
      "query": {
        "path": "/v1/live/steam/listings",
        "body": {
          "market_hash_name": "AK-47 | Redline (Field-Tested)",
          "filters": {
            "stickers": {
              "entries": [
                {
                  "name": "Sticker | Crown (Foil)"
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
  "response_time": "2026-12-19T16:26:52.651661966Z"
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
