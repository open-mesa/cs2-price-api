# GET /v1/live/capabilities

> https://cs2.sh/docs/live-capabilities

JSON schemas of every live Youpin, CSFloat, and Steam operation: paths, request and response schemas, filters, sort fields, and example requests.

Returns a machine-readable description of every [live](live-overview.md) operation: its path, the JSON schemas of its request and structured response, its filters, sort fields, listing types, and page size, and example requests.

Available on all plans, at [10 requests per second](using-the-api.md#limits).

It lists every operation, whether or not your plan includes it.

It isn't a live request. It doesn't count toward the [live limits](pricing.md#live-limits) or use any of a demo key's requests or live requests.

## Query parameters

| Parameter | Description |
| --- | --- |
| `market` | Returns only this marketplace: `youpin`, `csfloat`, or `steam`. |
| `operation` | Returns only this operation, such as `listings` or `buy_orders`. |

Both are optional and can be combined, as in `?market=youpin&operation=listings`. The full document is ~450 KB before compression.

## Request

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

## Response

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

## Response fields

[LiveCapabilitiesResponse](objects.md#livecapabilitiesresponse) fields:

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contract_version` | `integer` | No | The version of this document's format. |
| `markets` | [LiveCapabilitiesMarket[]](objects.md#livecapabilitiesmarket) | No | One entry per marketplace. |
| `continuation_schema` | `object` | No | The JSON Schema of a next-page body that holds only `cursor`. |
| `response_contract` | `object` | No | Short rules every live response follows. |

## Response data

`contract_version` is currently `1`. Each entry in `markets[]` has the marketplace's `market`, `currency`, and `operations`, keyed by operation name.

Each operation lists:

| Field | Meaning |
| --- | --- |
| `path`, `options_path` | Where to POST the request, and where to POST its [options](live-overview.md#filter-options) request. |
| `request_schema` | JSON Schema for the request body, with one variant per `listing_type` where the operation has listing types. |
| `options_schema` | JSON Schema for the options request body. |
| `response_schema` | JSON Schema for `data` with `raw_response: false`. |
| `required_fields`, `required_any_of` | The fields a request must have. `required_any_of` lists groups where exactly one is needed. |
| `default_listing_type`, `listing_modes` | The operation's listing types and the page size of each. Empty when it has none. |
| `page_size` | Rows per page, or `null` when the operation isn't paged. |
| `common_filters` | The names accepted in `filters`. |
| `sort_fields` | The values accepted in `sort.field`. |
| `market_parameters` | The names accepted in `market_parameters`. |
| `semantics` | The marketplace's `currency`, what `price` means for each listing type, and how several stickers, patches, or charms combine. |
| `examples` | Valid request bodies for `path`. |

## Using the schemas

The schemas are JSON Schema, Draft 2020-12. `request_schema` is the complete truth for field names, types, allowed values, and bounds, and `common_filters`, `sort_fields`, and `market_parameters` summarize it.

A schema can't express three checks, which cs2.sh makes when you send the request:

- whether the item exists;
- whether a minimum is below its maximum;
- whether a phase or sticker belongs to the item you named.

A failed check returns a `400` [live error](live-overview.md#errors-and-retries) with `details.code` and `details.field`. Values from the marketplace's catalog, such as sticker names, collections, and phases, come from the operation's [options path](live-overview.md#filter-options).

## Errors

The request returns `400 validation_error` in three cases:

- an unknown `market` or `operation`, with the valid ones in `details.allowed_values`;
- a repeated parameter;
- a parameter other than `market` and `operation`.

Other errors are the [shared request errors](using-the-api.md#request-errors).
