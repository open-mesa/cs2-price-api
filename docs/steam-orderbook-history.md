# POST /v1/market/steam/history

> https://cs2.sh/docs/steam-orderbook-history

Full-depth Steam Community Market orderbook snapshots for CS2 items at 1h-1d frequency, with data from June 9, 2026.

Returns full-depth Steam orderbook snapshots over time, the same shape as [GET /v1/market/steam/latest](steam-orderbook-latest.md).

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request takes up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates every ~3-10 minutes. History starts June 9, 2026. Intervals are `1h` (up to 90 days per request) and `1d` (unlimited). Variants aren't supported.

For the exchange rates Steam uses on the Community Market, use [GET /v1/fx/steam](fx-steam.md).

Each bucket holds the last full orderbook collected within its interval, with no open, high, low, or close like on [POST /v1/prices/history](prices-history.md).

## Supported intervals

| Interval | Max range |
| --- | --- |
| `1h` | 90 days |
| `1d` | Unlimited |

## Request

`POST https://api.cs2.sh/v1/market/steam/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/market/steam/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2026-11-26",
  "end": "2026-11-29",
  "interval": "1h",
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
    "items": ["USP-S | Printstream (Factory New)"],
    "start": "2026-11-26",
    "end": "2026-11-29",
    "interval": "1h",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/market/steam/history",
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

const response = await fetch("https://api.cs2.sh/v1/market/steam/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2026-11-26",
    "end": "2026-11-29",
    "interval": "1h",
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
        },
        "start": "2026-11-26",
        "end": "2026-11-29",
        "interval": "1h",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/market/steam/history", bytes.NewReader(body))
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
    "USP-S | Printstream (Factory New)"
  ),
  start = "2026-11-26",
  end = "2026-11-29",
  interval = "1h",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/market/steam/history") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_body_json(payload) |>
  req_perform()

data <- resp_body_json(resp)
```

## Parameters

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | `string[]` | Yes | List of regular `market_hash_name` values (max 100). Variants are not supported. |
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339, inclusive. Without it, the request covers the interval's maximum range back from `end`, or all history on `1d`. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, exclusive. Defaults to now. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Bucket interval. `1h` is limited to 90 days; `1d` is unlimited. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

## Response

```json
{
  "response_time": "2026-11-30T05:56:49.837640146Z",
  "currency": "USD",
  "start": "2026-11-26T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "interval": "1h",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "count": 72,
      "data": [
        {
          "bucket": "2026-11-26T00:00:00Z",
          "updated_at": "2026-11-26T00:57:54.187Z",
          "collected_at": "2026-11-26T00:57:55.845Z",
          "top": {
            "ask": 87.13,
            "ask_volume": 70,
            "bid": 79.67,
            "bid_volume": 2200
          },
          "depth": {
            "ask_levels": 1,
            "bid_levels": 1,
            "asks": {
              "prices": [
                87.13
              ],
              "volumes": [
                1
              ]
            },
            "bids": {
              "prices": [
                79.67
              ],
              "volumes": [
                2
              ]
            }
          }
        }
      ]
    }
  }
}
```

## Response fields

[SteamOrderbookHistoryResponse](objects.md#steamorderbookhistoryresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, SteamOrderbookHistoryItem>`](objects.md#steamorderbookhistoryitem) | Yes | Map of `market_hash_name` to returned orderbook history. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

## Sampled buckets

| Field | Description |
| --- | --- |
| `items.<name>.count` | Number of buckets with data. |
| `items.<name>.data[]` | Orderbook snapshots: the latest full-depth observation inside each `bucket`. |
| `data[].bucket` | UTC interval boundary. |
| `data[].top` | Best ask/bid prices and total Steam ask/bid order counts. |
| `data[].depth` | Full columnar ask and bid ladders, same shape as `GET /v1/market/steam/latest`. |
| `data[].updated_at`, `collected_at` | Steam's update time and cs2.sh's fetch time. |

- Variant items are not included.
- Valid requested items with no buckets in the range are omitted from `items`.

Full schemas: [SteamOrderbookHistoryItem](objects.md#steamorderbookhistoryitem), [SteamOrderbookHistoryPoint](objects.md#steamorderbookhistorypoint), [SteamOrderbookTop](objects.md#steamorderbooktop), [SteamOrderbookDepth](objects.md#steamorderbookdepth), [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside).

### SteamOrderbookHistoryItem

Steam orderbook bucket snapshots for one regular item. No variants are returned.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [SteamOrderbookHistoryPoint[]](objects.md#steamorderbookhistorypoint) | Yes | Points in chronological order. |

### SteamOrderbookHistoryPoint

One latest-in-bucket full-depth Steam orderbook snapshot. This is not OHLC data.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | UTC bucket start. |
| `updated_at` | `string (date-time)` | Yes | When Steam last updated the orderbook represented by this bucket. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected the orderbook represented by this bucket. |
| `top` | [SteamOrderbookTop](objects.md#steamorderbooktop) | Yes | Top of book for a Steam orderbook: lowest ask and highest bid. Each field is `null` when that side is absent. |
| `depth` | [SteamOrderbookDepth](objects.md#steamorderbookdepth) | Yes | Full-depth Steam orderbook ladders in columnar form. |

### SteamOrderbookTop

Top of book for a Steam orderbook: lowest ask and highest bid. Each field is `null` when that side is absent.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ask` | `number \| null` | Yes | Lowest ask price in USD, or `null` when absent. |
| `ask_volume` | `integer \| null` | Yes | Total Steam sell-order count, or `null` when absent. |
| `bid` | `number \| null` | Yes | Highest buy-order price in USD, or `null` when absent. |
| `bid_volume` | `integer \| null` | Yes | Total Steam buy-order count, or `null` when absent. |

### SteamOrderbookDepth

Full-depth Steam orderbook ladders in columnar form.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ask_levels` | `integer` | Yes | Number of ask levels in `asks`. |
| `bid_levels` | `integer` | Yes | Number of bid levels in `bids`. |
| `asks` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | Yes | One side of the orderbook ladder in columnar form. `prices[i]` pairs with `volumes[i]`; each `volume` is the quantity available at that exact price, not cumulative. |
| `bids` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | Yes | One side of the orderbook ladder in columnar form. `prices[i]` pairs with `volumes[i]`; each `volume` is the quantity available at that exact price, not cumulative. |

### SteamOrderbookDepthSide

One side of the orderbook ladder in columnar form. `prices[i]` pairs with `volumes[i]`; each `volume` is the quantity available at that exact price, not cumulative.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `prices` | `number[]` | Yes | Decimal USD prices. Asks ascending, bids descending. |
| `volumes` | `integer[]` | Yes | Quantity available at each corresponding price. |

## Errors

When only some item names fail, the endpoint returns `200` with the successful series and `errors[]`. Variant requests use `unsupported_variant`; valid regular items with no buckets are omitted from `items`. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
