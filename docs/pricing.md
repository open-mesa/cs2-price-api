# Plans & Pricing

> https://cs2.sh/docs/pricing

cs2.sh CS2 price API plans: Developer at $75/mo and Scale at $200/mo. Compare endpoints, live limits, and price history, and try a free 24-hour demo key.

Every plan includes all marketplaces and unlimited requests. Requests are rate-limited instead: [10 requests per second](using-the-api.md#limits) on every endpoint except live, and [per-minute limits](#live-limits) on live endpoints. A free 24-hour [demo key](#demo-key) lets you try every endpoint first.

## Plans

| | Developer | Scale |
| --- | --- | --- |
| Price | $75/mo | $200/mo |
| [Latest prices](prices-latest.md), GET and POST, updated every ~5 minutes | Yes | Yes |
| [BUFF float and fade ranges](buff-float-latest.md), latest | Yes | Yes |
| [Steam orderbook](steam-orderbook-latest.md), latest | Yes | Yes |
| [Item schema](schema.md) and [exchange rates](fx.md) | Yes | Yes |
| [Steam exchange rates](fx-steam.md), latest and history | Yes | Yes |
| [Live Youpin, CSFloat, and Steam](live-overview.md), all 14 operations | Yes, at the Developer [live limits](#live-limits) | Yes, at ~6x the Developer limits |
| [Price history](prices-history.md) and [long-term price history](archive-history.md) | - | Yes |
| [BUFF float and fade history](buff-float-history.md) | - | Yes |
| [CSFloat orderbook](csfloat-orderbook-latest.md), latest and history | - | Yes |
| [Steam orderbook history](steam-orderbook-history.md) | - | Yes |
| [Sale history](sale-history.md) | - | Yes |
| [Individual CSFloat sales](individual-sales.md) | - | Yes |
| [Liquidity estimates](liquidity-items.md) | - | Yes |

On Developer keys, endpoints outside the Developer column return `403` with `error` set to `forbidden`. A [demo key](#demo-key) can call every endpoint.

Enterprise is Scale plus custom private endpoints for almost anything, such as a real-time CSFloat listing websocket, and higher limits on any endpoint, including live. [Contact us](introduction.md#support) to set it up.

## Live limits

Each live operation has its own per-minute limit, shared by every API key on your account. Live requests don't count toward the 10 requests per second. A marketplace's `/options` paths share one options limit. [GET /v1/live/capabilities](live-capabilities.md) and [GET /v1/account](account.md) count only toward the 10 requests per second, and `GET /v1/account` returns each limit and what's left of it.

| Marketplace | Operation | Developer | Scale |
| --- | --- | --- | --- |
| Youpin | [Listings](live-youpin-listings.md) | 6 | 36 |
| Youpin | [Search](live-youpin-search.md) | 6 | 36 |
| Youpin | [Float rank](live-youpin-float-rank.md) | 6 | 36 |
| Youpin | [Store](live-youpin-store.md) | 6 | 36 |
| Youpin | [Buy orders](live-youpin-buy-orders.md) | 4 | 20 |
| Youpin | [Listing detail](live-youpin-listing-detail.md) | 4 | 20 |
| Youpin | [Inspect links](live-youpin-inspect-links.md) | 12 | 72 |
| Youpin | Options (all operations together) | 30 | 180 |
| CSFloat | [Listings](live-csfloat-listings.md) | 6 | 36 |
| CSFloat | [Buy orders](live-csfloat-buy-orders.md) | 6 | 36 |
| CSFloat | [Listing detail](live-csfloat-listing-detail.md) | 30 | 180 |
| CSFloat | [Store](live-csfloat-store.md) | 30 | 180 |
| CSFloat | Options (all operations together) | 30 | 180 |
| Steam | [Listings](live-steam-listings.md) | 40 | 240 |
| Steam | [Search](live-steam-search.md) | 40 | 240 |
| Steam | [Buy orders](live-steam-buy-orders.md) | 30 | 180 |
| Steam | Options (all operations together) | 30 | 180 |

Limits are requests per minute.

Limits refill continuously rather than resetting each minute. At 6 per minute, you can send 6 requests at once, then one more every 10 seconds. Each operation also caps how many of your requests can run at the same time.

### Requests over a limit

Over the per-minute limit, a request returns `429` with `details.code` set to `live_rate_limit`. Over the concurrency cap, it returns `429` with `live_concurrency_limit`. Both include `details.retry_after_seconds`, the wait before you [retry](live-overview.md#errors-and-retries).

### What counts against a limit

A request counts when the marketplace responds, even with no rows or a `404`, and when you cancel it by disconnecting.

| Response | Counts against the limit |
| --- | --- |
| `200`, including one with no rows | Yes |
| `404` for a listing, seller, or item | Yes |
| A request you cancel by disconnecting | Yes |
| `400` | No |
| `429` | No |
| `404` for a path that doesn't exist | No |
| `503` for a request that was never sent to the marketplace | No |
| `502` or `504` | No, but the request returns to your limit only after a short wait |

## Demo key

A demo key is a free API key that lasts 24 hours and can call every endpoint, including the Scale endpoints, within the limits below. To get one, sign up, join the cs2.sh [Discord](https://discord.gg/5AJemzwBtq), open a demo key ticket, and enter the account ID from your [dashboard](https://cs2.sh/dashboard). The key then appears on your dashboard. An account can get two demo keys, the second 48 hours after the first expires.

**Free 24-hour `demo` key**

Sign up & try every endpoint.

| | Demo key | Developer and Scale |
| --- | --- | --- |
| Lifetime | 24 hours | No expiry |
| Endpoints | Every endpoint | The plan's column in [Plans](#plans) |
| Requests | 100 in total, on every endpoint except live | No total |
| Items per request | 10 | 100 |
| History | The last 30 days | From each endpoint's start date |
| Live requests | 100 in total, one every 5 seconds | The plan's [live limits](#live-limits) |

A demo key has the same [10 requests per second](using-the-api.md#limits) as every plan. Its totals don't refill. Subscribing gives you a regular key with your plan's limits.

### What counts as a request

The 100 requests cover every `/v1` endpoint except live: latest prices, BUFF float prices, orderbooks, price history, sale history, individual sales, liquidity, and Steam exchange rates. A GET that returns every item, such as `GET /v1/prices/latest`, is one request, and so is each page of individual sales. Only a successful response counts, so a request that returns an error doesn't use one.

These endpoints never count:

- [`GET /v1/account`](account.md)
- [`GET /v1/schema`](schema.md)
- [`GET /v1/fx`](fx.md)
- [`GET /v1/live/capabilities`](live-capabilities.md)

Live requests use the demo key's separate [live requests](#live-requests-on-a-demo-key).

### Items and history

On every endpoint that takes an `items` list, a demo key can send up to 10 items. A request with more returns `400` with `details.code` set to `demo_items_limit`.

On every endpoint that takes `start` and `end`, a demo key can read the last 30 days: price history, BUFF float history, orderbook history, long-term price history, sale history, individual sales, and Steam exchange rate history. `start` must be on or after 00:00 UTC on the day 30 days before today.

An older `start` returns `400` with `details.code` set to `demo_history_limit`. So does a request without `start` on an endpoint whose default range reaches back further, so send `start` with every history request. The error's `details.earliest_start` is the earliest `start` the key can send, and cs2.sh accepts it as `start`. cs2.sh never shortens the range to fit.

### Live requests on a demo key

A demo key gets 100 live data requests in total instead of the per-minute [live limits](#live-limits).

| | Demo key |
| --- | --- |
| Live requests | 100 in total, across every marketplace and operation |
| Live pace | One request every 5 seconds, one at a time |
| Live options requests | Don't use any of the 100, but follow the same pace |

The 100 live requests don't refill, and each page of results is one request. A request faster than the pace returns `429` with `details.retry_after_seconds`. Requests that return `400`, `429`, `502`, or `504`, or never reach the marketplace, don't use one of the 100.

### Check what's left

[`GET /v1/account`](account.md) doesn't count toward either total, so you can call it first and whenever you need a count. On a demo key, its response has a `demo` object beside `live_demo`. An excerpt:

```json
{
  "plan": "DEMO",
  "demo": {
    "limit": 100,
    "remaining": 87,
    "max_items_per_request": 10,
    "history_days": 30,
    "earliest_start": "2026-11-17"
  }
}
```

`demo.remaining` is how many requests the key has left, and `live_demo.remaining` is how many live requests. Every field is under [`GET /v1/account`](account.md#response-data).

### Demo key errors

| Status | `details.code` | Meaning |
| --- | --- | --- |
| `400` | `demo_items_limit` | The request has more than 10 items, and `details.got` is how many you sent. Split them across requests. |
| `400` | `demo_history_limit` | `start` is more than 30 days back, or is missing where the default range reaches further. Send `details.earliest_start` or a later date as `start`. |
| `403` | `demo_exhausted` | The key has used its 100 requests. The four endpoints that never count and any live requests left keep working until the key expires. |
| `403` | `live_demo_exhausted` | The key has used its 100 live requests. Options requests and other endpoints keep working. |
| `503` | `demo_unavailable` | cs2.sh can't read the key's remaining requests right now. Retry after a minute. |

After 24 hours, every request returns `401`. Subscribing to a plan gives you a regular key on the same dashboard.

## Payment and billing

Plans are billed monthly through Stripe. Upgrades apply immediately, and downgrades apply at the next billing cycle. You can cancel or change your card from the dashboard. To pay in cryptocurrency, open a ticket in our [Discord](https://discord.gg/5AJemzwBtq).
