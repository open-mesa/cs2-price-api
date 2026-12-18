# POST /v1/live/youpin/inspect_links

> https://cs2.sh/docs/live-youpin-inspect-links

Inspect links and Steam asset IDs for up to 100 Youpin (youpin898) listings per request, with float, paint seed, and the position of every sticker and charm.

Returns the inspect link and Steam asset ID of up to 100 Youpin listings, with each item's float, paint seed, and the position of every sticker and charm.

Available on all plans, at [12 requests per minute on Developer and 72 on Scale](pricing.md#live-limits). Each request takes up to 100 listings and counts once.

Data is real-time.

## Inputs

| Field | Type | Meaning |
| --- | --- | --- |
| `listing_ids` | `array` | Required. 1 to 100 Youpin [listing IDs](live-youpin.md#ids), each a string of digits. A repeated ID still counts toward the 100. |

```json
{
  "listing_ids": ["2114734548", "2118083412"]
}
```

A listing ID is the `id` of a structured [listings](live-youpin-listings.md) or [store](live-youpin-store.md) row. Sale and rental listings both work.

Inspect links takes no filters, no sorting, and no `raw_response`, because `data` is always structured.

## Request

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

## Response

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

## Response fields

[LiveInspectLinksResponse](objects.md#liveinspectlinksresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | Always `youpin`. |
| `operation` | `string` | No | Always `inspect_links`. |
| `data` | [LiveInspectLinksData](objects.md#liveinspectlinksdata) | No | The listings. This operation has no raw form. |
| `page` | `null` | No | Always `null`, because the response isn't paged. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

## Response data

`data.listings[]` holds one [LiveInspectedListing](objects.md#liveinspectedlisting) per distinct listing ID, in the order you sent them. Its `item` is a [LiveInspectedItem](objects.md#liveinspecteditem):

| Field | Description |
| --- | --- |
| `inspect_link` | The item's inspect link. It holds the item's data, including the position of every sticker and charm. |
| `asset_id` | The item's Steam asset ID. |
| `market_hash_name`, `variant` | The item's name, and its phase, gem, or tier. |
| `float`, `paint_seed`, `paint_index` | The item's float, pattern, and finish. |
| `stickers[]` | Each sticker as a [LivePlacedSticker](objects.md#liveplacedsticker), with its `wear`, offsets, and rotation. |
| `charms[]` | Each charm as a [LivePlacedCharm](objects.md#liveplacedcharm), with its pattern and offsets. |
| `patches[]` | Each patch's `name` and `slot`, on agents. |
| `name_tag` | The text of the item's name tag. |

## Notes

`item` is `null` when there's no inspect link and no asset ID for a listing:

- The listing has sold or was taken down.
- The listing is new. Most links are available within a minute, and a few take longer.
- The listing is a pre-sale or an auction. An auction row's `id` is an auction ID, which isn't a listing ID.
- The item costs about 0.1 CNY or less.

Some rentals and about 2% of sale listings have no inspect link either.

An item can have an `asset_id` and no `inspect_link`, as cases do. Its `stickers`, `charms`, and `patches` are then `null`.

## Errors

More than 100 listing IDs returns `400` with `details.code` set to `invalid_shape`, and an ID that isn't a string of 1 to 19 digits with no leading zero returns `400` with `invalid_identity`. Other errors are the [shared live errors](live-overview.md#errors-and-retries).

## POST /v1/live/youpin/inspect_links/options

Inspect links takes no filters and no sorting, so its options path has nothing to list and returns `400` for every field. It exists because every live operation has one.

### Request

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

### Parameters

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `field` | `string` | Yes | The request field to list choices for, such as `filters.weapon` or `filters.stickers.entries[].name`. |
| `contains` | `string` | No | Text that a choice's label must contain, matched without regard to case. |
| `cursor` | `string` | No | The `page.next_cursor` from the previous page of choices, sent as the only field. |
