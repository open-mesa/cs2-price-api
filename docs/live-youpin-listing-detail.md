# POST /v1/live/youpin/listing_detail

> https://cs2.sh/docs/live-youpin-listing-detail

One Youpin (youpin898) listing by its listing ID, with the fullest item data Youpin has for it: float, paint seed, phase, stickers, charms, and seller, in CNY.

Returns one Youpin listing by its ID, with the fullest item data Youpin has for it.

Available on all plans, at [4 requests per minute on Developer and 20 on Scale](pricing.md#live-limits). Each request is for one listing.

Prices are in CNY and aren't converted. Data is real-time.

## Inputs

| Field | Type | Meaning |
| --- | --- | --- |
| `listing` | `object` | Required. The listing to read, with its ID in `listing.listing_id` as a string of digits. |
| `market_hash_name` | `string` | Optional. The item you expect the listing to be. |
| `item_id` | `string` | Optional. The same, by Youpin [template ID](live-youpin.md#ids). |
| `raw_response` | `boolean` | `false` returns a [structured row](live-overview.md#raw-and-structured-responses). Without it, `data` is Youpin's own JSON. |

```json
{
  "listing": { "listing_id": "2108650166" }
}
```

The ID is the `id` of a structured [listings](live-youpin-listings.md) row, whose `detail_query` is this request.

If you name an item and the listing is a different one, the request returns `400`.

Listing detail takes no filters, no sorting, and no `listing_type`.

## Request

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

## Response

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

## Response fields

[LiveResponse](objects.md#liveresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `youpin`, `csfloat`, or `steam`. |
| `operation` | `string` | No | The operation that ran, such as `listings`. |
| `data` | `object` | No | With `raw_response: true`, the default, the marketplace's own JSON, unchanged. With `raw_response: false`, the operation's structured object, which is one of `LiveListingsData`, `LiveListingDetailData`, `LiveBuyOrdersData`, `SteamBuyOrderBook`, `LiveFloatRankData`, or `LiveSearchData`. |
| `page` | [LivePage](objects.md#livepage) \| `null` | No | Paging for the next request. `null` on operations that aren't paged. |
| `warnings` | [LiveRequestWarning[]](objects.md#liverequestwarning) | No | Notes about the request itself. Absent when there are none. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

## Response data

With `raw_response: false`, `data.listing` is one [LiveListing](objects.md#livelisting), the same shape [listings](live-youpin-listings.md#response-data) returns, with its [LiveItem](objects.md#liveitem) and the seller's `store_query`.

## Notes

Youpin still responds for a listing that has sold, so a response doesn't mean the item can be bought.

Auctions have no listing detail. An auction row's `detail_query` is `null`, and its `id` is an auction ID that this operation doesn't take.

## Errors

Listing detail returns the [shared live errors](live-overview.md#errors-and-retries).

## POST /v1/live/youpin/listing_detail/options

Listing detail takes no filters and no sorting. Its options path lists only the variant names of an item that has them, such as a Doppler's phases, for `market_hash_name`.

### Request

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

### Parameters

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `field` | `string` | Yes | The request field to list choices for, such as `filters.weapon` or `filters.stickers.entries[].name`. |
| `contains` | `string` | No | Text that a choice's label must contain, matched without regard to case. |
| `cursor` | `string` | No | The `page.next_cursor` from the previous page of choices, sent as the only field. |

### Response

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

### Response fields

[LiveOptionsResponse](objects.md#liveoptionsresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace. |
| `operation` | `string` | No | The data operation the choices apply to. |
| `field` | `string` | No | The request field the choices are for. |
| `availability` | `string` | No | Whether choices could be loaded for this request. |
| `completeness` | `string` | No | `complete` when the list holds every accepted value. `partial` when it holds suggestions, and other values may also work. |
| `options` | [LiveOption[]](objects.md#liveoption) | No | The choices. |
| `metadata` | `object` | No | Information about the choice list, such as when it was fetched. |
| `page` | [LivePage](objects.md#livepage) | No | Paging for long choice lists. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |
