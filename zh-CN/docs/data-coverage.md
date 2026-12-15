# 数据覆盖范围

> https://cs2.sh/zh-cn/docs/data-coverage

cs2.sh 覆盖哪些 CS2 市场、字段和日期范围：Youpin、BUFF、CSFloat、Steam、Skinport 和 C5Game，更新频率，以及最早可追溯至 2013 年的历史。

本页介绍 cs2.sh API 端点提供的所有数据、刷新频率和历史覆盖范围。

## 市场与数据

cs2.sh 支持 Youpin、BUFF、CSFloat、Steam、Skinport 和 C5Game。

| 数据 | 端点 | 市场 |
| --- | --- | --- |
| 当前价格 | `prices/latest` | Youpin、BUFF、CSFloat、Steam、Skinport、C5Game |
| 价格历史 | `prices/history` | Youpin、BUFF、CSFloat、Steam、Skinport、C5Game |
| 长期价格 | `archive/history` | Youpin、BUFF、C5Game，以及 Youpin 与 BUFF 的汇总 |
| BUFF 磨损与渐变区间 | `market/buff/latest`、`market/buff/history` | BUFF |
| 成交历史 | `archive/youpin`、`archive/buff`、`archive/csfloat`、`archive/steam` | Youpin、BUFF、CSFloat、Steam |
| 单笔成交 | `sales/csfloat` | CSFloat |
| 订单簿 | `market/csfloat/latest`、`market/csfloat/history`、`market/steam/latest`、`market/steam/history` | CSFloat、Steam |
| 实时 | `live/{market}/{operation}` | Youpin、CSFloat、Steam |

