# POST /v1/live/youpin/float_rank

> https://cs2.sh/zh-cn/docs/live-youpin-float-rank

Youpin（youpin898）对 CS2 皮肤的磨损排名：它所知道的磨损最低或最高的各件饰品，带图案模板、相位，以及在售饰品的价格。

返回 Youpin 对单个饰品的磨损排名：Youpin 所知道的磨损最低或最高的各件饰品，按排名顺序排列，无论它们是否在售。

所有套餐均可使用，[Developer 每分钟 6 次请求，Scale 每分钟 36 次](pricing.md#实时限额)。每个请求针对一件饰品，每页最多 20 个排名。

价格以 CNY 计，不做换算。数据是实时的。

## 输入

发送 `market_hash_name` 和 `item_id` 二者恰好其一。其余字段均为可选。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `market_hash_name` | `string` | 饰品。 |
| `item_id` | `string` | 饰品的 Youpin [模板 ID](live-youpin.md#id)。 |
| `filters` | `object` | 见[筛选条件](#筛选条件)。 |
| `sort` | `object` | 见[排序](#排序)。 |
| `raw_response` | `boolean` | `false` 返回[结构化数据行](live-overview.md#原始响应与结构化响应)。省略时，`data` 为 Youpin 自身的 JSON。 |

```json
{
  "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
  "filters": { "phase": "Ruby" }
}
```

## 筛选条件

| 筛选条件 | 类型 | 含义 |
| --- | --- | --- |
| `phase` | `string` | 只对某一个 Doppler 相位或宝石排名，例如 `Phase 4` 或 `Ruby`。 |

`weapon`、`finish`、`wear` 和 `quality` 也会被接受，但 cs2.sh 只用它们核对饰品，不一致时返回 `400`。

Youpin 自身的请求参数放在 [`market_parameters`](live-overview.md#筛选与排序) 中。

## 排序

唯一的排序字段是 `float`，默认升序。`"direction": "desc"` 让磨损最高的排在最前。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/float_rank`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/float_rank \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
  "filters": {
    "phase": "Ruby"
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
    "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
    "filters": {
        "phase": "Ruby",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/float_rank",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/float_rank", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
    "filters": {
      "phase": "Ruby"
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
        "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
        "filters": map[string]any{
            "phase": "Ruby",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/float_rank", bytes.NewReader(body))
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
  market_hash_name = "★ M9 Bayonet | Doppler (Factory New)",
  filters = list(
    phase = "Ruby"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/float_rank") |>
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
    "rankings": [
      {
        "rank": 1,
        "item": {
          "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
          "variant": "Ruby",
          "float": 0.0000365792257071007,
          "paint_seed": 859,
          "paint_index": null,
          "stickers": null,
          "charms": null,
          "patches": null,
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/04755e24096640f89f3dcc96ab6f01ce.png"
        },
        "listing": null
      },
      {
        "rank": 2,
        "item": {
          "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
          "variant": "Ruby",
          "float": 0.0001269446220248938,
          "paint_seed": 115,
          "paint_index": null,
          "stickers": null,
          "charms": null,
          "patches": null,
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/04755e24096640f89f3dcc96ab6f01ce.png"
        },
        "listing": {
          "id": "2068345625",
          "price": 77777,
          "currency": "CNY",
          "detail_query": {
            "path": "/v1/live/youpin/listing_detail",
            "body": {
              "listing": {
                "listing_id": "2068345625"
              }
            }
          }
        }
      },
      "..."
    ],
    "warnings": []
  },
  "market": "youpin",
  "operation": "float_rank",
  "page": {
    "page_size": 20,
    "has_next": true,
    "next_cursor": "eyJ2IjoxLCJrIjoi...",
    "total_count": null,
    "total_exact": false,
    "cursor_expires_at": "2026-12-19T16:41:38Z"
  },
  "response_time": "2026-12-19T16:26:38.355709987Z"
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

`raw_response: false` 时，`data.rankings[]` 中每个排名对应一个 [LiveFloatRanking](objects.md#livefloatranking)：

| 字段 | 描述 |
| --- | --- |
| `rank` | 该件饰品在排名中的位置，从 1 开始。 |
| `item` | 该件饰品，为一个 [LiveItem](objects.md#liveitem)。排名提供 `market_hash_name`、`variant`、`float`、`paint_seed` 和 `image_url`，其他字段为 `null`。 |
| `listing` | 该件饰品的挂单，包含 `id`、`price`、`currency`，以及其[挂单详情](live-youpin-listing-detail.md)的 `detail_query`。该件饰品不在售时为 `null`。 |

## 说明

Youpin 根据自己的数据和第三方数据生成排名，因此其中包含没有挂单的饰品。

每一行在 `item.market_hash_name` 中给出该件饰品的名称（包含磨损），它可能与你发送的名称不同。

排名中没有印花、挂件或卖家。对于在售的饰品，该行的 `listing.detail_query` 会返回这些信息。

## 错误

Youpin 没有为该饰品排名的 `filters.phase` 返回 `400`。可选值路径列出它排名的相位。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/float_rank/options

返回磨损排名请求中某个字段的有效[可选值](live-overview.md#筛选可选值)。有两个字段有可选值：

| `field` | 可选值 | 需要指定饰品 |
| --- | --- | --- |
| `filters.phase` | Youpin 为该饰品排名的相位和宝石 | 是 |
| `sort` | 磨损最低的在前，或磨损最高的在前 | 否 |

每个选项的 `query` 是应用了该选项的完整磨损排名请求。

```json
{
  "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
  "field": "filters.phase"
}
```

### 请求

`POST https://api.cs2.sh/v1/live/youpin/float_rank/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/float_rank/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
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
    "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
    "field": "filters.phase",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/float_rank/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/float_rank/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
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
        "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
        "field": "filters.phase",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/float_rank/options", bytes.NewReader(body))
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
  market_hash_name = "★ M9 Bayonet | Doppler (Factory New)",
  field = "filters.phase"
)

resp <- request("https://api.cs2.sh/v1/live/youpin/float_rank/options") |>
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
    "fetched_at": "2026-12-19T16:19:48.697785+00:00",
    "expires_at": "2026-12-19T22:19:48.697785+00:00"
  },
  "operation": "float_rank",
  "options": [
    {
      "label": "All",
      "field": "filters.phase",
      "query": {
        "path": "/v1/live/youpin/float_rank",
        "body": {
          "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
          "filters": {
            "phase": "总榜"
          }
        }
      }
    },
    {
      "label": "Phase 1",
      "field": "filters.phase",
      "query": {
        "path": "/v1/live/youpin/float_rank",
        "body": {
          "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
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
        "path": "/v1/live/youpin/float_rank",
        "body": {
          "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
          "filters": {
            "phase": "P2"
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
    "total_count": 8,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:38.84511015Z"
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
