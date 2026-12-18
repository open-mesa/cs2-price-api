# 价格与历史

> https://cs2.sh/zh-cn/docs/prices-overview

如何选择 cs2.sh 的价格端点：每件 CS2 饰品的最新买/卖价、OHLC 价格历史、自 2022 年起的长期历史，以及按磨损和渐变划分的 BUFF 价格。

价格端点返回 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上每件 CS2 饰品当前和历史的买/卖价（bid/ask）。

## 选择端点

| 端点 | 返回 | 套餐 |
| --- | --- | --- |
| [GET 与 POST /v1/prices/latest](prices-latest.md) | 所有饰品或指定饰品的当前价格 | 所有套餐 |
| [POST /v1/prices/history](prices-history.md) | 5m 至 1d 间隔的 OHLC 价格历史 | Scale |
| [POST /v1/archive/history](archive-history.md) | 长期价格，附带成交量和饰品供应量 | Scale |
| [GET /v1/market/buff/latest](buff-float-latest.md) | 按磨损区间或渐变百分比划分的当前 BUFF 价格 | 所有套餐 |
| [POST /v1/market/buff/history](buff-float-history.md) | BUFF 磨损与渐变价格历史 | Scale |

`prices/history` 始于 2025 年 12 月 24 日。`archive/history` 提供 Youpin、BUFF 和 C5Game 自 2022 年 12 月 25 日起的小时级和日级数据。

## ask、bid 与数量

每个价格都是某一个市场对某一件饰品的价格：

| 字段 | 含义 |
| --- | --- |
| `ask` | 当前最低的出售挂单价。 |
| `bid` | 当前最高的普通求购价，即没有磨损或其他要求的求购订单。 |
| `ask_volume` | 活跃挂单的数量。 |
| `bid_volume` | 活跃求购订单的数量。 |

在 CS.MONEY P2P Market `csmoney` 上，`bid` 是 CS.MONEY 的 Instant Sell 价格（即 CS.MONEY 以现金收购该饰品的价格）。在 Trade 商店 `csmoney_trade` 上，`bid` 是 CS.MONEY 以交易余额计入的以旧换新价值。

`ask` 和 `bid` 不是成交价。成交价见[成交历史](sale-history.md)和[单笔成交](individual-sales.md)。

CSFloat 没有 `bid_volume`，Skinport 没有 `bid` 和 `bid_volume`。在最新价格中，Skinport 还提供 `max_ask`、`mean_ask`、`median_ask` 以及滚动成交统计。[每个来源](data-coverage.md)都有各自的刷新频率、变体支持和历史起始日期。

每个市场对象都有自己的[时间戳](using-the-api.md#时间戳)。大多数价格约每 5 分钟更新一次。[缺失的价格](using-the-api.md#缺失数据)为 `null` 或不存在，绝不会是零。

价格以 USD 计，除非你请求了其他[货币](using-the-api.md#货币)。Doppler、Gamma Doppler 和 Case Hardened [变体](using-the-api.md#变体)单独定价，位于 `variants` 对象内。

## OHLC 分桶

`prices/history` 把与 `prices/latest` 相同的数据聚合为每个 `5m`、`30m`、`1h` 或 `1d` 分桶的开盘价、最高价、最低价和收盘价，并持续增长。

`ask` 和 `bid` 各有自己的 OHLC：`open_ask`、`high_ask`、`low_ask` 和 `close_ask`，`bid` 也有同样的四个字段。每个分桶从 UTC 对齐的时间开始，并带有所有 OHLC 端点共用的[时间与数量字段](using-the-api.md#历史响应分桶)。

`market/buff/history` 同样是 OHLC，每个磨损或渐变区间一条序列。

`archive/history` 不是 OHLC。它的每个小时或日分桶保存的是该分桶内最后观测到的值。

## 价格还是实时数据

价格端点一次请求覆盖所有市场上的所有饰品，约每 5 分钟更新一次。[实时请求](live-overview.md)返回单个饰品在单个市场上的实时挂单，每条都带有磨损、图案模板和印花。
