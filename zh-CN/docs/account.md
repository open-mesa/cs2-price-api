# GET /v1/account

> https://cs2.sh/zh-cn/docs/account

你的 cs2.sh API 密钥的套餐、请求限制和实时限额及各自的剩余额度，以及每个端点和该密钥能否调用。

返回你的 API 密钥的套餐、请求限制、每项[实时限额](pricing.md#实时限额)及其剩余额度，以及每个 `/v1` 端点和该密钥能否调用。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。它不计入实时限额，也不占用演示密钥的请求次数或实时请求次数。

## 请求

`GET https://api.cs2.sh/v1/account`

**curl**

```bash
curl https://api.cs2.sh/v1/account \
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
    "https://api.cs2.sh/v1/account",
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

const response = await fetch("https://api.cs2.sh/v1/account", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/account", nil)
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

resp <- request("https://api.cs2.sh/v1/account") |>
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
  "plan": "developer",
  "key": {
    "type": "paid",
    "expires_at": null
  },
  "limits": {
    "requests_per_second": 10,
    "live_requests_per_minute": {
      "youpin/listings": 6,
      "csfloat/listings": 6,
      "steam/listings": 40
    }
  },
  "live": {
    "youpin/listings": {
      "remaining": 6,
      "resets_at": "2026-11-30T05:43:35Z"
    },
    "csfloat/listings": {
      "remaining": 5,
      "resets_at": "2026-11-30T05:43:45Z"
    },
    "steam/listings": {
      "remaining": 40,
      "resets_at": "2026-11-30T05:43:35Z"
    }
  },
  "endpoints": [
    {
      "method": "GET",
      "path": "/v1/account",
      "available": true
    },
    {
      "method": "POST",
      "path": "/v1/prices/latest",
      "available": true
    },
    {
      "method": "POST",
      "path": "/v1/live/csfloat/listings",
      "available": true
    },
    {
      "method": "POST",
      "path": "/v1/sales/csfloat",
      "available": false,
      "plan": "scale"
    }
  ]
}
```

## 响应字段

[AccountResponse](objects.md#accountresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `plan` | `string` | 是 | 允许值: `DEMO`, `developer`, `scale`, `enterprise`, `custom`. 密钥的套餐。演示密钥的套餐为 `DEMO`。 |
| `key` | `object` | 是 | 发起请求的 API 密钥。 |
| `limits` | `object` | 是 | 账户的请求限额。 |
| `live` | `Record<string, object>` | 否 | 每个实时限额当前的剩余次数，键与 `limits.live_requests_per_minute` 相同。演示密钥没有此字段。 |
| `demo` | `object` | 否 | 演示密钥在实时端点以外所有端点上的请求次数和限制。仅演示密钥有此字段。 |
| `live_demo` | `object` | 否 | 演示密钥的实时请求。仅演示密钥有此字段。 |
| `endpoints` | `object[]` | 是 | 每个 `/v1` 端点，每个实时操作各列为一个路径。 |

示例响应经过缩减，只保留了三个实时操作和四个端点。真实的响应会列出每项实时限额和每个端点。

## 响应数据

| 字段 | 含义 |
| --- | --- |
| `key.type` | 免费的 24 小时演示密钥为 `demo`，否则为 `paid`。 |
| `key.expires_at` | 演示密钥的过期时间。付费密钥为 `null`。 |
| `limits.requests_per_second` | 每秒请求数，由你账户下的所有密钥共享。实时请求不计入其中。 |
| `limits.live_requests_per_minute` | 每个实时操作的每分钟限额，键为 `<market>/<operation>`，例如 `csfloat/listings`。`<market>/options` 是该市场各个 `/options` 路径共享的那一项限额。演示密钥没有此字段。 |
| `live.<key>.remaining` | 你现在可以发送的请求数。 |
| `live.<key>.resets_at` | 限额恢复到满额的时间。限额是持续恢复的。 |
| `demo.limit` | [演示密钥](pricing.md#演示密钥)在实时端点以外所有端点上总共可用的请求次数。 |
| `demo.remaining` | 演示密钥剩余的请求次数。在 cs2.sh 无法读取的少数情况下没有此字段。 |
| `demo.max_items_per_request` | 演示密钥在一个 `items` 列表中最多可以发送的饰品数。 |
| `demo.history_days` | 演示密钥可以读取的历史天数。 |
| `demo.earliest_start` | 演示密钥今天可以发送的最早 `start`，格式为 `YYYY-MM-DD`。 |
| `live_demo.limit` | 演示密钥总共拥有的实时请求次数。 |
| `live_demo.remaining` | 演示密钥剩余的实时请求次数。 |
| `live_demo.requests_per_minute` | 演示密钥每分钟可以发送的实时请求数。 |
| `endpoints[].method`、`endpoints[].path` | 端点的 HTTP 方法和路径。每个实时操作各为一个路径。 |
| `endpoints[].available` | 密钥的套餐是否包含该端点。演示密钥的所有端点都显示为可用，即使请求次数或实时请求次数已经用完。 |
| `endpoints[].plan` | 包含该端点的最低套餐。仅在 `available` 为 `false` 时出现。 |

## 错误

请求带有查询字符串时返回 `400 validation_error`，`details.code` 为 `unexpected_query_parameters`；带有请求体时，`details.code` 为 `unexpected_body`。

其他错误见[通用请求错误](using-the-api.md#请求错误)。
