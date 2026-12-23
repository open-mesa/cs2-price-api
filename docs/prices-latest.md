# GET /v1/prices/latest

> https://cs2.sh/docs/prices-latest

Real-time bid and ask prices for every CS2 item on Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY in one request, updated every ~5 minutes.

Returns the latest bid and ask prices for every item on Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY in one response. It's cs2.sh's main latest-price endpoint.

Available on all plans, at [10 requests per second](using-the-api.md#limits). GET returns every item, and POST returns up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates every ~5 minutes. Doppler, Gamma Doppler, and Case Hardened variants are supported.

Variants are priced separately, and the update rate depends on the marketplace. Every source object includes its own `updated_at` and `collected_at` timestamps.

For one item's individual listings on Youpin, CSFloat, or Steam, each with its float, paint seed, and stickers, use a [live request](live-overview.md).

## Supported sources

| Source | Fields |
| --- | --- |
| `youpin` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `buff` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csfloat` | `ask`, `bid`, `ask_volume` |
| `steam` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `skinport` | `ask`, `ask_volume`, `max_ask`, `mean_ask`, `median_ask`, `24h_history`, `7d_history`, `30d_history`, `90d_history` |
| `c5game` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csmoney` | `ask`, `bid`, `ask_volume` |
| `csmoney_trade` | `ask`, `bid`, `ask_volume` |

On `csmoney`, the CS.MONEY P2P Market, `bid` is CS.MONEY's [Instant Sell price](prices-overview.md#ask-bid-and-volumes) (what CS.MONEY pays in cash for the item). On `csmoney_trade`, `bid` is the trade-in value.

Items with Doppler, Gamma Doppler, or Case Hardened prices can include `variants`; see [Variants](using-the-api.md#variants).

## Query parameters

| Parameter | Description |
| --- | --- |
| `sources` | Comma-separated sources to return, e.g. `?sources=buff,youpin`. Defaults to all sources. |
| `currency` | Currency for every price, e.g. `?currency=CNY`. Defaults to `USD`; see [Currency](using-the-api.md#currency). |

## Request

`GET https://api.cs2.sh/v1/prices/latest`

**curl**

```bash
curl https://api.cs2.sh/v1/prices/latest \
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
    "https://api.cs2.sh/v1/prices/latest",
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

const response = await fetch("https://api.cs2.sh/v1/prices/latest", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/prices/latest", nil)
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

resp <- request("https://api.cs2.sh/v1/prices/latest") |>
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
  "response_time": "2026-12-22T20:22:21.195366933Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "buff": {
        "updated_at": "2026-12-22T20:18:53Z",
        "collected_at": "2026-12-22T20:21:12.102Z",
        "ask": 84.61,
        "ask_volume": 335,
        "bid": 79.1,
        "bid_volume": 56
      },
      "youpin": {
        "updated_at": "2026-12-22T20:21:26.619Z",
        "collected_at": "2026-12-22T20:21:27.98Z",
        "ask": 82.3,
        "ask_volume": 348,
        "bid": 79.99,
        "bid_volume": 62
      },
      "csfloat": {
        "updated_at": "2026-12-22T20:20:56.237Z",
        "collected_at": "2026-12-22T20:20:56.282Z",
        "ask": 82.96,
        "ask_volume": 188,
        "bid": 77.4
      },
      "skinport": {
        "updated_at": "2026-12-22T20:20:56.984Z",
        "collected_at": "2026-12-22T20:21:03.868Z",
        "ask": 86.16,
        "ask_volume": 33,
        "max_ask": 286.9,
        "mean_ask": 156.04,
        "median_ask": 133,
        "24h_history": {
          "price": 70.91,
          "max_price": 74.46,
          "mean_price": 72.69,
          "median_price": 72.69,
          "volume": 2
        },
        "7d_history": {
          "price": 62.35,
          "max_price": 92.59,
          "mean_price": 75,
          "median_price": 74.64,
          "volume": 16
        },
        "30d_history": {
          "price": 59.6,
          "max_price": 95.33,
          "mean_price": 71.66,
          "median_price": 69.85,
          "volume": 52
        },
        "90d_history": {
          "price": 59.6,
          "max_price": 214.16,
          "mean_price": 79.69,
          "median_price": 77.74,
          "volume": 139
        }
      },
      "steam": {
        "updated_at": "2026-12-22T20:19:18.972Z",
        "collected_at": "2026-12-22T20:19:28.748Z",
        "ask": 98.29,
        "ask_volume": 53,
        "bid": 88.52,
        "bid_volume": 2277
      },
      "c5game": {
        "updated_at": "2026-12-22T20:21:10.39Z",
        "collected_at": "2026-12-22T20:21:14.635Z",
        "ask": 87.14,
        "ask_volume": 118,
        "bid": 79.99,
        "bid_volume": 22
      },
      "csmoney": {
        "updated_at": "2026-12-22T20:20:54.105Z",
        "collected_at": "2026-12-22T20:20:54.866Z",
        "ask": 80.68,
        "ask_volume": 43,
        "bid": 72.47
      },
      "csmoney_trade": {
        "updated_at": "2026-12-22T20:20:55.565Z",
        "collected_at": "2026-12-22T20:20:56.227Z",
        "ask": 87.41,
        "ask_volume": 51,
        "bid": 75.96
      }
    }
  }
}
```

## Response fields

[LatestPricesGetResponse](objects.md#latestpricesgetresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, Item>`](objects.md#item) | Yes | Map of `market_hash_name` to item price data. |

## Item data

| Field | Description |
| --- | --- |
| `items.<name>.<source>` | Latest `ask`/`bid` prices and volumes on that marketplace, with `updated_at` and `collected_at`. |
| `items.<name>.variants` | The same per-source shape for Doppler and Case Hardened variants. |

- Base item source objects are dense: `buff`, `youpin`, `csfloat`, `skinport`, `steam`, `c5game`, `csmoney`, and `csmoney_trade` are present once any source has data for the item.
- Unavailable source fields are `null`.
- Variant source objects are sparse and appear only when that source has variant data.
- With `sources`, only the selected sources are returned, and items with no data in them are omitted.

Full schemas: [Item](objects.md#item), [Variant](objects.md#variant), [SkinportPriceWindow](objects.md#skinportpricewindow), and the per-source types under [Latest Price Source Data](objects.md#latest-price-source-data).

### Item

Price data for an item across all sources. Every source is present unless `sources` limits the response to the requested ones.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | No | Price data from BUFF. |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | No | Price data from Youpin. |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | No | Current CSFloat listing and buy-order prices. |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | No | Price data from Skinport, including Skinport-supplied rolling history windows. |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | No | Price data from C5Game. Ask and bid come from independent collection passes, so timestamps may differ for the same item. |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | No | Price data from the Steam Community Market. |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | No | Price data from the CS.MONEY P2P Market. `bid` is the Instant Sell price, not a buy order. A base Doppler or Gamma Doppler item has no `bid`. An item with no Market listing can have a `bid` and no `ask`. |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | No | Price data from the CS.MONEY Trade store. Prices are CS.MONEY trade balance, not cash, and run above Market prices. |
| `variants` | [`Record<string, Variant>`](objects.md#variant) | No | Per-variant price data for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### Variant

A variant of an item (Doppler or Gamma Doppler phase or Case Hardened tier). `youpin` includes `ask`, `bid`, and `bid_volume` on every Doppler and Gamma Doppler phase, with `ask_volume` on most items.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Allowed: `p1`, `p2`, `p3`, `p4`, `ruby`, `sapphire`, `blackpearl`, `emerald`, `t1`, `t2`, `t3`, `t4`, `singleblue`. Stable variant code. Switch on this in client code. |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | No | Price data from BUFF. |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | No | Price data from Youpin. |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | No | Current CSFloat listing and buy-order prices. |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | No | Price data from Skinport, including Skinport-supplied rolling history windows. |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | No | Price data from C5Game. Ask and bid come from independent collection passes, so timestamps may differ for the same item. |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | No | Price data from the Steam Community Market. |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | No | Price data from the CS.MONEY P2P Market. `bid` is the Instant Sell price, not a buy order. A base Doppler or Gamma Doppler item has no `bid`. An item with no Market listing can have a `bid` and no `ask`. |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | No | Price data from the CS.MONEY Trade store. Prices are CS.MONEY trade balance, not cash, and run above Market prices. |

## Latest Price Source Data

### YoupinSourceData

Price data from Youpin.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When Youpin last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### BUFFSourceData

Price data from BUFF.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When BUFF last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### CsfloatSourceData

Current CSFloat listing and buy-order prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When CSFloat last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |

### SteamSourceData

Price data from the Steam Community Market.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When Steam last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### SkinportSourceData

Price data from Skinport, including Skinport-supplied rolling history windows.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When Skinport last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `max_ask` | `number \| null` | Yes | Highest listing price (USD). |
| `mean_ask` | `number \| null` | Yes | Average listing price (USD). |
| `median_ask` | `number \| null` | Yes | Median listing price (USD). |
| `24h_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |
| `7d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |
| `30d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |
| `90d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |

### C5GameSourceData

Price data from C5Game. Ask and bid come from independent collection passes, so timestamps may differ for the same item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When C5Game last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### SkinportPriceWindow

Skinport-supplied rolling price window. Object is `null` when Skinport has no recent sales for the item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `price` | `number` | Yes | Last sale price (USD) within the window. |
| `max_price` | `number` | Yes | Highest sale price (USD) within the window. |
| `mean_price` | `number` | Yes | Average sale price (USD) within the window. |
| `median_price` | `number` | Yes | Median sale price (USD) within the window. |
| `volume` | `integer` | Yes | Number of sales within the window. |

## Errors

`400 validation_error` means an unknown or repeated query parameter, an invalid source, or an unsupported currency. `503 service_unavailable` means the latest snapshot is not ready. See [Request errors](using-the-api.md#request-errors) for errors shared by all endpoints.

## POST /v1/prices/latest

Returns the same latest-price data as GET /v1/prices/latest, filtered to the requested items. `sources` and `currency` work the same as on GET, sent in the JSON body.

Items with Doppler, Gamma Doppler, or Case Hardened prices can include `variants`.

### Request

`POST https://api.cs2.sh/v1/prices/latest`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/prices/latest \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)",
    "★ Karambit | Doppler (Factory New)"
  ],
  "sources": [
    "buff",
    "youpin",
    "csfloat"
  ],
  "currency": "USD"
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
    "items": ["USP-S | Printstream (Factory New)", "★ Karambit | Doppler (Factory New)"],
    "sources": ["buff", "youpin", "csfloat"],
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/prices/latest",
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

const response = await fetch("https://api.cs2.sh/v1/prices/latest", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)",
      "★ Karambit | Doppler (Factory New)"
    ],
    "sources": [
      "buff",
      "youpin",
      "csfloat"
    ],
    "currency": "USD"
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
        "items": []any{
            "USP-S | Printstream (Factory New)",
            "★ Karambit | Doppler (Factory New)",
        },
        "sources": []any{
            "buff",
            "youpin",
            "csfloat",
        },
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/prices/latest", bytes.NewReader(body))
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
  items = list(
    "USP-S | Printstream (Factory New)",
    "★ Karambit | Doppler (Factory New)"
  ),
  sources = list(
    "buff",
    "youpin",
    "csfloat"
  ),
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/prices/latest") |>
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
| `items` | `string[]` | Yes | List of `market_hash_name` values (max 100). |
| `sources` | `string[]` | No | Return only these sources. Defaults to all sources. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

### Response

```json
{
  "response_time": "2026-11-30T05:56:11.188377733Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "buff": {
        "updated_at": "2026-11-30T05:52:51Z",
        "collected_at": "2026-11-30T05:55:07.253Z",
        "ask": 70.06,
        "ask_volume": 411,
        "bid": 68.19,
        "bid_volume": 45
      },
      "youpin": {
        "updated_at": "2026-11-30T05:53:13.986Z",
        "collected_at": "2026-11-30T05:53:42.599Z",
        "ask": 68.19,
        "ask_volume": 488,
        "bid": 67.44,
        "bid_volume": 48
      },
      "csfloat": {
        "updated_at": "2026-11-30T05:55:08.939Z",
        "collected_at": "2026-11-30T05:55:08.987Z",
        "ask": 68,
        "ask_volume": 251,
        "bid": 63.3
      }
    },
    "★ Karambit | Doppler (Factory New)": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "buff": {
        "updated_at": "2026-11-30T05:52:29Z",
        "collected_at": "2026-11-30T05:55:07.253Z",
        "ask": 918.65,
        "ask_volume": 1435,
        "bid": 863.2,
        "bid_volume": 67
      },
      "youpin": {
        "updated_at": "2026-11-30T05:53:38.722Z",
        "collected_at": "2026-11-30T05:53:56.134Z",
        "ask": 905.09,
        "ask_volume": 1532,
        "bid": 891.67,
        "bid_volume": 35
      },
      "csfloat": {
        "updated_at": "2026-11-30T05:55:08.939Z",
        "collected_at": "2026-11-30T05:55:08.987Z",
        "ask": 884.2,
        "ask_volume": 1004,
        "bid": 820
      },
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "buff": {
            "updated_at": "2026-11-30T05:52:29Z",
            "collected_at": "2026-11-30T05:55:07.253Z",
            "ask": 1287.01,
            "ask_volume": null,
            "bid": 1213.88,
            "bid_volume": null
          },
          "youpin": {
            "updated_at": "2026-11-30T05:55:11.493Z",
            "collected_at": "2026-11-30T05:55:31.265Z",
            "ask": 1261.99,
            "ask_volume": null,
            "bid": 1225.87,
            "bid_volume": 61
          },
          "csfloat": {
            "updated_at": "2026-11-30T05:53:34.763Z",
            "collected_at": "2026-11-30T05:54:22.936Z",
            "ask": 1259.99,
            "ask_volume": null,
            "bid": 1210
          }
        },
        "Ruby": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Ruby",
          "display_name": "Ruby",
          "version": "ruby",
          "buff": {
            "updated_at": "2026-11-30T05:52:29Z",
            "collected_at": "2026-11-30T05:55:07.253Z",
            "ask": 5977.67,
            "ask_volume": null,
            "bid": 5170.22,
            "bid_volume": null
          },
          "youpin": {
            "updated_at": "2026-11-30T05:53:01.786Z",
            "collected_at": "2026-11-30T05:53:28.189Z",
            "ask": 5918.19,
            "ask_volume": null,
            "bid": 5544.87,
            "bid_volume": 45
          },
          "csfloat": {
            "updated_at": "2026-11-30T05:53:34.763Z",
            "collected_at": "2026-11-30T05:54:22.936Z",
            "ask": 5976.91,
            "ask_volume": null,
            "bid": 5150
          }
        }
      }
    }
  }
}
```

### Response fields

[LatestPricesPostResponse](objects.md#latestpricespostresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, Item>`](objects.md#item) | Yes | Map of `market_hash_name` to item price data, filtered to the requested items. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### Errors

`404 not_found` means none of the requested valid items are present in the latest snapshot. `503 service_unavailable` means the snapshot is not ready.

When only some items fail, the endpoint returns `200` with the successful items and an `errors[]` entry for each failure. Possible item codes are `unknown_item`, `invalid_format`, and `not_in_cache`. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
