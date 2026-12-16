# cs2.sh - the price API for Counter-Strike 2 skins

cs2.sh is a price API for Counter-Strike 2 skins: the most accurate real-time prices for each major marketplace, with complete price and sale history.

- Real-time prices from BUFF, Youpin, CSFloat, Skinport, C5Game, and Steam
- OHLC history at 5-minute, 30-minute, hourly, and daily intervals
- Full bid/ask prices for all marketplaces, updated every ~5 minutes
- Native support for variant items (Doppler phases)
- Multi-year price archives plus BUFF, Youpin, CSFloat, and Steam sale history
- Full-depth Steam orderbooks and liquidity rankings
- REST API with JSON responses

- Base URL: `https://api.cs2.sh`
- OpenAPI 3.1: https://cs2.sh/openapi.yaml
- Complete documentation: https://cs2.sh/llms-full.txt
- API catalog (RFC 9727): https://cs2.sh/.well-known/api-catalog
- Agent card: https://cs2.sh/.well-known/agent-card.json

Every documentation page is also available as plain Markdown by appending `.md`, for example https://cs2.sh/docs/prices-latest.md.

## API overview

Most current prices update every ~5 minutes, depending on the marketplace. Each marketplace price object has its own `updated_at` and `collected_at`: the first is when the marketplace last updated the price, and the second is when cs2.sh collected it.

All prices are returned in USD by default; set `currency` to convert them to AUD, CAD, CHF, CNY, EUR, GBP, JPY, NZD, or SGD. Items are keyed by `market_hash_name`, and `GET /v1/schema` returns the complete item catalog using the same keys as the price endpoints.

cs2.sh has three types of price-data endpoints:

- **Snapshot:** the latest data available when the request is made.
- **Historical time-series:** continuously growing history built from snapshots. Price and BUFF range history use UTC-aligned OHLC buckets; Steam orderbook history uses sampled snapshots.
- **Archive:** longer-term historical data, including marketplace prices, sale prices, sale volume, and item supply. Archive fields are endpoint-specific and should not be treated as snapshot fields.

Live endpoints query the marketplace on request, and the individual sales endpoint returns single completed sales with the item's float and stickers.

Exact marketplace fields, refresh rates, variant support, and history start dates are maintained in [Data Coverage](docs/data-coverage.md).

These docs are also a read-only MCP server at `https://cs2.sh/mcp`, with tools to search them, read a page, and list every page. It needs no API key. Setup is in the [Quickstart](docs/quickstart.md).

## Make a request

All `/v1` endpoints require a Bearer API key and gzip support. POST endpoints accept JSON bodies and up to 100 items per request.

```bash
curl -X POST https://api.cs2.sh/v1/prices/latest \
  -H "Authorization: Bearer <<YOUR_API_KEY>>" \
  -H "Accept-Encoding: gzip" --compressed \
  -H "Content-Type: application/json" \
  -d '{"items":["USP-S | Printstream (Factory New)"]}'
```

Most item endpoints return an `items` object keyed by `market_hash_name`. GET snapshots return complete datasets and can be large; POST requests return bounded results for known items. Missing data is not a price of zero, and POST responses can contain successful items and per-item errors together.

Current snapshot endpoints, the item schema, and every live operation are available on the Developer plan. History, sale history, individual sales, and liquidity endpoints require Scale.

Live requests (`POST /v1/live/{market}/{operation}`) go to Youpin, CSFloat, or Steam when you make them and return the marketplace's own JSON, or structured rows with `raw_response: false`. Prices stay in the marketplace's own currency. Each operation has a per-minute limit; see [Plans & Pricing](docs/pricing.md).

## Documentation

- [Introduction](docs/introduction.md): What cs2.sh provides and how to try it.
- [Quickstart](docs/quickstart.md): Set up an AI coding agent with the docs in one line, the docs MCP server, the agent-readable docs, and the agent's instructions.
- [Using the API](docs/using-the-api.md): Authentication, GET and POST, items and variants, responses, currency, paging, errors, and limits.
- [Data Coverage](docs/data-coverage.md): Marketplace fields, refresh rates, variant support, and historical coverage.
- [Plans & Pricing](docs/pricing.md): Endpoint access by plan, live limits, and the demo key.

## Prices & history

