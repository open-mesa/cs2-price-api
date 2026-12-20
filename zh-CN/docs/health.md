# GET /health

> https://cs2.sh/zh-cn/docs/health

cs2.sh 各市场来源、变体价格、端点数据集和饰品 schema 的当前状态，以及数据库计数。不需要 API 密钥。

返回市场来源、变体价格、公共端点数据集、饰品 schema 和数据库汇总计数的当前健康状态。

不需要 API 密钥。

健康数据就绪后，即使 JSON 中的 `status` 为 `degraded` 或 `down`，端点仍返回 HTTP `200`。HTTP `503` 表示健康快照本身尚未就绪。

## 请求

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

## 响应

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

## 响应字段

[HealthResponse](objects.md#healthresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `status` | `string` | 是 | 允许值: `up`, `degraded`, `down`. API 数据的整体健康状态。 |
| `last_refreshed_at` | `string (date-time)` | 是 | 此健康快照的生成时间。 |
| `schema_ready` | `boolean` | 是 | 饰品 schema 是否可用。 |
| `sources` | [`Record<string, HealthEntry>`](objects.md#healthentry) | 是 | 按来源键控的市场健康状态。 |
| `variants` | [`Record<string, HealthEntry>`](objects.md#healthentry) | 是 | 按来源采集器键控的变体价格健康状态。 |
| `endpoints` | [`Record<string, HealthEntry>`](objects.md#healthentry) | 是 | 按端点名称键控的数据集健康状态。`fx` 报告货币换算所用汇率的状态，`fx/steam` 报告 Steam 汇率的状态。 |
| `stats` | [HealthStats](objects.md#healthstats) | 是 | 上次健康状态刷新时的数据库汇总计数。 |

## 健康条目

`sources`、`variants` 和 `endpoints` 下的条目都包含 `updated_at`、`collected_at` 和 `status`。`status` 根据该数据集的预期刷新频率取值为 `up`、`degraded` 或 `down`。

`endpoints.fx` 对应[货币换算](using-the-api.md#货币)所用的汇率。汇率超过 2 小时时为 `degraded`。

`endpoints` 中有 `fx/steam` 条目，对应 [Steam 汇率](fx-steam.md)。这些汇率最近一次确认距今超过 45 分钟时为 `degraded`。

`endpoints` 中有 `live/youpin`、`live/csfloat` 和 `live/steam` 条目，显示向各市场发出的[实时](live-overview.md)请求是否正常。它们不影响顶层的 `status`。

`schema_ready` 表示 [GET /v1/schema](schema.md) 是否可用。`stats` 包含 `total_events`、`market_hash_names` 和 `variant_items`。

完整结构：[HealthEntry](objects.md#healthentry) 和 [HealthStats](objects.md#healthstats)。

### HealthEntry

单个来源、变体采集器或端点数据集的新鲜度和状态。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | 是 | 此条目所代表数据的最新来源时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 最近采集或生成此数据集的时间。 |
| `status` | `string` | 是 | 允许值: `up`, `degraded`, `down`. 根据数据集预期刷新频率计算的健康状态。 |

### HealthStats

上次健康状态刷新时的数据库汇总计数。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `total_events` | `integer` | 是 | 已存储的市场数据事件总数。 |
| `market_hash_names` | `integer` | 是 | 当前市场数据中唯一饰品名称的数量。 |
| `variant_items` | `integer` | 是 | 当前市场数据中唯一变体饰品名称的数量。 |
