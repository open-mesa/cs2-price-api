# GET /v1/live/capabilities

> https://cs2.sh/zh-cn/docs/live-capabilities

Youpin、CSFloat 和 Steam 每个实时操作的 JSON schema：路径、请求与响应 schema、筛选条件、排序字段和示例请求。

返回每个[实时](live-overview.md)操作的机器可读说明：它的路径、请求和结构化响应的 JSON schema、筛选条件、排序字段、挂单类型、每页行数，以及示例请求。

所有套餐均可使用，限制为[每秒 10 次请求](using-the-api.md#限制)。

它会列出每一个操作，无论你的套餐是否包含。

它不是实时请求。它不计入[实时限额](pricing.md#实时限额)，也不占用演示密钥的请求次数或实时请求次数。

## 查询参数

| 参数 | 说明 |
| --- | --- |
| `market` | 只返回这个市场：`youpin`、`csfloat` 或 `steam`。 |
| `operation` | 只返回这个操作，例如 `listings` 或 `buy_orders`。 |

两者都是可选的，并且可以组合使用，例如 `?market=youpin&operation=listings`。完整文档在压缩前约为 450 KB。

## 请求

`GET https://api.cs2.sh/v1/live/capabilities`

**curl**

```bash
curl https://api.cs2.sh/v1/live/capabilities \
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
    "https://api.cs2.sh/v1/live/capabilities",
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

const response = await fetch("https://api.cs2.sh/v1/live/capabilities", { headers });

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
    req, _ := http.NewRequest("GET", "https://api.cs2.sh/v1/live/capabilities", nil)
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

resp <- request("https://api.cs2.sh/v1/live/capabilities") |>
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
  "contract_version": 0,
  "markets": [
    {
      "market": "string",
      "currency": "string",
      "operations": null
    }
  ],
  "continuation_schema": null,
  "response_contract": null
}
```

## 响应字段

[LiveCapabilitiesResponse](objects.md#livecapabilitiesresponse) 字段:

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `contract_version` | `integer` | 否 | 此文档格式的版本。 |
| `markets` | [LiveCapabilitiesMarket[]](objects.md#livecapabilitiesmarket) | 否 | 每个市场一项。 |
| `continuation_schema` | `object` | 否 | 仅含 `cursor` 的下一页请求体的 JSON Schema。 |
| `response_contract` | `object` | 否 | 所有实时响应遵循的简要规则。 |

## 响应数据

`contract_version` 目前为 `1`。`markets[]` 中的每个条目包含该市场的 `market`、`currency` 和 `operations`，后者以操作名称为键。

每个操作列出：

| 字段 | 含义 |
| --- | --- |
| `path`、`options_path` | 向哪里 POST 请求，以及向哪里 POST 它的[可选值](live-overview.md#筛选可选值)请求。 |
| `request_schema` | 请求体的 JSON Schema。操作有挂单类型时，每个 `listing_type` 对应一个变体。 |
| `options_schema` | 可选值请求体的 JSON Schema。 |
| `response_schema` | `raw_response: false` 时 `data` 的 JSON Schema。 |
| `required_fields`、`required_any_of` | 请求必须包含的字段。`required_any_of` 列出若干组字段，每组中需要恰好一个。 |
| `default_listing_type`、`listing_modes` | 操作的挂单类型以及每种类型的每页行数。没有挂单类型时为空。 |
| `page_size` | 每页行数，操作不分页时为 `null`。 |
| `common_filters` | `filters` 中可接受的名称。 |
| `sort_fields` | `sort.field` 可接受的值。 |
| `market_parameters` | `market_parameters` 中可接受的名称。 |
| `semantics` | 市场的 `currency`、每种挂单类型下 `price` 的含义，以及多个印花、布章或挂件如何组合。 |
| `examples` | 可用于 `path` 的有效请求体。 |

## 使用这些 schema

这些 schema 是 JSON Schema，Draft 2020-12。`request_schema` 是字段名称、类型、允许值和取值范围的完整依据，`common_filters`、`sort_fields` 和 `market_parameters` 是对它的概括。

有三项检查是 schema 无法表达的，cs2.sh 会在你发送请求时进行：

- 饰品是否存在；
- 最小值是否低于对应的最大值；
- 相位或印花是否属于你指定的饰品。

检查未通过时返回 `400` [实时错误](live-overview.md#错误与重试)，并带有 `details.code` 和 `details.field`。来自市场目录的值，例如印花名称、收藏品系列和相位，由该操作的[可选值路径](live-overview.md#筛选可选值)提供。

## 错误

请求在三种情况下返回 `400 validation_error`：

- 未知的 `market` 或 `operation`，有效值列在 `details.allowed_values` 中；
- 重复的参数；
- `market` 和 `operation` 之外的参数。

其他错误见[通用请求错误](using-the-api.md#请求错误)。
