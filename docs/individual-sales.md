# Individual sales

> https://cs2.sh/docs/individual-sales

Single CSFloat sales of a CS2 item, one row per sale with its price, time, float, paint seed, stickers, and charms. Requests, paging, and coverage.

The individual sales endpoint returns an item's recorded CSFloat sales, one row per sale, with the price, the sale time, and the item's float, paint seed, stickers, and charms.

For price or volume series, use [sale history](sale-history.md). It takes up to 100 items per request, goes back to 2013 on Steam, and covers Youpin, BUFF, and Steam, which have no individual sales.

| Endpoint | Variant names | Extra fields |
| --- | --- | --- |
| [POST /v1/sales/csfloat](sales-csfloat.md) | Doppler and Gamma Doppler phases | `listing_type`, `listed_at`, and sticker placement |

It requires a Scale API key or a [demo key](pricing.md#demo-key).

## Sale and item fields

Every sale has the marketplace's `sale_id`, the `time` it sold in UTC, the `price` in the response `currency`, and the `item` that sold. `item` has these fields:

| Field | Meaning |
| --- | --- |
| `asset_id` | The item's Steam asset ID, as a string. |
| `float` | The item's float. |
| `paint_seed` | The paint seed, which identifies the pattern. |
| `paint_index` | The paint index, which identifies the finish. On a Doppler, it identifies the phase. |
| `variant` | The variant that sold, such as `Phase 2`. `null` when the item has no variant. |
| `stickers` | Applied stickers, each with `name`, `slot`, and `wear`, how scraped the sticker is, from 0 to 1. CSFloat reports no wear for an unscraped sticker, so `wear` is `null` on most stickers and never `0`. |
| `charms` | Attached charms, each with `name`, `slot`, and `pattern`. |
| `patches` | Applied patches, each with `name` and `slot`. |

An `item` field is `null` when the marketplace didn't report it, such as a case's float. In `stickers`, `charms`, and `patches`, an empty array means the item has none, and `null` means cs2.sh doesn't know.

Full schemas: [SalesResponse](objects.md#salesresponse), [Sale](objects.md#sale), and [SaleItem](objects.md#saleitem).

### SalesResponse

Individual sales for one item, newest first.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `csfloat`. |
| `market_hash_name` | `string` | No | The item you requested. |
| `currency` | `string` | No | The currency of every `price`. |
| `start` | `string (date-time)` | No | Start of the window searched, in UTC, as you sent it or as defaulted. |
| `end` | `string (date-time)` | No | End of the window searched, in UTC, as you sent it or as defaulted. |
| `sales` | [Sale[]](objects.md#sale) | No | Up to 100 sales, newest first. `[]` means cs2.sh collected no sales in the window, not that nothing sold. |
| `page` | [LivePage](objects.md#livepage) | No | Paging for the next request. `page_size` is always 100, `total_count` is always `null`, and `total_exact` is always `false`. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

### Sale

One completed sale.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sale_id` | `string` | No | The marketplace's ID for the sale. On CSFloat it's the ID of the listing that sold. |
| `time` | `string (date-time)` | No | When the item sold, in UTC. |
| `price` | `number \| null` | No | The sale price in the response `currency`. `null` when cs2.sh has no exchange rate for the sale's day. |
| `listing_type` | `string \| null` | No | How the item was listed, `buy_now` or `auction`. |
| `listed_at` | `string (date-time) \| null` | No | When the item was listed, in UTC. |
| `item` | [SaleItem](objects.md#saleitem) | No | The item that sold. |

### SaleItem

The item in a sale. A value the marketplace didn't report is `null`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asset_id` | `string \| null` | No | The item's Steam asset ID. |
| `float` | `number \| null` | No | The item's float. |
| `paint_seed` | `integer \| null` | No | The paint seed, which identifies the pattern. |
| `paint_index` | `integer \| null` | No | The paint index, which identifies the finish. |
| `variant` | `string \| null` | No | The variant that sold, such as `Phase 2`. |
| `stickers` | `array \| null` | No | Applied stickers, or `null` when the item has none. |
| `charms` | `array \| null` | No | Attached charms. `[]` when the item has none, and `null` when the marketplace didn't say. |
| `patches` | `array \| null` | No | Applied patches. `[]` when the item has none, and `null` when the marketplace didn't say. |

## Requests

A request names one item by its `market_hash_name` and can set the window with `start` and `end`:

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "start": "2026-11-22",
  "end": "2026-11-29"
}
```

The window can be any length, and cs2.sh doesn't round `start` or `end` to an hour or a day. Sales come back newest first, 100 to a page, and the page size is fixed.

## Variants

A base name such as `★ Karambit | Doppler (Factory New)` returns sales of every variant, with `item.variant` naming the one that sold. A variant name such as `★ Karambit | Doppler (Factory New) | Phase 2` returns only that variant's sales.

cs2.sh keeps the base and variant lists separately and never merges them. A sale can appear in both, and each list can hold sales the other doesn't, so request the variant name to follow one phase.

A variant name the marketplace's sales don't cover returns `400` with `details.code` set to `unsupported_variant`.

## Paging

When `page.has_next` is `true`, send `page.next_cursor` back to the same path as the only field in the body:

```json
{
  "cursor": "PAGE_NEXT_CURSOR"
}
```

The cursor carries the item, window, and currency of your first request. Sending any other field with it returns `400` with `details.code` set to `conflicting_fields`. Request pages until `has_next` is `false`. `page.total_count` is always `null` and `page.total_exact` is always `false`, because cs2.sh doesn't count the sales in a window.

A cursor works for 24 hours from the first page, until `page.cursor_expires_at`, and reading more pages doesn't extend it. An expired cursor returns `400` with `details.code` set to `cursor_expired`, so start again with a new request.

The first request fixes `end`, so new sales don't shift the pages. To fetch newer sales, send a new request with `start` a few minutes before your newest `time`, and skip rows you already have by `sale_id` and `time`.

## Coverage

cs2.sh started collecting individual sales in October 2026, at full volume since about November 1, 2026. As of late November 2026, it holds:

| Marketplace | Sales | Items |
| --- | --- | --- |
| CSFloat | ~5.9 million | ~29,500 |

Older sales go back to April 2020, but they're sparse. They're CSFloat's list of an item's recent sales when collection began, which for a rarely sold item reached back years. Treat everything before November 2026 as a partial record.

Since November 4, 2026, we have collected about 99.2% of CSFloat sales of every item except cases, capsules, stickers, and similar items, measured against CSFloat's own sales history. Those items are often bought many at a time, and most of their sales are missing. One purchase of many units can be larger than the marketplace's list of recent sales, and the units past its end never reach cs2.sh. Don't count rows to get volume for those items.

Sales aren't real-time. A sale of one of the busiest items appears within minutes, and a sale of a rarely sold item can take up to a day.

`sales: []` means cs2.sh collected no sales in the window, not that nothing sold.
