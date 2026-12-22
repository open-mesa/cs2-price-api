# Using the API

> https://cs2.sh/docs/using-the-api

How every cs2.sh endpoint works: API key authentication, market_hash_name item naming, Doppler and Case Hardened variants, currency, paging, errors, and limits.

This page covers the conventions shared across cs2.sh API endpoints, including authentication, request types, items, variants, response objects, timestamps, missing data, partial success, currency, paging, errors, and limits.

- For a guided first request, start with the [Quickstart](quickstart.md).
- For marketplace fields, refresh rates, and historical coverage, see [Data Coverage](data-coverage.md).
- Individual endpoint pages document their exact parameters and response fields.

## Authentication

The public API base URL is `https://api.cs2.sh`.

All `/v1` endpoints require a Bearer API key. Send `Accept-Encoding: gzip` with every request, and `Content-Type: application/json` with every POST:

| Header | Value | Send with |
| --- | --- | --- |
| `Authorization` | `Bearer YOUR_API_KEY` | All `/v1` endpoints |
| `Accept-Encoding` | `gzip` | All endpoints |
| `Content-Type` | `application/json` | POST endpoints |

With `Accept-Encoding: gzip`, responses are gzip-compressed, which cuts the full `GET /v1/prices/latest` snapshot from about 66 MB to about 5 MB. Some error responses are compressed too. Most HTTP clients decompress both automatically.

Rotating your API key from the dashboard generates a new key and invalidates the old one within ~10 seconds. Until then, the old key still works and the new key returns `401`.

