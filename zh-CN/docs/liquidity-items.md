# GET /v1/liquidity/items

> https://cs2.sh/zh-cn/docs/liquidity-items

每件 CS2 饰品的流动性分档（从几乎没有成交到成交量很高）和预估售出时间，每天重新计算。

返回每件饰品最新的流动性分档和预估售出时间。

Scale 套餐和[演示密钥](pricing.md#演示密钥)可用，限制为[每秒 10 次请求](using-the-api.md#限制)。每次请求返回所有饰品。

数据每日更新。支持 Doppler、Gamma Doppler 和 Case Hardened 变体。

## 流动性分档

每个分档对应饰品每 30 天[预估成交量](#预估成交量)的一个固定区间。

| 分档 | 每 30 天预估成交量 |
| --- | --- |
| `extremely_illiquid` | 低于 2 |
| `very_illiquid` | 2 及以上 |
| `illiquid` | 8 及以上 |
| `moderate` | 25 及以上 |
| `liquid` | 75 及以上 |
| `very_liquid` | 250 及以上 |
| `extremely_liquid` | 1,000 及以上 |
| `unknown` | 没有可用于估算的成交和挂单 |

## 变体

支持的 Doppler、Gamma Doppler 和 Case Hardened 变体会返回在基础饰品的 `variants` 下。变体映射以显示名称作为键，例如 `Phase 1`、`Ruby` 或 `Tier 1`。在变体对象中，`market_hash_name` 是基础饰品名称，`name` 是完整变体名称，`version` 是稳定代码。

## 请求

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

## 响应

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

## 响应字段

[ItemLiquidityGetResponse](objects.md#itemliquiditygetresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 快照计算时间。 |
| `run_date` | `string (date)` | 是 | 每日计算对应的 UTC 日期。 |
| `items` | [`Record<string, ItemLiquidityItem>`](objects.md#itemliquidityitem) | 是 | `market_hash_name` 到饰品流动性数据的映射。 |

## 饰品数据

| 字段 | 描述 |
| --- | --- |
| `items.<name>.liquidity` | 流动性分档，从 `extremely_illiquid` 到 `extremely_liquid`。 |
| `items.<name>.estimated_sale_time` | 估计售出时间范围，假设挂单定价具有竞争力。 |
| `items.<name>.variants` | 饰品的变体，每个变体有自己的分档和预估售出时间。 |

- 返回的饰品上都存在 `market_hash_name`、`liquidity` 和 `estimated_sale_time`。
- `variants` 仅在饰品具有变体流动性数据时出现。

完整结构：[ItemLiquidityItem](objects.md#itemliquidityitem)。

### ItemLiquidityItem

单个饰品的流动性分档和预计售出时间。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `liquidity` | `string` | 否 | 允许值: `unknown`, `extremely_illiquid`, `very_illiquid`, `illiquid`, `moderate`, `liquid`, `very_liquid`, `extremely_liquid`. 饰品流动性分档，每日重新计算。 |
| `estimated_sale_time` | `string` | 否 | 允许值: `under 1 hour`, `1 - 2 hours`, `2 - 6 hours`, `6 - 12 hours`, `12 - 24 hours`, `1 - 2 days`, `2 - 3 days`, `3 - 4 days`, `4 - 5 days`, `5 - 7 days`, `7 - 10 days`, `10 - 14 days`, `2 - 3 weeks`, `3 - 4 weeks`, `1 - 1.5 months`, `1.5 - 2 months`, `2+ months`, `unknown`. 竞争性定价挂单售出的第 80 百分位预计等待时间。 |
| `variants` | [`Record<string, ItemLiquidityVariant>`](objects.md#itemliquidityvariant) | 否 | 按显示名称作为键的逐变体饰品流动性。 |

## 预估成交量

cs2.sh 把饰品在三个序列中的成交数量相加：[POST /v1/archive/history](archive-history.md) 的 `aggregate.hourly_volume`、[POST /v1/archive/steam](archive-steam.md) 的 `volume` 和 [POST /v1/archive/csfloat](archive-csfloat.md) 的 `volume`。它把四个窗口内的成交数量分别换算为每 30 天的成交速度，再取加权平均。

| 窗口 | 权重 |
| --- | --- |
| 14 天 | 25% |
| 30 天 | 40% |
| 60 天 | 20% |
| 90 天 | 15% |

CSFloat 的窗口截至 `run_date`。`hourly_volume` 和 Steam 的窗口截至 `run_date` 之前 7 天。

有两条规则会降低分档：

- 饰品在 90 天内有成交的天数少于 3 天时，最高为 `illiquid`。同一天的 `hourly_volume` 成交和 Steam 成交合计为一天，CSFloat 成交另计一天。
- 价格不稳定的饰品降低一档。每日价格相对其 7 天滚动中位数的标准差超过 90 天均价的 30% 时，价格视为不稳定。低于 1 美元的饰品和预估成交量达到 1,000 及以上的饰品不受此规则影响。

## 变体的估算

变体的成交只来自 CSFloat，因此它的成交速度是对其 CSFloat 成交取同样的加权平均。cs2.sh 把这个速度乘以基础饰品 90 天内全部成交与 CSFloat 成交的比值，结果不超过基础饰品的预估成交量。变体达到分档所需成交量的 95% 即进入该分档。价格规则不适用于变体。

## 按 CSFloat 成交或挂单确定的分档

以下情况的分档只按 CSFloat 成交速度确定，不使用上述两条规则：

- 饰品有 CSFloat 成交，但没有 `hourly_volume` 成交和 Steam 成交。
- 变体的基础饰品没有 `hourly_volume` 成交和 Steam 成交，或 90 天内的 CSFloat 成交少于 30 笔。

饰品或变体在 90 天内没有成交时，分档按它当前在 Youpin、BUFF、CSFloat、Steam、Skinport 和 C5Game 上的挂单数量确定，`estimated_sale_time` 为 `unknown`。

| 分档 | 每 30 天 CSFloat 成交量 | 当前挂单数量 |
| --- | --- | --- |
| `extremely_illiquid` | 低于 0.5 | 低于 15 |
| `very_illiquid` | 0.5 及以上 | 15 及以上 |
| `illiquid` | 1.8 及以上 | 35 及以上 |
| `moderate` | 4 及以上 | 75 及以上 |
| `liquid` | 11 及以上 | 150 及以上 |
| `very_liquid` | 29 及以上 | 350 及以上 |
| `extremely_liquid` | 107 及以上 | 不分配 |

饰品在 Youpin、BUFF 和 CSFloat 中至少两个市场有挂单，且这些市场的最低卖价相差不到 15% 时，按挂单确定的分档提高一档，最高为 `very_liquid`。

## 预估售出时间

`estimated_sale_time` 是定价有竞争力的挂单在 10 次中有 8 次能售出的时间。cs2.sh 用 1.61 除以每日预估成交量来计算，并返回该时间所在的范围，从 `under 1 hour` 到 `2+ months`。降低分档的两条规则不影响它。

## 错误

`503 service_unavailable` 表示当前流动性快照尚未就绪。共有错误见[请求错误](using-the-api.md#请求错误)。