- [Overview](docs/prices-overview.md): Which price endpoint to use, what ask, bid, and volumes mean, and how OHLC buckets work.
- [`GET /v1/prices/latest`](docs/prices-latest.md): Current prices for every tracked item across the supported marketplaces.
- [`POST /v1/prices/latest`](docs/prices-latest.md): The same current-price data for up to 100 requested items.
- [`POST /v1/prices/history`](docs/prices-history.md): Continuously growing marketplace price OHLC history at 5m, 30m, 1h, and 1d intervals.
- [`POST /v1/archive/history`](docs/archive-history.md): Long-term bid/ask prices, volumes, approximate sale volume, and item supply.
- [`GET /v1/market/buff/latest`](docs/buff-float-latest.md): Current BUFF prices split into float and fade ranges.
- [`POST /v1/market/buff/history`](docs/buff-float-history.md): OHLC history for BUFF float and fade ranges.

## Live listings, buy orders, & more

- [Overview](docs/live-overview.md): How live requests, filters, options, raw and structured responses, paging, limits, and errors work.
- [`GET /v1/live/capabilities`](docs/live-capabilities.md): Machine-readable schemas for every live operation.
- [Youpin live](docs/live-youpin.md): Currency, IDs, listing types, and limits for the Youpin operations.
- [`POST /v1/live/youpin/listings`](docs/live-youpin-listings.md): Every current Youpin listing of one item, including rentals, auctions, and pre-sales.
- [`POST /v1/live/youpin/search`](docs/live-youpin-search.md): Search the Youpin market by readable filters.
- [`POST /v1/live/youpin/buy_orders`](docs/live-youpin-buy-orders.md): Current Youpin buy orders for one item.
- [`POST /v1/live/youpin/float_rank`](docs/live-youpin-float-rank.md): Youpin's float ranking for one item.
- [`POST /v1/live/youpin/listing_detail`](docs/live-youpin-listing-detail.md): One Youpin listing in full.
- [`POST /v1/live/youpin/store`](docs/live-youpin-store.md): A Youpin seller's current inventory.
- [CSFloat live](docs/live-csfloat.md): Currency, item groups, listing types, and limits for the CSFloat operations.
- [`POST /v1/live/csfloat/listings`](docs/live-csfloat-listings.md): Current CSFloat listings for one item, a group, up to 50 names, or a search of the whole market by filters.
- [`POST /v1/live/csfloat/buy_orders`](docs/live-csfloat-buy-orders.md): Current CSFloat buy orders for one item or one listing.
- [`POST /v1/live/csfloat/listing_detail`](docs/live-csfloat-listing-detail.md): One CSFloat listing in full.
- [`POST /v1/live/csfloat/store`](docs/live-csfloat-store.md): A CSFloat seller's current listings.
- [Steam live](docs/live-steam.md): Buyer-total prices, listing groups, and limits for the Steam operations.
- [`POST /v1/live/steam/listings`](docs/live-steam-listings.md): Current Steam Community Market listings for one item or listing group, each with its full listing detail.
- [`POST /v1/live/steam/search`](docs/live-steam-search.md): Search the Steam Community Market by facet.
- [`POST /v1/live/steam/buy_orders`](docs/live-steam-buy-orders.md): The current Steam orderbook for one item.

## Sale history & individual sales

- [Individual sales](docs/individual-sales.md): What a single sale row contains, requests, paging, variants, and coverage.
- [`POST /v1/sales/csfloat`](docs/sales-csfloat.md): Single CSFloat sales of one item with float, paint seed, and stickers.
- [Sale history](docs/sale-history.md): Which sale history endpoint to use and how far back each goes.
- [`POST /v1/archive/youpin`](docs/archive-youpin.md): Youpin sale price history at three independent intervals.
- [`POST /v1/archive/buff`](docs/archive-buff.md): BUFF sale prices and daily total supply as one series per item, since September 2024.
- [`POST /v1/archive/csfloat`](docs/archive-csfloat.md): CSFloat daily average sale prices and sale volume.
- [`POST /v1/archive/steam`](docs/archive-steam.md): Steam median sale prices and sale volume, with daily history since 2013.

## Orderbook data

