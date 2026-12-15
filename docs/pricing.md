# Plans & Pricing

> https://cs2.sh/docs/pricing

cs2.sh CS2 price API plans: Developer at $75/mo and Scale at $200/mo. Compare endpoints, live limits, and price history, and try it with a free 24-hour demo key.

Every plan includes all marketplaces and unlimited requests. Requests are rate-limited instead: [10 requests per second](using-the-api.md#limits) on every endpoint except live, and [per-minute limits](#live-limits) on live endpoints. A free 24-hour [demo key](#demo-key) lets you try the API first.

## Plans

| | Developer | Scale |
| --- | --- | --- |
| Price | $75/mo | $200/mo |
| [Latest prices](prices-latest.md), GET and POST, updated every ~5 minutes | Yes | Yes |
| [BUFF float and fade ranges](buff-float-latest.md), latest | Yes | Yes |
| [Steam orderbook](steam-orderbook-latest.md), latest | Yes | Yes |
| [Item schema](schema.md) and [exchange rates](fx.md) | Yes | Yes |
| [Live Youpin, CSFloat, and Steam](live-overview.md), all 13 operations | Yes, at the Developer [live limits](#live-limits) | Yes, at ~6x the Developer limits |
| [Price history](prices-history.md) and [long-term price history](archive-history.md) | - | Yes |
| [BUFF float and fade history](buff-float-history.md) | - | Yes |
| [CSFloat orderbook](csfloat-orderbook-latest.md), latest and history | - | Yes |
| [Steam orderbook history](steam-orderbook-history.md) | - | Yes |
| [Sale history](sale-history.md) | - | Yes |
| [Individual CSFloat sales](individual-sales.md) | - | Yes |
| [Liquidity estimates](liquidity-items.md) | - | Yes |

On Developer and demo keys, endpoints outside the Developer column return `403` with `error` set to `forbidden`.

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

A demo key is a free 24-hour Developer key. To get one, sign up and press Get demo key on your [dashboard](https://cs2.sh/dashboard).

**Free 24-hour `developer` key**

Sign up & try the API.

| | Demo key |
| --- | --- |
| Lifetime | 24 hours |
| Endpoints | Everything in the Developer column of [Plans](#plans), including live |
| Price, schema, and exchange rate requests | Unlimited, as on every plan |
| Live requests | 100 in total, across every marketplace and operation |
| Live pace | One request every 5 seconds, one at a time |
| Live options requests | Don't use any of the 100, but follow the same pace |

The 100 live requests don't refill, and each page of results is one request. A request faster than the pace returns `429` with `details.retry_after_seconds`. Requests that return `400`, `429`, `502`, or `504`, or never reach the marketplace, don't use one of the 100.

After all 100, live requests return `403` with `details.code` set to `live_demo_exhausted`, while options requests and other endpoints keep working. After 24 hours, every request returns `401`. Subscribing gives you a regular key with your plan's [live limits](#live-limits) and no total cap.

## Payment and billing

Plans are billed monthly through Stripe. Upgrades apply immediately, and downgrades apply at the next billing cycle. You can cancel or change your card from the dashboard. To pay in cryptocurrency, open a ticket in our [Discord](https://discord.gg/5AJemzwBtq).
