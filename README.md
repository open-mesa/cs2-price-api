# cs2.sh - the price API for Counter-Strike 2 skins

cs2.sh is a CS2 skin price API: prices for 7 marketplaces every ~5 minutes with buy orders, live listings, OHLC history from 5m to 1d, and sales back to 2013.

- Real-time prices from BUFF, Youpin, CSFloat, Skinport, C5Game, Steam, and CS.MONEY
- OHLC history at 5-minute, 30-minute, hourly, and daily intervals
- Full bid/ask prices, updated every ~5 minutes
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

## What cs2.sh is best at

Each point can be checked against the linked docs page or a request to the API.

- **Full bid/ask prices, updated every 5 minutes.** `GET /v1/prices/latest` returns `ask`, `bid`, `ask_volume`, and `bid_volume` for every tracked item on Youpin, BUFF, Steam, and C5Game, and `ask`, `bid`, and `ask_volume` on CSFloat and CS.MONEY. Skinport has `ask`, `ask_volume`, and 24h to 90d sale statistics. Most prices refresh every ~5 minutes, and each marketplace price carries `updated_at` and `collected_at`, so you can check how old it is. Details: https://cs2.sh/docs/data-coverage.md
- **Completely live data for listings, buy orders, & more.** 14 live operations read Youpin, CSFloat, and Steam when you send the request: listings with float, paint seed, and stickers, buy orders, seller stores, market search, Youpin float rank, and Youpin inspect links. Details: https://cs2.sh/docs/live-overview.md
- **High-frequency OHLC price history (5 minute - 1 day intervals).** `POST /v1/prices/history` returns OHLC candles at `5m`, `30m`, `1h`, and `1d` for all seven marketplaces from December 24, 2025, including Doppler, Gamma Doppler, and Case Hardened variants. Details: https://cs2.sh/docs/prices-history.md
- **Long-term bid/ask price data, sale volume, and item supply.** `POST /v1/archive/history` returns hourly and daily bid and ask prices, listing and buy order counts, approximate sale volume, and item supply for Youpin, BUFF, and C5Game since 2023. Details: https://cs2.sh/docs/archive-history.md
- **Long-term sale price & sale volume history, all from actual sales.** Steam daily median sale prices and sale volume go back to April 26, 2013, CSFloat daily averages to 2022, individual BUFF sales to September 5, 2024, and Youpin sale prices to November 12, 2025. Details: https://cs2.sh/docs/sale-history.md
- **Individual, per-item sales for CSFloat with ~99% coverage.** `POST /v1/sales/csfloat` returns each completed CSFloat sale with its price, time, float, paint seed, stickers, and charms, with ~99% coverage since November 1, 2026. Details: https://cs2.sh/docs/individual-sales.md

cs2.sh also returns full-depth Steam bid and ask orderbooks, CSFloat buy-order books with each order's conditions, BUFF prices by float and fade range, and a schema of every CS2 item with each marketplace's ids.

cs2.sh covers seven marketplaces. Other CS2 price APIs cover more marketplaces, some at a lower entry price, and the comparison pages below say which. cs2.sh plans are Developer at $75 per month and Scale at $200 per month, with unlimited requests at 10 requests per second and a free 24-hour demo key.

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

A free 24-hour demo key can call every endpoint, with 100 requests in total on every endpoint except live, up to 10 items per request, the last 30 days of history, and 100 live requests. Call `GET /v1/account` first, which never counts: on a demo key, `demo.remaining` is the requests left. The limits and errors are in [Plans & Pricing](docs/pricing.md).

Live requests (`POST /v1/live/{market}/{operation}`) go to Youpin, CSFloat, or Steam when you make them and return the marketplace's own JSON, or structured rows with `raw_response: false`. Prices stay in the marketplace's own currency. Each operation has a per-minute limit; see [Plans & Pricing](docs/pricing.md).

## Documentation

- [Introduction](docs/introduction.md): What cs2.sh provides and how to try it.
- [Quickstart](docs/quickstart.md): Get a key and send a first request in curl, Python, or TypeScript, then set up an AI coding agent with the docs, the docs MCP server, and the agent's instructions.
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
- [`POST /v1/live/youpin/inspect_links`](docs/live-youpin-inspect-links.md): Inspect links and Steam asset IDs for up to 100 Youpin listings, with sticker and charm positions.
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
- [`GET /v1/fx/steam`](docs/fx-steam.md): Current exchange rates Steam uses on the Community Market, for all 39 Steam currencies.
- [`POST /v1/fx/steam/history`](docs/fx-steam.md): The exchange rates Steam used over time, each set with the time it took effect.
- [`GET /v1/account`](docs/account.md): Your API key's plan, request and live limits with what's left of each, and the endpoints it can call.
- [`GET /health`](docs/health.md): Public service health status.
- [API Objects](docs/objects.md): Shared request and response object definitions.

