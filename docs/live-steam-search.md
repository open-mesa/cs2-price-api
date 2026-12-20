# POST /v1/live/steam/search

> https://cs2.sh/docs/live-steam-search

Search the whole Steam Community Market by text, weapon, collection, rarity, tournament, and more. Returns each item's lowest price and listing count in USD.

Searches the whole Steam Community Market by text or category and returns one row per item, with its lowest price and its number of listings.

Available on all plans, at [40 requests per minute on Developer and 240 on Scale](pricing.md#live-limits). Each request is for one search, with up to 30 items per page.

Prices are in USD and aren't converted. Data is real-time.

## Inputs

| Field | Required | Meaning |
| --- | --- | --- |
| `search` | No | The text to search for, up to 256 characters. |
| `filters` | No | See [Filters](#filters). |
| `sort` | No | See [Sorting](#sorting). |
| `raw_response` | No | `false` returns [structured rows](live-overview.md#raw-and-structured-responses) instead of Steam's JSON. |

```json
{
  "search": "Redline",
  "filters": { "weapon": "AK-47" },
  "sort": { "field": "price" }
}
```

Search takes no `market_hash_name` or `item_id`. Those are for [listings](live-steam-listings.md).

## Filters

Every filter is optional, and an item must match all of them. Each category filter takes one value or a list of up to 50.

| Filter | Type | Meaning |
| --- | --- | --- |
| `min_price`, `max_price` | `number` | The item's lowest listing price in USD, inclusive. |
| `weapon` | `string` or `string[]` | The weapon, such as `AK-47`. |
| `wear` | `string` or `string[]` | The wear, such as `Field-Tested`. |
| `quality` | `string` or `string[]` | `normal`, `stattrak`, or `souvenir`. `normal` and `stattrak` include ★ items. |
| `rarity` | `string` or `string[]` | The rarity. |
| `collection` | `string` or `string[]` | The collection. |
| `item_type` | `string` or `string[]` | The type of item. |
| `tournament`, `team`, `player` | `string` or `string[]` | A tournament, team, or pro player. |
| `sticker_capsule`, `sticker_category` | `string` or `string[]` | The capsule or category of a sticker sold as an item. |
| `charm_capsule` | `string` or `string[]` | The capsule of a charm. |
| `patch_capsule`, `patch_category` | `string` or `string[]` | The capsule or category of a patch. |
| `graffiti_capsule`, `graffiti_category`, `graffiti_color` | `string` or `string[]` | The capsule, category, or color of a graffiti. |

Category values are Steam's own labels, listed by the [options path](#post-v1livesteamsearchoptions). Steam's own request parameters go in [`market_parameters`](live-overview.md#filters-and-sorting).

## Sorting

`sort.field` is `price`, `name`, `popularity`, or `listing_count`, each ascending by default, and `sort.direction` reverses it. Without `sort`, items come in Steam's default order.

## Request

`POST https://api.cs2.sh/v1/live/steam/search`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/search \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "search": "Redline",
  "filters": {
    "weapon": "AK-47"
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
    "search": "Redline",
    "filters": {
        "weapon": "AK-47",
    },
    "sort": {
        "field": "price",
    },
    "raw_response": False,
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/search",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/search", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "search": "Redline",
    "filters": {
      "weapon": "AK-47"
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
        "search": "Redline",
        "filters": map[string]any{
            "weapon": "AK-47",
        },
        "sort": map[string]any{
            "field": "price",
        },
        "raw_response": false,
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/search", bytes.NewReader(body))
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
  search = "Redline",
  filters = list(
    weapon = "AK-47"
  ),
  sort = list(
    field = "price"
  ),
  raw_response = FALSE
)

resp <- request("https://api.cs2.sh/v1/live/steam/search") |>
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
    "items": [
      {
        "market_hash_name": "AK-47 | Redline",
        "item_id": "G1807209A023004",
        "lowest_price": 21.54,
        "listing_count": 1542,
        "highest_buy_order": null,
        "buy_order_quantity": null,
        "currency": "USD",
        "rental": null,
        "listings_query": {
          "path": "/v1/live/steam/listings",
          "body": {
            "item_id": "G1807209A023004"
          }
        }
      }
    ],
    "warnings": []
  },
  "market": "steam",
  "operation": "search",
  "page": {
    "page_size": 30,
    "has_next": false,
    "next_cursor": null,
    "total_count": 1,
    "total_exact": true,
    "cursor_expires_at": null
  },
  "response_time": "2026-12-19T16:26:54.094797606Z"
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

By default, `data` is Steam's own JSON. With `raw_response: false`, `data.items[]` holds one [LiveSearchItem](objects.md#livesearchitem) per item:

| Field | Description |
| --- | --- |
| `market_hash_name` | The item's name, or the group's name on a grouped row. |
| `item_id` | The Steam group ID on a grouped row, otherwise `null`. |
| `lowest_price`, `currency` | The lowest listing price, in USD. |
| `listing_count` | The number of listings. |
| `listings_query` | The [listings](live-steam-listings.md) request for this row. |
| `highest_buy_order`, `buy_order_quantity`, `rental` | Always `null` on Steam. An item's buy orders come from [buy orders](live-steam-buy-orders.md). |

## Notes

Steam groups the wears of a skin into one row. A grouped row has the group's name, such as `AK-47 | Redline`, in `market_hash_name`, its group ID in `item_id`, and a `lowest_price` and `listing_count` across every wear. A row with a `null` `item_id` is a single item under its exact name. `listings_query` works for either kind of row.

Search returns items, not listings. To find listings by their stickers, patches, or charms, or to search item descriptions, send [listings without an item](live-steam-listings.md#requests-without-an-item).

## Errors

A category value Steam doesn't have returns `400` with `details.code` set to `unknown_value`, and `details.allowed_values` lists the values Steam has. Other errors are the [shared live errors](live-overview.md#errors-and-retries).

## POST /v1/live/steam/search/options

Returns the valid [choices](live-overview.md#filter-options) for one field of a search request. These fields have choices:

| `field` | Choices |
| --- | --- |
| `filters.weapon`, `filters.wear`, `filters.quality`, `filters.rarity`, `filters.collection`, `filters.item_type` | Steam's labels for that category |
| `filters.tournament`, `filters.team`, `filters.player` | Tournaments, teams, and pro players |
| The capsule and category filters | Steam's labels for that category |
| `sort` | The sorts available |

Each option's `query` is a complete search request with the choice applied.

```json
{
  "field": "filters.collection",
  "contains": "Gallery"
}
```

### Request

`POST https://api.cs2.sh/v1/live/steam/search/options`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/live/steam/search/options \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "field": "filters.collection",
  "contains": "Gallery"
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
    "field": "filters.collection",
    "contains": "Gallery",
}

response = requests.post(
    "https://api.cs2.sh/v1/live/steam/search/options",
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

const response = await fetch("https://api.cs2.sh/v1/live/steam/search/options", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "field": "filters.collection",
    "contains": "Gallery"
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
        "field": "filters.collection",
        "contains": "Gallery",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/live/steam/search/options", bytes.NewReader(body))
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
  field = "filters.collection",
  contains = "Gallery"
)

resp <- request("https://api.cs2.sh/v1/live/steam/search/options") |>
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
  "field": "filters.collection",
  "market": "steam",
  "metadata": {
    "source": "adopted_steam_metadata",
    "adopted_at": "2026-12-19T13:43:28.988Z",
    "fetched_at": "2026-12-19T13:43:28.988Z",
    "expires_at": "2026-12-19T19:43:28.988Z",
    "generation": "faa9fe58a0412705dfcc0e52"
  },
  "operation": "search",
  "options": [
    {
      "label": "The Gallery Collection",
      "field": "filters.collection",
      "query": {
        "path": "/v1/live/steam/search",
        "body": {
          "filters": {
            "collection": "set_community_34"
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
  "response_time": "2026-12-19T16:26:54.666723717Z"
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
