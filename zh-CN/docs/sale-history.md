# 成交历史

> https://cs2.sh/zh-cn/docs/sale-history

Youpin、BUFF、CSFloat 和 Steam 上 CS2 饰品的成交价与成交量历史，最早可追溯到 2013 年。各市场的序列包含什么，从何时开始。

成交历史端点返回 Youpin、BUFF、CSFloat 和 Steam 的成交价与成交量历史，每件饰品在每个市场各一条序列，Steam 最早可追溯到 2013 年。

序列为每个间隔提供一个价格，但不说明成交的是哪一件。如需每笔成交的磨损、图案模板和印花，请使用[单笔成交](individual-sales.md)，它覆盖 2026 年底以来的 CSFloat。

| 端点 | 每个数据点 | 频率 | 数据起始 |
| --- | --- | --- | --- |
| [POST /v1/archive/youpin](archive-youpin.md) | 一笔成交的价格 | `1h`、`4h`、`12h` | `12h` 自 2025 年 11 月 12 日起；`4h` 自 2026 年 6 月 27 日起；`1h` 自 2026 年 7 月 20 日起 |
| [POST /v1/archive/buff](archive-buff.md) | 一笔成交的价格，附带 BUFF 当天的总供应量 | 近期成交间隔 1-3 小时，早期成交间隔数天 | 2024 年 9 月 5 日 |
| [POST /v1/archive/csfloat](archive-csfloat.md) | 当天的平均成交价和成交笔数 | `1d` | 2020 年 4 月 |
| [POST /v1/archive/steam](archive-steam.md) | Steam 的成交中位价和售出数量 | `1h`、`1d` | `1d` 自 2013 年 4 月 26 日起；`1h` 自 2026 年 5 月 9 日起 |

四个端点每次请求最多接受 100 件饰品，并且都需要 Scale API 密钥或[演示密钥](pricing.md#演示密钥)。

## 各市场的差异

只有 CSFloat 和 Steam 提供成交量。在 Youpin 和 BUFF 上，`count` 是返回的数据点数量，而不是成交笔数。

Youpin 的序列每个分桶只有一笔成交，而不是全部成交。同一笔成交可能出现在它三个间隔中的多个里，见 [POST /v1/archive/youpin](archive-youpin.md)。

BUFF 只在发生成交的地方才有数据点，因此很少成交的饰品会出现空档。

Steam 的序列与 Steam 社区市场饰品页面上价格图的数据相同。

Youpin、BUFF 和 CSFloat 的成交历史在每件饰品的 `variants` 下返回变体。Steam 成交历史不支持变体。

成交历史每天约更新 1-2 次，Steam 最多 4 次。当前价格请使用[最新价格](prices-latest.md)。2022 年 12 月以来的买/卖价请使用 [POST /v1/archive/history](archive-history.md)。
