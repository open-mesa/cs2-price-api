# POST /v1/archive/steam

> https://cs2.sh/docs/archive-steam

Steam Community Market median sale price and volume for CS2 items at 1h-1d frequency, with data from April 26, 2013.

Returns Steam Community Market median sale price and purchase volume in Steam's own history buckets.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request takes up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates ~1-4x per day. `1d` history starts April 26, 2013, and `1h` history May 9, 2026. Intervals are `1h` and `1d`, with no range limit per request. Variants aren't supported.

For the exchange rates Steam uses on the Community Market, use [GET /v1/fx/steam](fx-steam.md).

`1d` history ends about 30 days before today, because Steam reports a day as one daily figure only once it's about a month old. For the days since, use `1h`.

This is the same data shown in the price graph on a Steam Community Market item page.

## Supported intervals

| Interval | Max range |
| --- | --- |
| `1h` | Unlimited |
| `1d` | Unlimited |

## Request

`POST https://api.cs2.sh/v1/archive/steam`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/steam \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "start": "2025-01-01",
  "end": "2025-02-01",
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
    "start": "2025-01-01",
    "end": "2025-02-01",
    "interval": "1d",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/steam",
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

const response = await fetch("https://api.cs2.sh/v1/archive/steam", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)"
    ],
    "start": "2025-01-01",
    "end": "2025-02-01",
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
        "start": "2025-01-01",
        "end": "2025-02-01",
        "interval": "1d",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/steam", bytes.NewReader(body))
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
  start = "2025-01-01",
  end = "2025-02-01",
  interval = "1d",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/steam") |>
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
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339, inclusive. Without it, the request covers 365 days back from `end` on `1h`, or all history on `1d`. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, exclusive. Defaults to now. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Native Steam bucket interval. Both intervals are unlimited in range. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

## Response

```json
{
  "response_time": "2026-11-30T05:56:28.01316111Z",
  "currency": "USD",
  "start": "2025-01-01T00:00:00Z",
  "end": "2025-02-01T00:00:00Z",
  "interval": "1d",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "count": 31,
      "data": [
        {
          "bucket": "2025-01-01T00:00:00Z",
          "price": 150.23,
          "raw_price": 150.225,
          "volume": 7
        }
      ]
    }
  }
}
```

## Response fields

[ArchiveSteamResponse](objects.md#archivesteamresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, ArchiveSteamItem>`](objects.md#archivesteamitem) | Yes | Map of `market_hash_name` to native Steam sale-history buckets. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

## Buckets

| Field | Description |
| --- | --- |
| `items.<name>.count` | Number of buckets with data. |
| `items.<name>.data[]` | Steam's own sale-history buckets. |
| `data[].bucket` | Bucket boundary. |
| `data[].price` | Steam's median sale price, USD. |
| `data[].volume` | Number of purchases in the bucket. |

- `bucket` is present on every bucket.
- `price` or `volume` can be `null` when Steam's bucket omits that value.
- Variant items are not supported.
- Valid requested items with no Steam history return `not_in_archive`; if every valid item has none, the endpoint returns `404 not_found`.

Full schemas: [ArchiveSteamItem](objects.md#archivesteamitem), [ArchiveSteamBucket](objects.md#archivesteambucket).

### ArchiveSteamItem

Native Steam sale-history buckets for one regular item. No variants are returned.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [ArchiveSteamBucket[]](objects.md#archivesteambucket) | Yes | Buckets in chronological order. |

### ArchiveSteamBucket

One native Steam sale-history bucket. `price` is Steam's median sale price and `volume` is the Steam purchase count.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Native Steam bucket start. |
| `price` | `number \| null` | Yes | Steam median sale price in USD. |
| `raw_price` | `number \| null` | No | `price` before rounding to the cent, as Steam reports it. |
| `volume` | `integer \| null` | Yes | Steam purchase count. |

## Errors

`404 not_found` means none of the requested valid regular items have Steam sale history. Partial results return `200` with `errors[]`; variant requests use `unsupported_variant`. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
