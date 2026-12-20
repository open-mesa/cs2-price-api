# GET /v1/market/steam/latest

> https://cs2.sh/zh-cn/docs/steam-orderbook-latest

每件已收录 CS2 饰品的 Steam 社区市场完整深度买/卖订单簿，约每 3-10 分钟更新一次。

返回每件已收录常规饰品最新的完整深度 Steam 买/卖订单簿。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求返回所有已收录的饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据约每 3-10 分钟更新一次。不支持变体。

要获取 Steam 在社区市场使用的汇率，请使用 [GET /v1/fx/steam](fx-steam.md)。

买/卖数据是列式的，因此你需要把价格与数量对应起来。卖价按升序排列，买价按降序排列，`volumes` 中的每个值对应同一数组索引上的价格。

更新频率取决于饰品流动性。要获取单个饰品的实时订单簿，请使用 [Steam 实时求购订单](live-steam-buy-orders.md)。

## 请求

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

## 响应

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

## 响应字段

[SteamOrderbookLatestResponse](objects.md#steamorderbooklatestresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, SteamOrderbookItem>`](objects.md#steamorderbookitem) | 是 | 具有当前订单簿数据的常规饰品，按 `market_hash_name` 键控。 |

## 订单簿数据

| 字段 | 描述 |
| --- | --- |
| `items.<name>.top` | 最优买/卖价以及 Steam 卖/买挂单总数。 |
| `items.<name>.depth` | 完整的列式档位：`asks.prices`/`asks.volumes` 和 `bids.prices`/`bids.volumes`。 |
| `items.<name>.updated_at`、`collected_at` | Steam 的更新时间与 cs2.sh 的抓取时间。 |

- 不包含变体饰品。

完整结构：[SteamOrderbookItem](objects.md#steamorderbookitem)、[SteamOrderbookTop](objects.md#steamorderbooktop)、[SteamOrderbookDepth](objects.md#steamorderbookdepth)、[SteamOrderbookDepthSide](objects.md#steamorderbookdepthside)。

### SteamOrderbookItem

单个常规饰品的最新全深度 Steam 订单簿。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | 是 | Steam 最后更新该订单簿的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 采集该订单簿的时间。 |
| `top` | [SteamOrderbookTop](objects.md#steamorderbooktop) | 是 | Steam 订单簿的盘口顶部：最低卖单与最高买单。某一侧缺失时对应字段为 `null`。 |
| `depth` | [SteamOrderbookDepth](objects.md#steamorderbookdepth) | 是 | 列式表示的全深度 Steam 订单簿档位。 |

### SteamOrderbookTop

Steam 订单簿的盘口顶部：最低卖单与最高买单。某一侧缺失时对应字段为 `null`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `ask` | `number \| null` | 是 | 最低卖单 USD 价格；缺失时为 `null`。 |
| `ask_volume` | `integer \| null` | 是 | Steam 卖单总数量；缺失时为 `null`。 |
| `bid` | `number \| null` | 是 | 最高求购单 USD 价格；缺失时为 `null`。 |
| `bid_volume` | `integer \| null` | 是 | Steam 买单总数量；缺失时为 `null`。 |

### SteamOrderbookDepth

列式表示的全深度 Steam 订单簿档位。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `ask_levels` | `integer` | 是 | `asks` 中的卖单档位数量。 |
| `bid_levels` | `integer` | 是 | `bids` 中的买单档位数量。 |
| `asks` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | 是 | 订单簿某一侧的列式深度。`prices[i]` 与 `volumes[i]` 一一对应；每个 `volume` 是该价格上的数量，不是累计数量。 |
| `bids` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | 是 | 订单簿某一侧的列式深度。`prices[i]` 与 `volumes[i]` 一一对应；每个 `volume` 是该价格上的数量，不是累计数量。 |

### SteamOrderbookDepthSide

订单簿某一侧的列式深度。`prices[i]` 与 `volumes[i]` 一一对应；每个 `volume` 是该价格上的数量，不是累计数量。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `prices` | `number[]` | 是 | USD 十进制价格。卖单升序，买单降序。 |
| `volumes` | `integer[]` | 是 | 每个对应价格上的数量。 |

## 错误

`503 service_unavailable` 表示最新订单簿快照缺失、过期或为空。共有错误见[请求错误](using-the-api.md#请求错误)。
