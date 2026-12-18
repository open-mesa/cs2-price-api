# 单笔成交

> https://cs2.sh/zh-cn/docs/individual-sales

CS2 饰品在 CSFloat 上的单笔成交，每笔成交一行，包含价格、时间、磨损、图案模板、印花和挂件。请求方式、分页与覆盖范围。

单笔成交端点返回某件饰品已记录的 CSFloat 成交，每笔成交一行，包含价格、成交时间，以及饰品的磨损、图案模板、印花和挂件。

如需价格或成交量序列，请使用[成交历史](sale-history.md)。它每次请求最多接受 100 件饰品，Steam 最早可追溯到 2013 年，并覆盖没有单笔成交的 Youpin、BUFF 和 Steam。

| 端点 | 变体名称 | 额外字段 |
| --- | --- | --- |
| [POST /v1/sales/csfloat](sales-csfloat.md) | Doppler 和 Gamma Doppler 相位 | `listing_type`、`listed_at` 以及印花位置 |

需要 Scale API 密钥或[演示密钥](pricing.md#演示密钥)。

## 成交与饰品字段

每笔成交都有市场的 `sale_id`、UTC 成交时间 `time`、以响应 `currency` 计价的 `price`，以及成交的饰品 `item`。`item` 包含以下字段：

| 字段 | 含义 |
| --- | --- |
| `asset_id` | 饰品的 Steam 资产 ID，为字符串。 |
| `float` | 饰品的磨损值。 |
| `paint_seed` | 图案模板，用于确定图案。 |
| `paint_index` | 涂装编号（paint index），用于确定涂装。对 Doppler 而言，它确定相位。 |
| `variant` | 成交的变体，例如 `Phase 2`。饰品没有变体时为 `null`。 |
| `stickers` | 已贴印花，每个包含 `name`、`slot` 和 `wear`，即印花的刮擦程度，取值 0 到 1。CSFloat 不报告未刮擦印花的磨损，因此大多数印花的 `wear` 为 `null`，且从不为 `0`。 |
| `charms` | 已挂挂件，每个包含 `name`、`slot` 和 `pattern`。 |
| `patches` | 已贴布章，每个包含 `name` 和 `slot`。 |

市场没有提供某个值时，对应的 `item` 字段为 `null`，例如武器箱的磨损值。在 `stickers`、`charms` 和 `patches` 中，空数组表示饰品上没有，`null` 表示 cs2.sh 不知道。

完整 schema：[SalesResponse](objects.md#salesresponse)、[Sale](objects.md#sale) 和 [SaleItem](objects.md#saleitem)。

## 请求

请求通过 `market_hash_name` 指定一件饰品，并可以用 `start` 和 `end` 设置时间窗口：

```json
{
  "market_hash_name": "AK-47 | Redline (Field-Tested)",
  "start": "2026-11-22",
  "end": "2026-11-29"
}
```

时间窗口可以是任意长度，cs2.sh 不会把 `start` 或 `end` 取整到小时或天。成交按时间从新到旧返回，每页 100 笔，页大小固定。

## 变体

基础名称（例如 `★ Karambit | Doppler (Factory New)`）返回所有变体的成交，`item.variant` 标明成交的是哪个变体。变体名称（例如 `★ Karambit | Doppler (Factory New) | Phase 2`）只返回该变体的成交。

cs2.sh 分别保存基础名称和变体名称的成交列表，从不合并。同一笔成交可能同时出现在两个列表中，每个列表也可能包含另一个列表没有的成交，因此要跟踪某个相位，请用变体名称请求。

市场的成交数据不涵盖的变体名称会返回 `400`，`details.code` 为 `unsupported_variant`。

## 分页

当 `page.has_next` 为 `true` 时，把 `page.next_cursor` 作为请求体中的唯一字段发回同一路径：

```json
{
  "cursor": "PAGE_NEXT_CURSOR"
}
```

cursor 携带你首次请求的饰品、时间窗口和货币。与它一起发送任何其他字段都会返回 `400`，`details.code` 为 `conflicting_fields`。持续请求下一页，直到 `has_next` 为 `false`。`page.total_count` 始终为 `null`，`page.total_exact` 始终为 `false`，因为 cs2.sh 不统计时间窗口内的成交数。

cursor 自第一页起 24 小时内有效，到 `page.cursor_expires_at` 为止，读取更多页不会延长有效期。过期的 cursor 返回 `400`，`details.code` 为 `cursor_expired`，此时请用新请求重新开始。

首次请求会固定 `end`，因此新的成交不会让分页错位。要获取更新的成交，请发送新请求，把 `start` 设为你最新一笔 `time` 之前几分钟，并按 `sale_id` 和 `time` 跳过已有的行。

## 覆盖范围

cs2.sh 于 2026 年 10 月开始采集单笔成交，约自 2026 年 11 月 1 日起达到完整规模。截至 2026 年 11 月下旬，共有：

| 市场 | 成交 | 饰品 |
| --- | --- | --- |
| CSFloat | 约 590 万 | 约 29,500 |

更早的成交可追溯到 2020 年 4 月，但很稀疏。它们来自采集开始时 CSFloat 提供的饰品近期成交列表，对很少成交的饰品而言，这份列表可以回溯数年。请把 2026 年 11 月之前的数据都视为不完整的记录。

自 2026 年 11 月 4 日起，对照 CSFloat 自己的成交历史，除武器箱、胶囊、印花及类似饰品外，我们采集到了每件饰品约 99.2% 的 CSFloat 成交。那些饰品常常一次被买走很多件，它们的大部分成交是缺失的。一次购买的件数可能超过市场近期成交列表的长度，超出列表末尾的那些件就到不了 cs2.sh。不要用行数来计算这些饰品的成交量。

成交不是实时的。最热门饰品的成交会在几分钟内出现，很少成交的饰品的成交最长可能需要一天。

`sales: []` 表示 cs2.sh 在该时间窗口内没有采集到成交，而不表示没有成交发生。
