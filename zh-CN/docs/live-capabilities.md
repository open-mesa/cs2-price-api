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
  "continuation_schema": {
    "$schema": "https://json-schema.org/draft/2020-12/schema",
    "additionalProperties": false,
    "description": "Continue a data or options page: send only next_cursor to the path that returned it.",
    "properties": {
      "cursor": {
        "description": "Opaque signed next_cursor. Send alone; expires 15 minutes after the original query.",
        "maxLength": 24576,
        "minLength": 1,
        "type": "string"
      }
    },
    "required": [
      "cursor"
    ],
    "type": "object"
  },
  "contract_version": 1,
  "markets": [
    {
      "currency": "USD",
      "market": "steam",
      "operations": {
        "buy_orders": {
          "common_filters": [],
          "default_listing_type": null,
          "examples": [
            {
              "market_hash_name": "AK-47 | Redline (Field-Tested)"
            }
          ],
          "listing_modes": {},
          "market_parameters": [
            "appid"
          ],
          "options_path": "/v1/live/steam/buy_orders/options",
          "options_schema": {
            "$defs": {
              "market_parameters": {
                "anyOf": [
                  {
                    "additionalProperties": false,
                    "properties": {
                      "appid": {
                        "anyOf": [
                          {
                            "const": 730
                          },
                          {
                            "maxLength": 128,
                            "pattern": "^(?:[+]?0*730(?:\\.0+)?)(?:[eE][+-]?0+)?$",
                            "type": "string"
                          }
                        ],
                        "x-numeric-type": "integer"
                      }
                    },
                    "type": "object"
                  }
                ]
              }
            },
            "$schema": "https://json-schema.org/draft/2020-12/schema",
            "additionalProperties": false,
            "description": "Catalog choices for one request field. Other fields are optional partial context; continue a page by sending only its cursor to the same path.",
            "properties": {
              "contains": {
                "description": "Case-insensitive text that narrows the returned choices.",
                "maxLength": 256,
                "type": "string"
              },
              "field": {
                "description": "Request field path whose choices to list, such as filters.weapon or sort.",
                "maxLength": 256,
                "minLength": 1,
                "type": "string"
              },
              "filters": {
                "additionalProperties": false,
                "properties": {},
                "type": "object"
              },
              "market_hash_name": {
                "description": "Exact item name. Buy orders require an exact name.",
                "maxLength": 256,
                "minLength": 1,
                "not": {
                  "pattern": "^([0-9]+|G[0-9A-F]{8,})$",
                  "type": "string"
                },
                "type": "string"
              },
              "market_parameters": {
                "$ref": "#/$defs/market_parameters"
              }
            },
            "required": [
              "field"
            ],
            "type": "object"
          },
          "page_size": null,
          "path": "/v1/live/steam/buy_orders",
          "request_schema": {
            "$defs": {
              "market_parameters": {
                "anyOf": [
                  {
                    "additionalProperties": false,
                    "properties": {
                      "appid": {
                        "anyOf": [
                          {
                            "const": 730
                          },
                          {
                            "maxLength": 128,
                            "pattern": "^(?:[+]?0*730(?:\\.0+)?)(?:[eE][+-]?0+)?$",
                            "type": "string"
                          }
                        ],
                        "x-numeric-type": "integer"
                      }
                    },
                    "type": "object"
                  }
                ],
                "type": "object"
              }
            },
            "$schema": "https://json-schema.org/draft/2020-12/schema",
            "additionalProperties": false,
            "description": "One market, one query. Common/native overlaps, item applicability and catalog-dependent choices are validated before dispatch. Numeric controls accept JSON numbers or numeric strings; bounds and allowed values apply after parsing, and integer controls require whole values.",
            "not": {
              "required": [
                "search"
              ]
            },
            "properties": {
              "filters": {
                "additionalProperties": false,
                "properties": {},
                "type": "object"
              },
              "market_hash_name": {
                "description": "Exact item name. Buy orders require an exact name.",
                "maxLength": 256,
                "minLength": 1,
                "not": {
                  "pattern": "^([0-9]+|G[0-9A-F]{8,})$",
                  "type": "string"
                },
                "type": "string"
              },
              "market_parameters": {
                "$ref": "#/$defs/market_parameters"
              },
              "raw_response": {
                "default": true,
                "description": "true (default) returns the unmodified marketplace JSON in data. false returns the cs2.sh structured form: one row model per operation across marketplaces, native currency, major units.",
                "type": "boolean"
              }
            },
            "required": [
              "market_hash_name"
            ],
            "type": "object"
          },
          "required_any_of": [],
          "required_fields": [
            "market_hash_name"
          ],
          "response_schema": {
            "$defs": {
              "price_level": {
                "additionalProperties": false,
                "properties": {
                  "price": {
                    "type": [
                      "number",
                      "null"
                    ]
                  },
                  "quantity": {
                    "type": [
                      "integer",
                      "null"
                    ]
                  }
                },
                "required": [
                  "price",
                  "quantity"
                ],
                "type": "object"
              },
              "warning": {
                "additionalProperties": false,
                "properties": {
                  "code": {
                    "enum": [
                      "unparsed_value",
                      "unknown_currency",
                      "unknown_variant",
                      "unmapped_condition",
                      "unmapped_row"
                    ]
                  },
                  "field": {
                    "type": [
                      "string",
                      "null"
                    ]
                  },
                  "index": {
                    "description": "Row index, or null for the response",
                    "type": [
                      "integer",
                      "null"
                    ]
                  }
                },
                "required": [
                  "index",
                  "field",
                  "code"
                ],
                "type": "object"
              }
            },
            "$schema": "https://json-schema.org/draft/2020-12/schema",
            "additionalProperties": false,
            "properties": {
              "buy_levels": {
                "items": {
                  "$ref": "#/$defs/price_level"
                },
                "type": "array"
              },
              "buy_order_quantity": {
                "description": "Units requested across all buy orders",
                "type": [
                  "integer",
                  "null"
                ]
              },
              "currency": {
                "type": [
                  "string",
                  "null"
                ]
              },
              "highest_buy_order": {
                "type": [
                  "number",
                  "null"
                ]
              },
              "lowest_sell_order": {
                "type": [
                  "number",
                  "null"
                ]
              },
              "sell_levels": {
                "items": {
                  "$ref": "#/$defs/price_level"
                },
                "type": "array"
              },
              "sell_order_quantity": {
                "description": "Units listed for sale",
                "type": [
                  "integer",
                  "null"
                ]
              },
              "warnings": {
                "items": {
                  "$ref": "#/$defs/warning"
                },
                "type": "array"
              }
            },
            "required": [
              "currency",
              "highest_buy_order",
              "lowest_sell_order",
              "buy_order_quantity",
              "sell_order_quantity",
              "buy_levels",
              "sell_levels",
              "warnings"
            ],
            "type": "object"
          },
          "semantics": {
            "accessory_matching": {},
            "buy_order_matching": {
              "predicate_semantics": "Exact-item order book; no condition predicates.",
              "quantity_semantics": "level",
              "representation": "price_levels"
            },
            "currency": "USD",
            "price_basis": {}
          },
          "sort_fields": []
        },
        "...": "..."
      }
    },
    "..."
  ],
  "response_contract": {
    "data": "With raw_response true (default), unmodified decoded marketplace JSON, including the marketplace envelope. With raw_response false, the structured object described by response_schema. Operations whose request_schema has no raw_response always return that structured object.",
    "discovery": "POST an operation's options_path with a required field (a request field path such as filters.weapon) and optional contains to narrow choice labels, plus any partial request context (options_schema). Each choice's query is a ready-to-send {path, body}: POST body to path. Partial queries may still need required inputs. Sticker choice queries add to existing entries using the marketplace's matching operator. Fields without a catalog return 400 with details code free_input_field, field \"field\" and the field's constraints. completeness describes catalogs only; page totals count suggestions, not all accepted values. Catalog timestamps live only in metadata. Choices are validated before pagination.",
    "errors": "Request, transport and marketplace failures use non-2xx HTTP status codes. Errors contain error (string), message, request_id, and optional details (code, field and constraints). required_values identifies incompatible values in present fields. live_rate_limit and live_concurrency_limit have distinct Retry-After guidance. Successful raw data remains the upstream payload.",
    "pagination": "API page metadata sits outside data. Continue by sending only its next_cursor, as {cursor} (continuation_schema), to the path that issued it. cursor_expires_at is the fixed UTC expiry of the continuation chain, or null without a next cursor. Metadata changes can require restarting before that expiry. Steam listings use page_size 20 for exact names and G-IDs, and 30 for description queries without market_hash_name or item_id; each response reports its actual page_size.",
    "raw_response": "false selects structured rows: prices in major units of the row's native currency (no conversion), RFC 3339 UTC timestamps, string IDs, English names and canonical variants. Unknown values are null; warnings report values that could not be mapped. A cursor continues in the format of its first page. Row follow-up queries are ready-to-send {path, body} requests.",
    "runtime_validation": [
      "Exact identity and variant compatibility",
      "Metadata-dependent choices, buckets and item applicability",
      "Range ordering and common/native overlaps"
    ],
    "warnings": "An optional list beside data of {code, field, message} notes about the request. unknown_item: market_hash_name is not in the item schema; the marketplace was still asked."
  }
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
