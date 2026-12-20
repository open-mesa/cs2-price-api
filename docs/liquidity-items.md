# GET /v1/liquidity/items

> https://cs2.sh/docs/liquidity-items

A liquidity bucket, from extremely illiquid to extremely liquid, and an estimated sale time for every CS2 item, recomputed daily.

Returns the latest liquidity bucket and estimated sale time for every item.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request returns every item.

Data updates daily. Doppler, Gamma Doppler, and Case Hardened variants are supported.

## Liquidity buckets

Each bucket is a fixed range of an item's [estimated sales](#estimated-sales) per 30 days.

| Bucket | Estimated sales per 30 days |
| --- | --- |
| `extremely_illiquid` | Under 2 |
| `very_illiquid` | 2 or more |
| `illiquid` | 8 or more |
| `moderate` | 25 or more |
| `liquid` | 75 or more |
| `very_liquid` | 250 or more |
| `extremely_liquid` | 1,000 or more |
| `unknown` | No sales and no listings to estimate from |

## Variants

Supported Doppler, Gamma Doppler, and Case Hardened variants are returned under the base item in `variants`. Variant maps are keyed by display name, such as `Phase 1`, `Ruby`, or `Tier 1`. In a variant object, `market_hash_name` is the base item name, `name` is the full variant name, and `version` is the stable code.

## Request

`GET https://api.cs2.sh/v1/liquidity/items`

**curl**

```bash
curl https://api.cs2.sh/v1/liquidity/items \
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
    "https://api.cs2.sh/v1/liquidity/items",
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

const response = await fetch("https://api.cs2.sh/v1/liquidity/items", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/liquidity/items", nil)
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

resp <- request("https://api.cs2.sh/v1/liquidity/items") |>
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
  "response_time": "2026-11-30T00:00:25.237Z",
  "run_date": "2026-11-30",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "liquidity": "very_liquid",
      "estimated_sale_time": "1 - 2 hours"
    }
  }
}
```

## Response fields

[ItemLiquidityGetResponse](objects.md#itemliquiditygetresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the snapshot was computed. |
| `run_date` | `string (date)` | Yes | UTC date for the daily computation. |
| `items` | [`Record<string, ItemLiquidityItem>`](objects.md#itemliquidityitem) | Yes | Map of `market_hash_name` to item liquidity data. |

## Item data

| Field | Description |
| --- | --- |
| `items.<name>.liquidity` | Liquidity bucket, from `extremely_illiquid` to `extremely_liquid`. |
| `items.<name>.estimated_sale_time` | Estimated sale time range, assuming a competitive listing price. |
| `items.<name>.variants` | The item's variants, each with its own bucket and estimated sale time. |

- `market_hash_name`, `liquidity`, and `estimated_sale_time` are present on returned items.
- `variants` appears only for items with variant liquidity data.

Full schema: [ItemLiquidityItem](objects.md#itemliquidityitem).

### ItemLiquidityItem

Item liquidity bucket and estimated sale time for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `liquidity` | `string` | No | Allowed: `unknown`, `extremely_illiquid`, `very_illiquid`, `illiquid`, `moderate`, `liquid`, `very_liquid`, `extremely_liquid`. Item liquidity bucket, recomputed daily. |
| `estimated_sale_time` | `string` | No | Allowed: `under 1 hour`, `1 - 2 hours`, `2 - 6 hours`, `6 - 12 hours`, `12 - 24 hours`, `1 - 2 days`, `2 - 3 days`, `3 - 4 days`, `4 - 5 days`, `5 - 7 days`, `7 - 10 days`, `10 - 14 days`, `2 - 3 weeks`, `3 - 4 weeks`, `1 - 1.5 months`, `1.5 - 2 months`, `2+ months`, `unknown`. 80th-percentile estimated time for a competitively priced listing to sell. |
| `variants` | [`Record<string, ItemLiquidityVariant>`](objects.md#itemliquidityvariant) | No | Per-variant item liquidity keyed by display name. |

## Estimated sales

cs2.sh adds an item's sales from three series: `aggregate.hourly_volume` on [POST /v1/archive/history](archive-history.md), `volume` on [POST /v1/archive/steam](archive-steam.md), and `volume` on [POST /v1/archive/csfloat](archive-csfloat.md). It converts the sales in each of four windows to a rate per 30 days and takes the weighted average.

| Window | Weight |
| --- | --- |
| 14 days | 25% |
| 30 days | 40% |
| 60 days | 20% |
| 90 days | 15% |

The CSFloat windows end at `run_date`. The `hourly_volume` and Steam windows end 7 days before `run_date`.

Two rules lower the bucket:

- An item with fewer than 3 days with sales in the 90 days is `illiquid` at most. A day counts once for `hourly_volume` and Steam sales, and once more for CSFloat sales.
- An item with unstable prices is one bucket lower. Prices are unstable when the standard deviation of the daily price around its 7-day rolling median is more than 30% of the average price over the 90 days. Items under $1 and items with 1,000 or more estimated sales are exempt.

## Variant estimates

A variant's sales come from CSFloat only, so its rate is the same weighted average over its CSFloat sales. cs2.sh multiplies that rate by the base item's ratio of all sales to CSFloat sales over the 90 days, and caps the result at the base item's estimate. A variant reaches each bucket at 95% of the bucket's sales. The price rule doesn't apply to variants.

## Buckets from CSFloat sales or listings

cs2.sh sets these buckets from the CSFloat rate alone, without the two rules:

- An item with CSFloat sales and no `hourly_volume` or Steam sales.
- A variant whose base item has no `hourly_volume` or Steam sales, or fewer than 30 CSFloat sales in the 90 days.

An item or variant with no sales in the 90 days gets its bucket from its current listings on Youpin, BUFF, CSFloat, Steam, Skinport, and C5Game. Its `estimated_sale_time` is `unknown`.

| Bucket | CSFloat sales per 30 days | Current listings |
| --- | --- | --- |
| `extremely_illiquid` | Under 0.5 | Under 15 |
| `very_illiquid` | 0.5 or more | 15 or more |
| `illiquid` | 1.8 or more | 35 or more |
| `moderate` | 4 or more | 75 or more |
| `liquid` | 11 or more | 150 or more |
| `very_liquid` | 29 or more | 350 or more |
| `extremely_liquid` | 107 or more | Not assigned |

A bucket from listings is one higher, up to `very_liquid`, when the item is listed on at least two of Youpin, BUFF, and CSFloat and their lowest asks are within 15% of each other.

## Estimated sale time

`estimated_sale_time` is the time within which a competitively priced listing sells 8 times out of 10. cs2.sh calculates it as 1.61 divided by the estimated sales per day, and returns the range that time falls in, from `under 1 hour` to `2+ months`. The two rules that lower a bucket don't change it.

## Errors

`503 service_unavailable` means the current liquidity snapshot is not ready. See [Request errors](using-the-api.md#request-errors) for shared errors.
