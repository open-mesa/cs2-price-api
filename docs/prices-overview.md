# Prices & history

> https://cs2.sh/docs/prices-overview

Which cs2.sh price endpoint to use: latest bid and ask for every CS2 item, OHLC price history, long-term history from 2022, and BUFF prices by float and fade.

The price endpoints return current and historical bid and ask prices for every CS2 item on Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY.

## Choose an endpoint

| Endpoint | Returns | Plan |
| --- | --- | --- |
| [GET and POST /v1/prices/latest](prices-latest.md) | Current prices for every item, or for specific items | All plans |
| [POST /v1/prices/history](prices-history.md) | OHLC price history at 5m to 1d intervals | Scale |
| [POST /v1/archive/history](archive-history.md) | Long-term prices, with sale volume and item supply | Scale |
| [GET /v1/market/buff/latest](buff-float-latest.md) | Current BUFF prices by float range or fade percentage | All plans |
| [POST /v1/market/buff/history](buff-float-history.md) | BUFF float and fade price history | Scale |

`prices/history` begins on December 24, 2025. `archive/history` has hourly and daily data from December 25, 2022 for Youpin, BUFF, and C5Game.

## Ask, bid, and volumes

Every price is one marketplace's price for one item:

| Field | Meaning |
| --- | --- |
| `ask` | The current lowest sell listing. |
| `bid` | The current highest generic buy order, one with no float or other requirement. |
| `ask_volume` | The number of active listings. |
| `bid_volume` | The number of active buy orders. |

On `csmoney`, the CS.MONEY P2P Market, `bid` is CS.MONEY's Instant Sell price (what CS.MONEY pays in cash for the item). On `csmoney_trade`, the Trade store, `bid` is the trade-in value CS.MONEY credits in trade balance.

`ask` and `bid` aren't sale prices. Those are in [sale history](sale-history.md) and [individual sales](individual-sales.md).

CSFloat has no `bid_volume`, and Skinport has no `bid` or `bid_volume`. On latest prices, Skinport also has `max_ask`, `mean_ask`, `median_ask`, and rolling sale statistics. [Each source](data-coverage.md) has its own refresh rate, variant support, and history start date.

Each marketplace object has its own [timestamps](using-the-api.md#timestamps). Most prices update every ~5 minutes. A [missing price](using-the-api.md#missing-data) is `null` or absent, never zero.

Prices are in USD unless you request another [currency](using-the-api.md#currency). Doppler, Gamma Doppler, and Case Hardened [variants](using-the-api.md#variants) are priced separately, inside a `variants` object.

## OHLC buckets

`prices/history` aggregates the same data as `prices/latest` into an open, high, low, and close for each `5m`, `30m`, `1h`, or `1d` bucket, and grows continuously.

Asks and bids each have their own OHLC, in `open_ask`, `high_ask`, `low_ask`, and `close_ask`, and the same four fields for `bid`. Each bucket starts at a UTC-aligned time and has the [timing and volume fields](using-the-api.md#historical-response-buckets) shared by every OHLC endpoint.

`market/buff/history` is OHLC too, with one series per float or fade range.

`archive/history` isn't OHLC. Each of its hourly or daily buckets holds the last values seen in that bucket.

## Prices or live

Prices cover every item on every marketplace in one request, updated every ~5 minutes. A [live request](live-overview.md) returns one item's real-time listings on one marketplace, each with its float, paint seed, and stickers.
