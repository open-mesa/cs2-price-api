# GET /v1/market/csfloat/latest

> https://cs2.sh/docs/csfloat-orderbook-latest

Current CSFloat buy orders for CS2 items, with the price and quantity of each order, updated every 10-30 minutes depending on liquidity.

Returns current observed CSFloat buy orders for covered items. This primarily includes price and quantity for generic CSFloat buy orders. It also includes, for some items, float range buy orders.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request returns every covered item.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates every ~10-30 minutes. Doppler and Gamma Doppler phases are supported.

Note: The way CSFloat shows buy orders is inconsistent (requesting 2 of the same item, but with differing floats, will return different buy orders). This means that this endpoint provides partial data for all supported items. There may be float-range buy orders that are valid on CSFloat, but not shown on this endpoint. All generic buy orders will be accurate, though.

For real-time CSFloat buy orders on one item or one listing, use [live CSFloat buy orders](live-csfloat-buy-orders.md).

Items with higher liquidity update more often.

## Request

`GET https://api.cs2.sh/v1/market/csfloat/latest`

**curl**

```bash
curl https://api.cs2.sh/v1/market/csfloat/latest \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed
```

**Python**

```python
import requests

headers = {
    "Authorization": "Bearer <<YOUR_API_KEY>>",
    "Accept-Encoding": "gzip",
}

response = requests.get(
    "https://api.cs2.sh/v1/market/csfloat/latest",
    headers=headers,
)

response.raise_for_status()
data = response.json()
```

**Node**

```javascript
const headers = {
  "Authorization": "Bearer <<YOUR_API_KEY>>",
  "Accept-Encoding": "gzip",
};

const response = await fetch("https://api.cs2.sh/v1/market/csfloat/latest", { headers });

if (!response.ok) throw new Error(`HTTP ${response.status}`);
const data = await response.json();
```

**Go**

```go
package main

import (
    "compress/gzip"
    "encoding/json"
    "fmt"
    "io"
    "net/http"
)

func main() {
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/market/csfloat/latest", nil)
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

resp <- request("https://api.cs2.sh/v1/market/csfloat/latest") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_perform()

data <- resp_body_json(resp)
```

## Response

```json
{
  "response_time": "2026-11-30T05:56:25.40639441Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "updated_at": "2026-11-30T05:44:53.421Z",
      "collected_at": "2026-11-30T05:45:31.233Z",
      "top_generic_bid": 63.3,
      "orders": [
        {
          "price": 63.5,
          "quantity": 1,
          "kind": "float",
          "conditions": {
            "min_float": 0.0301,
            "max_float": 0.0399
          }
        },
        {
          "price": 63.4,
          "quantity": 2,
          "kind": "float",
          "conditions": {
            "min_float": 0,
            "max_float": 0.04
          }
        },
        {
          "price": 63.3,
          "quantity": 1,
          "kind": "generic",
          "conditions": {}
        }
      ]
    },
    "★ Karambit | Doppler (Factory New)": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "updated_at": "2026-11-30T05:53:34.763Z",
      "collected_at": "2026-11-30T05:54:31.863Z",
      "top_generic_bid": 820,
      "orders": [
        {
          "price": 6000,
          "quantity": 1,
          "kind": "paint_index",
          "conditions": {
            "paint_index": 417
          }
        },
        {
          "price": 5150,
          "quantity": 1,
          "kind": "paint_index",
          "conditions": {
            "paint_index": 415
          }
        }
      ],
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "updated_at": "2026-11-30T04:59:25.102Z",
          "collected_at": "2026-11-30T04:59:28.177Z",
          "top_generic_bid": 840,
          "orders": [
            {
              "price": 1220,
              "quantity": 1,
              "kind": "mixed",
              "conditions": {
                "paint_index": 419,
                "min_float": 0.00001,
                "max_float": 0.0079
              }
            },
            {
              "price": 1210,
              "quantity": 1,
              "kind": "mixed",
              "conditions": {
                "paint_index": 419,
                "min_float": 0,
                "max_float": 0.01
              }
            }
          ]
        },
        "Ruby": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Ruby",
          "display_name": "Ruby",
          "version": "ruby",
          "updated_at": "2026-11-30T05:47:36.538Z",
          "collected_at": "2026-11-30T05:48:31.448Z",
          "top_generic_bid": 820,
          "orders": [
            {
              "price": 5210,
              "quantity": 1,
              "kind": "mixed",
              "conditions": {
                "paint_index": 415,
                "min_float": 0,
                "max_float": 0.07
              }
            },
            {
              "price": 5150,
              "quantity": 1,
              "kind": "paint_index",
              "conditions": {
                "paint_index": 415
              }
            }
          ]
        }
      }
    }
  }
}
```

## Response fields

