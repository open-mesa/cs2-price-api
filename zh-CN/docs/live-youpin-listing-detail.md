# POST /v1/live/youpin/listing_detail

> https://cs2.sh/zh-cn/docs/live-youpin-listing-detail

按挂单 ID 获取 Youpin（youpin898）上的单个挂单，带 Youpin 掌握的最完整的饰品数据：磨损、图案模板、相位、印花、挂件和卖家，以 CNY 计。

按 ID 返回 Youpin 上的单个挂单，带 Youpin 对它掌握的最完整的饰品数据。

所有套餐均可使用，[Developer 每分钟 4 次请求，Scale 每分钟 20 次](pricing.md#实时限额)。每个请求针对一个挂单。

价格以 CNY 计，不做换算。数据是实时的。

## 输入

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `listing` | `object` | 必填。要读取的挂单，其 ID 放在 `listing.listing_id` 中，为纯数字字符串。 |
| `market_hash_name` | `string` | 可选。你预期该挂单所属的饰品。 |
| `item_id` | `string` | 可选。同上，以 Youpin [模板 ID](live-youpin.md#id) 指定。 |
| `raw_response` | `boolean` | `false` 返回一行[结构化数据行](live-overview.md#原始响应与结构化响应)。省略时，`data` 为 Youpin 自身的 JSON。 |

```json
{
  "listing": { "listing_id": "2108650166" }
}
```

该 ID 是结构化 [listings](live-youpin-listings.md) 数据行的 `id`，该数据行的 `detail_query` 就是这个请求。

如果你指定了饰品，而挂单属于另一件饰品，请求返回 `400`。

挂单详情不接受筛选条件、排序和 `listing_type`。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/listing_detail`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/listing_detail \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "listing": {
    "listing_id": "2108650166"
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
    "listing": {
        "listing_id": "2108650166",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/listing_detail",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/listing_detail", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "listing": {
      "listing_id": "2108650166"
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
        "listing": map[string]any{
            "listing_id": "2108650166",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/listing_detail", bytes.NewReader(body))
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
  listing = list(
    listing_id = "2108650166"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/listing_detail") |>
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
    "listing": {
      "id": "2108650166",
      "listing_type": "buy_now",
      "price": 562.87,
      "currency": "CNY",
      "seller_id": "6674377",
      "created_at": null,
      "item": {
        "market_hash_name": "AK-47 | Neon Revolution (Field-Tested)",
        "variant": null,
        "float": 0.23680166900157928,
        "paint_seed": 77,
        "paint_index": 600,
        "stickers": [
          {
            "name": "Sticker | Terrorist-Tech",
            "slot": 0,
            "wear": null
          }
        ],
        "charms": [],
        "patches": [],
        "name_tag": null,
        "asset_id": null,
        "inspect_link": null,
        "image_url": "https://youpin.img898.com/csgo/template/0528b62f9de74fc0bacca50a046af75d.png"
      },
      "detail_query": {
        "path": "/v1/live/youpin/listing_detail",
        "body": {
          "listing": {
            "listing_id": "2108650166"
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
    "warnings": []
  },
  "market": "youpin",
  "operation": "listing_detail",
  "page": null,
  "response_time": "2026-12-19T16:26:40.365614876Z"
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

`raw_response: false` 时，`data.listing` 是一个 [LiveListing](objects.md#livelisting)，与 [listings](live-youpin-listings.md#响应数据) 返回的结构相同，带有它的 [LiveItem](objects.md#liveitem) 和卖家的 `store_query`。

## 说明

挂单已售出时 Youpin 仍会响应，因此有响应并不意味着饰品可以购买。

拍卖没有挂单详情。拍卖数据行的 `detail_query` 为 `null`，其 `id` 是本操作不接受的拍卖 ID。

## 错误

挂单详情返回[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/listing_detail/options

挂单详情不接受筛选条件和排序。它的可选值路径只列出有变体的饰品的变体名称，例如 Doppler 的各个相位，对应 `market_hash_name`。

### 请求

`POST https://api.cs2.sh/v1/live/youpin/listing_detail/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/listing_detail/options \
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
    "https://api.cs2.sh/v1/live/youpin/listing_detail/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/listing_detail/options", {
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
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/listing_detail/options", bytes.NewReader(body))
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

resp <- request("https://api.cs2.sh/v1/live/youpin/listing_detail/options") |>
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
  "market": "youpin",
  "metadata": {
    "source": "adopted_runtime_schema",
    "generation": "2937179926468589707-20261219T030555Z",
    "fetched_at": null,
    "expires_at": null
  },
  "operation": "listing_detail",
  "options": [
    {
      "label": "Black Pearl",
      "query": {
        "path": "/v1/live/youpin/listing_detail",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New) | Black Pearl"
        }
      }
    },
    {
      "label": "Phase 1",
      "query": {
        "path": "/v1/live/youpin/listing_detail",
        "body": {
          "market_hash_name": "★ Karambit | Doppler (Factory New) | Phase 1"
        }
      }
    },
    {
      "label": "Phase 2",
      "query": {
        "path": "/v1/live/youpin/listing_detail",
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
  "response_time": "2026-12-19T16:26:40.878804898Z"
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
