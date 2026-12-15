# Live CSFloat data

> https://cs2.sh/docs/live-csfloat

Live CSFloat endpoints on cs2.sh: USD prices, item groups and name lists, listing and seller IDs, auctions, and sticker filters.

CSFloat has four [live](live-overview.md) operations: listings, buy orders, listing detail, and seller stores. Its sticker, patch, and charm filters are the most detailed of the three live marketplaces.

| Operation | Returns | Rows per page |
| --- | --- | --- |
| [listings](live-csfloat-listings.md) | Listings for one item, a group of items, or the whole market, with float, paint seed, and stickers | 50 |
| [buy_orders](live-csfloat-buy-orders.md) | CSFloat's top buy orders for one item, or the ones that match one listing | Not paged |
| [listing_detail](live-csfloat-listing-detail.md) | One listing by its ID | Not paged |
| [store](live-csfloat-store.md) | One seller's listings | 50 |

CSFloat has no `search` operation. To search across CSFloat, send `listings` with filters and no item name.

## Prices

CSFloat prices are in USD, and cs2.sh doesn't [convert them](live-overview.md#currency). Price filters and [structured rows](live-overview.md#raw-and-structured-responses) use dollars, so `"max_price": 50` means $50.00. Raw responses use cents, so `4250` there is $42.50.

## Item names

On `listings`, `market_hash_name` takes three forms:

| Form | Example | Returns |
| --- | --- | --- |
| One item | `AK-47 \| Redline (Field-Tested)` | That item |
| A group | `AK-47 \| Redline`, `Redline`, or `AK-47` | Every wear and quality of the skin, the finish on every weapon, or the whole weapon |
| A list of 1-50 names or groups | `["AK-47 \| Redline", "M4A1-S \| Printstream"]` | All of them, in one request |

`★ Bayonet` is the vanilla knife, while `Bayonet` is every Bayonet. The [listings options path](live-csfloat-listings.md#post-v1livecsfloatlistingsoptions) lists group names for `market_hash_name`.

A list works only when one CSFloat query can return exactly those items. CSFloat matches weapon, finish, quality, and float range separately, so a list that would also match other items returns `400`. For example, `★ Karambit | Doppler (Factory New) | Phase 2` with `★ M9 Bayonet | Doppler (Factory New) | Phase 4` fails, because the query would also return Phase 4 Karambits and Phase 2 M9 Bayonets. Two full names with different wears fail the same way.

`buy_orders` and `store` take one exact item name.

## Variants

To request a Doppler or Gamma Doppler phase or gem, put it in the name, as in `★ Karambit | Doppler (Factory New) | Phase 4`, or send the base name with `filters.phase`.

A Case Hardened tier name returns `400`. Send the base name with `filters.min_blue` and `filters.max_blue`, or with `filters.paint_seeds`, instead.

## IDs

CSFloat IDs are strings of digits.

| ID | Request field | Where to get it |
| --- | --- | --- |
| Listing ID | `listing.listing_id` | `id` on a listing row |
| Seller ID (the seller's SteamID64, 17 digits) | `seller_id` | `seller_id` on a listing row |

Listing IDs are larger than 2^53, so parsing one into a JavaScript number changes it.

CSFloat has no item IDs, so a request with `item_id` returns `400`.

What each operation needs:

| Operation | Identified by |
| --- | --- |
| `listings` | Nothing required. Send `market_hash_name`, `filters`, or both. |
| `buy_orders` | Exactly one of `market_hash_name` and `listing.listing_id` |
| `listing_detail` | `listing.listing_id` |
| `store` | `seller_id` |

A seller whose store is private returns `404` on `store`, the same as a seller CSFloat doesn't have.

## Listing types

`listings` and `store` take a `listing_type` of `buy_now` or `auction`. Without it, they return buy now listings.

An auction listing's `price` is its current auction price, and its structured row adds an `auction` object with the reserve price, the current bid, the bid count, and the end time. Auctions can't be filtered or sorted by price.

## Stickers, patches, and charms

On [listings](live-csfloat-listings.md#stickers-patches-and-charms), CSFloat can match:

- A sticker or patch by name, by CSFloat's ID, or by sticker family (`category`).
- Several copies of the same sticker with `count`, or four or more identical stickers with `preset`.
- A sticker in an exact position with `slot`.
- One attached charm, with a range on its pattern.

With several entries, the item must have all of them. [buy_orders](live-csfloat-buy-orders.md#filters) and [store](live-csfloat-store.md#filters) take a smaller set of these filters.

## Paging

CSFloat gives no total for `listings`, so `page.total_count` is `null`.

## Latency

A listings request usually takes ~1.5 seconds.

## Limits

Per-operation limits for every plan are under [Live limits](pricing.md#live-limits).
