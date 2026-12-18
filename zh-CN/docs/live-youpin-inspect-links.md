# POST /v1/live/youpin/inspect_links

> https://cs2.sh/zh-cn/docs/live-youpin-inspect-links

每个请求最多返回 100 个 Youpin（youpin898）挂单的检视链接和 Steam 资产 ID，带磨损、图案模板以及每个印花和挂件的位置。

返回最多 100 个 Youpin 挂单的检视链接和 Steam 资产 ID，带每件饰品的磨损、图案模板以及每个印花和挂件的位置。

所有套餐均可使用，[Developer 每分钟 12 次请求，Scale 每分钟 72 次](pricing.md#实时限额)。每个请求最多包含 100 个挂单，只计一次。

数据是实时的。

## 输入

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `listing_ids` | `array` | 必填。1 到 100 个 Youpin [挂单 ID](live-youpin.md#id)，每个都是纯数字字符串。重复的 ID 仍计入这 100 个。 |

```json
{
  "listing_ids": ["2114734548", "2118083412"]
}
```

挂单 ID 是结构化 [listings](live-youpin-listings.md) 或 [store](live-youpin-store.md) 数据行的 `id`。在售和租赁挂单都可以使用。

检视链接不接受筛选条件、排序和 `raw_response`，因为 `data` 始终是结构化的。

## 请求

`POST https://api.cs2.sh/v1/live/youpin/inspect_links`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/inspect_links \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "listing_ids": [
    "2114734548",
    "2118083412"
  ]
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
    "listing_ids": ["2114734548", "2118083412"],
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/inspect_links",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/inspect_links", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "listing_ids": [
      "2114734548",
      "2118083412"
    ]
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
        "listing_ids": []any{
            "2114734548",
            "2118083412",
        },
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/inspect_links", bytes.NewReader(body))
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
  listing_ids = list(
    "2114734548",
    "2118083412"
  )
)

resp <- request("https://api.cs2.sh/v1/live/youpin/inspect_links") |>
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
  "market": "youpin",
  "operation": "inspect_links",
  "data": {
    "listings": [
      {
        "id": "2114734548",
        "item": {
          "market_hash_name": "USP-S | Kill Confirmed (Field-Tested)",
          "variant": null,
          "float": 0.1616988331079483,
          "paint_seed": 59,
          "paint_index": 504,
          "stickers": [
            {
              "name": "Sticker | Team Spirit | Austin 2025",
              "slot": 0,
              "wear": 0.97,
              "offset_x": 0.015835315,
              "offset_y": 0.07802333,
              "rotation": 0
            }
          ],
          "charms": [
            {
              "name": "Charm | Lil' No. 2",
              "slot": 0,
              "pattern": 70205,
              "offset_x": 19.190937,
              "offset_y": 0.6334825,
              "offset_z": 3.6999688
            }
          ],
          "patches": [],
          "name_tag": null,
          "asset_id": "54537848753",
          "inspect_link": "steam://run/730/en/+csgo_econ_action_preview%200010B18FD695CB01183D20F8032806300438E1A896F103403B6214080010F2421DEC51783F3D10B9813C45B2CA9F3D68677008A20117080010323D0A87994145E92B223F4D4ACC6C4050BDA40481F45CF9"
        }
      },
      {
        "id": "2118083412",
        "item": null
      }
    ],
    "warnings": []
  },
  "page": null,
  "response_time": "2026-12-17T01:19:18.835464Z"
}
```

## 响应字段

[LiveInspectLinksResponse](objects.md#liveinspectlinksresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 始终为 `youpin`。 |
| `operation` | `string` | 否 | 始终为 `inspect_links`。 |
| `data` | [LiveInspectLinksData](objects.md#liveinspectlinksdata) | 否 | 挂单。此操作没有原始形式。 |
| `page` | `null` | 否 | 始终为 `null`，因为响应不分页。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

## 响应数据

`data.listings[]` 中每个不重复的挂单 ID 对应一个 [LiveInspectedListing](objects.md#liveinspectedlisting)，按你发送的顺序排列。它的 `item` 是一个 [LiveInspectedItem](objects.md#liveinspecteditem)：

| 字段 | 描述 |
| --- | --- |
| `inspect_link` | 饰品的检视链接。它包含饰品的数据，包括每个印花和挂件的位置。 |
| `asset_id` | 饰品的 Steam 资产 ID。 |
| `market_hash_name`、`variant` | 饰品的名称，以及它的相位、宝石或等级。 |
| `float`、`paint_seed`、`paint_index` | 饰品的磨损、图案和涂装。 |
| `stickers[]` | 每个印花为一个 [LivePlacedSticker](objects.md#liveplacedsticker)，带 `wear`、偏移和旋转角度。 |
| `charms[]` | 每个挂件为一个 [LivePlacedCharm](objects.md#liveplacedcharm)，带图案和偏移。 |
| `patches[]` | 探员上每个布章的 `name` 和 `slot`。 |
| `name_tag` | 饰品名称标签的文本。 |

## 说明

挂单既没有检视链接也没有资产 ID 时，`item` 为 `null`：

- 挂单已售出或已下架。
- 挂单是新上架的。大多数检视链接在一分钟内可用，少数需要更长时间。
- 挂单是预售或拍卖。拍卖数据行的 `id` 是拍卖 ID，不是挂单 ID。
- 饰品价格约为 0.1 CNY 或更低。

部分租赁挂单和约 2% 的在售挂单也没有检视链接。

饰品可能有 `asset_id` 而没有 `inspect_link`，例如武器箱。这时它的 `stickers`、`charms` 和 `patches` 为 `null`。

## 错误

超过 100 个挂单 ID 时返回 `400`，`details.code` 为 `invalid_shape`。ID 不是 1 到 19 位且不以 0 开头的纯数字字符串时返回 `400`，`details.code` 为 `invalid_identity`。其他错误见[共享的实时错误](live-overview.md#错误与重试)。

## POST /v1/live/youpin/inspect_links/options

检视链接不接受筛选条件和排序，因此它的可选值路径没有内容可列，对任何字段都返回 `400`。它之所以存在，是因为每个实时操作都有可选值路径。

### 请求

`POST https://api.cs2.sh/v1/live/youpin/inspect_links/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/inspect_links/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "field": "listing_ids"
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
    "field": "listing_ids",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/inspect_links/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/inspect_links/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "field": "listing_ids"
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
        "field": "listing_ids",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/inspect_links/options", bytes.NewReader(body))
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
  field = "listing_ids"
)

resp <- request("https://api.cs2.sh/v1/live/youpin/inspect_links/options") |>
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
