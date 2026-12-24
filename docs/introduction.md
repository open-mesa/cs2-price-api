# Introduction

> https://cs2.sh/docs/introduction

cs2.sh is a price API for Counter-Strike 2 skins: prices, live listings, sales, and orderbooks from every major marketplace, with history back to 2013.

cs2.sh is a price API for the Counter-Strike 2 skin market. It serves prices, live listings, price history, and sale history across Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY.

<span id="why-cs2sh" className="scroll-mt-24"></span>

## What is cs2.sh?

cs2.sh provides the best market data to developers, traders, websites, and marketplaces, collectively serving 100,000+ end users.

- Bid and ask prices across 7 marketplaces, updated every ~5 minutes
- Live data from Youpin, CSFloat, and Steam across sell listings, buy orders, seller stores, and search.
- OHLC price history at `5m`, `30m`, `1h`, and `1d` intervals since December 2025
- 3+ years of hourly and daily prices, sale volume, and item supply
- Sale history dating back to 2013 on Steam, 2022 on CSFloat, 2024 on BUFF, and 2025 on Youpin
- ~99% of individual CSFloat sales since November 2026, including float, paint seed, and stickers
- Separate pricing for Doppler and Gamma Doppler phases and Case Hardened tiers
- Current and historical BUFF float and fade prices, full-depth Steam orderbooks, and CSFloat buy orders
- Item liquidity and a schema of ~50,000 CS2 items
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
