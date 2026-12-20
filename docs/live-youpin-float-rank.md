# POST /v1/live/youpin/float_rank

> https://cs2.sh/docs/live-youpin-float-rank

Youpin's (youpin898) float ranking for a CS2 skin: the lowest or highest float copies it knows of, with paint seed, phase, and the price of those for sale.

Returns Youpin's float ranking for one item: the lowest-float or highest-float copies Youpin knows of, in rank order, whether or not they're for sale.

Available on all plans, at [6 requests per minute on Developer and 36 on Scale](pricing.md#live-limits). Each request is for one item, with up to 20 ranks per page.

Prices are in CNY and aren't converted. Data is real-time.

## Inputs

Send exactly one of `market_hash_name` and `item_id`. Everything else is optional.

| Field | Type | Meaning |
| --- | --- | --- |
| `market_hash_name` | `string` | The item. |
| `item_id` | `string` | The item's Youpin [template ID](live-youpin.md#ids). |
| `filters` | `object` | See [Filters](#filters). |
| `sort` | `object` | See [Sorting](#sorting). |
| `raw_response` | `boolean` | `false` returns [structured rows](live-overview.md#raw-and-structured-responses). Without it, `data` is Youpin's own JSON. |

```json
{
  "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
  "filters": { "phase": "Ruby" }
}
```

## Filters

| Filter | Type | Meaning |
| --- | --- | --- |
| `phase` | `string` | Ranks only one Doppler phase or gem, such as `Phase 4` or `Ruby`. |

`weapon`, `finish`, `wear`, and `quality` are accepted, but cs2.sh only checks them against the item, and a mismatch returns `400`.

Youpin's own request parameters go in [`market_parameters`](live-overview.md#filters-and-sorting).

## Sorting

The only sort field is `float`, ascending by default. `"direction": "desc"` ranks the highest float first.

## Request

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

## Response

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

With `raw_response: false`, `data.rankings[]` holds one [LiveFloatRanking](objects.md#livefloatranking) per rank:

| Field | Description |
| --- | --- |
| `rank` | The copy's position in the ranking, starting at 1. |
| `item` | The copy as a [LiveItem](objects.md#liveitem). The ranking gives `market_hash_name`, `variant`, `float`, `paint_seed`, and `image_url`, and the other fields are `null`. |
| `listing` | The copy's listing, with its `id`, `price`, `currency`, and the `detail_query` for its [listing detail](live-youpin-listing-detail.md). `null` when the copy isn't for sale. |

## Notes

Youpin builds the ranking from its own and third-party data, so it includes copies that aren't listed.

Each row names its copy in `item.market_hash_name`, wear included, and it can differ from the name you sent.

The ranking has no stickers, charms, or seller. For a copy that's for sale, the row's `listing.detail_query` returns them.

## Errors

A `filters.phase` that Youpin doesn't rank for the item returns `400`. The options path lists the phases it ranks. Other errors are the [shared live errors](live-overview.md#errors-and-retries).

## POST /v1/live/youpin/float_rank/options

Returns the valid [choices](live-overview.md#filter-options) for one field of a float rank request. Two fields have choices:

| `field` | Choices | Needs an item |
| --- | --- | --- |
| `filters.phase` | The phases and gems Youpin ranks for the item | Yes |
| `sort` | Lowest float first, or highest float first | No |

Each option's `query` is a complete float rank request with the choice applied.

```json
{
  "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
  "field": "filters.phase"
}
```

### Request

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
