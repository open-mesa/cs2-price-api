# GET /v1/market/steam/latest

> https://cs2.sh/docs/steam-orderbook-latest

Full-depth Steam Community Market bid and ask orderbooks for every tracked CS2 item, updated every ~3-10 minutes.

Returns the latest full-depth Steam bid/ask orderbook for every tracked regular item.

Available on all plans, at [10 requests per second](using-the-api.md#limits). Each request returns every tracked item.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates every ~3-10 minutes. Variants aren't supported.

For the exchange rates Steam uses on the Community Market, use [GET /v1/fx/steam](fx-steam.md).

The bid/ask data is columnar, so you'll have to match price to volume. Ask price is sorted in ascending order, bid price descending, and each value in `volumes` corresponds to price at the same array index.

The update rate depends on item liquidity. For one item's real-time orderbook, use [live Steam buy orders](live-steam-buy-orders.md).

## Request

`GET https://api.cs2.sh/v1/market/steam/latest`

**curl**

```bash
curl https://api.cs2.sh/v1/market/steam/latest \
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
    "https://api.cs2.sh/v1/market/steam/latest",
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

const response = await fetch("https://api.cs2.sh/v1/market/steam/latest", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/market/steam/latest", nil)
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

resp <- request("https://api.cs2.sh/v1/market/steam/latest") |>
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
  "response_time": "2026-11-30T05:56:25.647196391Z",
  "currency": "USD",
  "as_of": "2026-11-30T05:56:08.953Z",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "updated_at": "2026-11-30T05:55:28.015Z",
      "collected_at": "2026-11-30T05:55:38.631Z",
      "top": {
        "ask": 96.29,
        "ask_volume": 61,
        "bid": 80.51,
        "bid_volume": 2203
      },
      "depth": {
        "ask_levels": 2,
        "bid_levels": 2,
        "asks": {
          "prices": [
            96.29,
            97.8
          ],
          "volumes": [
            2,
            1
          ]
        },
        "bids": {
          "prices": [
            80.51,
            80.09
          ],
          "volumes": [
            3,
            1
          ]
        }
      }
    }
  }
}
```

## Response fields

[SteamOrderbookLatestResponse](objects.md#steamorderbooklatestresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, SteamOrderbookItem>`](objects.md#steamorderbookitem) | Yes | Regular items with current orderbook data, keyed by `market_hash_name`. |

## Orderbook data

| Field | Description |
| --- | --- |
| `items.<name>.top` | Best ask/bid prices and total Steam ask/bid order counts. |
| `items.<name>.depth` | Full columnar ladders: `asks.prices`/`asks.volumes` and `bids.prices`/`bids.volumes`. |
| `items.<name>.updated_at`, `collected_at` | Steam's update time and cs2.sh's fetch time. |

- Variant items are not included.

Full schemas: [SteamOrderbookItem](objects.md#steamorderbookitem), [SteamOrderbookTop](objects.md#steamorderbooktop), [SteamOrderbookDepth](objects.md#steamorderbookdepth), [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside).

### SteamOrderbookItem

Latest full-depth Steam orderbook for one regular item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | Yes | When Steam last updated this orderbook. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected this orderbook. |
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

`503 service_unavailable` means the latest orderbook snapshot is missing, stale, or empty. See [Request errors](using-the-api.md#request-errors) for shared errors.
