# GET /health

> https://cs2.sh/docs/health

Current cs2.sh status for every marketplace source, variant prices, endpoint datasets, and the item schema, with database counts. No API key needed.

Returns current health for marketplace sources, variant prices, public endpoint datasets, the item schema, and aggregate database counts.

No API key needed.

Once health data is ready, the endpoint returns HTTP `200` even when the JSON `status` is `degraded` or `down`. HTTP `503` means the health snapshot itself is not ready.

## Request

`GET https://api.cs2.sh/health`

**curl**

```bash
curl https://api.cs2.sh/health \
  -H "Accept-Encoding: gzip" --compressed
```

**Python**

```python
import requests

headers = {
    "Accept-Encoding": "gzip",
}

response = requests.get(
    "https://api.cs2.sh/health",
    headers=headers,
)

response.raise_for_status()
data = response.json()
```

**Node**

```javascript
const headers = {
  "Accept-Encoding": "gzip",
};

const response = await fetch("https://api.cs2.sh/health", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/health", nil)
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

resp <- request("https://api.cs2.sh/health") |>
  req_headers(
    `Accept-Encoding` = "gzip"
  ) |>
  req_perform()

data <- resp_body_json(resp)
```

## Response

```json
{
  "status": "up",
  "last_refreshed_at": "2026-11-30T05:56:55.301224196Z",
  "schema_ready": true,
  "sources": {
    "buff": {
      "updated_at": "2026-11-30T05:54:45Z",
      "collected_at": "2026-11-30T05:56:07.004Z",
      "status": "up"
    },
    "c5game": {
      "updated_at": "2026-11-30T05:56:17.984Z",
      "collected_at": "2026-11-30T05:56:19.002Z",
      "status": "up"
    },
    "csfloat": {
      "updated_at": "2026-11-30T05:55:46.475Z",
      "collected_at": "2026-11-30T05:56:22.958Z",
      "status": "up"
    },
    "skinport": {
      "updated_at": "2026-11-30T05:56:12.657Z",
      "collected_at": "2026-11-30T05:56:20.99Z",
      "status": "up"
    },
    "steam": {
      "updated_at": "2026-11-30T05:56:12.269Z",
      "collected_at": "2026-11-30T05:56:21.008Z",
      "status": "up"
    },
    "youpin": {
      "updated_at": "2026-11-30T05:56:19.936Z",
      "collected_at": "2026-11-30T05:56:26.17Z",
      "status": "up"
    }
  },
  "variants": {
    "buff_variant": {
      "updated_at": "2026-11-30T05:55:06Z",
      "collected_at": "2026-11-30T05:56:07.004Z",
      "status": "up"
    },
    "c5game_variant": {
      "updated_at": "2026-11-30T05:55:36.998Z",
      "collected_at": "2026-11-30T05:55:48.347Z",
      "status": "up"
    },
    "csfloat_variant": {
      "updated_at": "2026-11-30T05:55:24.774Z",
      "collected_at": "2026-11-30T05:56:22.958Z",
      "status": "up"
    },
    "skinport_variant": {
      "updated_at": "2026-11-30T05:56:12.657Z",
      "collected_at": "2026-11-30T05:56:20.99Z",
      "status": "up"
    },
    "steam_variant": {
      "updated_at": "2026-11-30T05:56:20.002Z",
      "collected_at": "2026-11-30T05:56:28.511Z",
      "status": "up"
    },
    "youpin_variant": {
      "updated_at": "2026-11-30T05:56:20.057Z",
      "collected_at": "2026-11-30T05:56:30.725Z",
      "status": "up"
    }
  },
  "endpoints": {
    "archive/buff": {
      "updated_at": "2026-11-30T05:56:16.965Z",
      "collected_at": "2026-11-30T05:56:16.965Z",
      "status": "up"
    },
    "archive/csfloat": {
      "updated_at": "2026-11-30T00:00:00Z",
      "collected_at": "2026-11-30T05:55:45.683Z",
      "status": "up"
    },
    "archive/history": {
      "updated_at": "2026-11-30T05:05:37Z",
      "collected_at": "2026-11-30T05:05:17.924Z",
      "status": "up"
    },
    "archive/steam": {
      "updated_at": "2026-11-30T04:00:00Z",
      "collected_at": "2026-11-30T04:00:00Z",
      "status": "up"
    },
    "archive/youpin": {
      "updated_at": "2026-11-30T05:56:34.48Z",
      "collected_at": "2026-11-30T05:56:34.48Z",
      "status": "up"
    },
    "fx": {
      "updated_at": "2026-11-30T05:00:01Z",
      "collected_at": "2026-11-30T05:03:08.295Z",
      "status": "up"
    },
    "liquidity": {
      "updated_at": "2026-11-30T05:36:22Z",
      "collected_at": "2026-11-30T05:40:04.45Z",
      "status": "up"
    },
    "liquidity/items": {
      "updated_at": "2026-11-30T00:00:00Z",
      "collected_at": "2026-11-30T00:00:25.237Z",
      "status": "up"
    },
    "market/buff/history": {
      "updated_at": "2026-11-30T05:50:50.966Z",
      "collected_at": "2026-11-30T05:50:50.966Z",
      "status": "up"
    },
    "market/buff/latest": {
      "updated_at": "2026-11-30T05:50:50.966Z",
      "collected_at": "2026-11-30T05:50:50.966Z",
      "status": "up"
    },
    "market/csfloat/orderbook/latest": {
      "updated_at": "2026-11-30T05:55:28.463Z",
      "collected_at": "2026-11-30T05:55:31.934Z",
      "status": "up"
    },
    "market/steam/history": {
      "updated_at": "2026-11-30T05:00:00Z",
      "collected_at": "2026-11-30T05:00:00Z",
      "status": "up"
    },
    "market/steam/latest": {
      "updated_at": "2026-11-30T05:56:00.601Z",
      "collected_at": "2026-11-30T05:56:08.955Z",
      "status": "up"
    },
    "prices/history": {
      "updated_at": "2026-11-30T05:55:00Z",
      "collected_at": "2026-11-30T05:55:00Z",
      "status": "up"
    },
    "prices/latest": {
      "updated_at": "2026-11-30T05:56:20.057Z",
      "collected_at": "2026-11-30T05:56:30.725Z",
      "status": "up"
    },
    "schema": {
      "updated_at": "2026-11-23T22:50:55Z",
      "collected_at": "2026-11-30T03:58:46.63978795Z",
      "status": "up"
    }
  },
  "stats": {
    "total_events": 52792878468,
    "market_hash_names": 47617,
    "variant_items": 2148
  }
}
```

