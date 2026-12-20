# Steam 实时数据

> https://cs2.sh/zh-cn/docs/live-steam

cs2.sh 的 Steam 实时端点：含手续费的 USD 买家价格，精确名称与分组 ID，以及印花匹配。

Steam 在 Steam 社区市场上有三个[实时](live-overview.md)操作：挂单、搜索和求购订单。

| 操作 | 返回 | 每页行数 |
| --- | --- | --- |
| [listings](live-steam-listings.md) | 单个饰品或其所有磨损的挂单，带磨损值、图案模板和印花 | 20（不指定饰品时为 30） |
| [search](live-steam-search.md) | 按文本、武器、收藏品系列、稀有度、赛事及其他筛选条件搜索整个 Steam 得到的饰品 | 30 |
| [buy_orders](live-steam-buy-orders.md) | 单个饰品的订单簿，包含最优价格、数量以及双方的价位 | 不分页 |

Steam 没有 `listing_detail` 操作，因为 `listings` 的每一行已经包含挂单的全部详情。Steam 不显示饰品的卖家是谁，因此没有 `store` 操作。Steam 的所有挂单都是一口价。在[结构化数据行](live-overview.md#原始响应与结构化响应)中，`seller_id`、`created_at`、`detail_query` 和 `store_query` 始终为 `null`。

## 价格

Steam 的价格以 USD 计，是含 Steam 手续费的买家总价，cs2.sh 不会对其进行[换算](live-overview.md#货币)。

价格筛选和结构化数据行的 `price` 都是以美元计的买家总价。原始响应以美分给出每个价格，并分成两部分，因此其中挂单的买家总价是 `unPrice + unFee`。

[不指定饰品](live-steam-listings.md#不指定饰品的请求)的 `listings` 请求可能返回其他货币的数据行，因此请检查每一行的 `currency`。Steam 按自己的汇率在货币之间换算，这些汇率见 [GET /v1/fx/steam](fx-steam.md)。

## 饰品与分组

Steam 把皮肤的每种磨损列为单独的饰品，同时也把这些磨损归为一组。`listings` 接受以下任意一种：

| 发送 | 示例 | 返回 |
| --- | --- | --- |
| 带磨损的 `market_hash_name` | `AK-47 \| Redline (Field-Tested)` | 该饰品 |
| `item_id`（Steam 分组 ID） | `G1807209A023004` | AK-47 \| Redline 的所有磨损 |
| 不带磨损的 `market_hash_name` | `AK-47 \| Redline` | 同一个分组，按名称指定 |

分组 ID 来自 [search](live-steam-search.md)，其中分组数据行的 `item_id` 是分组 ID，`listings_query` 是它的挂单请求。

`buy_orders` 接受带磨损的精确名称，不接受分组。

对于不在 [schema](schema.md) 中的名称，cs2.sh 仍会把它发送给 Steam，因为新饰品可能在 schema 收录之前就已上架。这时响应中与 `data` 并列的 `warnings` 会有一个 `code` 为 `unknown_item` 的条目，这通常意味着拼写错误。Steam 上不存在的精确名称返回 `404`，`details.field` 为 `market_hash_name`。

## 变体

要从 `listings` 请求 Doppler 或 Gamma Doppler 的相位或宝石，请把它写在名称里，例如 `★ Karambit | Doppler (Factory New) | Ruby`。在 `buy_orders` 上使用变体名称会返回 `400`，因为 Steam 对一件饰品的所有相位只保留一个订单簿。

Case Hardened 等级名称会返回 `400`。请改为发送基础名称，并配合 `filters.paint_seeds`，或配合 `filters.min_paint_seed` 和 `filters.max_paint_seed`。

## 印花、布章与挂件

`listings` 可以按饰品上的印花、布章和挂件的名称筛选。Steam 的匹配比 Youpin 或 CSFloat 宽松：

- 同一种类的多个条目匹配其中任意一个，并且需要 `"match": "any"`。
- 不同种类之间是 AND 关系。
- 不支持 `count` 和 `slot`，也不支持已挂挂件的图案值范围。

在结构化数据行中，每个印花、布章和挂件的 `slot` 都是 `null`。

## 错误

部分 Steam 请求会比较频繁地以 `502` 失败。`502` 不计入你的限额，因此请稍等片刻并以退避方式[重试](live-overview.md#错误与重试)。

## 延迟

一次请求通常需要约 1 秒。

例外是对[饰品分组](#饰品与分组)的首次 `listings` 请求，它返回某个皮肤所有磨损的挂单。你可以用分组 ID 或不带磨损的名称（例如 `AK-47 | Redline`）来请求分组。首次请求需要约 3-10 秒，之后短时间内对同一分组的请求需要约 1-2 秒。

## 限额

各套餐每个操作的限额见[实时限额](pricing.md#实时限额)。
