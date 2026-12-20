# POST /v1/live/youpin/store

> https://cs2.sh/docs/live-youpin-store

One Youpin (youpin898) seller's listings, by user ID: items for sale, for rent, or on pre-sale, with float and stickers, in CNY.

Returns one Youpin seller's listings, whether for sale, for rent, or on pre-sale.

Available on all plans, at [6 requests per minute on Developer and 36 on Scale](pricing.md#live-limits). Each request is for one seller, with up to 100 listings per page.

Prices are in CNY and aren't converted. Data is real-time.

## Inputs

| Field | Type | Meaning |
| --- | --- | --- |
| `seller_id` | `string` | Required. The seller's Youpin user ID, a string of digits. |
| `listing_type` | `string` | `buy_now`, `rental`, or `pre_sale`. Without it, the request returns the seller's buy now listings. |
| `search` | `string` | Text that Youpin matches against the [Chinese names](live-youpin.md#text-search) of the seller's items. |
| `filters` | `object` | See [Filters](#filters). |
| `sort` | `object` | See [Sorting](#sorting). |
| `raw_response` | `boolean` | `false` returns [structured rows](live-overview.md#raw-and-structured-responses). Without it, `data` is Youpin's own JSON. |

```json
{
  "seller_id": "6674377",
  "filters": { "weapon": "AK-47", "max_price": 500 },
  "sort": { "field": "price" }
}
```

The ID is the `seller_id` of a structured listing row, whose `store_query` is this request.

A store can't be narrowed to one item, so `market_hash_name` and `item_id` return `400`. Narrow it with `search` or the `weapon` filter.

## Filters

A store has fewer filters than [listings](live-youpin-listings.md), and they depend on the listing type.

| Filter | Type | Listing type | Meaning |
| --- | --- | --- | --- |
| `weapon` | `string` or `string[]` | `buy_now` | One weapon name or up to 20, such as `AK-47`. |
| `min_price`, `max_price` | `number` | `buy_now` | The listing price in CNY, inclusive. |
| `min_short_daily_rent`, `max_short_daily_rent` | `number` | `rental` | The short-term rent in CNY per day. |
| `min_long_daily_rent`, `max_long_daily_rent` | `number` | `rental` | The long-term rent in CNY per day. A maximum needs a minimum above 0. |

A pre-sale store takes no filters, and `search` works with all three listing types.

## Sorting

| `listing_type` | `sort.field` |
| --- | --- |
| `buy_now` | `price` |
| `rental` | `short_daily_rent`, `long_daily_rent`, `deposit` |
| `pre_sale` | None |

Every sort is ascending by default.

## Request

`POST https://api.cs2.sh/v1/live/youpin/store`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/store \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "seller_id": "6674377",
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
    "seller_id": "6674377",
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/store",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/store", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "seller_id": "6674377",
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
        "seller_id": "6674377",
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/store", bytes.NewReader(body))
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
  seller_id = "6674377",
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/youpin/store") |>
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
    "listings": [
      {
        "id": "2119918268",
        "listing_type": "buy_now",
        "price": 996.49,
        "currency": "CNY",
        "seller_id": "6674377",
        "created_at": null,
        "item": {
          "market_hash_name": "★ Sport Gloves | Omega (Field-Tested)",
          "variant": null,
          "float": 0.3788034915924072,
          "paint_seed": 251,
          "paint_index": 10047,
          "stickers": [],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/2f2c7598b7d34898a2199b6f0740f8d8.png"
        },
        "detail_query": {
          "path": "/v1/live/youpin/listing_detail",
          "body": {
            "listing": {
              "listing_id": "2119918268"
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
      {
        "id": "2117603516",
        "listing_type": "buy_now",
        "price": 4983.74,
        "currency": "CNY",
        "seller_id": "6674377",
        "created_at": null,
        "item": {
          "market_hash_name": "StatTrak™ M4A1-S | Printstream (Factory New)",
          "variant": null,
          "float": 0.06977815926074982,
          "paint_seed": 77,
          "paint_index": 984,
          "stickers": [
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | s1mple (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            },
            {
              "name": "Sticker | Natus Vincere (Holo) | Paris 2023",
              "slot": null,
              "wear": null
            }
          ],
          "charms": [],
          "patches": [],
          "name_tag": null,
          "asset_id": null,
          "inspect_link": null,
          "image_url": "https://youpin.img898.com/csgo/template/37119f5ac98349f0b6d6a2a8382ff637.png"
        },
        "detail_query": {
          "path": "/v1/live/youpin/listing_detail",
          "body": {
            "listing": {
              "listing_id": "2117603516"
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
      "..."
    ],
    "warnings": [
      {
        "index": 54,
        "field": "item.variant",
        "code": "unknown_variant"
      }
    ]
  },
  "market": "youpin",
  "operation": "store",
  "page": {
    "page_size": 100,
    "has_next": false,
    "next_cursor": null,
    "total_count": 65,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:42.057535402Z"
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

With `raw_response: false`, `data.listings[]` holds one [LiveListing](objects.md#livelisting) per listing, the same shape [listings](live-youpin-listings.md#response-data) returns. Rental rows carry a `rental` object, and pre-sale rows a `pre_sale` object. A seller with nothing listed returns `200` with no rows.

## Notes

A store has no auction listing type. A seller's auctions appear in the item's [listings](live-youpin-listings.md) with `"listing_type": "auction"`.

## Errors

A store request returns the [shared live errors](live-overview.md#errors-and-retries).

## POST /v1/live/youpin/store/options

Returns the valid [choices](live-overview.md#filter-options) for one field of a store request, and needs no seller. These fields have choices:

| `field` | Choices |
| --- | --- |
| `filters.weapon` | The weapon names a store can be filtered by |
| `sort` | The sorts available for the listing type |
| `listing_type` | The listing types |

To get one listing type's choices, send `listing_type` with `field`. Each option's `query` is a store request with the choice applied. Without a `seller_id` in the options request, add one to `query.body` before you POST it.

```json
{
  "listing_type": "rental",
  "field": "sort"
}
```

### Request

`POST https://api.cs2.sh/v1/live/youpin/store/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/youpin/store/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "listing_type": "rental",
  "field": "sort"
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
    "listing_type": "rental",
    "field": "sort",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/youpin/store/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/youpin/store/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "listing_type": "rental",
    "field": "sort"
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
        "listing_type": "rental",
        "field": "sort",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/youpin/store/options", bytes.NewReader(body))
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
  listing_type = "rental",
  field = "sort"
)

resp <- request("https://api.cs2.sh/v1/live/youpin/store/options") |>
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
  "constraints": {
    "description": "Choose a ranking field; direction defaults to that field's documented direction. Item and listing-type restrictions apply.",
    "oneOf": [
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "short_daily_rent"
          },
          "direction": {
            "const": "asc",
            "default": "asc"
          }
        },
        "required": [
          "field"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "short_daily_rent"
          },
          "direction": {
            "const": "desc"
          }
        },
        "required": [
          "field",
          "direction"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "long_daily_rent"
          },
          "direction": {
            "const": "asc",
            "default": "asc"
          }
        },
        "required": [
          "field"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "long_daily_rent"
          },
          "direction": {
            "const": "desc"
          }
        },
        "required": [
          "field",
          "direction"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "deposit"
          },
          "direction": {
            "const": "asc",
            "default": "asc"
          }
        },
        "required": [
          "field"
        ]
      },
      {
        "type": "object",
        "additionalProperties": false,
        "properties": {
          "field": {
            "const": "deposit"
          },
          "direction": {
            "const": "desc"
          }
        },
        "required": [
          "field",
          "direction"
        ]
      }
    ]
  },
  "market": "youpin",
  "operation": "store",
  "options": [
    {
      "label": "short_daily_rent asc",
      "query": {
        "path": "/v1/live/youpin/store",
        "body": {
          "sort": {
            "field": "short_daily_rent",
            "direction": "asc"
          },
          "listing_type": "rental"
        }
      }
    },
    {
      "label": "short_daily_rent desc",
      "query": {
        "path": "/v1/live/youpin/store",
        "body": {
          "sort": {
            "field": "short_daily_rent",
            "direction": "desc"
          },
          "listing_type": "rental"
        }
      }
    },
    {
      "label": "long_daily_rent asc",
      "query": {
        "path": "/v1/live/youpin/store",
        "body": {
          "sort": {
            "field": "long_daily_rent",
            "direction": "asc"
          },
          "listing_type": "rental"
        }
      }
    },
    "..."
  ],
  "response_time": "2026-12-19T16:26:42.534386224Z"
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