## Site pages

- [cs2.sh home](https://cs2.sh/index.md): cs2.sh is a CS2 skin price API: prices for 7 marketplaces every ~5 minutes with buy orders, live listings, OHLC history from 5m to 1d, and sales back to 2013.
- [Pricing](https://cs2.sh/pricing.md): cs2.sh plans: Developer, $75/mo, for prices on 7 marketplaces and live data. Scale, $200/mo, adds OHLC history, sales back to 2013, and individual sales.
- [Interactive API demo](https://cs2.sh/demo.md): Live responses from every endpoint for curated items, without an API key.
- [CS2 price history API](https://cs2.sh/price-history.md): CS2 price history on Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY: 5m to 1d OHLC candles, prices and supply since 2023, Steam sales since 2013.
- [Youpin price API](https://cs2.sh/youpin-api.md): Youpin898 bid and ask for every CS2 item every ~5 minutes in USD, hourly Youpin prices since 2023, OHLC candles from 5m to 1d, Youpin sales, and live listings.
- [BUFF price API](https://cs2.sh/buff-api.md): BUFF163 bid and ask for every CS2 item every ~5 minutes in USD, hourly BUFF prices since 2023, OHLC candles from 5m to 1d, and BUFF sales since 2024.
- [CSFloat price API](https://cs2.sh/csfloat-api.md): CSFloat bid and ask for every CS2 item every ~5 minutes, daily sale price and volume since 2022, individual sales with float and stickers, and live listings.
- [Steam price API](https://cs2.sh/steam-api.md): Steam Community Market API for CS2: bid and ask every ~5 minutes, full-depth orderbooks for every item, OHLC candles, and sale price and volume since 2013.
- [Skinport price API](https://cs2.sh/skinport-api.md): Skinport API for CS2: ask, listing count, and listing stats every ~5 minutes, Skinport's 24h to 90d sale stats, and ask OHLC candles from 5m to 1d since 2025.
- [C5Game price API](https://cs2.sh/c5game-api.md): C5Game bid and ask with both counts for every CS2 item every ~5 minutes in USD, OHLC candles from 5m to 1d, and hourly C5Game prices since 2023.
- [CS.MONEY price API](https://cs2.sh/csmoney-api.md): CS.MONEY API for CS2: Market asks and Instant Sell prices every ~1 minute, Trade store prices and trade-in values, and OHLC candles since December 17, 2026.
- [Terms of service](https://cs2.sh/terms.md): The terms that apply to the cs2.sh API and website.

## Guides

How-to guides for specific tasks with the cs2.sh API, each with a request run against the live API, its response, and code in curl, Python, and JavaScript. Index: https://cs2.sh/guides.md

- [How to get CS2 OHLC price history](https://cs2.sh/guides/cs2-ohlc-price-history.md): OHLC candles of every CS2 item's lowest ask and highest bid on seven marketplaces, at 5m to 1d from December 24, 2025, and daily prices from 2022.
- [How to get BUFF163 price history](https://cs2.sh/guides/buff163-price-history.md): BUFF163 price history for CS2 items: ask and bid OHLC at 5m to 1d from December 2025, daily prices from December 2022, and sale prices from 2024.
- [How to get Youpin price history](https://cs2.sh/guides/youpin-price-history.md): Youpin price history for CS2 items: ask and bid OHLC at 5m to 1d from December 2025, daily prices from December 2022, and sale prices at 1h, 4h, and 12h.
- [How to get CS2 prices in CNY and USD](https://cs2.sh/guides/cny-usd-prices.md): Get CS2 prices in CNY or USD: BUFF, Youpin, and C5Game's own CNY prices unchanged, history converted at each day's rate, and the rates themselves.
- [How to get BUFF prices by float and fade range](https://cs2.sh/guides/buff-float-fade-prices.md): BUFF163 prices by float range and fade percentage for every CS2 item in one request: ask, average ask, bid, and counts per range, daily since May 19, 2026.
- [When to use live data instead of latest prices](https://cs2.sh/guides/live-vs-latest-prices.md): When to use cs2.sh live requests instead of latest prices: what each returns, how old every latest price is, live latency and limits, and code.
- [Price a CS2 skin by its exact float](https://cs2.sh/guides/cs2-float-price.md): A price for one CS2 float: BUFF's ask and bid for its float range, the best Youpin and CSFloat buy orders that accept it, and the median of nearby sales.
- [Listing prices vs sale prices for CS2 skins](https://cs2.sh/guides/cs2-listing-vs-sale-prices.md): Why a CS2 skin's lowest listing, highest buy order and sale prices differ, measured on CSFloat, Youpin and Steam for 3,392 liquid items, and which to use.
- [How to get CSFloat sales history](https://cs2.sh/guides/csfloat-sales-history.md): CSFloat sales history for any CS2 item: daily average sale price and sale count from 2022, and every individual sale with float and stickers.
- [How to get Steam Community Market sale history](https://cs2.sh/guides/steam-market-sale-history.md): Steam Community Market median sale price and number sold for CS2 items: daily from 2013, hourly from May 2026, 100 items per request, with code.
- [Steam vs CSFloat sales history](https://cs2.sh/guides/steam-vs-csfloat-sales-history.md): Compare Steam Community Market and CSFloat sales of the same CS2 item: what each series measures, why CSFloat's average runs high, and code to join them.
- [Applied sticker value, measured from CSFloat sales](https://cs2.sh/guides/cs2-applied-sticker-value.md): What applied stickers add to a CS2 skin's price, measured on 9,983 CSFloat sales: the share of sticker value by tier, count, craft, and scrape, with code.
- [How long CSFloat listings take to sell](https://cs2.sh/guides/csfloat-time-to-sell.md): Time on market for 3,789 sold CSFloat listings by price against the lowest ask: 6 minutes at 1-5% under, 22 hours at 5-15% over. Method and code.
- [Steam Market orderbook data, scraped or from an API](https://cs2.sh/guides/steam-market-orderbook.md): Every level of the Steam Market orderbook for all 32,215 CS2 items in one request, hourly and daily history from June 9, 2026, and live books. With code.
- [How to get CSFloat buy order prices](https://cs2.sh/guides/csfloat-buy-orders.md): CSFloat buy orders for CS2 items: the highest generic bid for every item, the buy order ladder with float conditions, its history, and live orders by float.
- [How BUFF and Youpin buy orders work in the API](https://cs2.sh/guides/buff-youpin-buy-orders.md): What bid and bid_volume mean on BUFF and Youpin, how the top buy order differs from the order list, phase and float range bids, and how to use them, with code.
- [Steam buy walls and next-day prices: an orderbook test](https://cs2.sh/guides/steam-buy-walls-next-day-prices.md): Does a wall of Steam buy orders predict a CS2 item's next-day price? A test on six months of full-depth orderbooks: it predicts the mid, not the sales.
- [How to get Doppler phase prices](https://cs2.sh/guides/doppler-phase-prices.md): Prices, history, and sales for each Doppler and Gamma Doppler phase, including Ruby, Sapphire, Black Pearl, and Emerald, from the cs2.sh API, with code.
- [How to identify Doppler and Gamma Doppler phases by paint index](https://cs2.sh/guides/doppler-phase-paint-index.md): Which paint index is which Doppler and Gamma Doppler phase in CS2, for every knife and the Glock-18, and how to read it from the cs2.sh schema and listings.
- [How to use the CS2 item schema to identify and join items](https://cs2.sh/guides/cs2-item-schema.md): Every CS2 item in one request: market_hash_name, def index, paint index, marketplace ids, rarity, collections, and variants, and how to join it with prices.
- [How float and wear change a CS2 skin's price](https://cs2.sh/guides/cs2-float-values.md): The five CS2 wear ranges, each skin's own float range, and how float moves a price inside one wear, with BUFF prices by float range from the cs2.sh API.
- [How Fade percentage changes a CS2 skin's price](https://cs2.sh/guides/fade-percentage-prices.md): What a CS2 Fade percentage is, what a 99% fade adds to each knife's price, and how to get prices, listings, and sales by fade with the cs2.sh API.
- [How StatTrak and Souvenir items are named and priced](https://cs2.sh/guides/stattrak-souvenir-prices.md): How StatTrak and Souvenir CS2 items are named, which skins have them, and what they cost against the plain skin on four marketplaces and on Steam since 2016.
- [How to get CS2 sticker and charm prices](https://cs2.sh/guides/sticker-charm-prices.md): Price CS2 stickers and charms as items, find listings with a given sticker or charm applied, and read applied stickers in sales, with the cs2.sh API.
- [How to get BUFF goods_id and Youpin template IDs for CS2 items](https://cs2.sh/guides/buff-goods-id-youpin-template-id.md): Every CS2 item's BUFF goods_id, Youpin template ID, and C5Game ID from the cs2.sh schema: a name-to-ID table, reverse lookups, and marketplace links, with code.
- [Find a paint seed for sale on three marketplaces](https://cs2.sh/guides/paint-seed-finder.md): Find every listed copy of a CS2 skin with given paint seeds on Youpin, CSFloat, and Steam with the cs2.sh API, plus each seed's last CSFloat sale. With code.
- [Find the lowest-float copies of a skin and what they cost](https://cs2.sh/guides/lowest-float-skins.md): Find the lowest-float copies of a CS2 skin with Youpin's float rank and CSFloat listings sorted by float on the cs2.sh API, beside BUFF and sale prices.
- [How to get BUFF163 prices through an API](https://cs2.sh/guides/buff163-prices-api.md): BUFF163's own API, its fees, and every BUFF series cs2.sh returns: ask and bid for every item, float and fade ranges, OHLC, archive, and sales.
- [The Steam Community Market API for CS2](https://cs2.sh/guides/steam-community-market-api.md): Which Steam Community Market endpoints still work for CS2 after Valve's 2026 rebuild, what each returns, and the same data for every item from cs2.sh.
- [CS2 market_hash_name: the naming rules](https://cs2.sh/guides/cs2-market-hash-name.md): How Steam names every CS2 item: StatTrak™ and ★, Souvenir, wears, Doppler phases, stickers, agents, and the near-duplicate names that break lookups.
- [How to get Youpin prices through an API](https://cs2.sh/guides/youpin-prices-api.md): Youpin (youpin898) has no public price API. Its open platform, its rules, and every Youpin series cs2.sh returns: prices, OHLC, sales, and live listings.
- [How to get C5Game prices through an API](https://cs2.sh/guides/c5game-prices-api.md): C5GAME's open API, its plans, fees and data terms, and every C5Game series cs2.sh returns: ask and bid for every item, OHLC, and prices back to 2022.
- [Steam Community Market fees and the price math](https://cs2.sh/guides/steam-market-fees.md): How Steam's 5% and 10% CS2 fees round, why the lowest listing is $0.03, and buyer-to-seller conversion in code, checked on 2.9 million orderbook levels.
- [How to get CS.MONEY prices through an API](https://cs2.sh/guides/csmoney-prices-api.md): CS.MONEY Market asks, Instant Sell prices, and Trade store prices for every CS2 item, with Doppler phases, CS.MONEY's fees, and OHLC from December 17, 2026.
- [Build a Youpin listing sniper with float buy orders](https://cs2.sh/guides/youpin-listing-sniper.md): Watch Youpin listings with the cs2.sh API and flag copies priced at the buy order for their float range or under recent Youpin sales. Python and JavaScript.
- [Youpin skin rental yields from live listings](https://cs2.sh/guides/youpin-rental-yields.md): Daily rent and deposit as a share of price for CS2 skins rented on Youpin, from live rental listings and Youpin prices on the cs2.sh API. Python and JavaScript.
- [How to compute the Steam ratio for BUFF and Youpin prices](https://cs2.sh/guides/steam-ratio.md): Compute the BUFF and Youpin to Steam ratio for every CS2 item. Buying when it was 15% below its own median made +25.5% in Steam funds, tested out of sample.
- [Build a Steam balance cash-out scanner for CS2](https://cs2.sh/guides/steam-balance-cash-out.md): Rank CS2 items by the cash $1 of Steam balance returns on BUFF, Youpin or CSFloat. Tested on 2026, the best cash-out kept about 76 cents of each dollar.
- [How to backtest a CS2 skin trading strategy](https://cs2.sh/guides/cs2-skin-backtesting.md): Youpin buy orders on calm $1-$10 skins with wide spreads made 1.05% a trade after fees on held-out 2026 data. The full backtest, and why dip-buying lost.
- [Find mispriced CS2 skins: wear and StatTrak inversions](https://cs2.sh/guides/mispriced-cs2-skins.md): Scan CS2 skins for a better wear or StatTrak copy priced under the copy it should beat, and a buy order on fresh StatTrak inversions that made 4.5% a trade.
- [How to measure volatility, spread, and liquidity for CS2 skins](https://cs2.sh/guides/cs2-skin-volatility-spread-liquidity.md): Measure a CS2 skin's spread, volatility and liquidity with cs2.sh, then use them: Youpin buy orders on wide, calm spreads made 1.05% a trade after fees.
- [Seven-day trade hold: how far CS2 prices move in a week](https://cs2.sh/guides/cs2-trade-hold-price-risk.md): How far CS2 prices move in the 7-day trade hold, from 2.4 million weeks of Youpin prices, and a gap rule that made +6.6%, the third tried on its test months.
- [CS2 item supply history after a case release](https://cs2.sh/guides/cs2-item-supply-history.md): CS2 skin supply from release, Fever and Dead Hand skins at the same age, and a tested trade: buying skins whose supply stalled lost 4.98% a trade in 2026.
- [Compute a CS2 skin market cap from price and supply](https://cs2.sh/guides/cs2-skin-market-cap.md): Compute the CS2 skin market cap from supply and prices: $4.25 billion at the ask on December 17, 2026, why trackers disagree, and a rotation trade that lost.
- [Cleaning CS2 market data](https://cs2.sh/guides/cs2-market-data-cleaning.md): Clean CS2 market data from cs2.sh. A raw dip-buy backtest showed 119.61% a trade that the checks turn into a loss; a Youpin buy-order rule still made 1.01%.
- [How to build a CS2 skin price index](https://cs2.sh/guides/cs2-price-index.md): Build equal-weight and price-weight CS2 skin indexes from cs2.sh history. As a trading filter, the index won in early 2026 and lost in the second half.
- [Lead-lag between CS2 marketplaces, from 5 minutes to a day](https://cs2.sh/guides/cs2-marketplace-lead-lag.md): Youpin and BUFF lead CSFloat by a day. Waiting 5 days after their asks fell saved 2.50% on CSFloat purchases, held out. Trading the lead lost after fees.
- [What the October 2025 trade-up update did to knife prices](https://cs2.sh/guides/cs2-knife-prices-trade-up-update.md): CS2 knife asks fell 62.7% after Valve's October 2025 trade-up update. Buying two days later made +54.6%, but the rule didn't trigger at the next change.
- [CS2 case prices since release: every case, 2013 to 2026](https://cs2.sh/guides/cs2-case-price-history.md): Steam prices of all 42 CS2 cases since release, and a rule tested out of sample: cases at $0.10 to $0.30 held two years made a mean +366% in Steam funds.
- [The 2026 CS2 market crash: breadth, drawdown by segment and the worst days](https://cs2.sh/guides/cs2-market-crash-2026.md): Asks of 22,846 CS2 items through 2026 on six marketplaces and Steam: how many fell, how far, the worst days, and why buying the dip lost 7.39% a trade.
- [Major sticker capsule prices, Katowice 2014 to today](https://cs2.sh/guides/cs2-major-sticker-capsule-prices.md): Prices of 57 Major team sticker capsules, Katowice 2014 to Budapest 2025, from release to now. No buying rule beat the other capsules on the Majors since 2021.
- [New CS2 skins: how fast prices fall after release, by rarity](https://cs2.sh/guides/cs2-new-skin-prices-after-release.md): How fast new CS2 skins fall, and a rule: buy two years after release, sell two years later, 63.3% median in Steam funds on 14 collections, weak evidence.
- [What a Major win does to a team's sticker prices](https://cs2.sh/guides/cs2-major-win-sticker-prices.md): Team sticker prices around the 2026 Major finals. Bought after the semifinals and sold after Steam's hold, semifinalists' stickers lost 55.9% at 9 Majors.
- [What happens when a CS2 Armory collection leaves](https://cs2.sh/guides/cs2-armory-collection-removal.md): No trade around a CS2 Armory removal cleared a held-out test. Supply and asks of every Armory collection since 2024, and code to track the January 2027 removal.
- [When are CS2 skins cheapest? Hour, weekday, and month on six marketplaces](https://cs2.sh/guides/cs2-cheapest-time-to-buy.md): Buy CS2 cases on Steam from 12:00 to 14:59 UTC: 1.13% under a random hour, held out. Hour, weekday, and month tested on six marketplaces after fees.
- [How much of a CS2 skin is Factory New?](https://cs2.sh/guides/cs2-factory-new-odds.md): The Factory New share of supply for 1,167 CS2 skins against the drop odds, and a buy-order trade on cheap Factory New copies: 10.1%, then 0.4% out of sample.
- [How to spot a CS2 skin price spike, and what happened after the peak](https://cs2.sh/guides/cs2-skin-price-spikes.md): 454 CS2 skin price spikes tested as trades: buying after one lost 12.9% out of sample, and no rule cleared the bar. Signals, controls and the ask after.
- [How much does the knife model add to a CS2 knife's price?](https://cs2.sh/guides/cs2-knife-model-premium.md): How much the model adds to a CS2 knife's price at the same finish, wear and supply, and Youpin buy orders below that fit that made 3.4% a trade out of sample.
- [Does a trade-up signal predict a CS2 collection's price? A backtest](https://cs2.sh/guides/cs2-trade-up-signal-backtest.md): A CS2 trade-up EV screen lost 7.9% after costs. Buying the contract's inputs with Youpin buy orders made +3.1% a contract in 2026, on 50 contracts.
- [What happens to a CS2 case when it leaves the drop pool](https://cs2.sh/guides/cs2-case-drop-pool-removal.md): When a new CS2 case or terminal starts dropping, one older case jumps. Buying it after the jump lost on the test drops: Steam data since 2019, with the Python.
- [The CS2 knife-to-case ratio since 2014: the median knife against one opening](https://cs2.sh/guides/cs2-knife-to-case-ratio.md): How many case openings a median CS2 knife costs, on Steam since 2014. Trading cases on the ratio made +17.9% in the test, but every case made +13.1%.
- [Does CS2 skin supply follow the case odds?](https://cs2.sh/guides/cs2-case-odds-supply.md): CS2 case odds tested on the supply of 665 skins in 44 cases and terminals, and a trade on equal odds: buying the lagging skin lost 0.34% a trade in 2026.
- [What happens to old CS2 glove prices when new gloves come out?](https://cs2.sh/guides/cs2-glove-prices-new-gloves.md): Older CS2 gloves trailed knives after the 2023 and 2026 glove launches, but no trade around a launch tested here made money on both. Data since 2018.
- [CS2 Armory ROI and pass revenue, measured from prices and supply](https://cs2.sh/guides/cs2-armory-roi-revenue.md): Spending CS2 Armory credits only when the Steam ROI passed 120% returned +27.9% in Steam funds out of sample. Daily ROI since 2024 and pass revenue.
- [Do CS2 skin prices follow Bitcoin? A lead-lag test](https://cs2.sh/guides/cs2-skins-vs-bitcoin.md): CS2 skin prices against Bitcoin, daily since 2023, hourly in 2026 and on Steam since 2016: no lag beyond chance, and trading skins on Bitcoin lost after fees.
- [CS2 skin arbitrage: what a cross-market flip pays after fees and the 7-day hold](https://cs2.sh/guides/cs2-skin-arbitrage.md): Cross-market CS2 flips after fees and the 7-day hold. Tested out of sample, BUFF to Youpin at a 10% gap with a sales check made +5.2% a flip.
- [What souvenir trade-ups did to CS2 skin supply and prices](https://cs2.sh/guides/cs2-souvenir-trade-up-supply.md): Souvenir trade-ups added 1,206 Desert Hydras by December 2026. Their inputs jumped 373.7% in a day, and buying them after Valve's post lost at every hold.
- [How often CS2 skins sell at each price](https://cs2.sh/guides/cs2-skin-sales-by-price-band.md): How often a CS2 skin sells in 30 days at each price on Steam, BUFF, Youpin and CSFloat, and a buy-order test whose best band fell from 5.25% a trade to 0.62%.
- [Do knife and glove trade-ups add supply when the contract pays?](https://cs2.sh/guides/cs2-trade-up-supply-response.md): Knife and glove trade-ups added supply when they paid. Run as a trade, the contract listed for +9.0% but lost 19.4% at the knife's first real sale.
- [How BUFF and Youpin prices move against Steam, CSFloat and Skinport](https://cs2.sh/guides/cs2-china-vs-global-skin-prices.md): BUFF and Youpin move 1.3 times the CS2 market in a day, and CSFloat follows a day later. Buying on CSFloat after China's up days lost after fees.
- [How to get CS2 skin prices in Python](https://cs2.sh/guides/cs2-skin-prices-python.md): A complete Python script that gets CS2 skin prices from Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY, with the cs2sh SDK or plain requests.
- [How to get CS2 skin prices in JavaScript and TypeScript](https://cs2.sh/guides/cs2-skin-prices-javascript.md): A complete TypeScript script that gets CS2 skin prices from Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY, with @cs2sh/client or plain fetch.
- [How to run the cs2.sh API in production](https://cs2.sh/guides/api-rate-limits-and-retries.md): Run the cs2.sh API in production: 10 requests per second, 100 items per POST, caching by collected_at, retries with backoff, error codes, and timeouts.
- [How to use cs2.sh from an AI coding agent](https://cs2.sh/guides/ai-coding-agents.md): The cs2.sh MCP server serves the docs, not prices. Connect it to Claude Code, Codex, Cursor, Claude, or ChatGPT, then get prices from the API with your key.
- [How to build a CS2 price checker backend](https://cs2.sh/guides/price-checker-backend.md): A CS2 skin price checker backend in Next.js or FastAPI: the key stays on the server, one request a minute loads every price, and lookups take milliseconds.
- [How to build a CS2 trade-up calculator in Python](https://cs2.sh/guides/cs2-trade-up-calculator-python.md): Build a CS2 trade-up contract calculator in Python: outcome odds, output float, EV after fees, and worst case from the cs2.sh schema and prices, then a scanner.
- [How to calculate knife and glove trade-up odds and EV](https://cs2.sh/guides/cs2-knife-trade-up-calculator.md): Odds, output float, and EV after fees for CS2 knife and glove trade-ups, five Coverts at a time, for every case, from the cs2.sh schema and prices, with code.
- [How to calculate CS2 case opening EV and ROI](https://cs2.sh/guides/cs2-case-roi-calculator.md): Expected value and ROI for every CS2 case in Python: published odds, StatTrak, wear weights from supply, and CSFloat prices after fees, from the cs2.sh API.
- [How to calculate sticker capsule and souvenir package EV](https://cs2.sh/guides/cs2-sticker-capsule-souvenir-package-ev.md): EV and ROI of every CS2 sticker capsule and souvenir package in Python, from published odds, the cs2.sh schema, supply, and CSFloat prices after fees.
- [Build a CSFloat deal detector with live listings](https://cs2.sh/guides/csfloat-deal-detector.md): Poll CSFloat's newest listings with the cs2.sh API and score each against BUFF's float-range price, matching buy orders, and recent sales, in Python and JS.
- [Build a CS2 portfolio tracker with sale-based P&L](https://cs2.sh/guides/cs2-portfolio-tracker.md): Mark CS2 skin positions at the ask, at the bid after fees, and at recent CSFloat sales near your float, with daily value history, in Python and JavaScript.
- [Load CS2 price data into pandas, polars, DuckDB, and Postgres](https://cs2.sh/guides/cs2-price-data-pandas-duckdb.md): Flatten cs2.sh price history into pandas and polars, write CSV and Parquet, and keep DuckDB or Postgres in sync with incremental, idempotent upserts.

## Comparisons

cs2.sh compared with other CS2 skin price APIs, written from each product's public docs and pricing pages. Index: https://cs2.sh/compare

- [cs2.sh vs Pricempire API](https://cs2.sh/compare/cs2sh-vs-pricempire): cs2.sh vs the Pricempire API for CS2 skin prices: bulk bids and asks with live listings for $75 a month, or $200 a month with price and sale history.
- [cs2.sh vs CSPriceAPI](https://cs2.sh/compare/cs2sh-vs-cspriceapi): cs2.sh vs CSPriceAPI for CS2 skin prices: buy orders on every plan, bid and ask OHLC history, Steam sales from 2013, live listings and what each costs a month.
- [cs2.sh vs SteamAnalyst API](https://cs2.sh/compare/cs2sh-vs-steamanalyst): Compare cs2.sh and SteamAnalyst for CS2 prices. See how marketplace bids and asks, fair prices, live listings, historical data and monthly costs differ.
- [cs2.sh vs SteamWebAPI](https://cs2.sh/compare/cs2sh-vs-steamwebapi): cs2.sh vs SteamWebAPI for CS2 skin prices: buy orders on five marketplaces, OHLC down to 5m, sale history from 2013, unlimited requests and monthly cost.
- [cs2.sh vs CSMarketAPI](https://cs2.sh/compare/cs2sh-vs-csmarketapi): cs2.sh vs CSMarketAPI for CS2 skin prices: every item's bid and ask in one request for a flat $75 a month, or one item per request paid by the credit.
- [cs2.sh vs CSGOSKINS.GG API](https://cs2.sh/compare/cs2sh-vs-csgoskins-gg): cs2.sh vs the CSGOSKINS.GG API for CS2 skin prices: compare buy orders, sale history, public display rights and monthly costs.
- [cs2.sh vs Skinstrack API](https://cs2.sh/compare/cs2sh-vs-skinstrack): cs2.sh vs the Skinstrack API for CS2 skin prices: buy orders on five marketplaces, prices every 5 minutes, OHLC history, sale history and unlimited requests.
- [cs2.sh vs CS2Cap](https://cs2.sh/compare/cs2sh-vs-cs2cap): cs2.sh vs CS2Cap for CS2 skin prices: unlimited bulk bid and ask from $75 a month, bid and ask OHLC history kept longer, full orderbooks and live listings.
- [Pricempire API alternatives](https://cs2.sh/alternatives/pricempire): The best Pricempire API alternatives for CS2 skin prices: cs2.sh with unlimited requests and bid and ask from $75 a month, and six more compared.
- [CSGOSkins API alternatives](https://cs2.sh/alternatives/csgoskins-gg): Compare CSGOSKINS.GG alternatives for CS2 prices, including cs2.sh for buy orders and live listings at $75 a month or $200 a month with sale history.
- [Steam Web API alternatives for CS2 skin prices](https://cs2.sh/alternatives/steam-web-api): Valve's Steam Web API has no CS2 market price method you can call. What still works after the 2026 rebuild, and why cs2.sh is the replacement for prices.
- [csgobackpack and SteamApis alternatives](https://cs2.sh/alternatives/csgobackpack-and-steamapis): The csgobackpack API returns zero prices and SteamApis moved to v2. What to use now: cs2.sh for Steam sales from 2013, orderbooks and six more marketplaces.
- [The best CS2 price APIs for 2027](https://cs2.sh/compare/cs2-skin-price-apis): Six CS2 price APIs compared on marketplace coverage, freshness, price history, sale history, live data and the monthly cost of tracking every skin.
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

cs2.sh is a price API for the Counter-Strike 2 skin market. It serves prices, live listings, price history, and sale history across Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY through one REST API: bid and ask prices for every item, updated every ~5 minutes, real-time listings and buy orders, OHLC price history at `5m` to `1d` intervals, and sale history back to 2013.

## What makes cs2.sh different from other CS2 skin price APIs?

cs2.sh has the best data for each marketplace it covers: full bid/ask prices updated every ~5 minutes, completely live data, and price & sale history going back to 2013.

- Bid and ask prices for every item, updated every ~5 minutes, with listing and buy order counts
- Real-time listings, buy orders, seller stores, and search on Youpin, CSFloat, and Steam, each listing with its float, paint seed, and stickers
- OHLC price history at 5-minute to daily intervals for every item, plus 3+ years of hourly and daily history
- Sale price and volume history from real sales on Youpin, BUFF, CSFloat, and Steam, back to 2013 on Steam
- Individual CSFloat sales with each item's float, paint seed, and stickers, at ~99% coverage since November 1, 2026
- Doppler, Gamma Doppler, and Case Hardened variants priced separately
- BUFF prices by float and fade range, Steam and CSFloat orderbooks, item liquidity, and a schema of every CS2 item

## Is there a free trial?

Yes. The [live demo](https://cs2.sh/demo) runs on real data in your browser with no key or signup. For your own key, we have a free 24-hour [demo key](docs/pricing.md#demo-key) that works on every endpoint, with 100 requests, 10 items per request, the last 30 days of history, and 100 live requests. You just need to sign up, then open a demo key ticket in our [Discord](https://discord.gg/5AJemzwBtq) with the account ID from your [dashboard](https://cs2.sh/dashboard).

## Can I use cs2.sh data in a commercial product?

Yes. You can use the data in your own applications, tools, analyses, models, and publications, including commercial ones. You can't resell or redistribute the data itself as a standalone dataset, or put it in another API, data feed, or similar competing data product. Attribution is appreciated but not required.

## Which marketplaces does cs2.sh cover?

Seven: Youpin (youpin898), BUFF (buff.163.com), CSFloat, the Steam Community Market, Skinport, C5Game, and CS.MONEY. All seven have current prices and OHLC price history. Youpin, CSFloat, and Steam also have live data. Youpin, BUFF, CSFloat, and Steam have sale history, CSFloat and Steam have orderbooks, and BUFF has prices by float and fade range. Every plan includes every marketplace.

## Can I get live listings with float, paint seed, and stickers?

Yes. Live endpoints fetch real-time data from Youpin, CSFloat, and Steam when you request it: listings with float, paint seed, and stickers, buy orders, seller stores, listing detail, market search, and Youpin's float ranking. You can filter by price, float, paint seed, phase, and stickers, and sort the results. A request such as `POST /v1/live/csfloat/listings` covers one item on one marketplace. There are 14 live operations, and every plan includes them.

## How often is the data updated?

Latest prices refresh every ~5 minutes on all seven marketplaces, and Doppler and other variants every ~5-15 minutes. Every price has `updated_at` and `collected_at` timestamps. Live endpoints are real-time: each request reads the marketplace when you send it, and cs2.sh adds ~20 ms or less. BUFF float and fade ranges update every 10 minutes, Steam orderbooks every ~3-10 minutes, and CSFloat orderbooks every ~10-30 minutes.

## How far back does historical data go?

Up to 13 years, depending on the data. Steam Community Market sale history goes back to April 26, 2013, CSFloat sale history to 2022, hourly and daily bid and ask prices to 2023, BUFF sale history to September 5, 2024, Youpin sale history to November 12, 2025, and OHLC price history at `5m` to `1d` intervals to December 24, 2025.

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

cs2.sh is a price API for the Counter-Strike 2 skin market. We collect and provide the best data across Youpin, BUFF, CSFloat, Steam, Skinport, C5Game, and CS.MONEY. You get bid/ask prices every ~5 minutes, completely live data, and price & sale history going back to 2013, all through a single API.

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
- [CS.MONEY](https://cs2.sh/csmoney-api)

## Free 24-hour `demo` key

Sign up & try every endpoint.

- [Docs](docs/introduction.md)
- [Pricing](https://cs2.sh/pricing)
- [Demo](https://cs2.sh/demo)

---

This repository is generated from https://cs2.sh/llms.txt and the Markdown pages of https://cs2.sh/docs. The site is the source, so changes made here are overwritten.
