# API Objects

> https://cs2.sh/docs/objects

Field reference for every cs2.sh API response object: response envelopes, items, history buckets, latest and OHLC prices, live rows, sales, schema, and errors.

Response object field reference for the cs2.sh API.

## Object groups

- [Response Envelopes](#response-envelopes)
- [Items](#items)
- [History Buckets](#history-buckets)
- [Latest Price Source Data](#latest-price-source-data)
- [OHLC Source Data](#ohlc-source-data)
- [Live Rows](#live-rows)
- [Individual Sales](#individual-sales)
- [Item Schema](#item-schema)
- [Health](#health)
- [Errors](#errors)

## Response Envelopes

### LatestPricesGetResponse

All-items snapshot. Returned by `GET /v1/prices/latest` with shared response metadata.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, Item>`](objects.md#item) | Yes | Map of `market_hash_name` to item price data. |

### LatestPricesPostResponse

Filtered per-item snapshot. Returned by `POST /v1/prices/latest` and includes per-item `errors`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, Item>`](objects.md#item) | Yes | Map of `market_hash_name` to item price data, filtered to the requested items. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### HistoryResponse

Response shape for `POST /v1/prices/history`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `5m`, `30m`, `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, HistoryItem>`](objects.md#historyitem) | Yes | Map of `market_hash_name` to OHLC time-series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### ArchiveHistoryResponse

Response shape for `POST /v1/archive/history`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, ArchiveHistoryItem>`](objects.md#archivehistoryitem) | Yes | Map of `market_hash_name` to archive time-series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### ArchiveYoupinResponse

Response shape for `POST /v1/archive/youpin`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the 1h boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the 1h boundary. Exclusive. |
| `items` | [`Record<string, ArchiveYoupinItem>`](objects.md#archiveyoupinitem) | Yes | Map of `market_hash_name` to Youpin sale series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### ArchiveBuffResponse

Response shape for `POST /v1/archive/buff`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency for sale_price. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, exactly as requested or defaulted. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, exactly as requested or defaulted. Exclusive. |
| `items` | [`Record<string, ArchiveBuffItem>`](objects.md#archivebuffitem) | Yes | Map of `market_hash_name` to BUFF sale series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### ArchiveCSFloatResponse

Response shape for `POST /v1/archive/csfloat`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the day boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the day boundary. Exclusive. |
| `items` | [`Record<string, ArchiveCSFloatItem>`](objects.md#archivecsfloatitem) | Yes | Map of `market_hash_name` to CSFloat sale time-series. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### ArchiveSteamResponse

Response shape for `POST /v1/archive/steam`. Valid regular items with no rows return item-level `not_in_archive`; if every valid regular item has no rows, the endpoint returns `404 not_found`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, ArchiveSteamItem>`](objects.md#archivesteamitem) | Yes | Map of `market_hash_name` to native Steam sale-history buckets. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### BUFFMarketFloatLatestResponse

All-items BUFF float and fade range snapshot. Returned by `GET /v1/market/buff/latest`; all prices are USD.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, BUFFMarketFloatItem>`](objects.md#buffmarketfloatitem) | Yes | Map of `market_hash_name` to per-item BUFF data. |

### BUFFMarketFloatHistoryResponse

Response shape for `POST /v1/market/buff/history`. Returns OHLC history for each requested BUFF market float/fade bucket.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `30m`, `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, BUFFMarketFloatHistoryItem>`](objects.md#buffmarketfloathistoryitem) | Yes | Map of `market_hash_name` to per-item BUFF history. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### CSFloatBuyOrdersLatestResponse

Current CSFloat buy-order books for every item with standing orders. Returned by `GET /v1/market/csfloat/latest`. A book expires 12 hours after its observation time, the same window as `bid` on `/v1/prices/latest`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, CSFloatBuyOrdersItem>`](objects.md#csfloatbuyordersitem) | Yes | Items with current buy-order books, keyed by `market_hash_name`. |

### CSFloatBuyOrdersHistoryResponse

Response shape for `POST /v1/market/csfloat/history`. Valid requested items with no rows are reported in `errors`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, CSFloatBuyOrdersHistoryItem>`](objects.md#csfloatbuyordershistoryitem) | Yes | Map of `market_hash_name` to returned buy-order book history. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### SteamOrderbookLatestResponse

Latest Steam orderbook snapshot for all tracked regular items. Returned by `GET /v1/market/steam/latest`; variants are not supported.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When cs2.sh built the snapshot the response comes from. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `items` | [`Record<string, SteamOrderbookItem>`](objects.md#steamorderbookitem) | Yes | Regular items with current orderbook data, keyed by `market_hash_name`. |

### SteamOrderbookHistoryResponse

Response shape for `POST /v1/market/steam/history`. Valid regular items with no rows are omitted; if all valid regular items have no rows, `items` is empty.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `currency` | `string` | Yes | Currency code for every price in the response. Matches the requested `currency`; defaults to `USD`. |
| `start` | `string (date-time)` | Yes | Effective start of the queried range, floored to the interval boundary. Inclusive. |
| `end` | `string (date-time)` | Yes | Effective end of the queried range, ceiled to the interval boundary. Exclusive. |
| `interval` | `string` | Yes | Allowed: `1h`, `1d`. Requested bucket interval. |
| `items` | [`Record<string, SteamOrderbookHistoryItem>`](objects.md#steamorderbookhistoryitem) | Yes | Map of `market_hash_name` to returned orderbook history. |
| `errors` | [ItemError[]](objects.md#itemerror) | No | Per-item failures alongside successful results (partial success). |

### SchemaResponse

Response shape for `GET /v1/schema`, the full item schema with metadata keyed by `market_hash_name`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `schema_version` | `string` | Yes | Schema version. Re-sync clients when it changes. |
| `generation_id` | `string` | Yes | Stable identifier for this schema generation. |
| `generated_at` | `string (date-time)` | Yes | When this schema generation was built. |
| `counts` | `object` | Yes | Schema entity counts. |
| `rarities` | [SchemaRarity[]](objects.md#schemararity) | Yes | Rarity tiers. |
| `collections` | [`Record<string, SchemaCollection>`](objects.md#schemacollection) | Yes | Collection metadata keyed by collection name. |
| `items` | [`Record<string, SchemaItem>`](objects.md#schemaitem) | Yes | Item records keyed by `market_hash_name`. |

### ItemLiquidityGetResponse

All-items liquidity snapshot. Returned by `GET /v1/liquidity/items`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the snapshot was computed. |
| `run_date` | `string (date)` | Yes | UTC date for the daily computation. |
| `items` | [`Record<string, ItemLiquidityItem>`](objects.md#itemliquidityitem) | Yes | Map of `market_hash_name` to item liquidity data. |

### FXResponse

Current exchange rates. Returned by `GET /v1/fx`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `base` | `string` | Yes | Base currency (always `USD`). |
| `updated_at` | `string (date-time)` | Yes | When the rate provider published these rates. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected them. |
| `fresh` | `boolean` | Yes | `false` when the rates are more than 2 hours old. Latest-price conversion keeps using them for up to 24 hours. |
| `rates` | `Record<string, number>` | Yes | Units of each currency per 1 USD, keyed by currency code. |

### SteamFXResponse

Steam's current exchange rates. Returned by `GET /v1/fx/steam`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `base` | `string` | Yes | Base currency (always `USD`). |
| `updated_at` | `string (date-time)` | Yes | When cs2.sh first saw Steam use these rates. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh last confirmed that Steam still uses them. |
| `fresh` | `boolean` | Yes | `false` when the rates were last confirmed more than 45 minutes ago. The endpoint keeps returning them for up to 24 hours. |
| `rates` | `Record<string, number>` | Yes | Units of each currency per 1 USD, keyed by currency code. |
| `rates_low` | `Record<string, number>` | Yes | The lowest rate Steam can be using for each currency, keyed by currency code. |
| `rates_high` | `Record<string, number>` | Yes | The highest rate Steam can be using for each currency, keyed by currency code. |
| `exact` | `string[]` | Yes | The currencies whose `rates` value is Steam's exact rate. For any other currency, `rates` is an estimate between `rates_low` and `rates_high`. |

### SteamFXHistoryResponse

Response shape for `POST /v1/fx/steam/history`. `data` is empty when the range ends before history starts.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | Yes | When the response was generated. |
| `base` | `string` | Yes | Base currency (always `USD`). |
| `start` | `string (date-time)` | Yes | Start of the queried range. |
| `end` | `string (date-time)` | Yes | End of the queried range. |
| `count` | `integer` | Yes | Number of sets of rates in `data`. |
| `data` | [SteamFXRates[]](objects.md#steamfxrates) | Yes | Each set of rates Steam used in the range, oldest first. |

### AccountResponse

The calling API key's plan, limits, and endpoint access.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `plan` | `string` | Yes | Allowed: `DEMO`, `developer`, `scale`, `enterprise`, `custom`. The key's plan. A demo key's plan is `DEMO`. |
| `key` | `object` | Yes | The API key that made the request. |
| `limits` | `object` | Yes | Your account's request limits. |
| `live` | `Record<string, object>` | No | What's left of each live limit now, with the same keys as `limits.live_requests_per_minute`. Absent on a demo key. |
| `demo` | `object` | No | A demo key's requests and limits on every endpoint except live. Present only on a demo key. |
| `live_demo` | `object` | No | A demo key's live requests. Present only on a demo key. |
| `endpoints` | `object[]` | Yes | Every `/v1` endpoint, with each live operation as its own path. |

### LiveResponse

The response to every live data request except Youpin inspect links.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `youpin`, `csfloat`, or `steam`. |
| `operation` | `string` | No | The operation that ran, such as `listings`. |
| `data` | `object` | No | With `raw_response: true`, the default, the marketplace's own JSON, unchanged. With `raw_response: false`, the operation's structured object, which is one of `LiveListingsData`, `LiveListingDetailData`, `LiveBuyOrdersData`, `SteamBuyOrderBook`, `LiveFloatRankData`, or `LiveSearchData`. |
| `page` | [LivePage](objects.md#livepage) \| `null` | No | Paging for the next request. `null` on operations that aren't paged. |
| `warnings` | [LiveRequestWarning[]](objects.md#liverequestwarning) | No | Notes about the request itself. Absent when there are none. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

### LiveInspectLinksResponse

The response to a Youpin inspect links request.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | Always `youpin`. |
| `operation` | `string` | No | Always `inspect_links`. |
| `data` | [LiveInspectLinksData](objects.md#liveinspectlinksdata) | No | The listings. This operation has no raw form. |
| `page` | `null` | No | Always `null`, because the response isn't paged. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

### LiveOptionsResponse

Choices for one request field.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace. |
| `operation` | `string` | No | The data operation the choices apply to. |
| `field` | `string` | No | The request field the choices are for. |
| `availability` | `string` | No | Whether choices could be loaded for this request. |
| `completeness` | `string` | No | `complete` when the list holds every accepted value. `partial` when it holds suggestions, and other values may also work. |
| `options` | [LiveOption[]](objects.md#liveoption) | No | The choices. |
| `metadata` | `object` | No | Information about the choice list, such as when it was fetched. |
| `page` | [LivePage](objects.md#livepage) | No | Paging for long choice lists. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

### LiveCapabilitiesResponse

Machine-readable schemas for every live operation.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contract_version` | `integer` | No | The version of this document's format. |
| `markets` | [LiveCapabilitiesMarket[]](objects.md#livecapabilitiesmarket) | No | One entry per marketplace. |
| `continuation_schema` | `object` | No | The JSON Schema of a next-page body that holds only `cursor`. |
| `response_contract` | `object` | No | Short rules every live response follows. |

### SalesResponse

Individual sales for one item, newest first.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `csfloat`. |
| `market_hash_name` | `string` | No | The item you requested. |
| `currency` | `string` | No | The currency of every `price`. |
| `start` | `string (date-time)` | No | Start of the window searched, in UTC, as you sent it or as defaulted. |
| `end` | `string (date-time)` | No | End of the window searched, in UTC, as you sent it or as defaulted. |
| `sales` | [Sale[]](objects.md#sale) | No | Up to 100 sales, newest first. `[]` means cs2.sh collected no sales in the window, not that nothing sold. |
| `page` | [LivePage](objects.md#livepage) | No | Paging for the next request. `page_size` is always 100, `total_count` is always `null`, and `total_exact` is always `false`. |
| `response_time` | `string (date-time)` | No | When cs2.sh sent the response (UTC). |

## Items

### Item

Price data for an item across all sources. Every source is present unless `sources` limits the response to the requested ones.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | No | Price data from BUFF. |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | No | Price data from Youpin. |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | No | Current CSFloat listing and buy-order prices. |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | No | Price data from Skinport, including Skinport-supplied rolling history windows. |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | No | Price data from C5Game. Ask and bid come from independent collection passes, so timestamps may differ for the same item. |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | No | Price data from the Steam Community Market. |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | No | Price data from the CS.MONEY P2P Market. `bid` is the Instant Sell price, not a buy order. A base Doppler or Gamma Doppler item has no `bid`. An item with no Market listing can have a `bid` and no `ask`. |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | No | Price data from the CS.MONEY Trade store. Prices are CS.MONEY trade balance, not cash, and run above Market prices. |
| `variants` | [`Record<string, Variant>`](objects.md#variant) | No | Per-variant price data for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### Variant

A variant of an item (Doppler or Gamma Doppler phase or Case Hardened tier). `youpin` includes `ask`, `bid`, and `bid_volume` on every Doppler and Gamma Doppler phase, with `ask_volume` on most items.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Allowed: `p1`, `p2`, `p3`, `p4`, `ruby`, `sapphire`, `blackpearl`, `emerald`, `t1`, `t2`, `t3`, `t4`, `singleblue`. Stable variant code. Switch on this in client code. |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | No | Price data from BUFF. |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | No | Price data from Youpin. |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | No | Current CSFloat listing and buy-order prices. |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | No | Price data from Skinport, including Skinport-supplied rolling history windows. |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | No | Price data from C5Game. Ask and bid come from independent collection passes, so timestamps may differ for the same item. |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | No | Price data from the Steam Community Market. |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | No | Price data from the CS.MONEY P2P Market. `bid` is the Instant Sell price, not a buy order. A base Doppler or Gamma Doppler item has no `bid`. An item with no Market listing can have a `bid` and no `ask`. |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | No | Price data from the CS.MONEY Trade store. Prices are CS.MONEY trade balance, not cash, and run above Market prices. |

### HistoryItem

OHLC time-series for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [HistoryBucket[]](objects.md#historybucket) | Yes | OHLC buckets in chronological order. |
| `variants` | [`Record<string, HistoryVariant>`](objects.md#historyvariant) | No | Per-variant OHLC time-series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### HistoryVariant

OHLC time-series for one Doppler or Gamma Doppler phase or Case Hardened tier.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [HistoryBucket[]](objects.md#historybucket) | Yes | OHLC buckets in chronological order. |

### ArchiveHistoryItem

Long-term archive time-series for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [ArchiveHistoryBucket[]](objects.md#archivehistorybucket) | Yes | Archive buckets in chronological order. |
| `variants` | [`Record<string, ArchiveHistoryVariant>`](objects.md#archivehistoryvariant) | No | Per-variant archive time-series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### ArchiveHistoryVariant

Long-term archive time-series for one Doppler or Gamma Doppler phase or Case Hardened tier.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [ArchiveHistoryBucket[]](objects.md#archivehistorybucket) | Yes | Archive buckets in chronological order. |

### ArchiveYoupinItem

Youpin sale history for a single item, with one series per sampling interval.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `intervals` | `object` | Yes | Series keyed by sampling interval (`1h`, `4h`, `12h`). A key is present only when that interval was observed inside the requested window. |
| `variants` | [`Record<string, ArchiveYoupinVariant>`](objects.md#archiveyoupinvariant) | No | Per-variant Youpin sale history for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name and omitted when empty. A variant series never falls back to base history. |

### ArchiveYoupinVariant

Youpin sale history for one Doppler or Gamma Doppler phase or Case Hardened tier, as one independent series per sampling interval.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `intervals` | `object` | Yes | Series for this variant, keyed by sampling interval like the item's `intervals`. |

### ArchiveBuffItem

BUFF sales and daily supply for a single item, as one chronological series.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [ArchiveBuffPoint[]](objects.md#archivebuffpoint) | Yes | Sales and supply-only rows in chronological order, one point per timestamp. |
| `variants` | [`Record<string, ArchiveBuffVariant>`](objects.md#archivebuffvariant) | No | Per-variant BUFF series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name and omitted when empty. A variant series never falls back to base history. |

### ArchiveBuffVariant

BUFF sales and daily supply for one Doppler or Gamma Doppler phase or Case Hardened tier.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [ArchiveBuffPoint[]](objects.md#archivebuffpoint) | Yes | Sales and supply-only rows in chronological order, one point per timestamp. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 2`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |

### ArchiveCSFloatItem

CSFloat sale time-series for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of days in `data`. |
| `data` | [ArchiveCSFloatBucket[]](objects.md#archivecsfloatbucket) | Yes | Daily sale aggregates in chronological order. |
| `variants` | [`Record<string, ArchiveCSFloatVariant>`](objects.md#archivecsfloatvariant) | No | Per-variant CSFloat sale time-series for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### ArchiveCSFloatVariant

CSFloat sale time-series for one Doppler or Gamma Doppler phase or Case Hardened tier.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `count` | `integer` | Yes | Number of days in `data`. |
| `data` | [ArchiveCSFloatBucket[]](objects.md#archivecsfloatbucket) | Yes | Daily sale aggregates in chronological order. |

### ArchiveSteamItem

Native Steam sale-history buckets for one regular item. No variants are returned.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of buckets in `data`. |
| `data` | [ArchiveSteamBucket[]](objects.md#archivesteambucket) | Yes | Buckets in chronological order. |

### BUFFMarketFloatItem

BUFF market float/fade data for one item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `buckets` | [BUFFMarketFloatLatestBucket[]](objects.md#buffmarketfloatlatestbucket) | No | Latest BUFF buckets for the base listing. |
| `variants` | [`Record<string, BUFFMarketFloatVariant>`](objects.md#buffmarketfloatvariant) | No | Per-variant BUFF data for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name (e.g. `Phase 1`, `Ruby`, `Tier 1`). |

### BUFFMarketFloatHistoryItem

BUFF market float/fade OHLC history for one item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `buckets` | [BUFFMarketFloatHistoryBucket[]](objects.md#buffmarketfloathistorybucket) | No | OHLC history for the base listing's buckets. |
| `variants` | [`Record<string, BUFFMarketFloatHistoryVariant>`](objects.md#buffmarketfloathistoryvariant) | No | Per-variant OHLC history for items with Doppler and Gamma Doppler phases or Case Hardened tiers. Keyed by display name. |

### BUFFMarketFloatVariant

BUFF latest data for a single variant of an item (Doppler or Gamma Doppler phase or Case Hardened tier).

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `buckets` | [BUFFMarketFloatLatestBucket[]](objects.md#buffmarketfloatlatestbucket) | Yes | Latest BUFF buckets for this variant. |

### BUFFMarketFloatHistoryVariant

BUFF OHLC history for a single variant of an item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `buckets` | [BUFFMarketFloatHistoryBucket[]](objects.md#buffmarketfloathistorybucket) | Yes | OHLC history per bucket for this variant. |

### CSFloatBuyOrdersItem

A base item's buy-order book. Book fields are absent when the entry exists only to carry phase books under `variants`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `updated_at` | `string (date-time)` | No | When this book was last updated. |
| `collected_at` | `string (date-time)` | No | When cs2.sh collected this book. |
| `top_generic_bid` | `number \| null` | No | Highest order price (USD) with no conditions. `null` when there are no generic orders. |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | No | Price-descending order ladder. |
| `variants` | [`Record<string, CSFloatBuyOrdersVariant>`](objects.md#csfloatbuyordersvariant) | No | Doppler and Gamma Doppler phase books keyed by display name. |

### CSFloatBuyOrdersVariant

One Doppler or Gamma Doppler phase's buy-order book.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 2`, `Ruby`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `updated_at` | `string (date-time)` | Yes | When this book was last updated. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected this book. |
| `top_generic_bid` | `number \| null` | Yes | Highest order price (USD) with no conditions. `null` when there are no generic orders. |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | Yes | Price-descending order ladder. |

### CSFloatBuyOrdersHistoryItem

CSFloat buy-order book history for one base item. Phase series nest under `variants`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [CSFloatBuyOrdersHistoryPoint[]](objects.md#csfloatbuyordershistorypoint) | Yes | Points in chronological order. |
| `variants` | [`Record<string, CSFloatBuyOrdersHistoryVariant>`](objects.md#csfloatbuyordershistoryvariant) | No | Doppler and Gamma Doppler phase series keyed by display name. |

### CSFloatBuyOrdersHistoryVariant

CSFloat buy-order book history for one Doppler or Gamma Doppler phase.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 2`, `Ruby`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [CSFloatBuyOrdersHistoryPoint[]](objects.md#csfloatbuyordershistorypoint) | Yes | Points in chronological order. |

### SteamOrderbookItem

Latest full-depth Steam orderbook for one regular item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | Yes | When Steam last updated this orderbook. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected this orderbook. |
| `top` | [SteamOrderbookTop](objects.md#steamorderbooktop) | Yes | Top of book for a Steam orderbook: lowest ask and highest bid. Each field is `null` when that side is absent. |
| `depth` | [SteamOrderbookDepth](objects.md#steamorderbookdepth) | Yes | Full-depth Steam orderbook ladders in columnar form. |

### SteamOrderbookHistoryItem

Steam orderbook bucket snapshots for one regular item. No variants are returned.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `count` | `integer` | Yes | Number of points in `data`. |
| `data` | [SteamOrderbookHistoryPoint[]](objects.md#steamorderbookhistorypoint) | Yes | Points in chronological order. |

### ItemLiquidityItem

Item liquidity bucket and estimated sale time for a single item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`. |
| `liquidity` | `string` | No | Allowed: `unknown`, `extremely_illiquid`, `very_illiquid`, `illiquid`, `moderate`, `liquid`, `very_liquid`, `extremely_liquid`. Item liquidity bucket, recomputed daily. |
| `estimated_sale_time` | `string` | No | Allowed: `under 1 hour`, `1 - 2 hours`, `2 - 6 hours`, `6 - 12 hours`, `12 - 24 hours`, `1 - 2 days`, `2 - 3 days`, `3 - 4 days`, `4 - 5 days`, `5 - 7 days`, `7 - 10 days`, `10 - 14 days`, `2 - 3 weeks`, `3 - 4 weeks`, `1 - 1.5 months`, `1.5 - 2 months`, `2+ months`, `unknown`. 80th-percentile estimated time for a competitively priced listing to sell. |
| `variants` | [`Record<string, ItemLiquidityVariant>`](objects.md#itemliquidityvariant) | No | Per-variant item liquidity keyed by display name. |

### ItemLiquidityVariant

Liquidity bucket and estimated sale time for one Doppler or Gamma Doppler phase or Case Hardened tier.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | The base item's `market_hash_name`. The full variant name is `name`. |
| `name` | `string` | Yes | The variant's full `market_hash_name`, e.g. `★ Karambit \| Doppler (Factory New) \| Phase 1`. |
| `display_name` | `string` | Yes | Human-readable variant label (e.g. `Phase 1`, `Ruby`, `Tier 1`, `Blue Gem`). |
| `version` | `string` | Yes | Stable variant code. Switch on this in client code. |
| `liquidity` | `string` | Yes | Allowed: `unknown`, `extremely_illiquid`, `very_illiquid`, `illiquid`, `moderate`, `liquid`, `very_liquid`, `extremely_liquid`. Item liquidity bucket, recomputed daily. |
| `estimated_sale_time` | `string` | Yes | Allowed: `under 1 hour`, `1 - 2 hours`, `2 - 6 hours`, `6 - 12 hours`, `12 - 24 hours`, `1 - 2 days`, `2 - 3 days`, `3 - 4 days`, `4 - 5 days`, `5 - 7 days`, `7 - 10 days`, `10 - 14 days`, `2 - 3 weeks`, `3 - 4 weeks`, `1 - 1.5 months`, `1.5 - 2 months`, `2+ months`, `unknown`. 80th-percentile estimated time for a competitively priced listing to sell. |

## History Buckets

### HistoryBucket

A single OHLC time bucket. `bucket` is the interval boundary (UTC-aligned, deterministic); `open_time`/`close_time` on each per-source object are the actual first/last observation timestamps inside it.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Start of the time bucket. UTC-aligned to the interval boundary (e.g. `2026-01-08T19:00:00Z` for an `1h` bucket). Deterministic. |
| `buff` | [BUFFOHLCSourceData](objects.md#buffohlcsourcedata) | No | OHLC bucket of BUFF prices. |
| `youpin` | [YoupinOHLCSourceData](objects.md#youpinohlcsourcedata) | No | OHLC bucket of Youpin prices. |
| `csfloat` | [CsfloatOHLCSourceData](objects.md#csfloatohlcsourcedata) | No | OHLC bucket of CSFloat ask and bid prices. |
| `skinport` | [SkinportOHLCSourceData](objects.md#skinportohlcsourcedata) | No | OHLC bucket of Skinport ask prices. |
| `c5game` | [C5GameOHLCSourceData](objects.md#c5gameohlcsourcedata) | No | OHLC bucket of C5Game ask and bid prices. |
| `steam` | [SteamOHLCSourceData](objects.md#steamohlcsourcedata) | No | OHLC bucket of Steam Community Market ask and bid prices. |
| `csmoney` | [CsmoneyOHLCSourceData](objects.md#csmoneyohlcsourcedata) | No | OHLC bucket of CS.MONEY Market ask and Instant Sell bid prices. |
| `csmoney_trade` | [CsmoneyTradeOHLCSourceData](objects.md#csmoneytradeohlcsourcedata) | No | OHLC bucket of CS.MONEY Trade store prices (ask) and trade-in values (bid). |

### ArchiveHistoryBucket

A single archive time bucket. Each source key is present only when data exists for that source in this bucket.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Start of the time bucket (UTC-aligned to the interval boundary). |
| `aggregate` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |
| `buff` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |
| `youpin` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |
| `c5game` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | No | Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source. |

### ArchiveHistoryPlatformData

Per-source price data within an archive bucket. `aggregate` prices are derived from BUFF and Youpin; `hourly_volume` and `total_supply` are populated only on the `aggregate` source.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | Yes | Actual timestamp of the last observation in the bucket. Distinct from the bucket boundary. |
| `ask` | `number \| null` | Yes | Last observed ask price (USD) in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed number of items listed for sale. |
| `bid` | `number \| null` | Yes | Last observed bid price (USD) in the bucket. `null` when it was above the source's ask. |
| `bid_volume` | `integer \| null` | Yes | Last observed number of buy orders. |
| `hourly_volume` | `number \| null` | No | Aggregated trading volume metric (`aggregate` source only). |
| `total_supply` | `number \| null` | No | Total market supply metric (`aggregate` source only). |
| `sample_count` | `integer` | Yes | Number of observations aggregated into this bucket. |

### ArchiveYoupinSeries

Youpin sales at one sampling interval.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `count` | `integer` | Yes | Number of points in this series (the length of `data`), not a sale volume. `0` with an empty `data` means the interval was observed and nothing sold. |
| `data` | [ArchiveYoupinPoint[]](objects.md#archiveyoupinpoint) | Yes | Sales at this interval, in chronological order. |

### ArchiveYoupinPoint

One sale on Youpin. Youpin keeps one sale per sampling bucket, so a point is a real sale, not an aggregate.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Start of the sampling bucket. |
| `time` | `string (date-time)` | Yes | Actual sale time inside the bucket. |
| `price` | `number \| null` | Yes | Sale price (USD), converted from CNY at the sale date's own historical rate, or `null` when no rate for that date could be resolved. |

### ArchiveBuffPoint

One BUFF sale, or a supply-only row on a day with no sale.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | Yes | Sale time, UTC. Supply-only rows are stamped at China midnight (16:00 UTC). |
| `sale_price` | `number \| null` | Yes | Sale price (USD), converted from CNY at the sale date's historical rate. `null` on supply-only rows and on sales whose date has no stored rate yet. |
| `total_supply` | `integer \| null` | Yes | Total supply BUFF reported for the sale's China-calendar day (UTC+8). `null` when no supply was reported that day. |

### ArchiveCSFloatBucket

One day of sale data on CSFloat.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | `string` | Yes | Date in `YYYY-MM-DD` format (UTC). |
| `price` | `number \| null` | Yes | Arithmetic average of all sale prices (USD) that day. |
| `volume` | `integer` | Yes | Number of sales that day. |

### ArchiveSteamBucket

One native Steam sale-history bucket. `price` is Steam's median sale price and `volume` is the Steam purchase count.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | Native Steam bucket start. |
| `price` | `number \| null` | Yes | Steam median sale price in USD. |
| `raw_price` | `number \| null` | No | `price` before rounding to the cent, as Steam reports it. |
| `volume` | `integer \| null` | Yes | Steam purchase count. |

### BUFFMarketFloatLatestBucket

One latest BUFF float or fade range bucket, identified by `bucket_type`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket_id` | `string` | Yes | Stable bucket identifier (e.g. `base`, `float:0.15:0.18`, `variant:p2\|float:0.00:0.01`). |
| `bucket_type` | `string` | Yes | Allowed: `base`, `float`, `fade`, `float_fade`. Bucket stratification. - `base`: aggregated across the entire item or variant. - `float`: float-range slice (see `float`). - `fade`: fade-percentage slice (see `fade`). - `float_fade`: combined float and fade slice. |
| `float` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | No | Numeric range for a `float` or `fade` bucket. `min` is inclusive, `max` is exclusive. |
| `fade` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | No | Numeric range for a `float` or `fade` bucket. `min` is inclusive, `max` is exclusive. |
| `updated_at` | `string (date-time)` | No | When BUFF last refreshed this bucket. |
| `collected_at` | `string (date-time)` | No | When cs2.sh collected this bucket. |
| `ask` | `number` | No | Lowest ask price (USD) in this bucket. |
| `avg_ask` | `number` | No | Average ask price (USD) in the bucket. |
| `bid` | `number` | No | Highest buy-order price (USD) on BUFF. |
| `ask_volume` | `integer` | No | Number of items listed for sale in this bucket. |
| `bid_volume` | `integer` | No | Number of active buy orders against this bucket. |

### BUFFMarketFloatHistoryBucket

OHLC history for one BUFF market bucket. Each entry in `data` is one interval, in chronological order.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket_id` | `string` | Yes | Stable bucket identifier (e.g. `fade:99:100`, `variant:p2\|float:0.00:0.01`). |
| `bucket_type` | `string` | Yes | Allowed: `base`, `float`, `fade`, `float_fade`. Bucket stratification. See `BUFFMarketFloatLatestBucket.bucket_type`. |
| `float` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | No | Numeric range for a `float` or `fade` bucket. `min` is inclusive, `max` is exclusive. |
| `fade` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | No | Numeric range for a `float` or `fade` bucket. `min` is inclusive, `max` is exclusive. |
| `data` | [BUFFMarketFloatHistoryPoint[]](objects.md#buffmarketfloathistorypoint) | Yes | OHLC observations for this bucket, chronological. |

### BUFFMarketFloatHistoryPoint

A single OHLC observation inside a BUFF market float/fade bucket history.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | UTC-aligned start of the OHLC interval. |
| `updated_at` | `string (date-time)` | No | When BUFF last refreshed the bucket inside this interval. |
| `collected_at` | `string (date-time)` | No | When cs2.sh collected the source rows inside this interval. |
| `open_ask` | `number` | No | First ask price (USD) observed in the interval. |
| `high_ask` | `number` | No | Highest ask price (USD) observed in the interval. |
| `low_ask` | `number` | No | Lowest ask price (USD) observed in the interval. |
| `close_ask` | `number` | No | Last ask price (USD) observed in the interval. |
| `open_avg_ask` | `number` | No | First `avg_ask` value observed in the interval. |
| `high_avg_ask` | `number` | No | Highest `avg_ask` value observed in the interval. |
| `low_avg_ask` | `number` | No | Lowest `avg_ask` value observed in the interval. |
| `close_avg_ask` | `number` | No | Last `avg_ask` value observed in the interval. |
| `open_bid` | `number` | No | First bid price (USD) observed in the interval. |
| `high_bid` | `number` | No | Highest bid price (USD) observed in the interval. |
| `low_bid` | `number` | No | Lowest bid price (USD) observed in the interval. |
| `close_bid` | `number` | No | Last bid price (USD) observed in the interval. |
| `ask_volume` | `integer` | No | Last observed ask volume inside the interval. |
| `bid_volume` | `integer` | No | Last observed bid volume inside the interval. |
| `open_time` | `string (date-time)` | Yes | Timestamp of the first observation inside the interval. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time)` | Yes | Timestamp of the last observation inside the interval. Distinct from `bucket` (the interval boundary). |

### BUFFMarketFloatRange

Numeric range for a `float` or `fade` bucket. `min` is inclusive, `max` is exclusive.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `min` | `number` | No | Inclusive lower bound. |
| `max` | `number` | No | Exclusive upper bound. |

### CSFloatBuyOrder

One standing CSFloat buy order. Its conditions live in `conditions`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `price` | `number` | Yes | Order price in USD. |
| `quantity` | `integer` | No | Number of items wanted at this price. |
| `kind` | `string` | Yes | Allowed: `generic`, `paint_index`, `float`, `sticker`, `keychain_pattern`, `paint_seeds`, `keychain`, `mixed`. Summary of the matching rules in `conditions`. `generic` has no rules; `mixed` contains multiple rule families or a rule cs2.sh doesn't recognize. |
| `conditions` | [CSFloatBuyOrderConditions](objects.md#csfloatbuyorderconditions) | Yes | Rules a listing must satisfy for this order to buy it. When several rules are present, all must match. Empty for `generic` orders. A `mixed` order can also carry unrecognized CSFloat rule keys verbatim. |

### CSFloatBuyOrderConditions

Rules a listing must satisfy for this order to buy it. When several rules are present, all must match. Empty for `generic` orders. A `mixed` order can also carry unrecognized CSFloat rule keys verbatim.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `paint_index` | `integer` | No | The listing's paint index must equal this value. |
| `min_float` | `number` | No | The listing's float value must be greater than or equal to this value. |
| `max_float` | `number` | No | The listing's float value must be less than or equal to this value. |
| `stickers` | [CSFloatStickerCondition[]](objects.md#csfloatstickercondition) | No | The listing must satisfy every sticker requirement in this array. Repeating a sticker ID requires multiple copies of that sticker. |
| `min_keychain_pattern` | `integer` | No | The applied charm's pattern value must be greater than or equal to this value. |
| `max_keychain_pattern` | `integer` | No | The applied charm's pattern value must be less than or equal to this value. |
| `paint_seeds` | `integer[]` | No | The listing's paint seed must equal one of these values. |
| `keychains` | [CSFloatKeychainCondition[]](objects.md#csfloatkeychaincondition) | No | The listing must have every charm identified in this array. |

### CSFloatStickerCondition

One sticker the listing must have.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sId` | `integer` | Yes | Numeric CSFloat ID of the sticker the listing must have. |
| `s` | `integer` | No | Zero-based slot that must contain this sticker. If omitted, the sticker may be in any slot. |

### CSFloatKeychainCondition

One charm the listing must have.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sId` | `integer` | Yes | Numeric CSFloat ID of the charm the listing must have. |

### CSFloatBuyOrdersHistoryPoint

The newest buy-order book observed in one UTC bucket. This is point-in-time book state, not OHLC data.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | UTC bucket start. |
| `updated_at` | `string (date-time)` | Yes | When the book in this bucket was last updated. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected the book represented by this bucket. |
| `top_generic_bid` | `number \| null` | Yes | Highest order price (USD) with no conditions. `null` when there are no generic orders. |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | Yes | Price-descending order ladder. |

### SteamOrderbookTop

Top of book for a Steam orderbook: lowest ask and highest bid. Each field is `null` when that side is absent.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ask` | `number \| null` | Yes | Lowest ask price in USD, or `null` when absent. |
| `ask_volume` | `integer \| null` | Yes | Total Steam sell-order count, or `null` when absent. |
| `bid` | `number \| null` | Yes | Highest buy-order price in USD, or `null` when absent. |
| `bid_volume` | `integer \| null` | Yes | Total Steam buy-order count, or `null` when absent. |

### SteamOrderbookDepth

Full-depth Steam orderbook ladders in columnar form.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ask_levels` | `integer` | Yes | Number of ask levels in `asks`. |
| `bid_levels` | `integer` | Yes | Number of bid levels in `bids`. |
| `asks` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | Yes | One side of the orderbook ladder in columnar form. `prices[i]` pairs with `volumes[i]`; each `volume` is the quantity available at that exact price, not cumulative. |
| `bids` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | Yes | One side of the orderbook ladder in columnar form. `prices[i]` pairs with `volumes[i]`; each `volume` is the quantity available at that exact price, not cumulative. |

### SteamOrderbookDepthSide

One side of the orderbook ladder in columnar form. `prices[i]` pairs with `volumes[i]`; each `volume` is the quantity available at that exact price, not cumulative.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `prices` | `number[]` | Yes | Decimal USD prices. Asks ascending, bids descending. |
| `volumes` | `integer[]` | Yes | Quantity available at each corresponding price. |

### SteamOrderbookHistoryPoint

One latest-in-bucket full-depth Steam orderbook snapshot. This is not OHLC data.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | Yes | UTC bucket start. |
| `updated_at` | `string (date-time)` | Yes | When Steam last updated the orderbook represented by this bucket. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh collected the orderbook represented by this bucket. |
| `top` | [SteamOrderbookTop](objects.md#steamorderbooktop) | Yes | Top of book for a Steam orderbook: lowest ask and highest bid. Each field is `null` when that side is absent. |
| `depth` | [SteamOrderbookDepth](objects.md#steamorderbookdepth) | Yes | Full-depth Steam orderbook ladders in columnar form. |

### SteamFXRates

One set of Steam exchange rates. Each set applies from its `updated_at` until the next set's `updated_at`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | Yes | When cs2.sh first saw Steam use these rates. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh last confirmed that Steam still used them. |
| `rates` | `Record<string, number>` | Yes | Units of each currency per 1 USD, keyed by currency code. |
| `rates_low` | `Record<string, number>` | Yes | The lowest rate Steam can be using for each currency, keyed by currency code. |
| `rates_high` | `Record<string, number>` | Yes | The highest rate Steam can be using for each currency, keyed by currency code. |
| `exact` | `string[]` | Yes | The currencies whose `rates` value is Steam's exact rate. For any other currency, `rates` is an estimate between `rates_low` and `rates_high`. |

## Latest Price Source Data

### YoupinSourceData

Price data from Youpin.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When Youpin last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### BUFFSourceData

Price data from BUFF.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When BUFF last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### CsfloatSourceData

Current CSFloat listing and buy-order prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When CSFloat last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |

### SteamSourceData

Price data from the Steam Community Market.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When Steam last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### SkinportSourceData

Price data from Skinport, including Skinport-supplied rolling history windows.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When Skinport last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `max_ask` | `number \| null` | Yes | Highest listing price (USD). |
| `mean_ask` | `number \| null` | Yes | Average listing price (USD). |
| `median_ask` | `number \| null` | Yes | Median listing price (USD). |
| `24h_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |
| `7d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |
| `30d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |
| `90d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | Yes | - |

### C5GameSourceData

Price data from C5Game. Ask and bid come from independent collection passes, so timestamps may differ for the same item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | Yes | When C5Game last updated this price. |
| `collected_at` | `string (date-time) \| null` | Yes | When cs2.sh collected this price. |
| `ask` | `number \| null` | Yes | Lowest ask price (USD). |
| `ask_volume` | `integer \| null` | Yes | Number of items listed for sale. |
| `bid` | `number \| null` | Yes | Highest buy-order price (USD). |
| `bid_volume` | `integer \| null` | Yes | Number of active buy orders. |

### SkinportPriceWindow

Skinport-supplied rolling price window. Object is `null` when Skinport has no recent sales for the item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `price` | `number` | Yes | Last sale price (USD) within the window. |
| `max_price` | `number` | Yes | Highest sale price (USD) within the window. |
| `mean_price` | `number` | Yes | Average sale price (USD) within the window. |
| `median_price` | `number` | Yes | Median sale price (USD) within the window. |
| `volume` | `integer` | Yes | Number of sales within the window. |

## OHLC Source Data

### YoupinOHLCSourceData

OHLC bucket of Youpin prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### BUFFOHLCSourceData

OHLC bucket of BUFF prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### CsfloatOHLCSourceData

OHLC bucket of CSFloat ask and bid prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### SteamOHLCSourceData

OHLC bucket of Steam Community Market ask and bid prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### SkinportOHLCSourceData

OHLC bucket of Skinport ask prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

### C5GameOHLCSourceData

OHLC bucket of C5Game ask and bid prices.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | Yes | First ask price in the bucket. |
| `high_ask` | `number \| null` | Yes | Highest ask price in the bucket. |
| `low_ask` | `number \| null` | Yes | Lowest ask price in the bucket. |
| `close_ask` | `number \| null` | Yes | Last ask price in the bucket. |
| `ask_volume` | `integer \| null` | Yes | Last observed ask volume in the bucket. |
| `open_bid` | `number \| null` | Yes | First bid price in the bucket. |
| `high_bid` | `number \| null` | Yes | Highest bid price in the bucket. |
| `low_bid` | `number \| null` | Yes | Lowest bid price in the bucket. |
| `close_bid` | `number \| null` | Yes | Last bid price in the bucket. |
| `bid_volume` | `integer \| null` | Yes | Last observed bid volume in the bucket. |
| `sample_count` | `integer` | Yes | Number of underlying 5-minute observations aggregated into this bucket. |
| `open_time` | `string (date-time) \| null` | Yes | Timestamp of the first observation inside this bucket. Distinct from `bucket` (the interval boundary). |
| `close_time` | `string (date-time) \| null` | Yes | Timestamp of the last observation inside this bucket. Distinct from `bucket` (the interval boundary). |

## Live Rows

### LivePage

Paging for live and individual-sales responses.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `page_size` | `integer \| null` | No | Rows in a full page, fixed for each operation. A page can hold fewer. |
| `has_next` | `boolean` | No | `true` when another page exists. |
| `next_cursor` | `string \| null` | No | The cursor for the next page. Send it as `cursor`, alone, to the same path. `null` on the last page. |
| `cursor_expires_at` | `string (date-time) \| null` | No | When `next_cursor` stops working, the same on every page. After that, send the original request again. |
| `total_count` | `integer \| null` | No | The total number of results, when the marketplace reports one. |
| `total_exact` | `boolean` | No | `true` when `total_count` is exact. When it's `false`, follow `has_next` instead of `total_count`. |

### LiveListingsData

Structured `data` for listings and store, and for Youpin auction search.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listings` | [LiveListing[]](objects.md#livelisting) | No | The listings on this page. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### LiveListingDetailData

Structured `data` for listing detail.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listing` | [LiveListing](objects.md#livelisting) | No | The listing, in full. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### LiveBuyOrdersData

Structured `data` for Youpin and CSFloat buy orders.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `buy_orders` | [LiveBuyOrder[]](objects.md#livebuyorder) | No | The buy orders. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### SteamBuyOrderBook

Structured `data` for Steam buy orders, as the aggregated orderbook.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `currency` | `string \| null` | No | Always `USD`. |
| `highest_buy_order` | `number \| null` | No | The highest buy order's price. |
| `lowest_sell_order` | `number \| null` | No | The lowest listing's price. |
| `buy_order_quantity` | `integer \| null` | No | Total quantity wanted across all buy orders. |
| `sell_order_quantity` | `integer \| null` | No | The total number of listings. |
| `buy_levels` | [LivePriceLevel[]](objects.md#livepricelevel) | No | The buy side, one level per price, highest first. |
| `sell_levels` | [LivePriceLevel[]](objects.md#livepricelevel) | No | The sell side, one level per price, lowest first. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### LiveFloatRankData

Structured `data` for Youpin float rank.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rankings` | [LiveFloatRanking[]](objects.md#livefloatranking) | No | The ranked items on this page. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### LiveInspectLinksData

`data` for Youpin inspect links.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listings` | [LiveInspectedListing[]](objects.md#liveinspectedlisting) | No | One row per distinct listing ID, in the order you sent them. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### LiveSearchData

Structured `data` for search.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | [LiveSearchItem[]](objects.md#livesearchitem) | No | Matching items, one row per item. |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | No | Values cs2.sh couldn't read from the rows. |

### LiveListing

One listing, in the same shape on every marketplace.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string \| null` | No | The marketplace's listing ID, which a listing detail request takes as `listing.listing_id`. |
| `listing_type` | `enum` | No | Allowed: `buy_now`, `auction`, `pre_sale`, `rental`. The kind of listing, such as `buy_now` or `auction`. |
| `price` | `number \| null` | No | The price, in `currency`, that price filters and sorting use. `null` on rentals. |
| `currency` | `string \| null` | No | The marketplace's own currency: `USD` or `CNY`. |
| `created_at` | `string (date-time) \| null` | No | When the listing was created (UTC). Always `null` on Youpin, which doesn't report it. |
| `seller_id` | `string \| null` | No | The seller's ID, which a store request takes as `seller_id`. |
| `item` | [LiveItem](objects.md#liveitem) | No | The item for sale. |
| `auction` | [LiveAuction](objects.md#liveauction) \| `null` | No | Auction terms, on auction rows only. |
| `rental` | [LiveRental](objects.md#liverental) \| `null` | No | Rental terms, on rental rows only. |
| `pre_sale` | [LivePreSale](objects.md#livepresale) \| `null` | No | Pre-sale terms, on pre-sale rows only. |
| `detail_query` | [LiveQuery](objects.md#livequery) \| `null` | No | The listing detail request for this row. `null` when the marketplace has none. |
| `store_query` | [LiveQuery](objects.md#livequery) \| `null` | No | The store request for this row's seller. `null` when the marketplace has none. |

### LiveItem

The item on a listing, ranking, or detail row.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string \| null` | No | The English Steam name, without a variant suffix. |
| `variant` | `string \| null` | No | The variant, such as `Phase 2`, `Ruby`, or `Tier 1`. Append it to `market_hash_name` as ` \| <variant>` for the full name. |
| `float` | `number \| null` | No | The item's float. |
| `paint_seed` | `integer \| null` | No | The paint seed, which identifies the pattern. |
| `paint_index` | `integer \| null` | No | The paint index, which identifies the finish. |
| `asset_id` | `string \| null` | No | The item's Steam asset ID. |
| `name_tag` | `string \| null` | No | The text of the item's name tag. |
| `inspect_link` | `string \| null` | No | The item's inspect link. |
| `image_url` | `string \| null` | No | The URL of the item's image. |
| `stickers` | `array \| null` | No | Applied stickers. `[]` when the item has none, and `null` when the marketplace didn't say. |
| `charms` | `array \| null` | No | Attached charms. |
| `patches` | `array \| null` | No | Applied patches. |

### LiveSticker

An applied sticker.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string \| null` | No | The sticker's name, such as `Sticker \| Crown (Foil)`. |
| `slot` | `integer \| null` | No | The slot it was applied to. Slots can repeat. |
| `wear` | `number \| null` | No | The sticker's wear, from 0 to 1, or `null` when the marketplace doesn't report it. CSFloat reports no wear for an unscraped sticker, so on CSFloat `null` means unscraped and the value is never `0`. |

### LiveCharm

An attached charm.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string \| null` | No | The charm's name. |
| `slot` | `integer \| null` | No | The slot it occupies. |
| `pattern` | `integer \| null` | No | The charm's pattern. |

### LivePatch

An applied patch.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string \| null` | No | The patch's name. |
| `slot` | `integer \| null` | No | The slot it occupies. |

### LiveAuction

Auction terms.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `starting_price` | `number \| null` | No | The starting price. On CSFloat, this is the reserve. |
| `current_bid` | `number \| null` | No | The highest bid so far. |
| `buyout_price` | `number \| null` | No | The buy-now price, when the auction has one. |
| `bid_count` | `integer \| null` | No | The number of bids. |
| `expires_at` | `string (date-time) \| null` | No | When the auction ends (UTC). |

### LiveRental

Youpin rental terms.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `short_daily_rent` | `number \| null` | No | The daily rent for a short rental. |
| `long_daily_rent` | `number \| null` | No | The daily rent for a long rental. |
| `deposit` | `number \| null` | No | The rental deposit. |
| `max_days` | `integer \| null` | No | The longest rental allowed, in days. |

### LivePreSale

Youpin pre-sale terms.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `delivery_time` | `string (date-time) \| null` | No | When the item will be delivered (UTC). |
| `compensation` | `number \| null` | No | The compensation paid if delivery is late. |

### LiveBuyOrder

One Youpin or CSFloat buy order.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string \| null` | No | The marketplace's order ID. `null` on CSFloat, whose orders are grouped by price. |
| `market_hash_name` | `string \| null` | No | The item the order is for. |
| `price` | `number \| null` | No | The order's price, in `currency`. |
| `currency` | `string \| null` | No | The marketplace's own currency. |
| `quantity` | `integer \| null` | No | The quantity the buyer wants. |
| `created_at` | `string (date-time) \| null` | No | When the order was created (UTC). Always `null` on Youpin, which doesn't report it. |
| `conditions` | [LiveBuyOrderConditions](objects.md#livebuyorderconditions) \| `null` | No | The order's restrictions. `null` means it accepts any copy of the item. |

### LiveBuyOrderConditions

What a buy order requires. Only the restrictions it has are present.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `min_float` | `number` | No | The lowest float the order accepts. |
| `max_float` | `number` | No | The highest float the order accepts. |
| `variant` | `string` | No | The variant the order requires, such as `Ruby`. |
| `paint_seeds` | `integer[]` | No | The paint seeds the order accepts. |
| `min_fade` | `number` | No | The lowest fade percentage the order accepts. |
| `max_fade` | `number` | No | The highest fade percentage the order accepts. |
| `stickers` | [LiveSticker[]](objects.md#livesticker) | No | The stickers the order requires. |

### LivePriceLevel

One price level of an orderbook.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `price` | `number \| null` | No | The level's price. |
| `quantity` | `integer \| null` | No | The quantity at this price. |

### LiveFloatRanking

One item in Youpin's float ranking.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `rank` | `integer \| null` | No | The item's position in the ranking. |
| `item` | [LiveItem](objects.md#liveitem) | No | The ranked item. |
| `listing` | [LiveRankedListing](objects.md#liverankedlisting) \| `null` | No | The item's current listing. `null` when it isn't for sale. |

### LiveRankedListing

The listing of a ranked item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string \| null` | No | The listing's ID. |
| `price` | `number \| null` | No | The listing's price, in `currency`. |
| `currency` | `string \| null` | No | Always `CNY`. |
| `detail_query` | [LiveQuery](objects.md#livequery) \| `null` | No | The listing detail request for this listing. |

### LiveInspectedListing

One requested listing.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | `string` | No | The listing ID you sent. |
| `item` | [LiveInspectedItem](objects.md#liveinspecteditem) \| `null` | No | The listed item. `null` when there's no inspect link and no asset ID for the listing, for example because it has sold. |

### LiveInspectedItem

A listed item, with the data its inspect link holds.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string \| null` | No | The English Steam name, without a variant suffix. |
| `variant` | `string \| null` | No | The variant, such as `Phase 2`, `Ruby`, or `Tier 1`. Append it to `market_hash_name` as ` \| <variant>` for the full name. |
| `float` | `number \| null` | No | The item's float. `null` when the item has no finish, and usually when it has no inspect link. |
| `paint_seed` | `integer \| null` | No | The paint seed, which identifies the pattern. `null` when the item has no finish, and usually when it has no inspect link. |
| `paint_index` | `integer \| null` | No | The paint index, which identifies the finish. `null` when the item has no finish, and usually when it has no inspect link. |
| `stickers` | `array \| null` | No | Applied stickers, with their positions. `[]` when the item has none, and `null` without an inspect link. |
| `charms` | `array \| null` | No | Attached charms, with their positions. `[]` when the item has none, and `null` without an inspect link. |
| `patches` | `array \| null` | No | Patches applied to an agent. `[]` when the item has none, and `null` without an inspect link. |
| `name_tag` | `string \| null` | No | The text of the item's name tag. |
| `asset_id` | `string \| null` | No | The item's Steam asset ID. |
| `inspect_link` | `string \| null` | No | The item's inspect link. It holds the item's data, including the position of every sticker and charm. |

### LivePlacedSticker

An applied sticker, with its position.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string \| null` | No | The sticker's name, such as `Sticker \| Crown (Foil)`. |
| `slot` | `integer \| null` | No | The slot it was applied to. Slots can repeat. |
| `wear` | `number \| null` | No | The sticker's wear, from `0` for an unscraped sticker to `1`. |
| `offset_x` | `number \| null` | No | The sticker's horizontal offset from its slot's default position. `0` when it hasn't been moved. |
| `offset_y` | `number \| null` | No | The sticker's vertical offset from its slot's default position. `0` when it hasn't been moved. |
| `rotation` | `number \| null` | No | The sticker's rotation in degrees. |

### LivePlacedCharm

An attached charm, with its position.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string \| null` | No | The charm's name. |
| `slot` | `integer \| null` | No | The slot it occupies. |
| `pattern` | `integer \| null` | No | The charm's pattern. |
| `offset_x` | `number \| null` | No | The charm's position on the weapon along the x axis. |
| `offset_y` | `number \| null` | No | The charm's position on the weapon along the y axis. |
| `offset_z` | `number \| null` | No | The charm's position on the weapon along the z axis. |

### LiveSearchItem

One item in search results.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string \| null` | No | The item's name. On Steam, a grouped row has its group's name. |
| `item_id` | `string \| null` | No | The marketplace's item ID, which is the template ID on Youpin and the group ID on Steam. |
| `lowest_price` | `number \| null` | No | The lowest listing price, in `currency`. |
| `currency` | `string \| null` | No | The currency of this row's prices. |
| `listing_count` | `integer \| null` | No | The number of listings for sale. |
| `highest_buy_order` | `number \| null` | No | The highest buy order's price, when the marketplace shows one. |
| `buy_order_quantity` | `integer \| null` | No | The buy order quantity, when the marketplace shows one. |
| `rental` | [LiveSearchRental](objects.md#livesearchrental) \| `null` | No | A summary of the item's Youpin rentals, in rental searches. |
| `listings_query` | [LiveQuery](objects.md#livequery) \| `null` | No | The listings request for this item. |

### LiveSearchRental

Youpin rental summary for a search row.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `short_daily_rent` | `number \| null` | No | The lowest daily rent for a short rental. |
| `long_daily_rent` | `number \| null` | No | The lowest daily rent for a long rental. |
| `deposit` | `number \| null` | No | The rental deposit. |
| `listing_count` | `integer \| null` | No | The number of rental listings. |

### LiveQuery

A request ready to send. POST `body` to `path` as it is.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `path` | `string` | No | A live data path, such as `/v1/live/csfloat/listing_detail`. |
| `body` | `object` | No | The request body. |

### LiveOption

One choice.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | `string` | No | The choice's display text. |
| `query` | [LiveQuery](objects.md#livequery) | No | Your request with this choice applied. POST `body` to `path`. |

### LiveRequestWarning

A note about the request.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `code` | `string` | No | The warning's code. For example, `unknown_item` means the name isn't in the item schema, but cs2.sh still sent the request to the marketplace. |
| `field` | `string \| null` | No | The request field the note is about. |
| `message` | `string` | No | Text written for people, which can change. Branch on `code` instead. |

### LiveRowWarning

A value cs2.sh couldn't read from the marketplace's row.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | `integer \| null` | No | The row's position in the list. `null` when the warning is about the whole response. |
| `field` | `string \| null` | No | The field that couldn't be read. |
| `code` | `string` | No | Allowed: `unparsed_value`, `unknown_currency`, `unknown_variant`, `unmapped_condition`, `unmapped_row`. Why the value couldn't be read. `unmapped_row` means cs2.sh left the row out. |

### LiveCapabilitiesMarket

One marketplace's live operations.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market` | `string` | No | The marketplace: `youpin`, `csfloat`, or `steam`. |
| `currency` | `string` | No | The marketplace's own currency. |
| `operations` | [`Record<string, LiveCapabilitiesOperation>`](objects.md#livecapabilitiesoperation) | No | Operations keyed by name, such as `listings`. |

### LiveCapabilitiesOperation

Everything needed to build a request for one operation.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `path` | `string` | No | The operation's data path. |
| `options_path` | `string` | No | The operation's options path. |
| `required_fields` | `string[]` | No | The fields every first request must include. |
| `required_any_of` | `string[][]` | No | Groups of fields where a request must send exactly one field from each group. |
| `default_listing_type` | `string \| null` | No | The `listing_type` a request gets without one. |
| `listing_modes` | `object` | No | The listing types this operation supports, each with its page size. |
| `page_size` | `integer \| null` | No | Rows in a full page. |
| `sort_fields` | `string[]` | No | The fields `sort.field` accepts. |
| `common_filters` | `string[]` | No | The filter names this operation accepts. |
| `market_parameters` | `string[]` | No | The marketplace's own request controls this operation accepts. |
| `semantics` | `object` | No | How filters behave on this marketplace, such as sticker matching. |
| `examples` | `object[]` | No | Example request bodies. |
| `request_schema` | `object` | No | JSON Schema (2020-12) for the request body. |
| `options_schema` | `object` | No | JSON Schema for the options request body. |
| `response_schema` | `object` | No | JSON Schema for structured `data`. |

## Individual Sales

### Sale

One completed sale.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sale_id` | `string` | No | The marketplace's ID for the sale. On CSFloat it's the ID of the listing that sold. |
| `time` | `string (date-time)` | No | When the item sold, in UTC. |
| `price` | `number \| null` | No | The sale price in the response `currency`. `null` when cs2.sh has no exchange rate for the sale's day. |
| `listing_type` | `string \| null` | No | How the item was listed, `buy_now` or `auction`. |
| `listed_at` | `string (date-time) \| null` | No | When the item was listed, in UTC. |
| `item` | [SaleItem](objects.md#saleitem) | No | The item that sold. |

### SaleItem

The item in a sale. A value the marketplace didn't report is `null`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asset_id` | `string \| null` | No | The item's Steam asset ID. |
| `float` | `number \| null` | No | The item's float. |
| `paint_seed` | `integer \| null` | No | The paint seed, which identifies the pattern. |
| `paint_index` | `integer \| null` | No | The paint index, which identifies the finish. |
| `variant` | `string \| null` | No | The variant that sold, such as `Phase 2`. |
| `stickers` | `array \| null` | No | Applied stickers, or `null` when the item has none. |
| `charms` | `array \| null` | No | Attached charms. `[]` when the item has none, and `null` when the marketplace didn't say. |
| `patches` | `array \| null` | No | Applied patches. `[]` when the item has none, and `null` when the marketplace didn't say. |

### SaleSticker

An applied sticker on a sold item.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string \| null` | No | The sticker's name, as the marketplace labels it. |
| `slot` | `integer \| null` | No | The slot the sticker is applied to. Slots can repeat. |
| `wear` | `number \| null` | No | The sticker's wear, from 0 to 1. CSFloat reports no wear for an unscraped sticker, so `wear` is `null` for it and never `0`. |
| `offset_x` | `number` | No | The sticker's horizontal placement. Present only when CSFloat reports a placement. |
| `offset_y` | `number` | No | The sticker's vertical placement. Present only when CSFloat reports a placement. |
| `rotation` | `number` | No | The sticker's rotation. Present only when CSFloat reports a placement. |

## Item Schema

### SchemaItem

One schema record, keyed by `market_hash_name` in the top-level `items` map. Fields that do not apply to the item are omitted.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Canonical Steam `market_hash_name`, matching the price endpoints. |
| `category` | `string` | Yes | Item category (e.g. `skin`, `sticker`, `container`, `agent`). |
| `image` | `string` | Yes | Image URL served from `cs2.sh`. |
| `steam_image` | `string` | No | Official Steam image URL, when available. |
| `is_tradable` | `boolean` | Yes | Whether the item can be traded. |
| `rarity` | `object` | No | Item rarity with `name`, `tier`, and `color`. |
| `collections` | `string[]` | No | Collections the item belongs to. Omitted when none. |
| `containers` | `string[]` | No | Containers the item drops from. Omitted when none. |
| `ids` | `object` | No | Marketplace catalog ids where known. |
| `def_index` | `integer` | No | Item definition index. |
| `base_name` | `string` | No | Base item name without the wear suffix. Skins only. |
| `weapon` | `string` | No | Weapon name. Skins only. |
| `finish` | `string` | No | Finish name. Skins only. |
| `paint_index` | `integer` | No | Paint kit index. Skins only; omitted on Doppler and Gamma Doppler base items. |
| `wears` | `string[]` | No | Wears the item exists in. Wear-carrying items only. |
| `has_stattrak` | `boolean` | No | Whether a StatTrak version exists. Wear-carrying items only. |
| `has_souvenir` | `boolean` | No | Whether a Souvenir version exists. Wear-carrying items only. |
| `float_range` | `object` | No | Float bounds for this item. Wear-carrying items only. |
| `wear` | `string` | No | This item's wear (e.g. `Field-Tested`). Wear-carrying items only. |
| `wear_float_range` | `object` | No | Float bounds for this exact wear row, `float_range` clamped to this wear's bracket. Wear-carrying items only. |
| `stattrak` | `boolean` | No | Whether this row is the StatTrak version. |
| `souvenir` | `boolean` | No | Whether this row is the Souvenir version. |
| `variants` | [SchemaItemVariant[]](objects.md#schemaitemvariant) | No | Doppler and Gamma Doppler phases or Case Hardened tiers for this base item. |
| `variant` | `object` | No | Back-link on a variant row to its base item. |
| `phase` | `string` | No | Phase or gem name. Doppler and Gamma Doppler variant rows only. |
| `color` | `string` | No | Hex accent color. Doppler and Gamma Doppler variant rows only. |

### SchemaItemVariant

A Doppler or Gamma Doppler phase or Case Hardened tier listed under a base item's `variants`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | Yes | Full variant `market_hash_name`. |
| `family` | `string` | Yes | Allowed: `doppler`, `gamma_doppler`, `case_hardened`. Variant family. |
| `name` | `string` | Yes | Variant name (e.g. `Phase 2`, `Ruby`, `Tier 1`). |
| `phase` | `string` | No | Phase or gem name. Omitted for Case Hardened. |
| `color` | `string` | No | Hex accent color. Omitted for Case Hardened. |
| `paint_index` | `integer` | No | Paint kit index for this variant. |
| `image` | `string` | Yes | Image URL served from `cs2.sh`. |
| `steam_image` | `string` | No | Official Steam image URL, when available. |

### SchemaCollection

Collection metadata. Keyed by collection name in the top-level `collections` map.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | `string` | Yes | Collection name. |
| `kind` | `string` | Yes | Collection kind (e.g. `weapon`, `sticker`). |
| `release_date` | `string` | No | Release date (`YYYY-MM-DD`), when known. An item's release date is its collection's. |
| `released_at` | `string` | No | When Valve announced the collection (RFC 3339 UTC), when known. |
| `update_name` | `string` | No | Valve's own name for that update, e.g. `Season 5, Armory, and More`. |
| `announcement_url` | `string` | No | Canonical Steam announcement for that update. |
| `image` | `string` | No | Image URL served from `cs2.sh`, when available. |
| `steam_image` | `string` | No | Official Steam image URL, when available. |

### SchemaRarity

A rarity tier. Listed in the top-level `rarities` array and referenced by item-level `rarity`.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | `string` | Yes | Stable rarity key (e.g. `ancient`, `legendary`). |
| `name` | `string` | Yes | Display name (e.g. `Covert`, `Classified`). |
| `tier` | `integer` | Yes | Numeric rarity tier, ascending with rarity. |
| `color` | `string` | Yes | Hex color for the rarity. |

## Health

### HealthResponse

Current health of cs2.sh data sources and public datasets.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | `string` | Yes | Allowed: `up`, `degraded`, `down`. Overall API data health. |
| `last_refreshed_at` | `string (date-time)` | Yes | When this health snapshot was generated. |
| `schema_ready` | `boolean` | Yes | Whether the item schema is available. |
| `sources` | [`Record<string, HealthEntry>`](objects.md#healthentry) | Yes | Marketplace health keyed by source. |
| `variants` | [`Record<string, HealthEntry>`](objects.md#healthentry) | Yes | Variant-price health keyed by source collector. |
| `endpoints` | [`Record<string, HealthEntry>`](objects.md#healthentry) | Yes | Dataset health keyed by endpoint name. `fx` reports the exchange rates used for currency conversion, and `fx/steam` reports Steam's exchange rates. |
| `stats` | [HealthStats](objects.md#healthstats) | Yes | Aggregate database counts at the last health refresh. |

### HealthEntry

Freshness and status for one source, variant collector, or endpoint dataset.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | Yes | Most recent source-data timestamp represented by this entry. |
| `collected_at` | `string (date-time)` | Yes | When cs2.sh most recently collected or produced this dataset. |
| `status` | `string` | Yes | Allowed: `up`, `degraded`, `down`. Health derived from the dataset's expected refresh rate. |

### HealthStats

Aggregate database counts at the last health refresh.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `total_events` | `integer` | Yes | Total stored market-data events. |
| `market_hash_names` | `integer` | Yes | Unique item names represented in current market data. |
| `variant_items` | `integer` | Yes | Unique variant item names represented in current market data. |

## Errors

### ItemError

Error for one item in a partial-success response.

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `item` | `string` | Yes | The requested item name that failed. |
| `code` | `string` | Yes | Allowed: `unknown_item`, `not_in_cache`, `invalid_format`, `not_in_archive`, `unsupported_variant`, `unsupported_source`. Error code. |
| `message` | `string` | Yes | Human-readable error message. |

### ErrorResponse

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `error` | `string` | Yes | Error code, e.g. `validation_error`, `unauthorized`, `rate_limited`. |
| `message` | `string` | Yes | Human-readable error message. |
| `request_id` | `string (uuid)` | No | Unique request identifier for support. |
| `details` | `object` | No | Additional error details; structure varies by error type. |
