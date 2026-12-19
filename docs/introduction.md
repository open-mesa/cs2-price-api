# Introduction

> https://cs2.sh/docs/introduction

cs2.sh is a price API for Counter-Strike 2 skins: prices, live listings, sales, and orderbooks from every major marketplace, with history back to 2013.

cs2.sh is a price API for the Counter-Strike 2 skin market. It serves prices, live listings, price history, and sale history across Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY. Its data goes deep: OHLC candles from `5m` to `1d` on all seven marketplaces, hourly and daily bid and ask back to 2023, and sale history from real sales back to April 26, 2013.

## Why cs2.sh

- Bid and ask prices for every item on Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY, updated every ~5 minutes
- 14 real-time live operations on Youpin, CSFloat, and Steam: listings with float, paint seed, and stickers, buy orders, seller stores, and search
- OHLC price history at `5m`, `30m`, `1h`, and `1d` intervals for every item on all seven marketplaces, since December 24, 2025
- 3+ years of hourly and daily bid and ask prices, sale volume, and item supply, back to 2023
- 13 years of Steam sale history, back to April 26, 2013, and sale history from real sales on CSFloat (since 2022), BUFF (since 2024), and Youpin (since 2025)
- Individual CSFloat sales with each item's float, paint seed, and stickers, at ~99% coverage since November 1, 2026
- Separate prices for Doppler and Gamma Doppler phases and Case Hardened tiers
- BUFF prices by float and fade range, full-depth Steam orderbooks, and CSFloat buy orders, each with history
- Item liquidity and a schema of ~50,000 CS2 items
- Unlimited requests on every plan, with up to 100 items per request

cs2.sh's goal is to provide the best price data and make it easy to build with - since it tends to be an integral part of a website, automated trading system, bot, or app. We handle all of the headaches that come with continuous, high-frequency data collection (we're at 40 billion+ events and counting) so that you can focus on building what matters to you.

In short, cs2.sh is built with care and a focus on quality. If that's something you value, too, you'll probably like the API :).

## What you get

| Section | Data |
| --- | --- |
| [Prices](prices-overview.md) | Bid and ask prices for every item on seven marketplaces, updated every ~5 minutes. Price history at 5m to 1d intervals, 3+ years of hourly and daily history, and BUFF prices by float and fade. |
| [Live](live-overview.md) | Real-time Youpin, CSFloat, and Steam listings with float, paint seed, and stickers, plus market search, buy orders, seller stores, auctions, and rentals. |
| Sales | [Individual CSFloat sales](individual-sales.md) with their float and stickers, and [sale price and volume history](sale-history.md) for Youpin, BUFF, CSFloat, and Steam, back to 2013. |
| Orderbooks | [CSFloat buy orders](csfloat-orderbook-latest.md) and full-depth [Steam bid and ask books](steam-orderbook-latest.md), both with history. |

By marketplace:

| Marketplace | Prices | Live | Sales | Orderbooks |
| --- | --- | --- | --- | --- |
| Youpin | Yes | Yes | Sale history | - |
| BUFF | Yes, also by float and fade | - | Sale history | - |
| CSFloat | Yes | Yes | Individual sales and sale history | Buy orders |
| Steam | Yes | Yes | Sale history | Bid and ask books |
| Skinport | Yes | - | - | - |
| C5Game | Yes | - | - | - |
| CS.MONEY | Yes | - | - | - |

For how cs2.sh compares with other CS2 price APIs by data and cost, see [CS2 skin price APIs compared](https://cs2.sh/compare/cs2-skin-price-apis).

## Try now

If you'd like to try out the API, you can get a free 24-hour demo key by signing up and pressing Get demo key on your [dashboard](https://cs2.sh/dashboard). It can call every endpoint, with [100 requests, 10 items per request, the last 30 days of history, and 100 live requests](pricing.md#demo-key). We also have a live interactive API demo for all endpoints, which you can view [here](https://cs2.sh/demo).

**Free 24-hour `developer` key**

Sign up & try the API.

For your first requests, see the [Quickstart](quickstart.md). SDKs for Python, TypeScript, and Go are on [GitHub](https://github.com/open-mesa/cs2sh-sdks).

## Support

You should check these docs first, since they cover nearly everything around endpoints, data coverage, plans, and other API-related questions.

For anything else, you can contact us through email ([hello@cs2.sh](mailto:hello@cs2.sh)) or through [Discord](https://discord.gg/5AJemzwBtq) (create a ticket).

**Join our [Discord](https://discord.gg/5AJemzwBtq)**

For announcements & support.