[CSFloatBuyOrdersLatestResponse](objects.md#csfloatbuyorderslatestresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, CSFloatBuyOrdersItem>`](objects.md#csfloatbuyordersitem) | Yes | Items with current buy-order books, keyed by `market_hash_name`. |

## Orderbook data

| Field | Description |
| --- | --- |
| `items.<name>.orders` | The buy-order ladder, price descending. Each order has a `kind` and a `conditions` object (`{}` for `generic` orders). |
| `items.<name>.top_generic_bid` | Highest observed order price with no conditions; `null` when no generic order was observed. |
| `items.<name>.variants` | Doppler and Gamma Doppler phase books, keyed by display name. |
| `items.<name>.updated_at`, `collected_at` | Collection-round completion time (legacy books use observation time) and cs2.sh's collection time. |

## Buy-order conditions

| `kind` | Meaning |
| --- | --- |
| `generic` | No conditions. `conditions` is `{}`. |
| `paint_index` | The listing's paint index must match. |
| `float` | The listing's float value must be within the supplied bounds. |
| `sticker` | The listing must have the specified sticker requirements. |
| `keychain_pattern` | The applied charm's pattern value must be within the supplied bounds. |
| `paint_seeds` | The listing's paint seed must be one of the supplied values. |
| `keychain` | The listing must have the specified charm. |
| `mixed` | The listing must satisfy all supplied condition families. |

| `conditions` key | Type | Meaning |
| --- | --- | --- |
| `paint_index` | `integer` | The listing's paint index must equal this value. |
| `min_float` | `number` | The listing's float value must be at least this value. |
| `max_float` | `number` | The listing's float value must be at most this value. |
| `stickers` | [`CSFloatStickerCondition[]`](objects.md#csfloatstickercondition) | The listing must satisfy every sticker requirement. Repeating an `sId` requires multiple copies. |
| `min_keychain_pattern` | `integer` | The applied charm's pattern value must be at least this value. |
| `max_keychain_pattern` | `integer` | The applied charm's pattern value must be at most this value. |
| `paint_seeds` | `integer[]` | The listing's paint seed must equal one of these values. |
| `keychains` | [`CSFloatKeychainCondition[]`](objects.md#csfloatkeychaincondition) | The listing must have every charm identified in this array. |

If multiple condition fields are present, the listing must satisfy all of them. `mixed` orders can also include additional CSFloat condition keys verbatim.

Sticker requirement:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `sId` | `integer` | Yes | Numeric CSFloat ID of the sticker the listing must have. |
| `s` | `integer` | No | Zero-based slot that must contain this sticker. If omitted, the sticker may be in any slot. |

Charm requirement:

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `sId` | `integer` | Yes | Numeric CSFloat ID of the charm the listing must have. |

Full schemas: [CSFloatBuyOrdersItem](objects.md#csfloatbuyordersitem), [CSFloatBuyOrdersVariant](objects.md#csfloatbuyordersvariant), [CSFloatBuyOrder](objects.md#csfloatbuyorder), [CSFloatBuyOrderConditions](objects.md#csfloatbuyorderconditions), [CSFloatStickerCondition](objects.md#csfloatstickercondition), [CSFloatKeychainCondition](objects.md#csfloatkeychaincondition).

### CSFloatBuyOrdersItem

A base item's buy-order book. Book fields are absent when the entry exists only to carry phase books under `variants`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `updated_at` | `string (date-time)` | No | When this book was last updated. |
| `collected_at` | `string (date-time)` | No | When cs2.sh collected this book. |
| `top_generic_bid` | `number \| null` | No | Highest order price (USD) with no conditions. `null` when there are no generic orders. |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | No | Price-descending order ladder. |
| `variants` | [`Record<string, CSFloatBuyOrdersVariant>`](objects.md#csfloatbuyordersvariant) | No | Doppler and Gamma Doppler phase books keyed by display name. |

### CSFloatBuyOrdersVariant

One Doppler or Gamma Doppler phase's buy-order book.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 2`, `Ruby`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `updated_at` | `string (date-time)` | Yes | When this book was last updated. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected this book. |
| `top_generic_bid` | `number \| null` | Yes | Highest order price (USD) with no conditions. `null` when there are no generic orders. |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | Yes | Price-descending order ladder. |

### CSFloatBuyOrder

One standing CSFloat buy order. Its conditions live in `conditions`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `price` | `number` | Yes | Order price in USD. |
| `quantity` | `integer` | No | Number of items wanted at this price. |
| `kind` | `string` | Yes | Allowed: `generic`, `paint_index`, `float`, `sticker`, `keychain_pattern`, `paint_seeds`, `keychain`, `mixed`. Summary of the matching rules in `conditions`. `generic` has no rules; `mixed` contains multiple rule families or a rule cs2.sh doesn't recognize. |
| `conditions` | [CSFloatBuyOrderConditions](objects.md#csfloatbuyorderconditions) | Yes | Rules a listing must satisfy for this order to buy it. When several rules are present, all must match. Empty for `generic` orders. A `mixed` order can also carry unrecognized CSFloat rule keys verbatim. |

### CSFloatBuyOrderConditions

Rules a listing must satisfy for this order to buy it. When several rules are present, all must match. Empty for `generic` orders. A `mixed` order can also carry unrecognized CSFloat rule keys verbatim.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `paint_index` | `integer` | No | The listing's paint index must equal this value. |
| `min_float` | `number` | No | The listing's float value must be greater than or equal to this value. |
| `max_float` | `number` | No | The listing's float value must be less than or equal to this value. |
| `stickers` | [CSFloatStickerCondition[]](objects.md#csfloatstickercondition) | No | The listing must satisfy every sticker requirement in this array. Repeating a sticker ID requires multiple copies of that sticker. |
| `min_keychain_pattern` | `integer` | No | The applied charm's pattern value must be greater than or equal to this value. |
| `max_keychain_pattern` | `integer` | No | The applied charm's pattern value must be less than or equal to this value. |
| `paint_seeds` | `integer[]` | No | The listing's paint seed must equal one of these values. |
| `keychains` | [CSFloatKeychainCondition[]](objects.md#csfloatkeychaincondition) | No | The listing must have every charm identified in this array. |

### CSFloatStickerCondition

One sticker the listing must have.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sId` | `integer` | Yes | Numeric CSFloat ID of the sticker the listing must have. |
| `s` | `integer` | No | Zero-based slot that must contain this sticker. If omitted, the sticker may be in any slot. |

### CSFloatKeychainCondition

One charm the listing must have.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sId` | `integer` | Yes | Numeric CSFloat ID of the charm the listing must have. |

## Errors

`503 service_unavailable` means the latest orderbook snapshot is missing, stale, or empty. See [Request errors](using-the-api.md#request-errors) for shared errors.
