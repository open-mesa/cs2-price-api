# POST /v1/prices/history

> https://cs2.sh/docs/prices-history

OHLC price history for every CS2 item on Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY at 5m-1d frequency, with data from December 24, 2025.

Returns high-frequency OHLC (open, high, low, close) price history. It's cs2.sh's main history endpoint.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request takes up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates continuously. History starts December 24, 2025. Intervals are `5m` (up to 14 days per request), `30m` (90 days), `1h` (365 days), and `1d` (unlimited). Doppler, Gamma Doppler, and Case Hardened variants are supported.

Its [OHLC buckets](prices-overview.md#ohlc-buckets) are built from the same data as [latest prices](prices-latest.md). For earlier prices, use [POST /v1/archive/history](archive-history.md).

Variant items include a `variants` object within the response.

## Supported intervals

| Interval | Max range |
| --- | --- |
| `5m` | 14 days |
| `30m` | 90 days |
| `1h` | 365 days |
| `1d` | Unlimited |

## Supported sources

| Source | Fields |
| --- | --- |
| `youpin` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `buff` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csfloat` | `ask`, `bid`, `ask_volume` |
| `steam` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `skinport` | `ask`, `ask_volume` |
| `c5game` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csmoney` | `ask`, `bid`, `ask_volume` |
| `csmoney_trade` | `ask`, `bid`, `ask_volume` |

On `csmoney`, the CS.MONEY P2P Market, `bid` is CS.MONEY's [Instant Sell price](prices-overview.md#ask-bid-and-volumes) (what CS.MONEY pays in cash for the item). On `csmoney_trade`, `bid` is the trade-in value.

CSFloat `bid` history starts July 17, 2026. Earlier CSFloat buckets have `null` bid fields.

By default, all sources are returned.

`bucket` is the UTC interval boundary. `open_time` and `close_time` are the actual first and last observations inside the bucket; see [Using the API](using-the-api.md#historical-response-buckets).

## Request

`POST https://api.cs2.sh/v1/prices/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/prices/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2026-11-26",
  "end": "2026-11-29",
  "sources": [
    "buff",
    "csfloat"
  ],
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
    "sources": ["buff", "csfloat"],
    "interval": "1h",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/prices/history",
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

const response = await fetch("https://api.cs2.sh/v1/prices/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2026-11-26",
    "end": "2026-11-29",
    "sources": [
      "buff",
      "csfloat"
    ],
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
        "sources": []any{
            "buff",
            "csfloat",
        },
        "interval": "1h",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/prices/history", bytes.NewReader(body))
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
  sources = list(
    "buff",
    "csfloat"
  ),
  interval = "1h",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/prices/history") |>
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
| `items` | `string[]` | Yes | List of `market_hash_name` values (max 100). |
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339, inclusive. Without it, the request covers the interval's maximum range back from `end`, or all history on `1d`. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, exclusive. Defaults to now. |
| `sources` | `string[]` | No | Filter to specific sources. Defaults to all sources. |
| `interval` | `string` | No | Default: `5m`. Allowed: `5m`, `30m`, `1h`, `1d`. Bucket interval. `5m` is limited to 14 days, `30m` to 90 days, `1h` to 365 days; `1d` is unlimited. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

## Response

```json
{
  "response_time": "2026-11-30T05:56:14.28425111Z",
  "currency": "USD",
  "start": "2026-11-26T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "interval": "1h",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 72,
      "data": [
        {
          "bucket": "2026-11-26T00:00:00Z",
          "buff": {
            "open_ask": 72.57,
            "high_ask": 72.58,
            "low_ask": 72.57,
            "close_ask": 72.57,
            "ask_volume": 382,
            "open_bid": 65.69,
            "high_bid": 65.99,
            "low_bid": 65.69,
            "close_bid": 65.99,
            "bid_volume": 46,
            "sample_count": 75,
            "open_time": "2026-11-26T00:00:57Z",
            "close_time": "2026-11-26T00:58:52Z"
          },
          "youpin": {
            "open_ask": 68.68,
            "high_ask": 68.68,
            "low_ask": 68.6,
            "close_ask": 68.6,
            "ask_volume": 470,
            "open_bid": 66.73,
            "high_bid": 66.73,
            "low_bid": 66.73,
            "close_bid": 66.73,
            "bid_volume": 50,
            "sample_count": 8,
            "open_time": "2026-11-26T00:07:27.26Z",
            "close_time": "2026-11-26T00:52:26.359Z"
          },
          "csfloat": {
            "open_ask": 73.28,
            "high_ask": 73.28,
            "low_ask": 73,
            "close_ask": 73,
            "ask_volume": 244,
            "open_bid": 62.2,
            "high_bid": 62.2,
            "low_bid": 62.2,
            "close_bid": 62.2,
            "sample_count": 60,
            "open_time": "2026-11-26T00:00:09.238Z",
            "close_time": "2026-11-26T00:53:07.101Z"
          },
          "skinport": {
            "open_ask": 70.58,
            "high_ask": 70.58,
            "low_ask": 70.58,
            "close_ask": 70.58,
            "ask_volume": 42,
            "sample_count": 60,
            "open_time": "2026-11-26T00:00:12.658Z",
            "close_time": "2026-11-26T00:59:12.649Z"
          },
          "steam": {
            "open_ask": 87.13,
            "high_ask": 87.13,
            "low_ask": 87.13,
            "close_ask": 87.13,
            "ask_volume": 70,
            "open_bid": 79.67,
            "high_bid": 79.67,
            "low_bid": 79.67,
            "close_bid": 79.67,
            "bid_volume": 2200,
            "sample_count": 20,
            "open_time": "2026-11-26T00:02:19.833Z",
            "close_time": "2026-11-26T00:57:54.187Z"
          },
          "c5game": {
            "open_ask": 73.17,
            "high_ask": 73.17,
            "low_ask": 73.17,
            "close_ask": 73.17,
            "ask_volume": 172,
            "open_bid": 66.73,
            "high_bid": 66.73,
            "low_bid": 66.73,
            "close_bid": 66.73,
            "bid_volume": 15,
            "sample_count": 12,
            "open_time": "2026-11-26T00:00:06.381Z",
            "close_time": "2026-11-26T00:16:12.213Z"
          }
        }
      ]
    }
  }
}
```

## Response fields

[HistoryResponse](objects.md#historyresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `5m`, `30m`, `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, HistoryItem>`](objects.md#historyitem) | Yes | Map of `market_hash_name` to OHLC time-series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

## Buckets

| Field | Description |
| --- | --- |
| `items.<name>.count` | Number of buckets with data. |
| `items.<name>.data[]` | OHLC buckets. |
| `data[].bucket` | UTC-aligned interval boundary. |
| `data[].<source>` | OHLC values, plus the real observation window (`open_time`/`close_time`) and `sample_count`. |
| `items.<name>.variants` | The same bucketed shape per variant. |

- `bucket` is present on every history bucket.
- A base item's buckets have an object for all eight sources. A source with no data in the bucket has `null` values and a `sample_count` of `0`.
- In variant buckets, and when `sources` leaves out any source, a bucket includes only the sources with data in it.
- `csfloat`, `csmoney`, and `csmoney_trade` carry ask and bid OHLC without `bid_volume`; `skinport` is ask-only.
- Valid requested items with no buckets in the requested range are omitted from `items`.

Full schemas: [HistoryItem](objects.md#historyitem), [HistoryBucket](objects.md#historybucket), and the per-source types under [OHLC Source Data](objects.md#ohlc-source-data).

### HistoryItem

OHLC time-series for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [HistoryBucket[]](objects.md#historybucket) | Yes | OHLC buckets in chronological order. |
| `variants` | [`Record<string, HistoryVariant>`](objects.md#historyvariant) | No | Per-variant OHLC time-series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### HistoryBucket

A single OHLC time bucket. `bucket` is the interval boundary (UTC-aligned, deterministic); `open_time`/`close_time` on each per-source object are the actual first/last observation timestamps inside it.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Start of the time bucket. UTC-aligned to the interval boundary (e.g. `2026-01-08T19:00:00Z` for an `1h` bucket). Deterministic. |
| `buff` | [BUFFOHLCSourceData](objects.md#buffohlcsourcedata) | No | OHLC bucket of BUFF prices. |
| `youpin` | [YoupinOHLCSourceData](objects.md#youpinohlcsourcedata) | No | OHLC bucket of Youpin prices. |
| `csfloat` | [CsfloatOHLCSourceData](objects.md#csfloatohlcsourcedata) | No | OHLC bucket of CSFloat ask and bid prices. |
| `skinport` | [SkinportOHLCSourceData](objects.md#skinportohlcsourcedata) | No | OHLC bucket of Skinport ask prices. |
| `c5game` | [C5GameOHLCSourceData](objects.md#c5gameohlcsourcedata) | No | OHLC bucket of C5Game ask and bid prices. |
| `steam` | [SteamOHLCSourceData](objects.md#steamohlcsourcedata) | No | OHLC bucket of Steam Community Market ask and bid prices. |
| `csmoney` | [CsmoneyOHLCSourceData](objects.md#csmoneyohlcsourcedata) | No | OHLC bucket of CS.MONEY Market ask and Instant Sell bid prices. |
| `csmoney_trade` | [CsmoneyTradeOHLCSourceData](objects.md#csmoneytradeohlcsourcedata) | No | OHLC bucket of CS.MONEY Trade store prices (ask) and trade-in values (bid). |

## OHLC Source Data

### YoupinOHLCSourceData

OHLC bucket of Youpin prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### BUFFOHLCSourceData

OHLC bucket of BUFF prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### CsfloatOHLCSourceData

OHLC bucket of CSFloat ask and bid prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### SteamOHLCSourceData

OHLC bucket of Steam Community Market ask and bid prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### SkinportOHLCSourceData

OHLC bucket of Skinport ask prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### C5GameOHLCSourceData

OHLC bucket of C5Game ask and bid prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

## Errors

When only some item names fail, the endpoint returns `200` with the successful series and `errors[]`. Valid items with no buckets in the requested range are omitted without an item error. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