- [`GET /v1/market/csfloat/latest`](docs/csfloat-orderbook-latest.md): Current CSFloat buy-order books with per-order conditions.
- [`POST /v1/market/csfloat/history`](docs/csfloat-orderbook-history.md): CSFloat buy-order book snapshots over time.
- [`GET /v1/market/steam/latest`](docs/steam-orderbook-latest.md): Current full-depth Steam bid and ask orderbooks.
- [`POST /v1/market/steam/history`](docs/steam-orderbook-history.md): Full-depth Steam orderbook snapshots over time.

## Other misc. endpoints

- [`GET /v1/schema`](docs/schema.md): Complete CS2 item metadata, wears, variants, marketplace ids, and images.
- [`GET /v1/liquidity/items`](docs/liquidity-items.md): Daily liquidity buckets and estimated sale times for every item.
- [`GET /v1/fx`](docs/fx.md): Current exchange rates used for currency conversion.
- [`GET /v1/account`](docs/account.md): Your API key's plan, request and live limits with what's left of each, and the endpoints it can call.
- [`GET /health`](docs/health.md): Public service health status.
- [API Objects](docs/objects.md): Shared request and response object definitions.

## Comparisons

cs2.sh compared with other CS2 skin price APIs, written from each product's public docs and pricing pages. Index: https://cs2.sh/compare

