# POST /v1/sales/csfloat

> https://cs2.sh/docs/sales-csfloat

Individual CSFloat sales of a CS2 item: price and time, float, paint seed, stickers with wear and placement, charms, and how it was listed, 100 per page.

Returns one item's recorded [individual CSFloat sales](individual-sales.md), newest first, each with its price, the sale time, how it was listed, and the item's float, paint seed, stickers, and charms.

Available on Scale and [demo keys](pricing.md#demo-key), at [10 requests per second](using-the-api.md#limits). Each request is for one item, with up to 100 sales per page.

Prices are in USD by default, or in any supported [currency](using-the-api.md#currency). Data updates continuously. History starts ~November 1, 2026. Doppler and Gamma Doppler phases are supported.

## Request fields

| Field | Type | Required | Meaning |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The item's exact name, as listed in [GET /v1/schema](schema.md). A request covers one item. |
| `start` | `string` | No | Start of the window, inclusive, as a `YYYY-MM-DD` date or an RFC3339 timestamp. Without it, the window starts 7 days before `end`. |
| `end` | `string` | No | End of the window, exclusive, as a `YYYY-MM-DD` date or an RFC3339 timestamp. It can't be in the future. Without it, the window ends now. |
| `currency` | `string` | No | The currency for `price`: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, or `USD`. Without it, `price` is in `USD`. |
| `cursor` | `string` | No | The `page.next_cursor` from the previous page, sent as the only field to get the next [page](individual-sales.md#paging). |

The body accepts only these five fields.

## Variants

CSFloat sales accept the Doppler and Gamma Doppler phases as variant names: Phase 1-4, Ruby, Sapphire, Black Pearl, and Emerald. A full variant name, such as `★ Karambit | Doppler (Factory New) | Phase 2`, returns only that phase's sales. A base name returns every phase's sales, as a [separate list](individual-sales.md#variants), and `item.variant` names each sale's phase.

CSFloat sales don't cover Case Hardened tiers. To find a tier's sales, request the base name and filter on `item.paint_seed`.

## Request

`POST https://api.cs2.sh/v1/sales/csfloat`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/sales/csfloat \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "start": "2026-11-01",
  "end": "2026-11-29"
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
    "market_hash_name": "★ Karambit | Doppler (Factory New)",
    "start": "2026-11-01",
    "end": "2026-11-29",
}

response = requests.post(
    "https://api.cs2.sh/v1/sales/csfloat",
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

const response = await fetch("https://api.cs2.sh/v1/sales/csfloat", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "market_hash_name": "★ Karambit | Doppler (Factory New)",
    "start": "2026-11-01",
    "end": "2026-11-29"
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
        "market_hash_name": "★ Karambit | Doppler (Factory New)",
        "start": "2026-11-01",
        "end": "2026-11-29",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/sales/csfloat", bytes.NewReader(body))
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
  market_hash_name = "★ Karambit | Doppler (Factory New)",
  start = "2026-11-01",
  end = "2026-11-29"
)

resp <- request("https://api.cs2.sh/v1/sales/csfloat") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_body_json(payload) |>
  req_perform()

data <- resp_body_json(resp)
```

## Response

```json
{
  "market": "csfloat",
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "currency": "USD",
  "start": "2026-11-01T00:00:00Z",
  "end": "2026-11-29T00:00:00Z",
  "sales": [
    {
      "sale_id": "1029657306968752538",
      "time": "2026-11-28T23:32:45.75Z",
      "price": 922.47,
      "item": {
        "asset_id": "52659553163",
        "float": 0.015220259316265583,
        "paint_seed": 78,
        "paint_index": 420,
        "variant": "Phase 3",
        "stickers": null,
        "charms": null,
        "patches": null
      },
      "listing_type": "buy_now",
      "listed_at": "2026-10-12T07:30:32.089Z"
    },
    {
      "sale_id": "1043657769078623357",
      "time": "2026-11-28T22:29:57.726Z",
      "price": 955.35,
      "item": {
        "asset_id": "54528377778",
        "float": 0.007167335133999586,
        "paint_seed": 419,
        "paint_index": 418,
        "variant": "Phase 1",
        "stickers": null,
        "charms": null,
        "patches": null
      },
      "listing_type": "buy_now",
      "listed_at": "2026-11-19T22:43:22.372Z"
    },
    "..."
  ],
  "page": {
    "page_size": 100,
    "has_next": true,
    "next_cursor": "eyJ2IjoyLCJxIjp7...",
    "cursor_expires_at": "2026-12-20T16:26:31Z",
    "total_count": null,
    "total_exact": false
  },
  "response_time": "2026-12-19T16:26:31.853808098Z"
}
```

## Response fields

[SalesResponse](objects.md#salesresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `csfloat`. |
| `market_hash_name` | `string` | No | The item you requested. |
| `currency` | `string` | No | The currency of every `price`. |
| `start` | `string (date-time)` | No | Start of the window searched, in UTC, as you sent it or as defaulted. |
| `end` | `string (date-time)` | No | End of the window searched, in UTC, as you sent it or as defaulted. |
| `sales` | [Sale[]](objects.md#sale) | No | Up to 100 sales, newest first. `[]` means cs2.sh collected no sales in the window, not that nothing sold. |
| `page` | [LivePage](objects.md#livepage) | No | Paging for the next request. `page_size` is always 100, `total_count` is always `null`, and `total_exact` is always `false`. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

## Sales

| Field | Description |
| --- | --- |
| `sales[].sale_id` | The ID of the CSFloat listing that sold. |
| `sales[].time` | When the item sold, in UTC, to the millisecond. |
| `sales[].price` | The sale price in the response `currency`, converted from CSFloat's USD price at the exchange rate of the sale's day. `null` when cs2.sh has no exchange rate for that day. |
| `sales[].listing_type` | How the item was listed, `buy_now` or `auction`. `null` when CSFloat didn't report it. |
| `sales[].listed_at` | When the listing was created. `null` when CSFloat didn't report it. |
| `sales[].item` | The item that sold, with the [item fields](individual-sales.md#sale-and-item-fields) both marketplaces share. |
| `sales[].item.stickers[].offset_x`, `offset_y`, `rotation` | Where the sticker sits on the item. Present only when CSFloat reports a placement. |

CSFloat stickers carry `name`, `slot`, and `wear`, and patches come back in `patches`, not in `stickers`.

Full schemas: [SalesResponse](objects.md#salesresponse), [Sale](objects.md#sale), [SaleItem](objects.md#saleitem).

### SalesResponse

Individual sales for one item, newest first.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `csfloat`. |
| `market_hash_name` | `string` | No | The item you requested. |
| `currency` | `string` | No | The currency of every `price`. |
| `start` | `string (date-time)` | No | Start of the window searched, in UTC, as you sent it or as defaulted. |
| `end` | `string (date-time)` | No | End of the window searched, in UTC, as you sent it or as defaulted. |
| `sales` | [Sale[]](objects.md#sale) | No | Up to 100 sales, newest first. `[]` means cs2.sh collected no sales in the window, not that nothing sold. |
| `page` | [LivePage](objects.md#livepage) | No | Paging for the next request. `page_size` is always 100, `total_count` is always `null`, and `total_exact` is always `false`. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

### Sale

One completed sale.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sale_id` | `string` | No | The marketplace's ID for the sale. On CSFloat it's the ID of the listing that sold. |
| `time` | `string (date-time)` | No | When the item sold, in UTC. |
| `price` | `number \| null` | No | The sale price in the response `currency`. `null` when cs2.sh has no exchange rate for the sale's day. |
| `listing_type` | `string \| null` | No | How the item was listed, `buy_now` or `auction`. |
| `listed_at` | `string (date-time) \| null` | No | When the item was listed, in UTC. |
| `item` | [SaleItem](objects.md#saleitem) | No | The item that sold. |

### SaleItem

The item in a sale. A value the marketplace didn't report is `null`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asset_id` | `string \| null` | No | The item's Steam asset ID. |
| `float` | `number \| null` | No | The item's float. |
| `paint_seed` | `integer \| null` | No | The paint seed, which identifies the pattern. |
| `paint_index` | `integer \| null` | No | The paint index, which identifies the finish. |
| `variant` | `string \| null` | No | The variant that sold, such as `Phase 2`. |
| `stickers` | `array \| null` | No | Applied stickers, or `null` when the item has none. |
| `charms` | `array \| null` | No | Attached charms. `[]` when the item has none, and `null` when the marketplace didn't say. |
| `patches` | `array \| null` | No | Applied patches. `[]` when the item has none, and `null` when the marketplace didn't say. |

## Errors

A window with no sales returns `200` with `sales: []`. A Developer key returns `403 forbidden`.

An invalid request body returns `400 validation_error`. `details.field` names the field at fault, and `details.code` gives the reason:

| `details.code` | Meaning | What to do |
| --- | --- | --- |
| `missing_field` | The request has no `market_hash_name`. | Add it. |
| `unknown_item` | The name isn't an item in [GET /v1/schema](schema.md). | Use the exact `market_hash_name`. |
| `unsupported_variant` | CSFloat sales don't cover this variant, because it isn't a Doppler or Gamma Doppler phase. | Request the base name instead. |
| `unsupported_field` | The body has a field other than the five above, such as `items` or `limit`. | Remove it. `details.allowed_values` lists the accepted fields. |
| `invalid_field` | A value is `null`, empty, or not a string, a date can't be read, or `end` is in the future. | Leave out an optional field instead of sending `null`. |
| `invalid_range` | `start` isn't before `end`. | Fix the window. |
| `unknown_value` | cs2.sh doesn't support the `currency`. | Pick one from `details.allowed_values`. |
| `conflicting_fields` | `cursor` came with other fields. | Send `cursor` alone. |
| `cursor_mismatch` | The cursor came from the other sales path. | Send it to the path in `details.path`. |
| `cursor_expired` | The cursor is more than 24 hours old, or the item schema changed after the first page. In the second case, `details.reason` is `metadata_changed`. | Start a new request. |
| `invalid_cursor` | The cursor is malformed or belongs to another account. | Start a new request. |
| `invalid_json` | The body isn't valid JSON, or it repeats a key. | Send one JSON object with each key once. |
| `invalid_shape` | The body is valid JSON but not an object, such as an array or `null`. | Send a JSON object. |
| `body_too_large` | The body is over 16 KiB. `details.maximum_bytes` gives the limit in bytes. | Send a smaller body. |
| `invalid_body` | cs2.sh couldn't read the request body. | Send the request again. |

Retry a `503 service_unavailable` after a short delay. The other statuses are under [Request errors](using-the-api.md#request-errors).
