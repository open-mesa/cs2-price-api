# GET /v1/fx/steam

> https://cs2.sh/zh-cn/docs/fx-steam

Steam 在社区市场使用的汇率，覆盖全部 39 种 Steam 货币：当前汇率与自 2026 年 12 月 19 日起的历史。

返回 Steam 在社区市场使用的当前汇率，以 USD 为基准，覆盖全部 39 种 Steam 货币。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。

数据每天约更新 1 次，在 Steam 更换汇率时更新。过去的汇率见 [POST /v1/fx/steam/history](#post-v1fxsteamhistory)。

你在 Steam 端点上设置的[货币](using-the-api.md#货币)按 [GET /v1/fx](fx.md) 的汇率换算，不按这些汇率。

## 请求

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

## 响应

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

## 响应字段

[SteamFXResponse](objects.md#steamfxresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `base` | `string` | 是 | 基准货币（始终为 `USD`）。 |
| `updated_at` | `string (date-time)` | 是 | cs2.sh 首次发现 Steam 使用这些汇率的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 最近一次确认 Steam 仍在使用这些汇率的时间。 |
| `fresh` | `boolean` | 是 | 这些汇率最近一次确认距今超过 45 分钟时为 `false`。端点最长 24 小时内仍会返回它们。 |
| `rates` | `Record<string, number>` | 是 | 每 1 USD 可兑换的各货币数量，以货币代码为键。 |
| `rates_low` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最低汇率，以货币代码为键。 |
| `rates_high` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最高汇率，以货币代码为键。 |
| `exact` | `string[]` | 是 | `rates` 值为 Steam 精确汇率的货币。对于其他货币，`rates` 是介于 `rates_low` 和 `rates_high` 之间的估计值。 |

## 精确汇率与范围

cs2.sh 根据 Steam 显示的价格推算这些汇率。当这些价格只允许一个可能的值时，汇率是精确的。否则 `rates` 取该范围的中间值。

## 按 Steam 的方式换算价格

Steam 先换算挂单不含手续费的价格，再以买家的货币加上手续费：

1. 用不含手续费的 USD 价格乘以该货币的汇率。
2. 把结果向上取整到该货币的价格步长。
3. 按取整后的价格计算 Steam 的 5% 手续费和游戏的 10% 手续费。每项手续费向下取整到 0.01；步长为 1 或更大时，取整到最接近的价格步长。
4. 把两项手续费加到取整后的价格上。

| 价格步长 | 货币 |
| --- | --- |
| 0.01 | 下方未列出的所有货币 |
| 1 | `CLP`、`COP`、`IDR`、`INR`、`JPY`、`KZT`、`TWD`、`UAH`、`UYU` |
| 5 | `CRC` |
| 10 | `KRW` |
| 500 | `VND` |

价格最低时，Steam 会把每项手续费提高到最低额。

换算过去的价格时，请使用当时生效的汇率，见 [POST /v1/fx/steam/history](#post-v1fxsteamhistory)。

## 错误

`400 validation_error` 表示请求包含查询参数。`503 service_unavailable` 表示 Steam 的汇率不可用。共有错误见[请求错误](using-the-api.md#请求错误)。

## POST /v1/fx/steam/history

返回 Steam 随时间使用过的汇率，结构与 GET /v1/fx/steam 相同。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。

历史始于 2026 年 12 月 19 日。

每组汇率从其 `updated_at` 起生效，直到下一组的 `updated_at`。

### 请求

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

### 参数

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `start` | `string` | 否 | 开始日期/时间（YYYY-MM-DD 或 RFC3339）。响应从该时间生效的那组汇率开始。省略时，请求覆盖全部历史。 |
| `end` | `string` | 否 | 结束日期/时间（YYYY-MM-DD 或 RFC3339），包含。默认现在。 |

### 响应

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

### 响应字段

[SteamFXHistoryResponse](objects.md#steamfxhistoryresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `base` | `string` | 是 | 基准货币（始终为 `USD`）。 |
| `start` | `string (date-time)` | 是 | 查询区间的起点。 |
| `end` | `string (date-time)` | 是 | 查询区间的终点。 |
| `count` | `integer` | 是 | `data` 中汇率的组数。 |
| `data` | [SteamFXRates[]](objects.md#steamfxrates) | 是 | 该区间内 Steam 使用过的每组汇率，按时间从早到晚排列。 |

### 各组汇率

| 字段 | 描述 |
| --- | --- |
| `data[]` | 该区间内 Steam 使用过的每组汇率，按时间从早到晚排列。第一组是 `start` 时生效的那一组。 |
| `data[].updated_at`、`collected_at` | cs2.sh 首次发现 Steam 使用这组汇率的时间，以及最近一次确认 Steam 仍在使用它的时间。 |
| `data[].rates`、`rates_low`、`rates_high`、`exact` | 与 [GET /v1/fx/steam](#精确汇率与范围) 相同。 |

- `start` 与 `end` 相同的请求返回当时生效的那一组汇率。
- 区间早于历史起点时，返回 `200` 和空的 `data`。

完整结构：[SteamFXRates](objects.md#steamfxrates)。

### SteamFXRates

一组 Steam 汇率。每组从其 `updated_at` 起生效，直到下一组的 `updated_at`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | 是 | cs2.sh 首次发现 Steam 使用这些汇率的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 最近一次确认 Steam 仍在使用这些汇率的时间。 |
| `rates` | `Record<string, number>` | 是 | 每 1 USD 可兑换的各货币数量，以货币代码为键。 |
| `rates_low` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最低汇率，以货币代码为键。 |
| `rates_high` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最高汇率，以货币代码为键。 |
| `exact` | `string[]` | 是 | `rates` 值为 Steam 精确汇率的货币。对于其他货币，`rates` 是介于 `rates_low` 和 `rates_high` 之间的估计值。 |

### 错误

`400 validation_error` 表示 `start` 或 `end` 无效、`start` 晚于 `end`，或请求体包含未知字段。使用演示密钥时，不带 `start` 的请求返回 `400`，`details.code` 为 [`demo_history_limit`](pricing.md#饰品数量与历史范围)。`503 service_unavailable` 表示 Steam 的汇率不可用。共有错误见[请求错误](using-the-api.md#请求错误)。
