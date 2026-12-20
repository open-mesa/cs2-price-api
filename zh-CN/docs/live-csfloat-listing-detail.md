# POST /v1/live/csfloat/listing_detail

> https://cs2.sh/zh-cn/docs/live-csfloat-listing-detail

按挂单 ID 获取 CSFloat 上的单个当前挂单：价格、磨损、图案模板、印花、挂件和卖家。

按 ID 返回 CSFloat 上的单个当前挂单。

所有套餐均可使用，[Developer 每分钟 30 次请求，Scale 每分钟 180 次](pricing.md#实时限额)。每个请求针对一个挂单。

价格以 USD 计，不做换算。数据是实时的。

## 输入

| 字段 | 必填 | 含义 |
| --- | --- | --- |
| `listing` | 是 | 要读取的挂单，其 [CSFloat 挂单 ID](live-csfloat.md#id) 放在 `listing.listing_id` 中，为纯数字字符串。 |
| `raw_response` | 否 | `false` 返回一行[结构化数据行](live-overview.md#原始响应与结构化响应)，而不是 CSFloat 的 JSON。 |

```json
{
  "listing": { "listing_id": "1046652083283034404" }
}
```

该 ID 是 [listings](live-csfloat-listings.md) 或 [store](live-csfloat-store.md) 数据行的 `id`，该数据行的 `detail_query` 就是这个请求。

挂单详情不接受筛选条件和排序。

## 请求

`POST https://api.cs2.sh/v1/live/csfloat/listing_detail`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/listing_detail \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "listing": {
    "listing_id": "1046652083283034404"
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
        "listing_id": "1046652083283034404",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/listing_detail",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/listing_detail", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "listing": {
      "listing_id": "1046652083283034404"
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
            "listing_id": "1046652083283034404",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/listing_detail", bytes.NewReader(body))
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
    listing_id = "1046652083283034404"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/listing_detail") |>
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
      "id": "1046652083283034404",
      "listing_type": "buy_now",
      "price": 28.4,
      "currency": "USD",
      "seller_id": null,
      "created_at": "2026-11-28T05:01:42.510387Z",
      "item": {
        "market_hash_name": "AK-47 | Redline (Field-Tested)",
        "variant": null,
        "float": 0.2390885055065155,
        "paint_seed": 296,
        "paint_index": 282,
        "stickers": [
          {
            "name": "Sticker | Tyloo | Boston 2018",
            "slot": 0,
            "wear": null
          },
          {
            "name": "Sticker | Tyloo | Boston 2018",
            "slot": 1,
            "wear": null
          },
          {
            "name": "Sticker | Tyloo | Boston 2018",
            "slot": 2,
            "wear": null
          },
          {
            "name": "Sticker | Tyloo | Boston 2018",
            "slot": 3,
            "wear": null
          }
        ],
        "charms": [],
        "patches": [],
        "name_tag": null,
        "asset_id": "54631860488",
        "inspect_link": "steam://rungame/730/76561202255233023/+csgo_econ_action_preview%2000108892C0C2CB011807209A0228053004389EA7D3F30340A802620A080010E0131D00000000620A080110E0131D00000000620A080210E0131D00000000620A080310E0131D000000004A926C98",
        "image_url": "https://community.akamai.steamstatic.com/economy/image/i0CoZ81Ui0m-9KwlBY1L_18myuGuq1wfhWSaZgMttyVfPaERSR0Wqmu7LAocGIGz3UqlXOLrxM-vMGmW8VNxu5Dx60noTyLwlcK3wiFO0POlPPNSI_-RHGavzOtyufRkASq2lkxx4W-HnNyqJC3FZwYoC5p0Q7FfthW6wdWxPu-371Pdit5HnyXgznQeHYY5wyA"
      },
      "detail_query": {
        "path": "/v1/live/csfloat/listing_detail",
        "body": {
          "listing": {
            "listing_id": "1046652083283034404"
          }
        }
      },
      "store_query": null
    },
    "warnings": []
  },
  "market": "csfloat",
  "operation": "listing_detail",
  "page": null,
  "response_time": "2026-12-19T16:26:47.514455591Z"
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

默认情况下，`data` 是 CSFloat 自身关于该挂单的 JSON，价格以美分计。`raw_response: false` 时，`data.listing` 是一个 [LiveListing](objects.md#livelisting)，字段与 [listings](live-csfloat-listings.md#响应数据) 数据行相同。

## 错误

如果 CSFloat 上没有该 ID 的挂单，请求返回 `404`，`details.field` 为 `listing.listing_id`。这个 `404` 仍会[计入你的限额](pricing.md#实时限额)，因为 CSFloat 作出了响应。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/csfloat/listing_detail/options

挂单详情不接受筛选条件和排序，因此它的可选值路径没有可列的内容。对任何 `field` 的请求都返回 `400`。

### 请求

`POST https://api.cs2.sh/v1/live/csfloat/listing_detail/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/csfloat/listing_detail/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "field": "listing.listing_id"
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
    "field": "listing.listing_id",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/csfloat/listing_detail/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/csfloat/listing_detail/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "field": "listing.listing_id"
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
        "field": "listing.listing_id",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/csfloat/listing_detail/options", bytes.NewReader(body))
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
  field = "listing.listing_id"
)

resp <- request("https://api.cs2.sh/v1/live/csfloat/listing_detail/options") |>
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
