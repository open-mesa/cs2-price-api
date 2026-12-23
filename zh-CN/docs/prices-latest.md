# GET /v1/prices/latest

> https://cs2.sh/zh-cn/docs/prices-latest

一次请求获取 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上每件 CS2 饰品的实时买/卖价，约每 5 分钟更新一次。

在一次响应中返回 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上每件饰品的最新买/卖价。它是 cs2.sh 的主要最新价格端点。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。GET 返回所有饰品，POST 返回最多 100 件饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据约每 5 分钟更新一次。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

变体单独定价，更新频率取决于市场。每个来源对象都有自己的 `updated_at` 和 `collected_at` 时间戳。

要获取单个饰品在 Youpin、CSFloat 或 Steam 上的每一条挂单（各自带有磨损、图案模板和印花），请使用[实时请求](live-overview.md)。

## 支持的来源

| 来源 | 字段 |
| --- | --- |
| `youpin` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `buff` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csfloat` | `ask`, `bid`, `ask_volume` |
| `steam` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `skinport` | `ask`, `ask_volume`, `max_ask`, `mean_ask`, `median_ask`, `24h_history`, `7d_history`, `30d_history`, `90d_history` |
| `c5game` | `ask`, `bid`, `ask_volume`, `bid_volume` |
| `csmoney` | `ask`, `bid`, `ask_volume` |
| `csmoney_trade` | `ask`, `bid`, `ask_volume` |

在 CS.MONEY P2P Market `csmoney` 上，`bid` 是 CS.MONEY 的 [Instant Sell 价格](prices-overview.md#askbid-与数量)（即 CS.MONEY 以现金收购该饰品的价格）。在 `csmoney_trade` 上，`bid` 是以旧换新价值。

具有 Doppler、Gamma Doppler 或 Case Hardened 价格的饰品可以包含 `variants`；见[变体](using-the-api.md#变体)。

## 查询参数

| 参数 | 描述 |
| --- | --- |
| `sources` | 要返回的来源，以逗号分隔，例如 `?sources=buff,youpin`。默认全部来源。 |
| `currency` | 所有价格使用的货币，例如 `?currency=CNY`。默认为 `USD`；见[货币](using-the-api.md#货币)。 |

## 请求

`GET https://api.cs2.sh/v1/prices/latest`

**curl**

```bash
curl https://api.cs2.sh/v1/prices/latest \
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
    "https://api.cs2.sh/v1/prices/latest",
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

const response = await fetch("https://api.cs2.sh/v1/prices/latest", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/prices/latest", nil)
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

resp <- request("https://api.cs2.sh/v1/prices/latest") |>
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
  "response_time": "2026-12-22T20:22:21.195366933Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "buff": {
        "updated_at": "2026-12-22T20:18:53Z",
        "collected_at": "2026-12-22T20:21:12.102Z",
        "ask": 84.61,
        "ask_volume": 335,
        "bid": 79.1,
        "bid_volume": 56
      },
      "youpin": {
        "updated_at": "2026-12-22T20:21:26.619Z",
        "collected_at": "2026-12-22T20:21:27.98Z",
        "ask": 82.3,
        "ask_volume": 348,
        "bid": 79.99,
        "bid_volume": 62
      },
      "csfloat": {
        "updated_at": "2026-12-22T20:20:56.237Z",
        "collected_at": "2026-12-22T20:20:56.282Z",
        "ask": 82.96,
        "ask_volume": 188,
        "bid": 77.4
      },
      "skinport": {
        "updated_at": "2026-12-22T20:20:56.984Z",
        "collected_at": "2026-12-22T20:21:03.868Z",
        "ask": 86.16,
        "ask_volume": 33,
        "max_ask": 286.9,
        "mean_ask": 156.04,
        "median_ask": 133,
        "24h_history": {
          "price": 70.91,
          "max_price": 74.46,
          "mean_price": 72.69,
          "median_price": 72.69,
          "volume": 2
        },
        "7d_history": {
          "price": 62.35,
          "max_price": 92.59,
          "mean_price": 75,
          "median_price": 74.64,
          "volume": 16
        },
        "30d_history": {
          "price": 59.6,
          "max_price": 95.33,
          "mean_price": 71.66,
          "median_price": 69.85,
          "volume": 52
        },
        "90d_history": {
          "price": 59.6,
          "max_price": 214.16,
          "mean_price": 79.69,
          "median_price": 77.74,
          "volume": 139
        }
      },
      "steam": {
        "updated_at": "2026-12-22T20:19:18.972Z",
        "collected_at": "2026-12-22T20:19:28.748Z",
        "ask": 98.29,
        "ask_volume": 53,
        "bid": 88.52,
        "bid_volume": 2277
      },
      "c5game": {
        "updated_at": "2026-12-22T20:21:10.39Z",
        "collected_at": "2026-12-22T20:21:14.635Z",
        "ask": 87.14,
        "ask_volume": 118,
        "bid": 79.99,
        "bid_volume": 22
      },
      "csmoney": {
        "updated_at": "2026-12-22T20:20:54.105Z",
        "collected_at": "2026-12-22T20:20:54.866Z",
        "ask": 80.68,
        "ask_volume": 43,
        "bid": 72.47
      },
      "csmoney_trade": {
        "updated_at": "2026-12-22T20:20:55.565Z",
        "collected_at": "2026-12-22T20:20:56.227Z",
        "ask": 87.41,
        "ask_volume": 51,
        "bid": 75.96
      }
    }
  }
}
```

