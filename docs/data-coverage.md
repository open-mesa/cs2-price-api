# Data Coverage

> https://cs2.sh/docs/data-coverage

The CS2 marketplaces, fields, refresh rates, and history start dates cs2.sh covers: Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY.

This page covers all provided data, refresh rates, and historical coverage for cs2.sh API endpoints.

## Marketplaces & data

cs2.sh supports Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY.

| Data | Endpoints | Marketplaces |
| --- | --- | --- |
| Current prices | [`prices/latest`](prices-latest.md) | Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, CS.MONEY |
| Price history | [`prices/history`](prices-history.md) | Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, CS.MONEY |
| Long-term prices | [`archive/history`](archive-history.md) | Youpin, BUFF, C5Game, and an aggregate of Youpin and BUFF |
| BUFF float and fade ranges | [`market/buff/latest`](buff-float-latest.md), [`market/buff/history`](buff-float-history.md) | BUFF |
| Sale history | [`archive/youpin`](archive-youpin.md), [`archive/buff`](archive-buff.md), [`archive/csfloat`](archive-csfloat.md), [`archive/steam`](archive-steam.md) | Youpin, BUFF, CSFloat, Steam |
| Individual sales | [`sales/csfloat`](sales-csfloat.md) | CSFloat |
| Orderbooks | [`market/csfloat/latest`](csfloat-orderbook-latest.md), [`market/csfloat/history`](csfloat-orderbook-history.md), [`market/steam/latest`](steam-orderbook-latest.md), [`market/steam/history`](steam-orderbook-history.md) | CSFloat, Steam |
| Live | [`live/{market}/{operation}`](live-overview.md) | Youpin, CSFloat, Steam |
| Steam exchange rates | [`fx/steam`](fx-steam.md), [`fx/steam/history`](fx-steam.md#post-v1fxsteamhistory) | Steam |

Price history is OHLC. The CSFloat orderbook has every bid, and the Steam orderbook every bid and ask. Start dates are under [Historical coverage](#historical-coverage).

### Current price fields

`ask` is the current lowest sell listing. `bid` is the current highest generic buy order.
`ask_volume` and `bid_volume` are the number of active listings or buy orders.

| Marketplace | `ask` | `bid` | `ask_volume` | `bid_volume` |
| --- | --- | --- | --- | --- |
| Youpin | Yes | Yes | Yes | Yes |
| BUFF | Yes | Yes | Yes | Yes |
| CSFloat | Yes | Yes | Yes | - |
| Steam | Yes | Yes | Yes | Yes |
| Skinport | Yes | - | Yes | - |
| C5Game | Yes | Yes | Yes | Yes |
| CS.MONEY | Yes | Yes | Yes | - |

Skinport also has `max_ask`, `mean_ask`, `median_ask`, and rolling 24h, 7d, 30d, and 90d sale statistics.

CS.MONEY has two sources. `csmoney` is the P2P Market, and its `bid` is the Instant Sell price, not a buy order. `csmoney_trade` is the Trade store. Its `ask` is the store price and its `bid` the trade-in value, both in CS.MONEY trade balance, not cash.

Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY support current Doppler and Gamma Doppler prices. Current Case Hardened prices are supported on Youpin, BUFF, CSFloat, Skinport, and C5Game. Youpin sale history, `archive/youpin`, can also return mapped Case Hardened variants.

Variants are also fully supported on both general price history endpoints, alongside Youpin, BUFF, and CSFloat sale history. Individual sales cover Doppler and Gamma Doppler phases on CSFloat. A live request accepts a [variant's full name](using-the-api.md#variants) as the item name where the marketplace lists that variant separately.

### Long-term and sale history

The `/v1/archive/` endpoints provide several different types of historical data:

- `archive/history` for hourly and daily bid/ask prices, `ask_volume`, `bid_volume`, approximate sale volume, and item supply. Its `aggregate` series has `ask` and `bid` derived from Youpin and BUFF, plus `hourly_volume` and `total_supply`.
- `archive/youpin` for Youpin sale prices.
- `archive/buff` for BUFF sale prices and daily total supply.
- `archive/csfloat` for CSFloat daily average sale prices and sale volume.
- `archive/steam` for Steam Community Market median sale prices and sale volume.

Depending on the endpoint, archive data is listing prices, sale prices, sale volume, or item supply, so it doesn't always match current price data.

### Live and individual sales

[Live endpoints](live-overview.md) fetch real-time data from the marketplace. Live responses aren't stored, so live has no history. The operations differ by marketplace:

- Youpin: listings, search, buy orders, float rank, listing detail, inspect links, and store
- CSFloat: listings (also used for search), buy orders, listing detail, and store
- Steam: listings (each with its full listing detail), search, and buy orders

[Individual sales](individual-sales.md) are single CSFloat sales, each with the sold item's float, paint seed, and stickers.

## Refresh rates

| Endpoint | Refresh rate |
| --- | --- |
| [`GET /v1/prices/latest`](prices-latest.md), [`POST /v1/prices/latest`](prices-latest.md) | Most prices every ~5 minutes |
| [`POST /v1/prices/history`](prices-history.md) | Continuously |
| [`GET /v1/market/buff/latest`](buff-float-latest.md), [`POST /v1/market/buff/history`](buff-float-history.md) | Every 10 minutes |
| [`GET /v1/market/csfloat/latest`](csfloat-orderbook-latest.md), [`POST /v1/market/csfloat/history`](csfloat-orderbook-history.md) | Every ~10-30 minutes |
| [`GET /v1/market/steam/latest`](steam-orderbook-latest.md), [`POST /v1/market/steam/history`](steam-orderbook-history.md) | Every ~3-10 minutes |
| [`GET /v1/schema`](schema.md) | When Counter-Strike 2 game files update |
| [`GET /v1/liquidity/items`](liquidity-items.md) | Daily |
| [`GET /v1/fx/steam`](fx-steam.md), [`POST /v1/fx/steam/history`](fx-steam.md#post-v1fxsteamhistory) | When Steam changes its rates, ~1x per day |
| [`POST /v1/sales/csfloat`](sales-csfloat.md) | Continuously |
| [`POST /v1/live/{market}/{operation}`](live-overview.md) | Real-time |

Latest prices refresh at different rates per marketplace, and orderbooks at rates that depend on item liquidity. Each history endpoint has the same data as its latest endpoint. Individual sales of items that sell more often update more often.

The refresh rate is approximate, so individual items may update less or more frequently when the marketplace has new/no data, or depending on item liquidity.

### Long-term and sale history refresh rates

| Endpoint | Refresh rate |
| --- | --- |
| [`POST /v1/archive/history`](archive-history.md) | ~1-2x per day |
| [`POST /v1/archive/youpin`](archive-youpin.md) | ~1-2x per day |
| [`POST /v1/archive/buff`](archive-buff.md) | ~1x per day |
| [`POST /v1/archive/csfloat`](archive-csfloat.md) | ~1-2x per day |
| [`POST /v1/archive/steam`](archive-steam.md) | ~1-4x per day |

### Variant refresh rates

Variant prices typically have a slightly different refresh rate from regular item prices.

| Marketplace | Variant refresh rate |
| --- | --- |
| Youpin | Every ~5-15 minutes |
| BUFF | Every ~3-5 minutes |
| CSFloat asks | Every ~10-15 minutes |
| CSFloat bids | Every ~10-15 minutes |
| Steam asks | Every ~5 minutes |
| Skinport | Every ~1 minute |
| C5Game | Every ~5 minutes |
| CS.MONEY | Every ~1 minute |
| CS.MONEY Trade | Every ~1 minute |

BUFF float and fade ranges, including ranges for variants, update every 10 minutes.

## Historical coverage

| Endpoint | Interval | Data from |
| --- | --- | --- |
| [`POST /v1/prices/history`](prices-history.md) | `5m`, `30m`, `1h`, `1d` | December 24, 2025 |
| [`POST /v1/archive/history`](archive-history.md) | `1h`, `1d` | December 25, 2022 |
| [`POST /v1/archive/youpin`](archive-youpin.md) | `12h` | November 12, 2025 |
| [`POST /v1/archive/youpin`](archive-youpin.md) | `4h` | June 27, 2026 |
| [`POST /v1/archive/youpin`](archive-youpin.md) | `1h` | July 20, 2026 |
| [`POST /v1/archive/buff`](archive-buff.md) | Per BUFF sale | September 5, 2024 |
| [`POST /v1/archive/csfloat`](archive-csfloat.md) | `1d` | April 2020 |
| [`POST /v1/archive/steam`](archive-steam.md) | `1d` | April 26, 2013 |
| [`POST /v1/archive/steam`](archive-steam.md) | `1h` | May 9, 2026 |
| [`POST /v1/market/buff/history`](buff-float-history.md) | `30m`, `1h`, `1d` | May 19, 2026 |
| [`POST /v1/market/csfloat/history`](csfloat-orderbook-history.md) | `1h`, `1d` | August 10, 2026 |
| [`POST /v1/market/steam/history`](steam-orderbook-history.md) | `1h`, `1d` | June 9, 2026 |
| [`POST /v1/sales/csfloat`](sales-csfloat.md) | Per sale | November 1, 2026 |
| [`POST /v1/fx/steam/history`](fx-steam.md#post-v1fxsteamhistory) | Per rate change | December 19, 2026 |

Individual sales have ~99% coverage from about November 1, 2026. Earlier sales, back to April 2020 on CSFloat, exist only for rarely sold items that were still on the marketplace's recent-sales list in October 2026, when cs2.sh started recording them.

CS.MONEY price history starts on December 17, 2026.

CSFloat bids in [`prices/history`](prices-history.md) start on July 17, 2026.

[`archive/steam`](archive-steam.md) `1d` history ends about 30 days before today. Recent days are in `1h`.

The continuous history endpoints have interval-specific request limits. This determines the maximum request range you can query in a single request, though you can still combine several requests. For example, if you wanted 30m `prices/history` data for 180 days, you'd have to combine 2 requests since the maximum request range is 90 days.

| Endpoint | Interval | Maximum request range |
| --- | --- | --- |
| `prices/history` | `5m` | 14 days |
| `prices/history` | `30m` | 90 days |
| `prices/history` | `1h` | 365 days |
| `prices/history` | `1d` | Unlimited |
| `market/buff/history` | `30m` | 90 days |
| `market/buff/history` | `1h` | 365 days |
| `market/buff/history` | `1d` | Unlimited |
| `market/csfloat/history` | `1h` | 365 days |
| `market/csfloat/history` | `1d` | Unlimited |
| `market/steam/history` | `1h` | 90 days |
| `market/steam/history` | `1d` | Unlimited |
