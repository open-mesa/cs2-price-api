# Youpin 实时数据

> https://cs2.sh/zh-cn/docs/live-youpin

cs2.sh 的 Youpin 实时端点：CNY 价格，模板、挂单和卖家 ID，以及一口价、租赁、拍卖和预售挂单。

Youpin 有七个实时操作：挂单、搜索、求购订单、磨损排名、挂单详情、检视链接和卖家店铺。它是唯一提供租赁和预售挂单以及磨损排名的市场。

| 操作 | 返回 |
| --- | --- |
| [listings](live-youpin-listings.md) | 单个饰品的挂单，带磨损、图案模板和印花 |
| [search](live-youpin-search.md) | 按武器、收藏品系列、稀有度、价格及其他筛选条件搜索整个 Youpin 得到的饰品 |
| [buy_orders](live-youpin-buy-orders.md) | 单个饰品的求购订单 |
| [float_rank](live-youpin-float-rank.md) | Youpin 对单个饰品的磨损排名 |
| [listing_detail](live-youpin-listing-detail.md) | 单个挂单的完整信息 |
| [inspect_links](live-youpin-inspect-links.md) | 最多 100 个挂单的检视链接和资产 ID，带印花和挂件的位置 |
| [store](live-youpin-store.md) | 单个卖家的挂单 |

每个操作都使用共享的[实时请求格式](live-overview.md#请求)。价格（包括价格筛选）以 CNY 计，cs2.sh 不会对其进行[换算](live-overview.md#货币)。

## ID

Youpin 的 ID 是纯数字字符串，各有自己的字段。

| ID | 请求字段 | 从哪里获取 |
| --- | --- | --- |
| 模板 ID（Youpin 对饰品的 ID） | `item_id` | [schema](schema.md) 中的 `ids.youpin`，或搜索数据行上的 `item_id` |
| 挂单 ID | `listing.listing_id`、`listing_ids` | 挂单数据行上的 `id` |
| 用户 ID（卖家） | `seller_id` | 挂单数据行上的 `seller_id` |

各操作需要的标识：

| 操作 | 标识方式 |
| --- | --- |
| `listings`、`buy_orders`、`float_rank` | `market_hash_name` 或 `item_id`，二者恰好其一 |
| `search` | 没有必需项。发送 `search` 文本、`filters`，或两者都发。 |
| `listing_detail` | `listing.listing_id` |
| `inspect_links` | `listing_ids`，1 到 100 个 |
| `store` | `seller_id` |

不在 [schema](schema.md) 中的 `market_hash_name` 会返回 `400`，`details.code` 为 `unknown_value`，cs2.sh 绝不会退而改用文本搜索。模板 ID 则无论饰品是否在 schema 中都可以使用。

## 挂单类型

省略 `listing_type` 时，请求读取 `buy_now` 挂单。

| 操作 | `buy_now` | `rental` | `auction` | `pre_sale` |
| --- | --- | --- | --- | --- |
| `listings` | 支持 | 支持 | 支持 | 支持 |
| `search` | 支持 | 支持 | 支持 | - |
| `store` | 支持 | 支持 | - | 支持 |

其他挂单类型有各自的条款：

- `rental` 挂单没有单一价格。每个挂单有以 CNY 计的短租和长租日租金，以及押金。
- 对于 `auction` 挂单，`min_price`、`max_price` 和价格排序作用于起拍价与当前出价中较高的一个。买断价是单独的。
- `pre_sale` 挂单是卖家在能够交付之前就挂出的饰品，每个都有交付时间和补偿金额。

每种挂单类型都有自己的筛选条件和排序字段，使用该挂单类型没有的筛选条件或排序字段会返回 `400`。

## 文本搜索

Youpin 用 `search` 文本匹配它的中文饰品名称，cs2.sh 不做翻译。`"search": "AK-47"` 有效，因为武器名称出现在中文名称中，但 `"search": "Redline"` 不会返回任何结果。

要用英文搜索，请使用 [search](live-youpin-search.md) 的 `filters`，例如 `weapon`、`collection` 和 `rarity`，它们接受英文值。

## 变体

要请求 Doppler 相位、宝石或等级，请把它写在名称里，例如 `★ Karambit | Doppler (Factory New) | Phase 2`，或者发送基础名称并配合 `filters.phase` 或 `filters.tier`。该操作的[可选值路径](live-overview.md#筛选可选值)会列出某件饰品可接受的值。

## 延迟

一次请求通常需要约 0.4-0.8 秒，`inspect_links` 请求约 1-3 秒。

## 限额

各套餐每个操作的限额见[实时限额](pricing.md#实时限额)。

## 响应

没有挂单或没有求购订单的饰品返回 `200`，不含数据行。

`page.total_count` 可能是 Youpin 对整件饰品的计数，而不是针对你的筛选条件的计数，这时 `page.total_exact` 为 `false`。

在结构化数据行中，印花的 `wear`、`asset_id` 和 `inspect_link` 始终为 `null`。[inspect_links](live-youpin-inspect-links.md) 会返回这三项。没有涂装的饰品（例如探员和挂件）的 `float`、`paint_seed` 和 `paint_index` 为 `null`。

原始响应使用 Youpin 的字段名，标签和消息为中文。空结果的列表可能缺失或为 `null`。

## 错误

`details.code` 为 `metadata_unavailable` 的 `503` 表示 cs2.sh 未能及时加载 Youpin 上该饰品的数据。请稍等片刻并以退避方式重试。
