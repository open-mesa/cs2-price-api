# 实时挂单、求购订单等

> https://cs2.sh/zh-cn/docs/live-overview

Youpin、CSFloat 和 Steam 的实时数据：带磨损、图案模板和印花的挂单，求购订单，卖家店铺和市场搜索。

实时端点从 Youpin、CSFloat 和 Steam 获取实时数据：带磨损、图案模板和印花的挂单、求购订单、卖家店铺和市场搜索。每个请求针对单个市场上的一件饰品、一个挂单、一个卖家或一次搜索。如需多件饰品的价格，请使用[价格端点](prices-overview.md)，它返回七个市场上的所有饰品，约每 5 分钟刷新一次。

```http
POST /v1/live/csfloat/listings
Content-Type: application/json

{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": { "max_float": 0.2, "max_price": 50 },
  "sort": { "field": "price" }
}
```

所有套餐都包含实时端点，[演示密钥](#演示密钥)也包含。

## 操作

每个操作都有自己的路径：`POST /v1/live/{market}/{operation}`。

| 操作 | 返回 | [Youpin](live-youpin.md) | [CSFloat](live-csfloat.md) | [Steam](live-steam.md) |
| --- | --- | --- | --- | --- |
| `listings` | 单个饰品的挂单 | [支持](live-youpin-listings.md) | [支持](live-csfloat-listings.md) | [支持](live-steam-listings.md) |
| `search` | 与文本或筛选条件匹配的饰品 | [支持](live-youpin-search.md) | [通过 `listings`](live-csfloat-listings.md) | [支持](live-steam-search.md) |
| `buy_orders` | 单个饰品的求购订单 | [支持](live-youpin-buy-orders.md) | [支持](live-csfloat-buy-orders.md) | [支持](live-steam-buy-orders.md) |
| `float_rank` | 市场对单个饰品的磨损排名 | [支持](live-youpin-float-rank.md) | - | - |
| `listing_detail` | 按 ID 获取的单个挂单 | [支持](live-youpin-listing-detail.md) | [支持](live-csfloat-listing-detail.md) | [包含在 `listings` 中](live-steam-listings.md) |
| `inspect_links` | 最多 100 个挂单的检视链接和资产 ID | [支持](live-youpin-inspect-links.md) | [包含在 `listings` 中](live-csfloat-listings.md) | [包含在 `listings` 中](live-steam-listings.md) |
| `store` | 单个卖家的挂单 | [支持](live-youpin-store.md) | [支持](live-csfloat-store.md) | - |

CSFloat 没有单独的 `search` 操作。不带 `market_hash_name` 的 CSFloat `listings` 请求会按筛选条件搜索整个市场。Steam 没有单独的 `listing_detail` 操作，因为 Steam `listings` 的每一行已经包含挂单的全部详情。

每个操作还有 `POST /v1/live/{market}/{operation}/options`，用于列出某个请求字段的[可选值](#筛选可选值)。[GET /v1/live/capabilities](live-capabilities.md) 返回每个实时请求和响应的 JSON schema。

在[结构化响应](#原始响应与结构化响应)中，数据行带有后续请求：

| 数据行 | 字段 | 所含请求 |
| --- | --- | --- |
| 搜索到的饰品 | `listings_query` | 该饰品的 `listings` |
| 挂单 | `detail_query` | 该挂单的 `listing_detail` |
| 挂单 | `store_query` | 其卖家的 `store` |

每个字段都包含 `path` 和 `body`，原样 POST 即可。`null` 表示该市场没有这种请求，例如 Steam 数据行上的 `detail_query` 和 `store_query`。

## 请求

请求体是一个 JSON 对象。市场和操作由路径指定，请求体中从不指定。

| 字段 | 类型 | 含义 |
| --- | --- | --- |
| `market_hash_name` | `string` | 饰品，使用与其他所有端点相同的名称。 |
| `item_id` | `string` | 市场自己的饰品 ID，例如 Youpin 模板 ID 或 Steam 分组 ID。用它代替 `market_hash_name`，两者不能同时发送。 |
| `search` | `string` | 用于市场文本搜索的文本，仅限有文本搜索的操作。 |
| `seller_id` | `string` | 卖家，用于 `store`。 |
| `listing` | `object` | 挂单，用于 `listing_detail`，放在 `listing.listing_id` 中。 |
| `listing_ids` | `array` | 挂单，用于 `inspect_links`，为 1 到 100 个挂单 ID。 |
| `listing_type` | `string` | `buy_now`、`auction`、`rental` 或 `pre_sale`，取决于市场是否提供。省略时，请求读取 `buy_now` 挂单。 |
| `filters` | `object` | 可读的筛选条件，例如价格、磨损、图案模板、相位和印花。 |
| `sort` | `object` | `field` 以及可选的 `direction`（`asc` 或 `desc`）。 |
| `market_parameters` | `object` | 市场自身的请求参数，用于没有可读筛选条件的控制项。见[筛选与排序](#筛选与排序)。 |
| `raw_response` | `boolean` | `true` 返回市场自身的 JSON，`false` 返回[结构化数据行](#原始响应与结构化响应)。省略时，响应为原始 JSON。 |
| `cursor` | `string` | 下一页，作为唯一字段发送。见[分页](#分页)。 |

操作不接受的字段会返回 `400`，而不会被忽略。

Doppler 相位或其他变体写在名称里，例如 `★ Karambit | Doppler (Factory New) | Phase 4`，与价格端点上[变体](using-the-api.md#变体)所带的 `name` 相同。

数字可以是 JSON 数字或数字字符串。ID 始终是字符串。

请求不接受页大小或偏移量，也不能批量发送。只有 `inspect_links` 可以接受多个挂单。

## 筛选与排序

cs2.sh 把 `filters` 随请求发送给市场，之后不会再剔除数据行，因此筛选条件的含义就是市场对它的理解。

筛选条件之间是 AND 关系。接受列表的筛选条件会匹配其中任意一个值，因此 `"weapon": ["AK-47", "M4A1-S"]` 会同时返回两者。所有区间都包含两端的值：

| 区间 | 单位 |
| --- | --- |
| `min_float`、`max_float` | 磨损值，0 到 1 |
| `min_fade`、`max_fade` | 渐变百分比 |
| `min_price`、`max_price` | [市场的货币](#货币) |

完整的饰品名称已经确定了武器、涂装、磨损和类别。

印花、布章和挂件在每个市场上使用同一种结构：

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "filters": {
    "stickers": {
      "entries": [{ "name": "Sticker | Crown (Foil)", "count": 2 }]
    }
  }
}
```

不带 `slot` 时，印花在任意位置都算匹配。多个条目的组合方式因市场而异：

| 市场 | 多个条目 | `count` 和 `slot` |
| --- | --- | --- |
| Youpin | 挂单必须全部具备 | 印花两者都支持 |
| CSFloat | 挂单必须全部具备 | 印花和布章两者都支持 |
| Steam | 挂单具备其中任意一个即可。条目多于一个时请发送 `"match": "any"`。 | 不支持 |

省略 `sort.direction` 时，`price`、`float` 及其他数值字段按升序排序，`created_at`、`best_deal`、`discount`、`bid_count`、`heat` 和 `ranking` 按降序排序。省略 `sort` 时，数据行按市场的默认顺序返回。

`market_parameters` 接受市场自身的请求参数，使用市场自己的名称，且仅限 [capabilities](live-capabilities.md) 为该操作列出的参数。同一个控制项既作为筛选条件又作为参数发送会返回 `400`。

## 筛选可选值

印花名称、收藏品系列和相位等筛选条件只接受市场已知的值，可选值路径会列出它们。发送 `field` 以及你已有的请求内容：

```http
POST /v1/live/csfloat/listings/options
Content-Type: application/json

{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "field": "filters.stickers.entries[].name",
  "contains": "Crown"
}
```

| 字段 | 含义 |
| --- | --- |
| `field` | 必需。要列出可选值的请求字段，以路径表示，例如 `filters.weapon`、`filters.stickers.entries[].name`、`sort` 或 `listing_type`。 |
| `contains` | 可选。只保留标签中包含此文本的选项，不区分大小写。 |
| 其他字段 | 请求的其余部分，例如饰品、挂单类型和筛选条件。有些可选值取决于饰品。 |

响应是一个 [LiveOptionsResponse](objects.md#liveoptionsresponse)。`options` 中的每一项都有用于显示的 `label` 和一个 `query`，把它的 `body` POST 到它的 `path`，就会在应用该选项的情况下执行你的请求。取值请用 `query.body`，不要用 `label`。

列表包含所有有效值时，`completeness` 为 `complete`。列表只是建议值、其他值也可能有效时，为 `partial`。较长的列表与数据一样[分页](#分页)。

自由输入的字段（例如价格或磨损值的上下限）没有可选值，会返回 `400`，`details.code` 为 `free_input_field`，并附带该字段的 `constraints`。未知的 `field` 返回 `400`，`details.code` 为 `unsupported_filter`，`details.allowed_values` 列出该操作中有可选值的字段。

可选值请求不是数据请求。它们有自己的[限额](#限额)，也不消耗[演示密钥](#演示密钥)的实时请求次数。

## 原始响应与结构化响应

每个实时响应都是一个 [LiveResponse](objects.md#liveresponse)，`inspect_links` 的响应则是一个 [LiveInspectLinksResponse](objects.md#liveinspectlinksresponse)：

| 字段 | 含义 |
| --- | --- |
| `market`、`operation` | 你请求的市场和操作。 |
| `data` | 结果，其结构由 `raw_response` 决定。 |
| `page` | 分页状态，操作不分页时为 `null`。 |
| `response_time` | cs2.sh 生成响应的时间。 |
| `warnings` | 关于请求的提示，仅在有提示时返回。 |

默认情况下（`raw_response: true`），`data` 是市场自身的 JSON，与市场的响应完全一致。它的结构因市场而异，并会随市场的改动而变化。

`raw_response: false` 时，`data` 对每个操作只有一种结构，在所有市场上都相同：

| 操作 | `data` |
| --- | --- |
| `listings`、`store` | `listings[]`，每项为 [LiveListing](objects.md#livelisting) |
| `listing_detail` | `listing`，一个 [LiveListing](objects.md#livelisting) |
| `buy_orders` | `buy_orders[]`，每项为 [LiveBuyOrder](objects.md#livebuyorder)。Steam 则返回它的订单簿：[SteamBuyOrderBook](objects.md#steambuyorderbook)。 |
| `float_rank` | `rankings[]`，每项为 [LiveFloatRanking](objects.md#livefloatranking) |
| `inspect_links` | `listings[]`，每项为 [LiveInspectedListing](objects.md#liveinspectedlisting)。它不接受 `raw_response`，始终是这种结构。 |
| `search` | `items[]`，每项为 [LiveSearchItem](objects.md#livesearchitem) |

在结构化数据行中，价格是以[市场的货币](#货币)计的数字，每个带价格的数据行都有自己的 `currency`。时间为 UTC 的 RFC 3339 格式。ID 是字符串，因为 CSFloat 的 ID 超出了 JSON 数字能表示的范围。

`item` 是一个 [LiveItem](objects.md#liveitem)。它的 `market_hash_name` 是不带变体的饰品名称，`item.variant` 是相位、宝石或等级，例如 `Phase 2`、`Ruby` 或 `Tier 1`。

`null` 表示市场没有提供该值，`[]` 表示市场提供的结果为空。

拍卖、租赁和预售挂单带有 `auction`、`rental` 或 `pre_sale` 对象，其中是各自的条款。租赁挂单的 `price` 为 `null`，因为它的租金在 `rental` 中。

`data.warnings` 列出 cs2.sh 无法映射的每个值，包含数据行的 `index`、`field` 和一个 `code`：`unparsed_value`、`unknown_currency`、`unknown_variant`、`unmapped_condition` 或 `unmapped_row`。cs2.sh 完全无法映射的数据行会被略去，并以 `unmapped_row` 报告。

如果 cs2.sh 无法映射市场的响应，请求会返回 `502`，`details.reason` 为 `structure_unavailable`。此时请改用 `raw_response: true` 重新发送，不必等待；`inspect_links` 不接受 `raw_response`，不适用此做法。

## 分页

页大小是固定的，市场返回的行数可能少于一整页。

| 市场 | 页大小 |
| --- | --- |
| Youpin | `listings`、`search` 和 `float_rank`：20。`buy_orders` 和 `store`：100。 |
| CSFloat | `listings` 和 `store`：50。 |
| Steam | `listings`：指定饰品时为 20，不指定时为 30。`search`：30。 |

`inspect_links`、所有市场的 `listing_detail`，以及 CSFloat 和 Steam 的 `buy_orders`，都不分页。每个分页响应的 `page` 中都有一个 [LivePage](objects.md#livepage)。

当 `page.next_cursor` 不为 `null` 时，把它作为唯一字段发送到同一路径：

```json
{ "cursor": "<page.next_cursor>" }
```

cursor 携带整个原始请求，包括 `raw_response`，并且只能用于返回它的那个路径。

cursor 在第一页之后 15 分钟过期，即 `page.cursor_expires_at`，读取更多页不会延长有效期。过期的 cursor 返回 `400`，`details.code` 为 `cursor_expired`。

每一页都是一次计入[限额](#限额)的请求。

市场不提供总数时，`page.total_count` 为 `null`。市场的总数不可靠时，`page.total_exact` 为 `false`。要读取所有数据行，请一直翻页，直到 `next_cursor` 为 `null`。

## 货币

cs2.sh 从不换算实时价格，实时请求也没有 `currency` 参数。

| 市场 | 货币 |
| --- | --- |
| Youpin | CNY |
| CSFloat | USD |
| Steam | USD，为买家支付的总价，含 Steam 手续费 |

[不指定饰品](live-steam-listings.md#不指定饰品的请求)的 Steam `listings` 请求可能返回其他货币的数据行，因此请检查每一行的 `currency`。Steam 按自己的汇率在货币之间换算，这些汇率见 [GET /v1/fx/steam](fx-steam.md)。

价格筛选和价格排序使用同一种货币。如需换算，请使用 [GET /v1/fx](fx.md) 的汇率。

## 限额

实时端点使用按分钟计的限额，而不是其他端点的每秒 10 次请求。每个操作都有自己的限额，由你账户下的所有密钥共享，同一个市场的可选值路径另外共享一个限额。各套餐的具体数值见[实时限额](pricing.md#实时限额)。

## 演示密钥

[演示密钥](pricing.md#演示密钥的实时请求)在其有效期内共有 100 次实时数据请求，而不是按套餐限额计算。没有到达市场的请求不消耗次数。

## 延迟

cs2.sh 为一次实时请求增加约 20 毫秒或更少的耗时。其余是市场的响应时间，分别见 [Youpin](live-youpin.md#延迟)、[CSFloat](live-csfloat.md#延迟) 和 [Steam](live-steam.md#延迟)。

## 错误与重试

实时错误使用[共享的错误对象](using-the-api.md#请求错误)，并且始终包含 `details`。请根据 `details.code` 做分支判断，因为 `message` 是写给人看的，可能会变化。

| 状态码 | `details.code` | 含义 |
| --- | --- | --- |
| `400` | `missing_field`、`invalid_field`、`unknown_value`、`unsupported_field`、`unsupported_filter`、`invalid_range`、`conflicting_fields`、`conflicting_filters` 等 | 请求无效。请先修正再重新发送。 |
| `400` | `cursor_expired`、`invalid_cursor`、`cursor_mismatch` | cursor 无法使用。请把原始请求重新发送到返回该 cursor 的路径。 |
| `403` | `live_not_enabled` | 你的账户不能调用此操作。 |
| `403` | `live_demo_exhausted` | 演示密钥已用完全部实时请求次数。 |
| `404` | `unsupported_market`、`unsupported_operation` | 该路径不是实时操作。`details.allowed_values` 列出存在的操作。 |
| `404` | - | 市场上不存在该挂单、卖家或饰品。`details.field` 指明是哪一个。 |
| `429` | `live_rate_limit` | 你超出了此操作的每分钟限额。 |
| `429` | `live_concurrency_limit` | 你对此操作同时进行中的请求过多。 |
| `502` | - | 市场没有返回可用的内容。`details.reason` 为 `timeout`、`refused`、`empty_response`、`invalid_response`、`server_error`、`connection_failed` 或 `structure_unavailable`。 |
| `503` | - | cs2.sh 暂时无法发送该请求。 |
| `504` | - | 请求超时。 |

`400` 会在 `details.field` 中指出出错的字段，并通过以下某个字段说明如何修正：

| `details` 字段 | 含义 |
| --- | --- |
| `required_fields`、`required_any_of` | 缺失的字段。`required_any_of` 列出若干组，每组中你必须恰好发送一个。 |
| `allowed_values` | 该字段接受的值。 |
| `required_values` | 对于你发送的、取值无法与其余部分组合的每个字段，列出可行的值。 |
| `conflicts` | 不能一起发送的字段。 |
| `candidates` | 与该名称匹配的对象，每个都附带修正后的 `query`。 |

收到 `429` 后，请等待 `details.retry_after_seconds` 秒再重新发送请求。收到 `502`、`503` 或 `504` 后，请稍等片刻并以退避方式重试，但带有 [`structure_unavailable`](#原始响应与结构化响应) 的 `502` 除外。

当市场作出响应时，即使是 `404` 或没有数据行，请求也会计入你的[限额](pricing.md#哪些请求计入限额)。你断开连接取消请求时同样计入。被拒绝和失败的请求不计入。