- [cs2.sh vs Pricempire API](https://cs2.sh/compare/cs2sh-vs-pricempire): cs2.sh vs the Pricempire API for CS2 skin prices: unlimited requests, bid and ask every 5 minutes, live listings, OHLC and sale history from $75 a month.
- [cs2.sh vs CSPriceAPI](https://cs2.sh/compare/cs2sh-vs-cspriceapi): cs2.sh vs CSPriceAPI for CS2 skin prices: buy orders on every plan, bid and ask OHLC history, Steam sales from 2013, live listings and what each costs a month.
- [cs2.sh vs SteamAnalyst API](https://cs2.sh/compare/cs2sh-vs-steamanalyst): cs2.sh vs the SteamAnalyst API for CS2 skin prices: each marketplace's bid and ask from $75 a month, intraday OHLC and sale history, live listings and cost.
- [cs2.sh vs SteamWebAPI](https://cs2.sh/compare/cs2sh-vs-steamwebapi): cs2.sh vs SteamWebAPI for CS2 skin prices: buy orders on five marketplaces, OHLC down to 5m, sale history from 2013, unlimited requests and monthly cost.
- [cs2.sh vs CSMarketAPI](https://cs2.sh/compare/cs2sh-vs-csmarketapi): cs2.sh vs CSMarketAPI for CS2 skin prices: every item's bid and ask in one request for a flat $75 a month, or one item per request paid by the credit.
- [cs2.sh vs CSGOSKINS.GG API](https://cs2.sh/compare/cs2sh-vs-csgoskins-gg): cs2.sh vs the CSGOSKINS.GG API for CS2 skin prices: buy orders, sale prices, intraday OHLC history and public display rights from $75 a month, against €179.
- [cs2.sh vs Skinstrack API](https://cs2.sh/compare/cs2sh-vs-skinstrack): cs2.sh vs the Skinstrack API for CS2 skin prices: buy orders on five marketplaces, prices every 5 minutes, OHLC history, sale history and unlimited requests.
- [cs2.sh vs CS2Cap](https://cs2.sh/compare/cs2sh-vs-cs2cap): cs2.sh vs CS2Cap for CS2 skin prices: unlimited bulk bid and ask from $75 a month, bid and ask OHLC history kept longer, full orderbooks and live listings.
- [Pricempire API alternatives](https://cs2.sh/alternatives/pricempire): The best Pricempire API alternatives for CS2 skin prices: cs2.sh with unlimited requests and bid and ask from $75 a month, and six more compared.
- [CSGOSkins API alternatives](https://cs2.sh/alternatives/csgoskins-gg): The best alternatives to the CSGOSKINS.GG API for CS2 skin prices: cs2.sh with buy orders, sale prices and OHLC history from $75 a month, and five more.
- [Steam Web API alternatives for CS2 skin prices](https://cs2.sh/alternatives/steam-web-api): Valve's Steam Web API has no CS2 market price method you can call. What still works after the 2026 rebuild, and why cs2.sh is the replacement for prices.
- [csgobackpack and SteamApis alternatives](https://cs2.sh/alternatives/csgobackpack-and-steamapis): The csgobackpack API returns zero prices and SteamApis moved to v2. What to use now: cs2.sh for Steam sales from 2013, orderbooks and five more marketplaces.
- [CS2 skin price APIs compared](https://cs2.sh/compare/cs2-skin-price-apis): The best CS2 skin price APIs compared: cs2.sh, Pricempire, CSPriceAPI, CS2Cap, SteamAnalyst, SteamWebAPI, CSMarketAPI, Skinstrack and CSGOSKINS.GG.
- [Free and cheap CS2 skin price APIs compared](https://cs2.sh/compare/free-cs2-skin-price-apis): Free CS2 skin price APIs and plans under $25 a month: what each returns, its limits and buy orders, and when to move up to cs2.sh's unlimited requests.
- [Which CS2 marketplaces have a public API?](https://cs2.sh/compare/cs2-marketplace-apis): Steam, BUFF163, Youpin, CSFloat, Skinport, C5Game and DMarket: which has an official API, what it returns and its limits, and one API that covers six.
- [Scraping Steam, BUFF163 and CSFloat yourself vs using a price API](https://cs2.sh/compare/scraping-vs-price-api): What scraping CS2 skin prices yourself takes in 2026: requests per pass, IP addresses, what broke on Steam and why cs2.sh costs less at $75 a month.

## SDKs

- Python: `pip install cs2sh`
- TypeScript: `npm install @cs2sh/client`
- Go: `go get github.com/open-mesa/cs2sh-sdks/go`

Source and examples: https://github.com/open-mesa/cs2sh-sdks

## In this repository

- [docs/](docs/introduction.md): every docs page as Markdown
- [zh-CN/](zh-CN/README.md): 中文文档
- [openapi.yaml](openapi.yaml) and [openapi.json](openapi.json): the OpenAPI 3.1 document

## What is cs2.sh?

cs2.sh is a price API for the Counter-Strike 2 skin market. It serves prices, live listings, price history, and sale history across Youpin, BUFF, CSFloat, Steam, Skinport, and C5Game through one REST API: bid and ask prices for every item updated every ~5 minutes, real-time listings and buy orders, OHLC price history at `5m` to `1d` intervals, and sale history back to 2013.

## What makes cs2.sh different from other CS2 skin price APIs?

cs2.sh is the only CS2 price API that returns both the lowest listing and the highest buy order for all major marketplaces, updated every ~5 minutes, with real-time listings, high-frequency price history, and real sale history behind every price.

- Bid and ask prices for every item on six marketplaces, updated every ~5 minutes, with listing and buy order counts
- Real-time listings, buy orders, seller stores, and search on Youpin, CSFloat, and Steam, each listing with its float, paint seed, and stickers
- OHLC price history at 5-minute to daily intervals for every item, plus 3+ years of hourly and daily history
- Sale price and volume history from real sales on Youpin, BUFF, CSFloat, and Steam, back to 2013 on Steam
- Individual CSFloat sales with each item's float, paint seed, and stickers
- Doppler, Gamma Doppler, and Case Hardened variants priced separately
- BUFF prices by float and fade range, Steam and CSFloat orderbooks, item liquidity, and a schema of every CS2 item

## Which marketplaces does cs2.sh cover?

Six: Youpin (youpin898), BUFF (buff.163.com), CSFloat, the Steam Community Market, Skinport, and C5Game. All six have current prices and OHLC price history. Youpin, CSFloat, and Steam also have live data. Youpin, BUFF, CSFloat, and Steam have sale history, CSFloat and Steam have orderbooks, and BUFF has prices by float and fade range. Every plan includes every marketplace.

## How much does cs2.sh cost?

Developer is $75/month and Scale is $200/month. Both include all six marketplaces, unlimited requests, and live data. Scale adds price history, sale history, individual sales, and higher live limits. See [pricing](https://cs2.sh/pricing) for the full comparison.

## Is there a free trial?

Yes. The [live demo](https://cs2.sh/demo) runs on real data in your browser with no key or signup. For your own key, we have a free 24-hour trial for the developer plan, which includes 100 live requests. You just need to sign up, then press Get demo key on your [dashboard](https://cs2.sh/dashboard).

## Can I get live listings with float, paint seed, and stickers?

Yes. Live endpoints fetch real-time data from Youpin, CSFloat, and Steam when you request it: listings with float, paint seed, and stickers, buy orders, seller stores, listing detail, market search, and Youpin's float ranking. You can filter by price, float, paint seed, phase, and stickers, and sort the results. A request such as `POST /v1/live/csfloat/listings` covers one item on one marketplace. There are 13 live operations, and every plan includes them.

## How often is the data updated?

Latest prices refresh every ~5 minutes on all six marketplaces, and Doppler and other variants every ~5-15 minutes. Every price has `updated_at` and `collected_at` timestamps. Live endpoints are real-time: each request reads the marketplace when you send it, and cs2.sh adds ~20 ms or less. BUFF float and fade ranges update every 10 minutes, Steam orderbooks every ~3-10 minutes, and CSFloat orderbooks every ~10-30 minutes.

## How far back does historical data go?

Up to 13 years, depending on the data. Steam Community Market sale history goes back to April 26, 2013, CSFloat sale history to 2022, hourly and daily bid and ask prices to 2023, BUFF sale history to September 6, 2024, Youpin sale history to November 12, 2025, and OHLC price history at `5m` to `1d` intervals to December 24, 2025.

BUFF float and fade history starts May 19, 2026, Steam orderbook history June 9, 2026, CSFloat orderbook history August 10, 2026, and individual CSFloat sales November 1, 2026. Each interval has a maximum range per request, such as 14 days at `5m` and 90 days at `30m`, and longer exports combine several requests.

## Does cs2.sh have real sale prices, or only listing prices?

Both. Latest prices and price history are listing prices and buy orders. Sale history comes from actual sales: Steam's median sale price and volume, CSFloat's daily average sale price and volume, and sale prices from BUFF and Youpin. Individual sales return single CSFloat sales, one row per sale, with the price, the time, and the item's float, paint seed, and stickers, at ~99% coverage from November 1, 2026.

## Does cs2.sh have Doppler phase and Case Hardened prices?

Yes. Doppler (Phase 1-4, Ruby, Sapphire, Black Pearl), Gamma Doppler (Phase 1-4, Emerald), and Case Hardened (Tier 1-4, Blue Gem) are priced separately from the base item, per marketplace, wherever the marketplace lists them. Variants are also in price history and in Youpin, BUFF, and CSFloat sale history. In a live request, the phase goes in the item name, as in `★ Karambit | Doppler (Factory New) | Phase 4`.

## Can I use cs2.sh with AI coding agents like Claude Code or Codex?

Yes. The docs MCP server at `https://cs2.sh/mcp` lets an agent search and read the docs, and it needs no API key. Every docs page is also available as Markdown by adding `.md` to its URL, with an index at `cs2.sh/llms.txt`, the full docs at `cs2.sh/llms-full.txt`, and an OpenAPI 3.1 spec at `cs2.sh/openapi.yaml`. To start, paste this into your agent: `Read https://cs2.sh/docs/quickstart.md and use the cs2.sh API.`

## Join our [Discord](https://discord.gg/5AJemzwBtq)

For announcements & support.

## about

cs2.sh is a price API for the Counter-Strike 2 skin market. We collect and provide the best data across BUFF, Youpin, CSFloat, Steam, Skinport, and C5Game.

cs2.sh is unique in more than a few ways:

- Full bid/ask prices, updated every 5 minutes
- Completely live data for listings, buy orders, & more
- High-frequency OHLC price history (5 minute - 1 day intervals)
- Long-term bid/ask price data, sale volume, and item supply
- Long-term sale price & sale volume history, all from actual sales
- Individual, per-item sales for CSFloat with ~99% coverage

We collect data for all items, including full support for Dopplers, Case Hardened, and other variants. cs2.sh is also the easiest API to build with if you're using coding agents: we have full documentation, unlimited requests, SDKs, & more.

## supported marketplaces

- [BUFF](https://cs2.sh/buff-api)
- [Youpin](https://cs2.sh/youpin-api)
- [C5Game](https://cs2.sh/c5game-api)
- [CSFloat](https://cs2.sh/csfloat-api)
- [Skinport](https://cs2.sh/skinport-api)
- [Steam](https://cs2.sh/steam-api)

## Free 24-hour `developer` key

Sign up & try the API.

- [Docs](docs/introduction.md)
- [Pricing](https://cs2.sh/pricing)
- [Demo](https://cs2.sh/demo)

---

This repository is generated from https://cs2.sh/llms.txt and the Markdown pages of https://cs2.sh/docs. The site is the source, so changes made here are overwritten.
