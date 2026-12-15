# CSFloat 实时数据

> https://cs2.sh/zh-cn/docs/live-csfloat

cs2.sh 的 CSFloat 实时端点：USD 价格，饰品分组与名称列表，挂单和卖家 ID，拍卖以及印花筛选。

CSFloat 有四个[实时](live-overview.md)操作：挂单、求购订单、挂单详情和卖家店铺。在三个实时市场中，它的印花、布章和挂件筛选最为细致。

| 操作 | 返回 | 每页行数 |
| --- | --- | --- |
| [listings](live-csfloat-listings.md) | 单个饰品、一组饰品或整个市场的挂单，带磨损、图案模板和印花 | 50 |
| [buy_orders](live-csfloat-buy-orders.md) | CSFloat 上单个饰品排在最前的求购订单，或与某个挂单匹配的求购订单 | 不分页 |
| [listing_detail](live-csfloat-listing-detail.md) | 按 ID 获取的单个挂单 | 不分页 |
| [store](live-csfloat-store.md) | 单个卖家的挂单 | 50 |

CSFloat 没有 `search` 操作。要搜索整个 CSFloat，请发送带筛选条件、不带饰品名称的 `listings` 请求。

## 价格

CSFloat 的价格以 USD 计，cs2.sh 不会对其进行[换算](live-overview.md#货币)。价格筛选和[结构化数据行](live-overview.md#原始响应与结构化响应)使用美元，因此 `"max_price": 50` 表示 $50.00。原始响应使用美分，因此其中的 `4250` 是 $42.50。

## 饰品名称

在 `listings` 上，`market_hash_name` 有三种形式：

| 形式 | 示例 | 返回 |
| --- | --- | --- |
| 单个饰品 | `AK-47 \| Redline (Field-Tested)` | 该饰品 |
| 一个分组 | `AK-47 \| Redline`、`Redline` 或 `AK-47` | 该皮肤的所有磨损和类别、所有武器上的该涂装，或整个武器 |
| 1-50 个名称或分组的列表 | `["AK-47 \| Redline", "M4A1-S \| Printstream"]` | 一次请求返回全部 |

`★ Bayonet` 是原版（无涂装）的 Bayonet，而 `Bayonet` 是所有 Bayonet。[listings 的可选值路径](live-csfloat-listings.md#post-v1livecsfloatlistingsoptions)会列出可用于 `market_hash_name` 的分组名称。

只有当一次 CSFloat 查询恰好能返回这些饰品时，列表才有效。CSFloat 分别匹配武器、涂装、类别和磨损区间，因此会同时匹配到其他饰品的列表返回 `400`。例如，`★ Karambit | Doppler (Factory New) | Phase 2` 与 `★ M9 Bayonet | Doppler (Factory New) | Phase 4` 一起发送会失败，因为该查询还会返回 Phase 4 的 Karambit 和 Phase 2 的 M9 Bayonet。两个磨损不同的完整名称也会因同样的原因失败。

`buy_orders` 和 `store` 接受一个精确的饰品名称。

## 变体

要请求 Doppler 或 Gamma Doppler 的相位或宝石，请把它写在名称里，例如 `★ Karambit | Doppler (Factory New) | Phase 4`，或者发送基础名称并配合 `filters.phase`。

Case Hardened 等级名称会返回 `400`。请改为发送基础名称，并配合 `filters.min_blue` 和 `filters.max_blue`，或配合 `filters.paint_seeds`。

## ID

CSFloat 的 ID 是纯数字字符串。

| ID | 请求字段 | 从哪里获取 |
| --- | --- | --- |
| 挂单 ID | `listing.listing_id` | 挂单数据行上的 `id` |
| 卖家 ID（卖家的 SteamID64，17 位数字） | `seller_id` | 挂单数据行上的 `seller_id` |

挂单 ID 大于 2^53，因此把它解析为 JavaScript 数字会改变它的值。

CSFloat 没有饰品 ID，因此带 `item_id` 的请求返回 `400`。

各操作需要的标识：

| 操作 | 标识方式 |
| --- | --- |
| `listings` | 没有必需项。发送 `market_hash_name`、`filters`，或两者都发。 |
| `buy_orders` | `market_hash_name` 和 `listing.listing_id` 二者恰好其一 |
| `listing_detail` | `listing.listing_id` |
| `store` | `seller_id` |

店铺设为私密的卖家在 `store` 上返回 `404`，与 CSFloat 上不存在的卖家相同。

## 挂单类型

`listings` 和 `store` 接受值为 `buy_now` 或 `auction` 的 `listing_type`。省略时返回一口价挂单。

拍卖挂单的 `price` 是它当前的拍卖价，其结构化数据行还带有 `auction` 对象，包含保留价、当前出价、出价次数和结束时间。拍卖不能按价格筛选或排序。

## 印花、布章与挂件

在 [listings](live-csfloat-listings.md#印花布章与挂件) 上，CSFloat 可以匹配：

- 按名称、CSFloat 的 ID 或印花系列（`category`）匹配印花或布章。
- 用 `count` 匹配同一印花的多张，或用 `preset` 匹配四张及以上相同的印花。
- 用 `slot` 匹配位于确切位置的印花。
- 一个已挂的挂件，并可限定其图案值的范围。

有多个条目时，饰品必须全部具备。[buy_orders](live-csfloat-buy-orders.md#筛选条件) 和 [store](live-csfloat-store.md#筛选条件) 接受的此类筛选条件较少。

## 分页

CSFloat 不提供 `listings` 的总数，因此 `page.total_count` 为 `null`。

## 延迟

一次 listings 请求通常需要约 1.5 秒。

## 限额

各套餐每个操作的限额见[实时限额](pricing.md#实时限额)。