A free [demo key](pricing.md#demo-key) authenticates the same way. It expires after 24 hours and has its own limits on requests, items, and history.

## GET and POST requests

cs2.sh uses two main request patterns:

- GET snapshot: fetch the complete current dataset for an endpoint.
- POST query: request data for up to 100 specific items, with endpoint-specific parameters such as dates, sources, or intervals.

For example, this fetches the complete current price snapshot:

```http
GET /v1/prices/latest
```

This fetches current prices for two specific items:

```http
POST /v1/prices/latest
Content-Type: application/json

{
  "items": [
    "USP-S | Printstream (Factory New)",
    "AK-47 | Redline (Field-Tested)"
  ]
}
```

GET snapshots can be large, but are useful since you can save a single response and perform future lookups locally. POST requests are better when you need a bounded response for a known set of items. These are also used for history endpoints to limit response size.

[Live](live-overview.md) and [individual sales](individual-sales.md) requests are POST requests too. Each reads one item, listing, seller, or search on one marketplace and returns [pages](#paging):

```http
POST /v1/live/csfloat/listings
Content-Type: application/json

{
  "market_hash_name": "AK-47 | Redline (Field-Tested)"
}
```

## Items

POST endpoints identify items using `market_hash_name`:

```json
{
  "items": [
    "USP-S | Printstream (Factory New)"
  ]
}
```

[GET /v1/schema](schema.md) returns every supported item by the same `market_hash_name` accepted by all endpoints. It also contains item metadata, marketplace ids, images, wears, float ranges, and variants.

POST endpoints with an `items` list accept up to 100 items in one request, or 10 on a [demo key](pricing.md#items-and-history). Live and individual sales requests take one `market_hash_name`.

## Variants

Items with supported Doppler, Gamma Doppler, or Case Hardened variants can include a `variants` object.

```json
{
  "market_hash_name": "★ Karambit | Doppler (Factory New)",
  "buff": {
    "ask": 918.65,
    "bid": 863.2
  },
  "variants": {
    "Ruby": {
      "market_hash_name": "★ Karambit | Doppler (Factory New)",
      "name": "★ Karambit | Doppler (Factory New) | Ruby",
      "display_name": "Ruby",
      "version": "ruby",
      "buff": {
        "ask": 5977.67,
        "bid": 5170.22
      },
      "csfloat": {
        "ask": 5976.91,
        "bid": 5150
      }
    }
  }
}
```

On a variant object:

| Field | Meaning |
| --- | --- |
| `market_hash_name` | The base item's market hash name. |
| `name` | The full cs2.sh variant name. |
| `display_name` | Human-readable variant label. |
| `version` | Stable variant code. |

Live and individual sales requests take a variant's full name as `market_hash_name`, such as `★ Karambit | Doppler (Factory New) | Ruby`. Supported variants differ by marketplace.

### Version codes

Supported `version` codes for variant items:

| Version code | Variant family | Display label |
| --- | --- | --- |
| `p1` | Doppler / Gamma Doppler | Phase 1 |
| `p2` | Doppler / Gamma Doppler | Phase 2 |
| `p3` | Doppler / Gamma Doppler | Phase 3 |
| `p4` | Doppler / Gamma Doppler | Phase 4 |
| `ruby` | Doppler | Ruby |
| `sapphire` | Doppler | Sapphire |
| `blackpearl` | Doppler | Black Pearl |
| `emerald` | Gamma Doppler | Emerald |
| `t1` | Case Hardened | Tier 1 |
| `t2` | Case Hardened | Tier 2 |
| `t3` | Case Hardened | Tier 3 |
| `t4` | Case Hardened | Tier 4 |
| `singleblue` | Case Hardened | Blue Gem |

Variant availability depends on the marketplace and endpoint. See [Data Coverage](data-coverage.md) for variant support and [GET /v1/schema](schema.md) for the variants attached to each item.

## Responses

Most item endpoints return an `items` object keyed by `market_hash_name`.

```json
{
  "response_time": "2026-07-26T18:54:04.041Z",
  "currency": "USD",
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)",
      "buff": {
        "updated_at": "2026-07-26T18:50:53Z",
        "collected_at": "2026-07-26T18:53:10.67Z",
        "ask": 109.72,
        "ask_volume": 463,
        "bid": 106.17,
        "bid_volume": 41
      }
    }
  }
}
```

Common top-level fields include:

| Field | Meaning |
| --- | --- |
| `response_time` | When the API generated the response. On `/latest` endpoints, it's when cs2.sh built the snapshot the response comes from. |
| `currency` | Currency of every price in the response. `USD` unless another [currency](#currency) is requested. |
| `items` | Map of item names to the returned data. |
| `errors` | Per-item failures returned alongside successful items on POST endpoints. |

Current-price items contain one object per marketplace. Historical endpoints use the same `items` map, with time-series data nested inside each item.

[Live](objects.md#liveresponse) and [individual sales](objects.md#salesresponse) responses have no `items` map, and have a [`page`](#paging) object when there can be more results.

See [API Objects](objects.md) for the complete response schemas.

## Timestamps

Current marketplace price objects can include three different timestamps:

| Field | Meaning |
| --- | --- |
| `response_time` | When cs2.sh built the price snapshot the response comes from. |
| `updated_at` | When the marketplace last updated the price. |
| `collected_at` | When cs2.sh collected it. |

`response_time` does not indicate when an individual marketplace price was collected. The timestamps inside that marketplace's object come from the newer of its `ask` and `bid`, so the other one can be older.

Refresh rates are approximate and differ by marketplace. See [Data Coverage](data-coverage.md) for the expected refresh rate of each endpoint and source.

## Historical response buckets

`prices/history` and `market/buff/history` return fixed, UTC-aligned OHLC buckets. Each marketplace object inside a bucket includes the following observation fields:

| Field | Meaning |
| --- | --- |
| `bucket` | Start of the UTC-aligned interval. |
| `open_time` | Time of the first observation inside the bucket. |
| `close_time` | Time of the last observation inside the bucket. |
| `sample_count` | Number of underlying observations represented by the bucket. |

`ask_volume` and `bid_volume` are the last observed values inside the bucket.

Not every historical endpoint returns OHLC. `market/csfloat/history` and `market/steam/history` return sampled orderbook history, and each `/v1/archive/` endpoint's page describes its own buckets. [OHLC buckets](prices-overview.md#ohlc-buckets) explains how they're built.

## Missing data

A missing price is not a price of zero.

On current-price base items, marketplace objects can be present with unavailable fields set to `null`:

```json
{
  "skinport": {
    "updated_at": null,
    "collected_at": null,
    "ask": null,
    "ask_volume": null
  }
}
```

Variant and historical response objects can be sparse. A marketplace object may be absent when that marketplace has no data for the variant or interval.

Some historical endpoints omit a valid item when no data exists inside the requested range. The relevant endpoint page documents its exact empty-data behavior.

## Partial success

POST endpoints validate requested items independently. A request can return successful items and per-item errors in the same `200` response.

```json
{
  "items": {
    "USP-S | Printstream (Factory New)": {
      "market_hash_name": "USP-S | Printstream (Factory New)"
    }
  },
  "errors": [
    {
      "item": "Invalid Item Name",
      "code": "unknown_item",
      "message": "item not found in item schema"
    }
  ]
}
```

An entry in `errors` applies only to that requested item. It does not invalidate the items returned successfully.

### Item error codes

| Code | Meaning |
| --- | --- |
| `unknown_item` | The requested name does not match a known item. |
| `invalid_format` | The submitted item value is not valid. |
| `not_in_cache` | The item is valid but unavailable in the relevant current dataset. |
| `not_in_archive` | The item is valid but has no data on the requested `/v1/archive/` endpoint. |
| `unsupported_source` | The item has no identity on the requested marketplace. |
| `unsupported_variant` | The requested variant is not supported by that dataset. |

The relevant endpoint page documents which item-error codes it can return. See [ItemError](objects.md#itemerror) for the complete object.

Item errors are different from request-level errors. Live and individual sales requests have no `items` list and no partial success. Each one succeeds or returns a [request error](#request-errors).

## Currency

Prices are USD by default. To return them in another currency, set `currency` in the POST request body:

```json
{
  "items": [
    "USP-S | Printstream (Factory New)"
  ],
  "currency": "CNY"
}
```

GET latest endpoints take the same value as a query parameter:

```http
GET /v1/prices/latest?currency=CNY
```

Supported currencies are `USD`, `EUR`, `GBP`, `CNY`, `JPY`, `CAD`, `AUD`, `CHF`, `NZD`, and `SGD`. Every price in the response is converted, and the response `currency` field shows the currency used. Converted prices can have up to six decimal places.

| Data | Rate used |
| --- | --- |
| Latest prices | The current rate, as returned by [GET /v1/fx](fx.md). |
| Historical prices | The rate for each observation's UTC day. |

Youpin, BUFF, and C5Game prices are converted from the marketplace's own CNY price, so `CNY` returns that price unchanged. The exception is `prices/history`, which always converts from USD.

Steam prices are converted at these rates too. Steam itself converts at its own rates, which are on [GET /v1/fx/steam](fx-steam.md).

`400 validation_error` means the currency is not supported, or no rate is available for a requested historical date. `503 service_unavailable` means exchange rates are temporarily unavailable.

Individual sales take the same `currency` body field. Live requests have no `currency` option and return prices in the [marketplace's own currency](live-overview.md#currency).

## Paging

Live and individual sales responses are paginated, with a fixed page size per operation that the request can't change. Every paged response has a `page` object:

| Field | Meaning |
| --- | --- |
| `page_size` | The operation's fixed page size. A page can hold fewer rows. |
| `has_next` | Whether another page exists. |
| `next_cursor` | The cursor for the next page, or `null` on the last page. |
| `cursor_expires_at` | When the cursor stops working, or `null` on the last page. |
| `total_count` | The total number of results when it's known, otherwise `null`. |
| `total_exact` | Whether `total_count` is exact. If it's `false`, follow `has_next` instead of `total_count`. |

To get the next page, send `next_cursor` back as `cursor` to the same path, as the only field in the body:

```json
{
  "cursor": "<page.next_cursor>"
}
```

The cursor carries the whole original request, including the item, filters, sorting, and currency. Request pages until `next_cursor` is `null`.

Cursor lifetime depends on the endpoint:

| Endpoints | Cursor lifetime |
| --- | --- |
| Live | 15 minutes from the first request |
| Individual sales | 24 hours from the first request |

Every page of a request reports the same `cursor_expires_at`, because more pages don't extend it. An expired cursor returns `400` with `details.code` set to `cursor_expired`, and a live cursor can occasionally expire before `cursor_expires_at`. A cursor sent to a different path returns `cursor_mismatch`, and one sent with other fields returns `conflicting_fields`.

In each case, send the original request again, so keep its body until you have the last page. Page sizes and the live operations without paging are on the [live](live-overview.md#paging) and [individual sales](individual-sales.md#paging) pages.

## Request errors

Request-level errors use a shared JSON object:

```json
{
  "error": "validation_error",
  "message": "max 100 items per request",
  "request_id": "f363fbdb-3555-4b59-bfbf-c95f33a36e55",
  "details": {
    "field": "items",
    "got": 101,
    "max": 100
  }
}
```

`request_id` identifies the failed request and should be included when contacting support.

Some errors also include a `details` object. Every live error has `details.code`, except a `401`. Individual sales errors have `details.code` only on a `400` about the request body. Branch on `details`, not on `message`, which is written for people and can change:

| Field | Meaning |
| --- | --- |
| `details.code` | The exact reason, such as `missing_field`, `unsupported_field`, `unknown_item`, `cursor_expired`, or `live_rate_limit`. |
| `details.field` | The request field the error is about. |
| `details.allowed_values`, `required_fields`, `required_values`, `conflicts` | What the field accepts, what is missing, or which fields clash. Present when they apply. |
| `details.retry_after_seconds` | Seconds to wait before retrying, on retryable live errors. |
| Other fields | The limit or value at fault, such as `max` and `got` above. They differ by error. |

| Status | Meaning |
| --- | --- |
| `400` | Missing or invalid request parameters, malformed JSON, or an oversized request. |
| `401` | Missing, malformed, invalid, or expired API key. |
| `403` | The requested endpoint is not included in your plan, or a demo key has used all of its requests or live requests. `details.code` is then `demo_exhausted` or `live_demo_exhausted`. |
| `404` | Unknown path, or no requested item has data in the relevant dataset. On a live request, the listing, seller, or item doesn't exist on the marketplace. On Developer keys, a path outside the plan returns `403` instead, even when it doesn't exist. |
| `405` | The endpoint does not support the requested HTTP method. On Developer keys, a method outside the plan returns `403` instead. |
| `429` | The request went over the per-second limit or a live per-minute limit. |
| `500` | Internal server error. |
| `502` | Live requests only. The marketplace refused the request, timed out, or returned nothing usable, and `details.reason` says which. |
| `503` | The service, database, or requested snapshot is temporarily unavailable. |
| `504` | The request or database query timed out. |

Correct `400`, `401`, `403`, `404`, and `405` errors before retrying. Retry `429` and temporary `5xx` errors with a bounded delay.

If a retry fails, increase the delay before each new attempt and add jitter.

A live `429` sets `details.retry_after_seconds`. Its `details.code` is `live_rate_limit` when the operation's per-minute limit is used up, or `live_concurrency_limit` when too many of your requests to that operation are running at once. For `live_concurrency_limit`, wait for one of them to finish.

Individual endpoint pages document any additional error behavior specific to that endpoint. Every live error is under [Errors and retries](live-overview.md#errors-and-retries), and every error specific to a demo key is under [Demo key errors](pricing.md#demo-key-errors).

## Limits

| Limit | Value |
| --- | --- |
| Requests | 10 requests per second, per user |
| Live requests | [Per-minute limits](pricing.md#live-limits) for each operation |
| Items per POST request | 100, or 10 on a demo key |
| Request body | 1 MiB, or 96 KiB on live and 16 KiB on individual sales |

No plan has a request quota. Live requests don't count toward the 10 requests per second, and each live operation has its own per-minute limit instead.

A [demo key](pricing.md#demo-key) has 200 requests (100 regular endpoint; 100 live requests), up to 10 items per request, and the last 30 days of history.

Historical endpoints also have interval-specific maximum request ranges. These are documented in [Data Coverage](data-coverage.md) and on the relevant endpoint page.

The complete GET snapshots can be large. Cache them when you need repeated access to the same current dataset, and use POST endpoints for smaller item-specific requests.

## OpenAPI

The complete OpenAPI 3.1 specification is available at [cs2.sh/openapi.yaml](https://cs2.sh/openapi.yaml).

It contains the request parameters, response schemas, enums, and examples used by the endpoint reference. [GET /v1/live/capabilities](live-capabilities.md) returns the exact JSON schema of every live operation.