价格历史是 OHLC。CSFloat 订单簿包含每一个求购订单，Steam 订单簿包含每一个买价和卖价。起始日期见[历史覆盖范围](#历史覆盖范围)。

### 当前价格字段

`ask` 是当前最低的出售挂单价。`bid` 是当前最高的普通求购价。
`ask_volume` 和 `bid_volume` 是活跃挂单或求购订单的数量。

| 市场 | `ask` | `bid` | `ask_volume` | `bid_volume` |
| --- | --- | --- | --- | --- |
| Youpin | 有 | 有 | 有 | 有 |
| BUFF | 有 | 有 | 有 | 有 |
| CSFloat | 有 | 有 | 有 | - |
| Steam | 有 | 有 | 有 | 有 |
| Skinport | 有 | - | 有 | - |
| C5Game | 有 | 有 | 有 | 有 |

Skinport 还提供 `max_ask`、`mean_ask`、`median_ask`，以及滚动 24h、7d、30d 和 90d 成交统计。

Youpin、BUFF、CSFloat、Steam、Skinport 和 C5Game 支持当前 Doppler 与 Gamma Doppler 价格。当前 Case Hardened 价格在 Youpin、BUFF、CSFloat、Skinport 和 C5Game 上受支持。Youpin 成交历史 `archive/youpin` 还可以返回已映射的 Case Hardened 变体。

两个通用价格历史端点也完全支持变体，此外 Youpin、BUFF 和 CSFloat 成交历史同样支持。单笔成交涵盖 CSFloat 上的 Doppler 和 Gamma Doppler 相位。在市场把某个变体单独列出的情况下，实时请求接受[变体的完整名称](using-the-api.md#变体)作为饰品名称。

### 长期历史与成交历史

`/v1/archive/` 端点提供几种不同类型的历史数据：

- `archive/history`：小时级和日级的买/卖价、`ask_volume`、`bid_volume`、近似成交量和饰品供应量。它的 `aggregate` 序列包含由 Youpin 和 BUFF 派生的 `ask` 和 `bid`，以及 `hourly_volume` 和 `total_supply`。
- `archive/youpin`：Youpin 成交价。
- `archive/buff`：BUFF 成交价和每日总供应量。
- `archive/csfloat`：CSFloat 每日平均成交价和成交量。
- `archive/steam`：Steam 社区市场中位成交价和成交量。

取决于端点，归档数据可能是挂单价格、成交价格、成交量或饰品供应量，因此它并不总是与当前价格数据一致。

### 实时与单笔成交

[实时端点](live-overview.md)从市场获取实时数据。实时响应不会被存储，因此实时数据没有历史。各市场的操作不同：

- Youpin：挂单、搜索、求购订单、磨损排名、挂单详情和店铺
- CSFloat：挂单（也用于搜索）、求购订单、挂单详情和店铺
- Steam：挂单（每条都带有完整的挂单详情）、搜索和求购订单

[单笔成交](individual-sales.md)是 CSFloat 上的每一笔成交，每笔都带有所售饰品的磨损、图案模板和印花。

## 刷新频率

| 端点 | 刷新频率 |
| --- | --- |
| `GET /v1/prices/latest`、`POST /v1/prices/latest` | 大多数价格约每 5 分钟 |
| `POST /v1/prices/history` | 持续更新 |
| `GET /v1/market/buff/latest`、`POST /v1/market/buff/history` | 每 10 分钟 |
| `GET /v1/market/csfloat/latest`、`POST /v1/market/csfloat/history` | 约每 10-30 分钟 |
| `GET /v1/market/steam/latest`、`POST /v1/market/steam/history` | 约每 3-10 分钟 |
| `GET /v1/schema` | 在 Counter-Strike 2 游戏文件更新时 |
| `GET /v1/liquidity/items` | 每日 |
| `POST /v1/sales/csfloat` | 持续更新 |
| `POST /v1/live/{market}/{operation}` | 实时 |

最新价格在各市场的刷新频率不同，订单簿的刷新频率取决于饰品流动性。每个历史端点的数据与其对应的最新端点相同。成交越频繁的饰品，其单笔成交更新得也越频繁。

刷新频率是近似值，因此当市场有新数据/没有数据时，或取决于饰品流动性，个别饰品的更新频率可能更低或更高。

### 长期历史与成交历史的刷新频率

| 端点 | 刷新频率 |
| --- | --- |
| `POST /v1/archive/history` | 每天约 1-2 次 |
| `POST /v1/archive/youpin` | 每天约 1-2 次 |
| `POST /v1/archive/buff` | 每天约 1 次 |
| `POST /v1/archive/csfloat` | 每天约 1-2 次 |
| `POST /v1/archive/steam` | 每天约 1-4 次 |

### 变体刷新频率

变体价格的刷新频率通常与常规饰品价格略有不同。

| 市场 | 变体刷新频率 |
| --- | --- |
| Youpin | 约每 5-15 分钟 |
| BUFF | 约每 3-5 分钟 |
| CSFloat 卖价 | 约每 10-15 分钟 |
| CSFloat 买价 | 约每 10-15 分钟 |
| Steam 卖价 | 约每 5 分钟 |
| Skinport | 约每 5 分钟 |
| C5Game | 约每 5 分钟 |

BUFF 磨损与渐变区间（包括变体的区间）每 10 分钟更新一次。

## 历史覆盖范围

| 端点 | 间隔 | 数据起始 |
| --- | --- | --- |
| `POST /v1/prices/history` | `5m`、`30m`、`1h`、`1d` | 2025 年 12 月 24 日 |
| `POST /v1/archive/history` | `1h`、`1d` | 2023 年 |
| `POST /v1/archive/youpin` | `12h` | 2025 年 11 月 12 日 |
| `POST /v1/archive/youpin` | `4h` | 2026 年 6 月 27 日 |
| `POST /v1/archive/youpin` | `1h` | 2026 年 7 月 20 日 |
| `POST /v1/archive/buff` | 每笔 BUFF 成交 | 2024 年 9 月 6 日 |
| `POST /v1/archive/csfloat` | `1d` | 2022 年 |
| `POST /v1/archive/steam` | `1d` | 2013 年 4 月 26 日 |
| `POST /v1/archive/steam` | `1h` | 2026 年 5 月 9 日 |
| `POST /v1/market/buff/history` | `30m`、`1h`、`1d` | 2026 年 5 月 19 日 |
| `POST /v1/market/csfloat/history` | `1h`、`1d` | 2026 年 8 月 10 日 |
| `POST /v1/market/steam/history` | `1h`、`1d` | 2026 年 6 月 9 日 |
| `POST /v1/sales/csfloat` | 每笔成交 | 2026 年 11 月 1 日 |

单笔成交自 2026 年 11 月 1 日前后起约有 99% 的覆盖率。更早的成交（在 CSFloat 上最早可追溯至 2020 年 4 月）只存在于很少成交的饰品上：2026 年 10 月 cs2.sh 开始记录时，这些成交仍在市场的近期成交列表中。

连续历史端点有按间隔划分的请求限制。这决定了单次请求可查询的最大请求范围，不过你仍然可以组合多次请求。例如，如果你想获取 180 天的 30m `prices/history` 数据，由于最大请求范围是 90 天，你需要组合 2 次请求。

| 端点 | 间隔 | 最大请求范围 |
| --- | --- | --- |
| `prices/history` | `5m` | 14 天 |
| `prices/history` | `30m` | 90 天 |
| `prices/history` | `1h` | 365 天 |
| `prices/history` | `1d` | 不限 |
| `market/buff/history` | `30m` | 90 天 |
| `market/buff/history` | `1h` | 365 天 |
| `market/buff/history` | `1d` | 不限 |
| `market/csfloat/history` | `1h` | 365 天 |
| `market/csfloat/history` | `1d` | 不限 |
| `market/steam/history` | `1h` | 90 天 |
| `market/steam/history` | `1d` | 不限 |