## Response fields

[HealthResponse](objects.md#healthresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | `string` | Yes | Allowed: `up`, `degraded`, `down`. Overall API data health. |
| `last_refreshed_at` | `string (date-time)` | Yes | When this health snapshot was generated. |
| `schema_ready` | `boolean` | Yes | Whether the item schema is available. |
| `sources` | [`Record<string, HealthEntry>`](objects.md#healthentry) | Yes | Marketplace health keyed by source. |
| `variants` | [`Record<string, HealthEntry>`](objects.md#healthentry) | Yes | Variant-price health keyed by source collector. |
| `endpoints` | [`Record<string, HealthEntry>`](objects.md#healthentry) | Yes | Dataset health keyed by endpoint name. `fx` reports the exchange rates used for currency conversion, and `fx/steam` reports Steam's exchange rates. |
| `stats` | [HealthStats](objects.md#healthstats) | Yes | Aggregate database counts at the last health refresh. |

## Health entries

Entries under `sources`, `variants`, and `endpoints` contain `updated_at`, `collected_at`, and `status`. Status is `up`, `degraded`, or `down` based on that dataset's expected refresh rate.

`endpoints.fx` covers the exchange rates behind [currency conversion](using-the-api.md#currency). It is `degraded` when the rates are more than 2 hours old.

`endpoints` has an `fx/steam` entry for [Steam exchange rates](fx-steam.md). It is `degraded` when the rates were last confirmed more than 45 minutes ago.

`endpoints` has `live/youpin`, `live/csfloat`, and `live/steam` entries, which show whether [live](live-overview.md) requests to each marketplace are working. They don't affect the top-level `status`.

`schema_ready` tells you whether [GET /v1/schema](schema.md) is available. `stats` contains `total_events`, `market_hash_names`, and `variant_items`.

Full schemas: [HealthEntry](objects.md#healthentry) and [HealthStats](objects.md#healthstats).

### HealthEntry

Freshness and status for one source, variant collector, or endpoint dataset.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | Yes | Most recent source-data timestamp represented by this entry. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh most recently collected or produced this dataset. |
| `status` | `string` | Yes | Allowed: `up`, `degraded`, `down`. Health derived from the dataset's expected refresh rate. |

### HealthStats

Aggregate database counts at the last health refresh.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `total_events` | `integer` | Yes | Total stored market-data events. |
| `market_hash_names` | `integer` | Yes | Unique item names represented in current market data. |
| `variant_items` | `integer` | Yes | Unique variant item names represented in current market data. |
