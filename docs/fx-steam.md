# GET /v1/fx/steam

> https://cs2.sh/docs/fx-steam

The exchange rates Steam uses on the Community Market, for all 39 Steam currencies: current rates and history since December 19, 2026.

Returns the current USD-based exchange rates Steam uses on the Community Market, for all 39 Steam currencies.

Available on all plans, at [10 requests per second](using-the-api.md#limits).

Data updates ~1x per day, when Steam changes its rates. For past rates, use [POST /v1/fx/steam/history](#post-v1fxsteamhistory).

A [currency](using-the-api.md#currency) you set on a Steam endpoint converts with the rates from [GET /v1/fx](fx.md), not with these.

## Request

`GET https://api.cs2.sh/v1/fx/steam`

**curl**

```bash
curl https://api.cs2.sh/v1/fx/steam \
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
    "https://api.cs2.sh/v1/fx/steam",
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

const response = await fetch("https://api.cs2.sh/v1/fx/steam", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/fx/steam", nil)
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

resp <- request("https://api.cs2.sh/v1/fx/steam") |>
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
  "base": "USD",
  "updated_at": "2026-12-19T15:58:11.667Z",
  "collected_at": "2026-12-19T15:58:11.667Z",
  "fresh": true,
  "rates": {
    "AED": 3.676074464181819,
    "ARS": 1625.14423155055,
    "AUD": 1.5485928138417686,
    "BRL": 5.6814766475969805,
    "CAD": 1.4455115644466658,
    "CHF": 0.8699086043573461,
    "CLP": 1015.5583539830199,
    "CNY": 6.710695089770981,
    "COP": 3468.4887794387987,
    "CRC": 444.31016403931255,
    "EUR": 0.9359107241498791,
    "GBP": 0.7820352366934437,
    "HKD": 7.841289170669971,
    "IDR": 18419.59845275373,
    "ILS": 3.3300309416485003,
    "INR": 92.50377184129682,
    "JPY": 161.78323957994598,
    "KRW": 1345.8044546127448,
    "KWD": 0.310467287232406,
    "KZT": 464.05435004547735,
    "MXN": 20.062542971459226,
    "MYR": 4.1929348795703145,
    "NOK": 10.012508627027746,
    "NZD": 1.8701177770254087,
    "PEN": 3.478634021124214,
    "PHP": 64.15989672823022,
    "PLN": 4.152706823590814,
    "QAR": 3.658461542288852,
    "RUB": 83.23774865196467,
    "SAR": 3.7544282542651994,
    "SGD": 1.303711733795414,
    "THB": 34.27399453809623,
    "TRY": 51.45732284015606,
    "TWD": 33.14006050049445,
    "UAH": 45.27771539514768,
    "USD": 1,
    "UYU": 41.6289577690875,
    "VND": 26068.821689259647,
    "ZAR": 17.77073898551827
  },
  "rates_low": {
    "AED": 3.6760727536935187,
    "ARS": 1625.1442289262852,
    "AUD": 1.5485918364293398,
    "BRL": 5.681476086428745,
    "CAD": 1.4455108098150422,
    "CHF": 0.8699075465204674,
    "CLP": 1015.5581962918951,
    "CNY": 6.7106924266237336,
    "COP": 3468.488774740931,
    "CRC": 444.30819494672846,
    "EUR": 0.9359094161721244,
    "GBP": 0.7820334414843905,
    "HKD": 7.841287486743077,
    "IDR": 18419.598256898127,
    "ILS": 3.330030283282861,
    "INR": 92.50364400370289,
    "JPY": 161.7831918851672,
    "KRW": 1345.804423659294,
    "KWD": 0.310467036331386,
    "KZT": 464.05425435402054,
    "MXN": 20.062541530120377,
    "MYR": 4.192934042647262,
    "NOK": 10.012508251363652,
    "NZD": 1.8701152168284816,
    "PEN": 3.4786325494794625,
    "PHP": 64.15989445573146,
    "PLN": 4.152706556609693,
    "QAR": 3.6584597041412046,
    "RUB": 83.23774678028246,
    "SAR": 3.7544278085643867,
    "SGD": 1.3037089863633637,
    "THB": 34.273994236066635,
    "TRY": 51.45732229335173,
    "TWD": 33.13984625148016,
    "UAH": 45.27754777557663,
    "USD": 1,
    "UYU": 41.62868767613766,
    "VND": 26068.62327024121,
    "ZAR": 17.770736630629855
  },
  "rates_high": {
    "AED": 3.6760831954740048,
    "ARS": 1625.1473221614658,
    "AUD": 1.5485967554313493,
    "BRL": 5.6814881230505,
    "CAD": 1.4455150466616995,
    "CHF": 0.8699113170132825,
    "CLP": 1015.5606349527069,
    "CNY": 6.7107100913028646,
    "COP": 3468.4954601134023,
    "CRC": 444.31192122480036,
    "EUR": 0.9359138082458813,
    "GBP": 0.7820385184366029,
    "HKD": 7.84130602245318,
    "IDR": 18419.63358202589,
    "ILS": 3.330037996849783,
    "INR": 92.50410522843431,
    "JPY": 161.78362175012225,
    "KRW": 1345.8071356625999,
    "KWD": 0.31046812904127835,
    "KZT": 464.0553373659818,
    "MXN": 20.06258271236366,
    "MYR": 4.19294359472244,
    "NOK": 10.012528481009415,
    "NZD": 1.8701238839708538,
    "PEN": 3.4786422122601577,
    "PHP": 64.16001951608047,
    "PLN": 4.152714871808633,
    "QAR": 3.6584703103798173,
    "RUB": 83.23790775740977,
    "SAR": 3.75443570283001,
    "SGD": 1.3037169752477265,
    "THB": 34.27406013613346,
    "TRY": 51.45742356699964,
    "TWD": 33.14033764156391,
    "UAH": 45.27795261611244,
    "USD": 1,
    "UYU": 41.629307840933485,
    "VND": 26068.892231630514,
    "ZAR": 17.770774140729955
  },
  "exact": [
    "ARS",
    "CLP",
    "COP",
    "CRC",
    "IDR",
    "JPY",
    "KRW",
    "KZT",
    "MXN",
    "NOK",
    "PHP",
    "RUB",
    "THB",
    "TRY",
    "VND",
    "ZAR"
  ]
}
```

## Response fields

[SteamFXResponse](objects.md#steamfxresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `base` | `string` | Yes | Base currency (always `USD`). |
| `updated_at` | `string (date-time)` | Yes | When cs2.sh first saw Steam use these rates. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh last confirmed that Steam still uses them. |
| `fresh` | `boolean` | Yes | `false` when the rates were last confirmed more than 45 minutes ago. The endpoint keeps returning them for up to 24 hours. |
| `rates` | `Record<string, number>` | Yes | Units of each currency per 1 USD, keyed by currency code. |
| `rates_low` | `Record<string, number>` | Yes | The lowest rate Steam can be using for each currency, keyed by currency code. |
| `rates_high` | `Record<string, number>` | Yes | The highest rate Steam can be using for each currency, keyed by currency code. |
| `exact` | `string[]` | Yes | The currencies whose `rates` value is Steam's exact rate. For any other currency, `rates` is an estimate between `rates_low` and `rates_high`. |

## Exact rates and ranges

cs2.sh derives these rates from the prices Steam shows. A rate is exact when those prices leave one possible value. Otherwise `rates` holds the middle of the range.

## Convert a price the way Steam does

Steam converts a listing's price before fees, then adds its fees in the buyer's currency:

1. Multiply the USD price before fees by the currency's rate.
2. Round the result up to the currency's price step.
3. Calculate Steam's 5% fee and the game's 10% fee on the rounded price. Round each fee down to 0.01, or to the nearest price step where the step is 1 or more.
4. Add both fees to the rounded price.

| Price step | Currencies |
| --- | --- |
| 0.01 | Every currency not listed below |
| 1 | `CLP`, `COP`, `IDR`, `INR`, `JPY`, `KZT`, `TWD`, `UAH`, `UYU` |
| 5 | `CRC` |
| 10 | `KRW` |
| 500 | `VND` |

On the lowest prices, Steam raises each fee to a minimum.

To convert a past price, use the rates that applied at the time, from [POST /v1/fx/steam/history](#post-v1fxsteamhistory).

## Errors

`400 validation_error` means query parameters were supplied. `503 service_unavailable` means Steam's exchange rates are unavailable. See [Request errors](using-the-api.md#request-errors) for shared errors.

## POST /v1/fx/steam/history

Returns the exchange rates Steam used over time, the same shape as GET /v1/fx/steam.

Available on all plans, at [10 requests per second](using-the-api.md#limits).

History starts December 19, 2026.

Each set of rates applies from its `updated_at` until the next set's `updated_at`.

### Request

`POST https://api.cs2.sh/v1/fx/steam/history`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/fx/steam/history \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "start": "2026-12-18",
  "end": "2026-12-20"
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
    "start": "2026-12-18",
    "end": "2026-12-20",
}

response = requests.post(
    "https://api.cs2.sh/v1/fx/steam/history",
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

const response = await fetch("https://api.cs2.sh/v1/fx/steam/history", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "start": "2026-12-18",
    "end": "2026-12-20"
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
        "start": "2026-12-18",
        "end": "2026-12-20",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/fx/steam/history", bytes.NewReader(body))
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
  start = "2026-12-18",
  end = "2026-12-20"
)

resp <- request("https://api.cs2.sh/v1/fx/steam/history") |>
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
| `start` | `string` | No | Start date/time as YYYY-MM-DD or RFC3339. The response begins with the rates in effect at that time. Without it, the request covers all history. |
| `end` | `string` | No | End date/time as YYYY-MM-DD or RFC3339, inclusive. Defaults to now. |

### Response

```json
{
  "response_time": "2026-12-19T16:08:48.179366581Z",
  "base": "USD",
  "start": "2026-12-18T00:00:00Z",
  "end": "2026-12-20T00:00:00Z",
  "count": 1,
  "data": [
    {
      "updated_at": "2026-12-19T15:58:11.667Z",
      "collected_at": "2026-12-19T15:58:11.667Z",
      "rates": {
        "AED": 3.676074464181819,
        "ARS": 1625.14423155055,
        "AUD": 1.5485928138417686,
        "BRL": 5.6814766475969805,
        "CAD": 1.4455115644466658,
        "CHF": 0.8699086043573461,
        "CLP": 1015.5583539830199,
        "CNY": 6.710695089770981,
        "COP": 3468.4887794387987,
        "CRC": 444.31016403931255,
        "EUR": 0.9359107241498791,
        "GBP": 0.7820352366934437,
        "HKD": 7.841289170669971,
        "IDR": 18419.59845275373,
        "ILS": 3.3300309416485003,
        "INR": 92.50377184129682,
        "JPY": 161.78323957994598,
        "KRW": 1345.8044546127448,
        "KWD": 0.310467287232406,
        "KZT": 464.05435004547735,
        "MXN": 20.062542971459226,
        "MYR": 4.1929348795703145,
        "NOK": 10.012508627027746,
        "NZD": 1.8701177770254087,
        "PEN": 3.478634021124214,
        "PHP": 64.15989672823022,
        "PLN": 4.152706823590814,
        "QAR": 3.658461542288852,
        "RUB": 83.23774865196467,
        "SAR": 3.7544282542651994,
        "SGD": 1.303711733795414,
        "THB": 34.27399453809623,
        "TRY": 51.45732284015606,
        "TWD": 33.14006050049445,
        "UAH": 45.27771539514768,
        "USD": 1,
        "UYU": 41.6289577690875,
        "VND": 26068.821689259647,
        "ZAR": 17.77073898551827
      },
      "rates_low": {
        "AED": 3.6760727536935187,
        "ARS": 1625.1442289262852,
        "AUD": 1.5485918364293398,
        "BRL": 5.681476086428745,
        "CAD": 1.4455108098150422,
        "CHF": 0.8699075465204674,
        "CLP": 1015.5581962918951,
        "CNY": 6.7106924266237336,
        "COP": 3468.488774740931,
        "CRC": 444.30819494672846,
        "EUR": 0.9359094161721244,
        "GBP": 0.7820334414843905,
        "HKD": 7.841287486743077,
        "IDR": 18419.598256898127,
        "ILS": 3.330030283282861,
        "INR": 92.50364400370289,
        "JPY": 161.7831918851672,
        "KRW": 1345.804423659294,
        "KWD": 0.310467036331386,
        "KZT": 464.05425435402054,
        "MXN": 20.062541530120377,
        "MYR": 4.192934042647262,
        "NOK": 10.012508251363652,
        "NZD": 1.8701152168284816,
        "PEN": 3.4786325494794625,
        "PHP": 64.15989445573146,
        "PLN": 4.152706556609693,
        "QAR": 3.6584597041412046,
        "RUB": 83.23774678028246,
        "SAR": 3.7544278085643867,
        "SGD": 1.3037089863633637,
        "THB": 34.273994236066635,
        "TRY": 51.45732229335173,
        "TWD": 33.13984625148016,
        "UAH": 45.27754777557663,
        "USD": 1,
        "UYU": 41.62868767613766,
        "VND": 26068.62327024121,
        "ZAR": 17.770736630629855
      },
      "rates_high": {
        "AED": 3.6760831954740048,
        "ARS": 1625.1473221614658,
        "AUD": 1.5485967554313493,
        "BRL": 5.6814881230505,
        "CAD": 1.4455150466616995,
        "CHF": 0.8699113170132825,
        "CLP": 1015.5606349527069,
        "CNY": 6.7107100913028646,
        "COP": 3468.4954601134023,
        "CRC": 444.31192122480036,
        "EUR": 0.9359138082458813,
        "GBP": 0.7820385184366029,
        "HKD": 7.84130602245318,
        "IDR": 18419.63358202589,
        "ILS": 3.330037996849783,
        "INR": 92.50410522843431,
        "JPY": 161.78362175012225,
        "KRW": 1345.8071356625999,
        "KWD": 0.31046812904127835,
        "KZT": 464.0553373659818,
        "MXN": 20.06258271236366,
        "MYR": 4.19294359472244,
        "NOK": 10.012528481009415,
        "NZD": 1.8701238839708538,
        "PEN": 3.4786422122601577,
        "PHP": 64.16001951608047,
        "PLN": 4.152714871808633,
        "QAR": 3.6584703103798173,
        "RUB": 83.23790775740977,
        "SAR": 3.75443570283001,
        "SGD": 1.3037169752477265,
        "THB": 34.27406013613346,
        "TRY": 51.45742356699964,
        "TWD": 33.14033764156391,
        "UAH": 45.27795261611244,
        "USD": 1,
        "UYU": 41.629307840933485,
        "VND": 26068.892231630514,
        "ZAR": 17.770774140729955
      },
      "exact": [
        "ARS",
        "CLP",
        "COP",
        "CRC",
        "IDR",
        "JPY",
        "KRW",
        "KZT",
        "MXN",
        "NOK",
        "PHP",
        "RUB",
        "THB",
        "TRY",
        "VND",
        "ZAR"
      ]
    }
  ]
}
```

### Response fields

[SteamFXHistoryResponse](objects.md#steamfxhistoryresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `base` | `string` | Yes | Base currency (always `USD`). |
| `start` | `string (date-time)` | Yes | Start of the queried range. |
| `end` | `string (date-time)` | Yes | End of the queried range. |
| `count` | `integer` | Yes | Number of sets of rates in `data`. |
| `data` | [SteamFXRates[]](objects.md#steamfxrates) | Yes | Each set of rates Steam used in the range, oldest first. |

### Sets of rates

| Field | Description |
| --- | --- |
| `data[]` | Each set of rates Steam used in the range, oldest first. The first is the set in effect at `start`. |
| `data[].updated_at`, `collected_at` | When cs2.sh first saw Steam use the set, and when it last confirmed that Steam still used it. |
| `data[].rates`, `rates_low`, `rates_high`, `exact` | The same as on [GET /v1/fx/steam](#exact-rates-and-ranges). |

- A request with the same `start` and `end` returns the one set in effect at that time.
- A range that ends before history starts returns `200` with an empty `data`.

Full schemas: [SteamFXRates](objects.md#steamfxrates).

### SteamFXRates

One set of Steam exchange rates. Each set applies from its `updated_at` until the next set's `updated_at`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | Yes | When cs2.sh first saw Steam use these rates. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh last confirmed that Steam still used them. |
| `rates` | `Record<string, number>` | Yes | Units of each currency per 1 USD, keyed by currency code. |
| `rates_low` | `Record<string, number>` | Yes | The lowest rate Steam can be using for each currency, keyed by currency code. |
| `rates_high` | `Record<string, number>` | Yes | The highest rate Steam can be using for each currency, keyed by currency code. |
| `exact` | `string[]` | Yes | The currencies whose `rates` value is Steam's exact rate. For any other currency, `rates` is an estimate between `rates_low` and `rates_high`. |

### Errors

`400 validation_error` means an invalid `start` or `end`, a `start` after `end`, or an unknown body field. On a demo key, a request without `start` returns `400` with `details.code` set to [`demo_history_limit`](pricing.md#items-and-history). `503 service_unavailable` means Steam's exchange rates are unavailable. See [Request errors](using-the-api.md#request-errors) for shared errors.
