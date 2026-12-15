# GET /v1/market/buff/latest

> https://cs2.sh/zh-cn/docs/buff-float-latest

每件 CS2 饰品当前的 BUFF163 价格，按磨损区间、渐变百分比以及磨损与渐变组合区间划分，每 10 分钟更新一次。

返回每件饰品当前的 BUFF 价格，按磨损区间、渐变区间以及磨损/渐变组合区间拆分。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求返回所有饰品。

价格默认以 USD 计，也可以使用任意受支持的[货币](using-the-api.md#货币)。数据每 10 分钟更新一次。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

使用 `bucket_id` 在此快照和 [BUFF 区间历史](buff-float-history.md)之间匹配同一个区间。

## 区间类型

每件饰品被划分为 `base`、`float`、`fade` 和 `float_fade` 分桶。

| `bucket_type` | 含义 |
| --- | --- |
| `base` | 对整件饰品或变体的聚合。 |
| `float` | 磨损区间。`float.min` 与 `float.max` 描述该区间。 |
| `fade` | 渐变百分比区间。`fade.min` 与 `fade.max` 描述该区间。 |
| `float_fade` | 磨损区间与渐变区间的组合。 |

具备 Doppler 相位或 Case Hardened 分层的饰品可包含 `variants`，详见[使用 API](using-the-api.md#变体)。每个变体在 `buckets[]` 中拥有自己的区间。

## 区间边界

边界 `min` 为闭区间，`max` 为开区间。`bucket_id` 在 latest 与 history 之间保持稳定。

磨损区间会随饰品、外观和磨损上限而变化。渐变区间使用渐变百分比，而不是磨损值。请始终使用响应中返回的 `float` 和 `fade` 边界，不要假设固定区间。

## 价格与成交量

| 字段 | 含义 |
| --- | --- |
| `ask` | 区间内的最低挂单价，美元。 |
| `avg_ask` | 区间内的平均挂单价，美元。 |
| `bid` | 区间内的最高求购订单，美元。 |
| `ask_volume` | 当前处于该区间的挂单数。 |
| `bid_volume` | 该区间的活跃求购订单数。 |

## 请求

`GET https://api.cs2.sh/v1/market/buff/latest`

**curl**

```bash
curl https://api.cs2.sh/v1/market/buff/latest \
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
    "https://api.cs2.sh/v1/market/buff/latest",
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

const response = await fetch("https://api.cs2.sh/v1/market/buff/latest", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/market/buff/latest", nil)
    req.Header.Set("Authorization", "Bearer <<YOUR_API_KEY>>")
    req.Header.Set("Accept-Encoding", "gzip")

    resp, err := http.DefaultClient.Do(req)
    if err != nil { panic(err) }
    defer resp.Body.Close()

    if resp.StatusCode < 200 || resp.StatusCode >= 300 {
        body, _ := io.ReadAll(resp.Body)
        panic(fmt.Sprintf("HTTP %d: %s", resp.StatusCode, body))
    }

    var reader io.Reader = resp.Body
    if resp.Header.Get("Content-Encoding") == "gzip" {
        gz, err := gzip.NewReader(resp.Body)
        if err != nil { panic(err) }
        defer gz.Close()
        reader = gz
    }

    var data any
    if err := json.NewDecoder(reader).Decode(&data); err != nil { panic(err) }
    fmt.Printf("%#v\n", data)
}
```

**R**

```r
library(httr2)

resp <- request("https://api.cs2.sh/v1/market/buff/latest") |>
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
  "response_time": "2026-11-30T05:56:21.068904705Z",
  "currency": "USD",
  "items": {
    "AK-47 | Case Hardened (Field-Tested)": {
      "market_hash_name": "AK-47 | Case Hardened (Field-Tested)",
      "buckets": [
        {
          "bucket_id": "base",
          "bucket_type": "base",
          "updated_at": "2026-11-30T05:46:15Z",
          "collected_at": "2026-11-30T05:50:50.966Z",
          "ask": 152.86,
          "avg_ask": 160.57,
          "bid": 149.86,
          "ask_volume": 785,
          "bid_volume": 19
        },
        {
          "bucket_id": "float:0.15:0.18",
          "bucket_type": "float",
          "float": {
            "min": 0.15,
            "max": 0.18
          },
          "updated_at": "2026-11-30T05:46:15Z",
          "collected_at": "2026-11-30T05:50:50.966Z",
          "ask": 170.99,
          "avg_ask": 183.88,
          "bid": 149.86,
          "ask_volume": 170,
          "bid_volume": 11
        }
      ]
    },
    "★ M9 Bayonet | Doppler (Factory New)": {
      "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
      "variants": {
        "Phase 2": {
          "market_hash_name": "★ M9 Bayonet | Doppler (Factory New)",
          "name": "★ M9 Bayonet | Doppler (Factory New) | Phase 2",
          "display_name": "Phase 2",
          "version": "p2",
          "buckets": [
            {
              "bucket_id": "variant:p2",
              "bucket_type": "base",
              "updated_at": "2026-11-30T05:46:30Z",
              "collected_at": "2026-11-30T05:50:50.966Z",
              "ask": 886.88,
              "avg_ask": 889.55,
              "bid": 854.21,
              "ask_volume": 238,
              "bid_volume": 27
            },
            {
              "bucket_id": "variant:p2|float:0.00:0.01",
              "bucket_type": "float",
              "float": {
                "min": 0,
                "max": 0.01
              },
              "updated_at": "2026-11-30T05:46:30Z",
              "collected_at": "2026-11-30T05:50:50.966Z",
              "ask": 886.88,
              "avg_ask": 933.13,
              "bid": 854.21,
              "ask_volume": 56,
              "bid_volume": 32
            }
          ]
        }
      }
    }
  }
}
```

## 响应字段

[BUFFMarketFloatLatestResponse](objects.md#buffmarketfloatlatestresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, BUFFMarketFloatItem>`](objects.md#buffmarketfloatitem) | 是 | `market_hash_name` 到逐饰品 BUFF 数据的映射。 |

## 区间数据

| 字段 | 描述 |
| --- | --- |
| `items.<name>.buckets[]` | 该饰品的价格区间：`base`、`float`、`fade` 和 `float_fade` 分桶。 |
| `buckets[].bucket_id`、`bucket_type` | 区间标识，在 latest 与 history 之间保持稳定。 |
| `buckets[].float` | 磨损区间边界。出现在 `float` 和 `float_fade` 区间上。 |
| `buckets[].fade` | 渐变区间边界。出现在 `fade` 和 `float_fade` 区间上。 |
| `buckets[].ask`、`avg_ask`、`bid`、`ask_volume`、`bid_volume` | 该区间内的价格和成交量，附带 `updated_at` 和 `collected_at`。 |
| `items.<name>.variants` | 逐变体的相同结构区间。 |

完整结构：[BUFFMarketFloatItem](objects.md#buffmarketfloatitem)、[BUFFMarketFloatLatestBucket](objects.md#buffmarketfloatlatestbucket)、[BUFFMarketFloatRange](objects.md#buffmarketfloatrange)、[BUFFMarketFloatVariant](objects.md#buffmarketfloatvariant)。

### BUFFMarketFloatItem

单件饰品的 BUFF 市场磨损/渐变数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `buckets` | [BUFFMarketFloatLatestBucket[]](objects.md#buffmarketfloatlatestbucket) | 否 | 基础饰品挂单的最新 BUFF 区间。 |
| `variants` | [`Record<string, BUFFMarketFloatVariant>`](objects.md#buffmarketfloatvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 BUFF 数据。按显示名称作为键（例如 `Phase 1`、`Ruby`、`Tier 1`）。 |

### BUFFMarketFloatLatestBucket

一个由 `bucket_type` 标识的最新 BUFF 磨损或渐变范围区间。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket_id` | `string` | 是 | 稳定的区间标识（例如 `base`、`float:0.15:0.18`、`variant:p2\|float:0.00:0.01`）。 |
| `bucket_type` | `string` | 是 | 允许值: `base`, `float`, `fade`, `float_fade`. 区间分层。 - `base`：对整件饰品或变体的聚合。 - `float`：按磨损区间切分（见 `float`）。 - `fade`：按渐变百分比切分（见 `fade`）。 - `float_fade`：磨损与渐变组合切分。 |
| `float` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `fade` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `updated_at` | `string (date-time)` | 否 | BUFF 上次刷新该区间的时间。 |
| `collected_at` | `string (date-time)` | 否 | cs2.sh 采集此区间的时间。 |
| `ask` | `number` | 否 | 该区间内最低挂单价（USD）。 |
| `avg_ask` | `number` | 否 | 该区间内平均挂单价（USD）。 |
| `bid` | `number` | 否 | BUFF 上的最高求购单价格（USD）。 |
| `ask_volume` | `integer` | 否 | 该区间内在售饰品数量。 |
| `bid_volume` | `integer` | 否 | 针对该区间的活跃求购单数量。 |

### BUFFMarketFloatRange

`float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `min` | `number` | 否 | 下界（含）。 |
| `max` | `number` | 否 | 上界（不含）。 |

### BUFFMarketFloatVariant

单个饰品变体（Doppler 或 Gamma Doppler 相位或 Case Hardened 分层）的 BUFF 最新数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `buckets` | [BUFFMarketFloatLatestBucket[]](objects.md#buffmarketfloatlatestbucket) | 是 | 该变体的最新 BUFF 区间。 |

## 错误

`503 service_unavailable` 表示 BUFF 区间快照尚未就绪。共有错误见[请求错误](using-the-api.md#请求错误)。
