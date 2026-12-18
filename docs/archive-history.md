# POST /v1/archive/history

> https://cs2.sh/docs/archive-history

Long-term CS2 listing price, supply, and sale volume history from Youpin, BUFF, and C5Game at 1h-1d frequency, with data from December 2022.

Returns long-term listing-price history from Youpin, BUFF, C5Game, and an `aggregate` series. Use it for prices before December 24, 2025, when [price history](prices-history.md) begins.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request takes up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates ~1-2x per day. History starts December 25, 2022. Intervals are `1h` and `1d`. Doppler, Gamma Doppler, and Case Hardened variants are supported.

`aggregate` combines Youpin and BUFF, taking the lower of the two asks and the higher of the two bids. It's the only series with `hourly_volume` and `total_supply`.

Within each bucket, prices, listing volumes, and `total_supply` are the last observed values. `hourly_volume` is an approximate sale count: the hourly estimate in `1h` responses, and the sum of those hourly estimates in each `1d` bucket.

## Supported intervals

| Interval | Bucket |
| --- | --- |
| `1h` | Hourly buckets |
| `1d` | Daily buckets |

## Supported sources

| Source | Fields |
| --- | --- |
| `aggregate` | `ask`, `bid`, `ask_volume`, `bid_volume`, `hourly_volume`, `total_supply` |
| `youpin` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `buff` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `c5game` | `ask`, `bid`, `ask_volume`, `bid_volume` |

By default, only `aggregate` is returned.

## Request

`POST https://api.cs2.sh/v1/archive/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2024-01-01",
  "end": "2026-11-30",
  "sources": [
    "aggregate",
    "buff"
  ],
  "interval": "1d",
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
    "start": "2024-01-01",
    "end": "2026-11-30",
    "sources": ["aggregate", "buff"],
    "interval": "1d",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/history",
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

const response = await fetch("https://api.cs2.sh/v1/archive/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2024-01-01",
    "end": "2026-11-30",
    "sources": [
      "aggregate",
      "buff"
    ],
    "interval": "1d",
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
        "start": "2024-01-01",
        "end": "2026-11-30",
        "sources": []any{
            "aggregate",
            "buff",
        },
        "interval": "1d",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/history", bytes.NewReader(body))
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
  start = "2024-01-01",
  end = "2026-11-30",
  sources = list(
    "aggregate",
    "buff"
  ),
  interval = "1d",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/history") |>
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
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339, inclusive. Without it, the request covers 365 days back from `end` on `1h`, or all history on `1d`. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, exclusive. Defaults to now. |
| `sources` | `string[]` | No | Filter to specific sources. Defaults to `aggregate` only. |
| `interval` | `string` | No | Default: `1d`. Allowed: `1h`, `1d`. Bucket interval. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

## Response

```json
{
  "response_time": "2026-11-30T05:56:16.259098528Z",
  "currency": "USD",
  "start": "2026-09-01T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "interval": "1d",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 89,
      "data": [
        {
          "bucket": "2026-09-01T00:00:00Z",
          "aggregate": {
            "time": "2026-09-01T23:59:08Z",
            "ask": 99.31,
            "ask_volume": 1256,
            "bid": 99.91,
            "bid_volume": 115,
            "hourly_volume": 19,
            "total_supply": 32057,
            "sample_count": 24
          },
          "buff": {
            "time": "2026-09-01T23:53:35Z",
            "ask": 99.31,
            "ask_volume": 381,
            "bid": 96.34,
            "bid_volume": 35,
            "sample_count": 23
          },
          "youpin": {
            "time": "2026-09-01T23:59:08Z",
            "ask": 100.95,
            "ask_volume": 486,
            "bid": 99.91,
            "bid_volume": 60,
            "sample_count": 23
          },
          "c5game": {
            "time": "2026-09-01T23:59:07Z",
            "ask": 101.38,
            "ask_volume": 167,
            "bid": null,
            "bid_volume": null,
            "sample_count": 24
          }
        }
      ]
    }
  }
}
```

## Response fields

[ArchiveHistoryResponse](objects.md#archivehistoryresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, ArchiveHistoryItem>`](objects.md#archivehistoryitem) | Yes | Map of `market_hash_name` to archive time-series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

## Buckets

| Field | Description |
| --- | --- |
| `items.<name>.count` | Number of buckets with data. |
| `items.<name>.data[]` | Hourly or daily buckets. |
| `data[].bucket` | Bucket boundary. |
| `data[].<platform>` | Last-observed `ask`/`bid` and `ask_volume`/`bid_volume`, with `time` and `sample_count`. Platforms: `aggregate`, `buff`, `youpin`, `c5game`. |
| `data[].aggregate.hourly_volume` | Approximate sales for the bucket. Hourly for `1h`; summed across the day for `1d`. |
| `data[].aggregate.total_supply` | Approximate cumulative supply of the item. `aggregate` only. |

- `bucket` is present on every bucket.
- Per-platform objects appear only when that platform has data in the bucket.
- Valid requested items with no data on this endpoint return `not_in_archive`.
- A `bid` above the same source's `ask` is returned as `null`.
- An `aggregate` `bid` can be above its `ask` when Youpin and BUFF disagree.

Full schemas: [ArchiveHistoryItem](objects.md#archivehistoryitem), [ArchiveHistoryBucket](objects.md#archivehistorybucket), [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata).

### ArchiveHistoryItem

Long-term archive time-series for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [ArchiveHistoryBucket[]](objects.md#archivehistorybucket) | Yes | Archive buckets in chronological order. |
| `variants` | [`Record<string, ArchiveHistoryVariant>`](objects.md#archivehistoryvariant) | No | Per-variant archive time-series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### ArchiveHistoryBucket

A single archive time bucket. Each source key is present only when data exists for that source in this bucket.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Start of the time bucket (UTC-aligned to the interval boundary). |
| `aggregate` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |
| `buff` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |
| `youpin` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |
| `c5game` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |

### ArchiveHistoryPlatformData

Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | Yes | Actual timestamp of the last observation in the bucket. Distinct from the bucket boundary. |
| `ask` | `number \| null` | Yes | Last observed ask price (USD) in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed number of items listed for sale. |
| `bid` | `number \| null` | Yes | Last observed bid price (USD) in the bucket. `null` when it was above the source's ask. |
| `bid_volume` | `integer \| null` | Yes | Last observed number of buy orders. |
| `hourly_volume` | `number \| null` | No | Aggregated trading volume metric (`aggregate` source only). |
| `total_supply` | `number \| null` | No | Total market supply metric (`aggregate` source only). |
| `sample_count` | `integer` | Yes | Number of observations aggregated into this bucket. |

## Errors

`404 not_found` means none of the requested valid items have data on this endpoint. Partial results return `200` with `errors[]`; possible item codes are `unknown_item`, `invalid_format`, and `not_in_archive`. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