## 响应字段

[LatestPricesGetResponse](objects.md#latestpricesgetresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, Item>`](objects.md#item) | 是 | `market_hash_name` 到饰品价格数据的映射。 |

## 饰品数据

| 字段 | 描述 |
| --- | --- |
| `items.<name>.<source>` | 该市场上最新的 `ask`/`bid` 价格与成交量，附带 `updated_at` 和 `collected_at`。 |
| `items.<name>.variants` | Doppler 和 Case Hardened 变体的相同来源结构。 |

- 基础饰品的来源对象是密集的：一旦任一来源对该饰品有数据，`buff`、`youpin`、`csfloat`、`skinport`、`steam`、`c5game`、`csmoney` 和 `csmoney_trade` 即会出现。
- 不可用的来源字段为 `null`。
- 变体来源对象是稀疏的，仅在该来源有变体数据时出现。
- 使用 `sources` 时，仅返回所选来源，在这些来源中没有数据的饰品会被省略。

完整结构：[Item](objects.md#item)、[Variant](objects.md#variant)、[SkinportPriceWindow](objects.md#skinportpricewindow)，以及 [最新价格来源数据](objects.md#最新价格来源数据) 下的各来源类型。

### Item

一个饰品在所有来源上的价格数据。除非 `sources` 将响应限制为所请求的来源，否则所有来源都会出现。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | 否 | 来自 BUFF 的价格数据。 |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | 否 | 来自 Youpin 的价格数据。 |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | 否 | 来自 CSFloat 的当前挂单与求购单价格。 |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | 否 | 来自 Skinport 的价格数据，包括 Skinport 提供的滚动历史窗口。 |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | 否 | 来自 C5Game 的价格数据。Ask 和 bid 来自独立采集流程，因此同一饰品的时间戳可能不同。 |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | 否 | 来自 Steam 社区市场的价格数据。 |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | 否 | 来自 CS.MONEY P2P Market 的价格数据。`bid` 是 Instant Sell 价格，不是求购单。Doppler 或 Gamma Doppler 基础饰品没有 `bid`。在 Market 上没有挂单的饰品可以有 `bid` 而没有 `ask`。 |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | 否 | 来自 CS.MONEY Trade 商店的价格数据。价格是 CS.MONEY 交易余额而非现金，且高于 Market 价格。 |
| `variants` | [`Record<string, Variant>`](objects.md#variant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体价格数据。按显示名称作为键。 |

### Variant

饰品的一个变体（Doppler 或 Gamma Doppler 相位或 Case Hardened 分层）。`youpin` 在每个 Doppler 与 Gamma Doppler 相位上提供 `ask`、`bid` 与 `bid_volume`，大多数饰品还提供 `ask_volume`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 允许值: `p1`, `p2`, `p3`, `p4`, `ruby`, `sapphire`, `blackpearl`, `emerald`, `t1`, `t2`, `t3`, `t4`, `singleblue`. 稳定变体代码。客户端代码应基于此切换。 |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | 否 | 来自 BUFF 的价格数据。 |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | 否 | 来自 Youpin 的价格数据。 |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | 否 | 来自 CSFloat 的当前挂单与求购单价格。 |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | 否 | 来自 Skinport 的价格数据，包括 Skinport 提供的滚动历史窗口。 |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | 否 | 来自 C5Game 的价格数据。Ask 和 bid 来自独立采集流程，因此同一饰品的时间戳可能不同。 |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | 否 | 来自 Steam 社区市场的价格数据。 |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | 否 | 来自 CS.MONEY P2P Market 的价格数据。`bid` 是 Instant Sell 价格，不是求购单。Doppler 或 Gamma Doppler 基础饰品没有 `bid`。在 Market 上没有挂单的饰品可以有 `bid` 而没有 `ask`。 |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | 否 | 来自 CS.MONEY Trade 商店的价格数据。价格是 CS.MONEY 交易余额而非现金，且高于 Market 价格。 |

## 最新价格来源数据

### YoupinSourceData

来自 Youpin 的价格数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | Youpin 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### BUFFSourceData

来自 BUFF 的价格数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | BUFF 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### CsfloatSourceData

来自 CSFloat 的当前挂单与求购单价格。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | CSFloat 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |

### SteamSourceData

来自 Steam 社区市场的价格数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | Steam 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### SkinportSourceData

来自 Skinport 的价格数据，包括 Skinport 提供的滚动历史窗口。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | Skinport 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `max_ask` | `number \| null` | 是 | 最高挂单价（USD）。 |
| `mean_ask` | `number \| null` | 是 | 平均挂单价（USD）。 |
| `median_ask` | `number \| null` | 是 | 挂单价中位数（USD）。 |
| `24h_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |
| `7d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |
| `30d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |
| `90d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |

### C5GameSourceData

来自 C5Game 的价格数据。Ask 和 bid 来自独立采集流程，因此同一饰品的时间戳可能不同。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | C5Game 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### SkinportPriceWindow

Skinport 提供的滚动价格窗口。当 Skinport 最近没有该饰品成交时，对象为 `null`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `price` | `number` | 是 | 窗口内最近成交价（USD）。 |
| `max_price` | `number` | 是 | 窗口内最高成交价（USD）。 |
| `mean_price` | `number` | 是 | 窗口内平均成交价（USD）。 |
| `median_price` | `number` | 是 | 窗口内成交价中位数（USD）。 |
| `volume` | `integer` | 是 | 窗口内成交次数。 |

## 错误

`400 validation_error` 表示存在未知或重复的查询参数、无效的来源或不支持的货币。`503 service_unavailable` 表示最新快照尚未就绪。所有端点共有的错误见[请求错误](using-the-api.md#请求错误)。

## POST /v1/prices/latest

返回与 GET /v1/prices/latest 相同的最新价格数据，但仅限于所请求的饰品。`sources` 和 `currency` 的用法与 GET 相同，放在 JSON 请求体中发送。

具有 Doppler、Gamma Doppler 或 Case Hardened 价格的饰品可以包含 `variants`。

### 请求

`POST https://api.cs2.sh/v1/prices/latest`

**curl**

```bash
curl -X POST https://api.cs2.sh/v1/prices/latest \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{
  "items": [
    "USP-S | Printstream (Factory New)",
    "★ Karambit | Doppler (Factory New)"
  ],
  "sources": [
    "buff",
    "youpin",
    "csfloat"
  ],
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
    "items": ["USP-S | Printstream (Factory New)", "★ Karambit | Doppler (Factory New)"],
    "sources": ["buff", "youpin", "csfloat"],
    "currency": "USD",
}

response = requests.post(
    "https://api.cs2.sh/v1/prices/latest",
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

const response = await fetch("https://api.cs2.sh/v1/prices/latest", {
  method: "POST",
  headers,
  body: JSON.stringify({
    "items": [
      "USP-S | Printstream (Factory New)",
      "★ Karambit | Doppler (Factory New)"
    ],
    "sources": [
      "buff",
      "youpin",
      "csfloat"
    ],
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
            "★ Karambit | Doppler (Factory New)",
        },
        "sources": []any{
            "buff",
            "youpin",
            "csfloat",
        },
        "currency": "USD",
    }
    body, _ := json.Marshal(payload)
    req, _ := http.NewRequest("POST", "https://api.cs2.sh/v1/prices/latest", bytes.NewReader(body))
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
    "USP-S | Printstream (Factory New)",
    "★ Karambit | Doppler (Factory New)"
  ),
  sources = list(
    "buff",
    "youpin",
    "csfloat"
  ),
  currency = "USD"
)

resp <- request("https://api.cs2.sh/v1/prices/latest") |>
  req_headers(
    Authorization = "Bearer <<YOUR_API_KEY>>",
    `Accept-Encoding` = "gzip"
  ) |>
  req_body_json(payload) |>
  req_perform()

data <- resp_body_json(resp)
```

### 参数

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `items` | `string[]` | 是 | `market_hash_name` 值列表（最多 100 个）。 |
| `sources` | `string[]` | 否 | 仅返回这些来源。默认全部来源。 |
| `currency` | `string` | 否 | 默认值: `USD`. 允许值: `AUD`, `CAD`, `CHF`, `CNY`, `EUR`, `GBP`, `JPY`, `NZD`, `SGD`, `USD`. 响应中所有价格使用的货币。 |

### 响应

```json
{
  "response_time": "2026-11-30T05:56:11.188377733Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "buff": {
        "updated_at": "2026-11-30T05:52:51Z",
        "collected_at": "2026-11-30T05:55:07.253Z",
        "ask": 70.06,
        "ask_volume": 411,
        "bid": 68.19,
        "bid_volume": 45
      },
      "youpin": {
        "updated_at": "2026-11-30T05:53:13.986Z",
        "collected_at": "2026-11-30T05:53:42.599Z",
        "ask": 68.19,
        "ask_volume": 488,
        "bid": 67.44,
        "bid_volume": 48
      },
      "csfloat": {
        "updated_at": "2026-11-30T05:55:08.939Z",
        "collected_at": "2026-11-30T05:55:08.987Z",
        "ask": 68,
        "ask_volume": 251,
        "bid": 63.3
      }
    },
    "★ Karambit | Doppler (Factory New)": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "buff": {
        "updated_at": "2026-11-30T05:52:29Z",
        "collected_at": "2026-11-30T05:55:07.253Z",
        "ask": 918.65,
        "ask_volume": 1435,
        "bid": 863.2,
        "bid_volume": 67
      },
      "youpin": {
        "updated_at": "2026-11-30T05:53:38.722Z",
        "collected_at": "2026-11-30T05:53:56.134Z",
        "ask": 905.09,
        "ask_volume": 1532,
        "bid": 891.67,
        "bid_volume": 35
      },
      "csfloat": {
        "updated_at": "2026-11-30T05:55:08.939Z",
        "collected_at": "2026-11-30T05:55:08.987Z",
        "ask": 884.2,
        "ask_volume": 1004,
        "bid": 820
      },
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "buff": {
            "updated_at": "2026-11-30T05:52:29Z",
            "collected_at": "2026-11-30T05:55:07.253Z",
            "ask": 1287.01,
            "ask_volume": null,
            "bid": 1213.88,
            "bid_volume": null
          },
          "youpin": {
            "updated_at": "2026-11-30T05:55:11.493Z",
            "collected_at": "2026-11-30T05:55:31.265Z",
            "ask": 1261.99,
            "ask_volume": null,
            "bid": 1225.87,
            "bid_volume": 61
          },
          "csfloat": {
            "updated_at": "2026-11-30T05:53:34.763Z",
            "collected_at": "2026-11-30T05:54:22.936Z",
            "ask": 1259.99,
            "ask_volume": null,
            "bid": 1210
          }
        },
        "Ruby": {
          "market_hash_name": "★ Karambit | Doppler (Factory New)",
          "name": "★ Karambit | Doppler (Factory New) | Ruby",
          "display_name": "Ruby",
          "version": "ruby",
          "buff": {
            "updated_at": "2026-11-30T05:52:29Z",
            "collected_at": "2026-11-30T05:55:07.253Z",
            "ask": 5977.67,
            "ask_volume": null,
            "bid": 5170.22,
            "bid_volume": null
          },
          "youpin": {
            "updated_at": "2026-11-30T05:53:01.786Z",
            "collected_at": "2026-11-30T05:53:28.189Z",
            "ask": 5918.19,
            "ask_volume": null,
            "bid": 5544.87,
            "bid_volume": 45
          },
          "csfloat": {
            "updated_at": "2026-11-30T05:53:34.763Z",
            "collected_at": "2026-11-30T05:54:22.936Z",
            "ask": 5976.91,
            "ask_volume": null,
            "bid": 5150
          }
        }
      }
    }
  }
}
```

### 响应字段

[LatestPricesPostResponse](objects.md#latestpricespostresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, Item>`](objects.md#item) | 是 | `market_hash_name` 到饰品价格数据的映射，过滤到请求的饰品。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

### 错误

`404 not_found` 表示请求中的有效饰品均不在最新快照中。`503 service_unavailable` 表示快照尚未就绪。

如果只有部分饰品失败，端点仍返回 `200`，其中包含成功的饰品，并为每个失败项返回一条 `errors[]`。饰品错误代码包括 `unknown_item`、`invalid_format` 和 `not_in_cache`。见[部分成功](using-the-api.md#部分成功)和[请求错误](using-the-api.md#请求错误)。
