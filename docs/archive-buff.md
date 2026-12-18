# POST /v1/archive/buff

> https://cs2.sh/docs/archive-buff

BUFF163 sale prices and total supply for CS2 items at up to 1-3h frequency, with data from September 5, 2024.

Returns BUFF sale prices and daily total supply from BUFF's sale trends chart.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request takes up to 100 items.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates ~1x per day. History starts September 5, 2024. Doppler, Gamma Doppler, Case Hardened, Marble Fade Fire & Ice, and Crimson Kimono variants are supported.

Daily `total_supply` is included for items where BUFF reports it.

## Data granularity

BUFF provides more recent history at a higher frequency than older history. A data point only exists where a sale occurred, so illiquid items have larger gaps at each interval.

| From | Typical sale price frequency |
| --- | --- |
| September 2026 | 1-3 hours |
| August 2026 | ~12 hours |
| March 2026 | ~2 days |
| September 2025 | ~4 days |
| September 2024 | ~6 days |

## Request

`POST https://api.cs2.sh/v1/archive/buff`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/archive/buff \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "★ Karambit | Doppler (Factory New)"
  ],
  "start": "2024-09-01",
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
    "start": "2024-09-01",
    "end": "2026-11-30",
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/archive/buff",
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

const response = await fetch("https://api.cs2.sh/v1/archive/buff", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "★ Karambit | Doppler (Factory New)"
    ],
    "start": "2024-09-01",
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
        "start": "2024-09-01",
        "end": "2026-11-30",
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/archive/buff", bytes.NewReader(body))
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
  start = "2024-09-01",
  end = "2026-11-30",
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/archive/buff") |>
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
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339, inclusive. Defaults to the start of collected history. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, exclusive. Defaults to now. |
| `currency` | `string` | No | Default: `USD`. Allowed: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. Currency for every price in the response. |

## Response

```json
{
  "response_time": "2026-11-30T05:56:25.935624043Z",
  "currency": "USD",
  "start": "2026-11-26T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "items": {
    "★ Karambit | Doppler (Factory New)": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "count": 23,
      "data": [
        {
          "time": "2026-11-26T00:00:00Z",
          "sale_price": 952.01,
          "total_supply": 30821
        },
        {
          "time": "2026-11-26T03:00:00Z",
          "sale_price": 1125.88,
          "total_supply": 30821
        }
      ],
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "count": 19,
          "data": [
            {
              "time": "2026-11-26T03:00:00Z",
              "sale_price": 1301.62,
              "total_supply": 7663
            }
          ]
        }
      }
    }
  }
}
```

## Response fields

[ArchiveBuffResponse](objects.md#archivebuffresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency for sale_price. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, exactly as requested or defaulted. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, exactly as requested or defaulted. Exclusive. |
| `items` | [`Record<string, ArchiveBuffItem>`](objects.md#archivebuffitem) | Yes | Map of `market_hash_name` to BUFF sale series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

## Sales

| Field | Description |
| --- | --- |
| `items.<name>.count` | Number of points. |
| `items.<name>.data[]` | BUFF sales. |
| `data[].time` | Sale time. |
| `data[].sale_price` | Sale price, USD, converted at the sale date's exchange rate. |
| `data[].total_supply` | BUFF-reported total supply for the sale's day (UTC+8). |
| `items.<name>.variants` | The same shape per variant. |

- `time` is present on every point.
- `sale_price` can be `null` when the sale date's exchange rate is not stored yet, or on a supply-only day.
- `total_supply` can be `null` when BUFF reported no supply for that day.
- A day with supply and no sales returns one supply-only row at China midnight (16:00 UTC).
- `count` is the number of points. It is not sale volume.
- Variants appear under `variants` when BUFF sale history exists for that variant.
- Valid requested items with no BUFF sale history return `not_in_archive`.

Full schemas: [ArchiveBuffItem](objects.md#archivebuffitem), [ArchiveBuffVariant](objects.md#archivebuffvariant), [ArchiveBuffPoint](objects.md#archivebuffpoint).

### ArchiveBuffItem

BUFF sales and daily supply for a single item, as one chronological series.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [ArchiveBuffPoint[]](objects.md#archivebuffpoint) | Yes | Sales and supply-only rows in chronological order, one point per timestamp. |
| `variants` | [`Record<string, ArchiveBuffVariant>`](objects.md#archivebuffvariant) | No | Per-variant BUFF series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name and omitted when empty. A variant series never falls back to base history. |

### ArchiveBuffVariant

BUFF sales and daily supply for one Doppler or Gamma Doppler phase or Case Hardened tier.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [ArchiveBuffPoint[]](objects.md#archivebuffpoint) | Yes | Sales and supply-only rows in chronological order, one point per timestamp. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 2`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |

### ArchiveBuffPoint

One BUFF sale, or a supply-only row on a day with no sale.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | Yes | Sale time, UTC. Supply-only rows are stamped at China midnight (16:00 UTC). |
| `sale_price` | `number \| null` | Yes | Sale price (USD), converted from CNY at the sale date's historical rate. `null` on supply-only rows and on sales whose date has no stored rate yet. |
| `total_supply` | `integer \| null` | Yes | Total supply BUFF reported for the sale's China-calendar day (UTC+8). `null` when no supply was reported that day. |

## Errors

`404 not_found` means none of the requested valid items have BUFF sale history in the window. Partial results return `200` with `errors[]`; possible item codes are `unknown_item`, `invalid_format`, and `not_in_archive`. See [Partial success](using-the-api.md#partial-success) and [Request errors](using-the-api.md#request-errors).
