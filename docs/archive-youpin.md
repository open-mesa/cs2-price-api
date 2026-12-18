# POST /v1/archive/youpin

> https://cs2.sh/docs/archive-youpin

Youpin (youpin898) sale prices for CS2 items at 1h-12h frequency, with data from November 12, 2025.

Returns Youpin sale price history at three independent intervals.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request takes up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates ~1-2x per day. `12h` history starts November 12, 2025, `4h` history June 27, 2026, and `1h` history July 20, 2026. Intervals are `1h`, `4h`, and `12h`. Doppler, Gamma Doppler, and Case Hardened variants are supported.

Youpin publishes one sale per bucket (either `1h`, `4h`, or `12h`). For example, this means that a `1h` series can contain up to 24 points per day.

The same sale can *also* appear in multiple series, if the item doesn't sell frequently. Because of this, I'd recommend treating `1h`, `4h`, and `12h` as separate views of the data.

```text
sale at 12:42
  -> 1h series:  bucket 12:00-13:00
  -> 4h series:  bucket 12:00-16:00
  -> 12h series: bucket 12:00-00:00
```

Supports ~all items with sale history.

## Supported intervals

| Interval | Sampling bucket |
| --- | --- |
| `1h` | One sale per hour |
| `4h` | One sale per 4 hours |
| `12h` | One sale per 12 hours |

All observed intervals return together under each item's `intervals` map.

## Request

`POST https://api.cs2.sh/v1/archive/youpin`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/youpin \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "★ Karambit | Doppler (Factory New)"
  ],
  "start": "2026-06-03",
  "end": "2026-11-30",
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
    "items": ["★ Karambit | Doppler (Factory New)"],
    "start": "2026-06-03",
    "end": "2026-11-30",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/youpin",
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

const response = await fetch("https://api.cs2.sh/v1/archive/youpin", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "★ Karambit | Doppler (Factory New)"
    ],
    "start": "2026-06-03",
    "end": "2026-11-30",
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
            "★ Karambit | Doppler (Factory New)",
        },
        "start": "2026-06-03",
        "end": "2026-11-30",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/youpin", bytes.NewReader(body))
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
    "★ Karambit | Doppler (Factory New)"
  ),
  start = "2026-06-03",
  end = "2026-11-30",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/youpin") |>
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
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339, inclusive. Defaults to 180 days ago; floored to the hour. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, exclusive. Defaults to now; ceiled to the hour. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

## Response

```json
{
  "response_time": "2026-11-30T05:56:27.00686495Z",
  "currency": "USD",
  "start": "2026-06-03T00:00:00Z",
  "end": "2026-11-30T00:00:00Z",
  "items": {
    "★ Karambit | Doppler (Factory New)": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "intervals": {
        "1h": {
          "count": 2346,
          "data": [
            {
              "bucket": "2026-07-21T16:00:00Z",
              "time": "2026-07-21T16:52:38.307Z",
              "price": 1314.88
            },
            {
              "bucket": "2026-07-21T18:00:00Z",
              "time": "2026-07-21T18:49:58.613Z",
              "price": 8125.64
            }
          ]
        },
        "4h": {
          "count": 908,
          "data": [
            {
              "bucket": "2026-06-27T16:00:00Z",
              "time": "2026-06-27T18:37:02.696Z",
              "price": 1971.09
            },
            {
              "bucket": "2026-06-27T20:00:00Z",
              "time": "2026-06-27T23:59:41.06Z",
              "price": 1995.59
            }
          ]
        },
        "12h": {
          "count": 360,
          "data": [
            {
              "bucket": "2026-06-03T04:00:00Z",
              "time": "2026-06-03T15:51:51.803Z",
              "price": 6785.94
            },
            {
              "bucket": "2026-06-03T16:00:00Z",
              "time": "2026-06-04T03:42:33.318Z",
              "price": 1192.94
            }
          ]
        }
      },
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "intervals": {
            "1h": {
              "count": 1123,
              "data": [
                {
                  "bucket": "2026-07-22T22:00:00Z",
                  "time": "2026-07-22T22:01:51.055Z",
                  "price": 1902.37
                }
              ]
            },
            "4h": {
              "count": 732,
              "data": [
                {
                  "bucket": "2026-06-29T00:00:00Z",
                  "time": "2026-06-29T01:20:49.596Z",
                  "price": 2156.42
                }
              ]
            },
            "12h": {
              "count": 348,
              "data": [
                {
                  "bucket": "2026-06-03T04:00:00Z",
                  "time": "2026-06-03T14:12:49.5Z",
                  "price": 1681.62
                }
              ]
            }
          }
        }
      }
    }
  }
}
```

## Response fields

[ArchiveYoupinResponse](objects.md#archiveyoupinresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the 1h boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the 1h boundary. Exclusive. |
| `items` | [`Record<string, ArchiveYoupinItem>`](objects.md#archiveyoupinitem) | Yes | Map of `market_hash_name` to Youpin sale series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

## Series

| Field | Description |
| --- | --- |
| `items.<name>.intervals` | Map keyed `1h`, `4h`, and `12h`; each an independent series. |
| `intervals.<width>.count` | Number of sale points in the window. |
| `intervals.<width>.data[]` | Sale points. |
| `data[].bucket` | Sampling bucket boundary. |
| `data[].time` | The actual sale time. |
| `data[].price` | Sale price, USD, converted at the sale date's exchange rate. |
| `items.<name>.variants` | The same shape per variant. |

- An interval key appears only when that width was observed in the window; `count: 0` means observed with no sales.
- `count` is the number of points in that one series. It is not sale volume.
- Valid requested items with no Youpin sale history return `not_in_archive`.

Full schemas: [ArchiveYoupinItem](objects.md#archiveyoupinitem), [ArchiveYoupinSeries](objects.md#archiveyoupinseries), [ArchiveYoupinPoint](objects.md#archiveyoupinpoint).

### ArchiveYoupinItem

Youpin sale history for a single item, with one series per sampling interval.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `intervals` | `object` | Yes | Series keyed by sampling interval (`1h`, `4h`, `12h`). A key is present only when that interval was observed inside the requested window. |
| `variants` | [`Record<string, ArchiveYoupinVariant>`](objects.md#archiveyoupinvariant) | No | Per-variant Youpin sale history for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name and omitted when empty. A variant series never falls back to base history. |

### ArchiveYoupinSeries

Youpin sales at one sampling interval.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `count` | `integer` | Yes | Number of points in this series (the length of `data`), not a sale volume. `0` with an empty `data` means the interval was observed and nothing sold. |
| `data` | [ArchiveYoupinPoint[]](objects.md#archiveyoupinpoint) | Yes | Sales at this interval, in chronological order. |

### ArchiveYoupinPoint

One sale on Youpin. Youpin keeps one sale per sampling bucket, so a point is a real sale, not an aggregate.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Start of the sampling bucket. |
| `time` | `string (date-time)` | Yes | Actual sale time inside the bucket. |
| `price` | `number \| null` | Yes | Sale price (USD), converted from CNY at the sale date's own historical rate, or `null` when no rate for that date could be resolved. |

## Errors

`404 not_found` means none of the requested valid items have Youpin history in the window. Partial results return `200` with `errors[]`; possible item codes are `unknown_item`, `invalid_format`, `not_in_archive`, `unsupported_source`, and `unsupported_variant`. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
