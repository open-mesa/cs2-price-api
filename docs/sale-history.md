# Sale history

> https://cs2.sh/docs/sale-history

Sale price and sale volume history for CS2 items on Youpin, BUFF, CSFloat, and Steam, back to 2013. What each marketplace's series contains and where it starts.

The sale history endpoints return sale price and sale volume history, one series per item and marketplace, for Youpin, BUFF, CSFloat, and Steam, back to 2013 on Steam.

A series has a price for each interval but not the copy that sold. For each sale's float, paint seed, and stickers, use [individual sales](individual-sales.md), which cover CSFloat from late 2026.

| Endpoint | Each point is | Frequency | Data from |
| --- | --- | --- | --- |
| [POST /v1/archive/youpin](archive-youpin.md) | One sale price | `1h`, `4h`, `12h` | `12h` from November 12, 2025; `4h` from June 27, 2026; `1h` from July 20, 2026 |
| [POST /v1/archive/buff](archive-buff.md) | One sale price, with BUFF's total supply for that day | 1-3 hours for recent sales, days apart for older ones | September 5, 2024 |
| [POST /v1/archive/csfloat](archive-csfloat.md) | The day's average sale price and number of sales | `1d` | April 2020 |
| [POST /v1/archive/steam](archive-steam.md) | Steam's median sale price and number sold | `1h`, `1d` | `1d` from April 26, 2013; `1h` from May 9, 2026 |

All four take up to 100 items per request and require a Scale API key or a [demo key](pricing.md#demo-key).

## Marketplace differences

Only CSFloat and Steam report sale volume. On Youpin and BUFF, `count` is the number of points returned, not the number of sales.

Youpin's series holds one sale per bucket, not every sale. The same sale can appear in more than one of its three intervals, as [POST /v1/archive/youpin](archive-youpin.md) shows.

A BUFF point exists only where a sale happened, so expect gaps on rarely sold items.

Steam's series is the same data as the price graph on a Steam Community Market item page.

Youpin, BUFF, and CSFloat sale history return variants under each item's `variants`. Steam sale history doesn't support variants.

Sale history updates ~1-2x a day, and Steam's up to 4x. For current prices, use [latest prices](prices-latest.md). For bid and ask prices since December 2022, use [POST /v1/archive/history](archive-history.md).
