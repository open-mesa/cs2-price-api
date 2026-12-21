# Introduction

> https://cs2.sh/docs/introduction

cs2.sh is a price API for Counter-Strike 2 skins: prices, live listings, sales, and orderbooks from every major marketplace, with history back to 2013.

cs2.sh is a price API for the Counter-Strike 2 skin market. It serves prices, live listings, price history, and sale history across Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY.

## Why cs2.sh

- Bid and ask prices for every item on all seven marketplaces, updated every ~5 minutes
- 14 real-time live operations on Youpin, CSFloat, and Steam: listings with float, paint seed, and stickers, buy orders, seller stores, and search
- OHLC price history at `5m`, `30m`, `1h`, and `1d` intervals on all seven marketplaces, since December 24, 2025
- 3+ years of hourly and daily bid and ask prices, sale volume, and item supply
- Sale history from real sales: Steam since 2013, CSFloat since 2022, BUFF since 2024, and Youpin since 2025
- Individual CSFloat sales with float, paint seed, and stickers, at ~99% coverage since November 1, 2026
- Separate prices for Doppler and Gamma Doppler phases and Case Hardened tiers
- BUFF prices by float and fade range, full-depth Steam orderbooks, and CSFloat buy orders, each with history
- Item liquidity and a schema of ~50,000 CS2 items
- Steam Community Market exchange rates for all 39 Steam currencies, with history since December 19, 2026
- Unlimited requests on every plan

[Data Coverage](data-coverage.md) has each marketplace's endpoints, refresh rates, and start dates.

cs2.sh's goal is to provide the best price data and make it easy to build with - since it tends to be an integral part of a website, automated trading system, bot, or app. We handle all of the headaches that come with continuous, high-frequency data collection (we're at 40 billion+ events and counting) so that you can focus on building what matters to you.

In short, cs2.sh is built with care and a focus on quality. If that's something you value, too, you'll probably like the API :).

## Try now

If you'd like to try out the API, you can get a free 24-hour demo key by signing up and opening a demo key ticket in our [Discord](https://discord.gg/5AJemzwBtq) with the account ID from your [dashboard](https://cs2.sh/dashboard). It can call every endpoint, within its [limits](pricing.md#demo-key). We also have a live interactive API demo for all endpoints, which you can view [here](https://cs2.sh/demo).

**Free 24-hour `demo` key**

Sign up & try every endpoint.

To set cs2.sh up with an AI coding agent, see the [Quickstart](quickstart.md). SDKs for Python, TypeScript, and Go are on [GitHub](https://github.com/open-mesa/cs2sh-sdks).

## Support

You should check these docs first, since they cover nearly everything around endpoints, data coverage, plans, and other API-related questions.

For anything else, you can contact us through email ([hello@cs2.sh](mailto:hello@cs2.sh)) or through [Discord](https://discord.gg/5AJemzwBtq) (create a ticket).

**Join our [Discord](https://discord.gg/5AJemzwBtq)**

For announcements & support.
