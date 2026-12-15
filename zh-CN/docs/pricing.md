# 套餐与价格

> https://cs2.sh/zh-cn/docs/pricing

cs2.sh CS2 价格 API 套餐：Developer 每月 $75，Scale 每月 $200。对比端点、实时限额和价格历史，并可用免费的 24 小时演示密钥试用。

每个套餐都包含所有市场和不限量请求。请求改为受速率限制：除实时端点外，每个端点[每秒 10 次请求](using-the-api.md#限制)，实时端点则使用[每分钟限额](#实时限额)。你可以先用免费的 24 小时[演示密钥](#演示密钥)试用 API。

## 套餐

| | Developer | Scale |
| --- | --- | --- |
| 价格 | 每月 $75 | 每月 $200 |
| [最新价格](prices-latest.md)，GET 与 POST，约每 5 分钟更新一次 | 包含 | 包含 |
| [BUFF 磨损与渐变区间](buff-float-latest.md)，最新数据 | 包含 | 包含 |
| [Steam 订单簿](steam-orderbook-latest.md)，最新数据 | 包含 | 包含 |
| [饰品 schema](schema.md) 和[汇率](fx.md) | 包含 | 包含 |
| [Youpin、CSFloat 和 Steam 实时数据](live-overview.md)，全部 13 个操作 | 包含，按 Developer 的[实时限额](#实时限额) | 包含，限额约为 Developer 的 6 倍 |
| [价格历史](prices-history.md)和[长期价格历史](archive-history.md) | - | 包含 |
| [BUFF 磨损与渐变历史](buff-float-history.md) | - | 包含 |
| [CSFloat 订单簿](csfloat-orderbook-latest.md)，最新数据与历史 | - | 包含 |
| [Steam 订单簿历史](steam-orderbook-history.md) | - | 包含 |
| [成交历史](sale-history.md) | - | 包含 |
| [CSFloat 单笔成交](individual-sales.md) | - | 包含 |
| [流动性估算](liquidity-items.md) | - | 包含 |

使用 Developer 密钥和演示密钥时，Developer 一列之外的端点返回 `403`，`error` 为 `forbidden`。

Enterprise 是在 Scale 的基础上，加上几乎可用于任何需求的定制私有端点（例如实时的 CSFloat 挂单 websocket），以及任意端点（包括实时端点）更高的限额。[联系我们](introduction.md#支持)即可开通。

## 实时限额

每个实时操作都有自己的每分钟限额，由你账户下的所有 API 密钥共享。实时请求不计入每秒 10 次的请求限制。同一个市场的各个 `/options` 路径共享一个可选值限额。[GET /v1/live/capabilities](live-capabilities.md) 和 [GET /v1/account](account.md) 只计入每秒 10 次的请求限制，`GET /v1/account` 会返回每项限额及其剩余额度。

| 市场 | 操作 | Developer | Scale |
| --- | --- | --- | --- |
| Youpin | [挂单](live-youpin-listings.md) | 6 | 36 |
| Youpin | [搜索](live-youpin-search.md) | 6 | 36 |
| Youpin | [磨损排名](live-youpin-float-rank.md) | 6 | 36 |
| Youpin | [店铺](live-youpin-store.md) | 6 | 36 |
| Youpin | [求购订单](live-youpin-buy-orders.md) | 4 | 20 |
| Youpin | [挂单详情](live-youpin-listing-detail.md) | 4 | 20 |
| Youpin | 可选值（所有操作合计） | 30 | 180 |
| CSFloat | [挂单](live-csfloat-listings.md) | 6 | 36 |
| CSFloat | [求购订单](live-csfloat-buy-orders.md) | 6 | 36 |
| CSFloat | [挂单详情](live-csfloat-listing-detail.md) | 30 | 180 |
| CSFloat | [店铺](live-csfloat-store.md) | 30 | 180 |
| CSFloat | 可选值（所有操作合计） | 30 | 180 |
| Steam | [挂单](live-steam-listings.md) | 40 | 240 |
| Steam | [搜索](live-steam-search.md) | 40 | 240 |
| Steam | [求购订单](live-steam-buy-orders.md) | 30 | 180 |
| Steam | 可选值（所有操作合计） | 30 | 180 |

限额的单位是每分钟请求数。

限额是持续恢复的，而不是每分钟重置一次。限额为每分钟 6 次时，你可以一次发送 6 个请求，之后每 10 秒可以再发送一个。每个操作还限制了你同时进行中的请求数量。

### 超出限额的请求

超出每分钟限额时，请求返回 `429`，`details.code` 为 `live_rate_limit`。超出并发上限时，请求返回 `429`，`details.code` 为 `live_concurrency_limit`。两者都包含 `details.retry_after_seconds`，即[重试](live-overview.md#错误与重试)前需要等待的时间。

### 哪些请求计入限额

只要市场作出了响应，请求就计入限额，即使没有数据行或返回 `404` 也是如此。你断开连接取消的请求同样计入。

| 响应 | 是否计入限额 |
| --- | --- |
| `200`，包括没有数据行的响应 | 是 |
| 针对挂单、卖家或饰品的 `404` | 是 |
| 你断开连接取消的请求 | 是 |
| `400` | 否 |
| `429` | 否 |
| 路径不存在时的 `404` | 否 |
| 请求从未发送到市场时的 `503` | 否 |
| `502` 或 `504` | 否，但该请求要稍等片刻才会回到你的限额中 |

## 演示密钥

演示密钥是免费的 24 小时 Developer 密钥。要获取演示密钥，请先注册，然后在你的[仪表盘](https://cs2.sh/zh-cn/dashboard)上点击获取演示密钥。

**免费 24 小时 `developer` 密钥**

注册并试用 API。

| | 演示密钥 |
| --- | --- |
| 有效期 | 24 小时 |
| 端点 | [套餐](#套餐)中 Developer 一列的全部内容，包括实时端点 |
| 价格、schema 和汇率请求 | 不限量，与所有套餐相同 |
| 实时请求 | 总共 100 次，所有市场和操作合计 |
| 实时请求的节奏 | 每 5 秒一个请求，一次只能进行一个 |
| 实时可选值请求 | 不占用这 100 次，但遵循同样的节奏 |

这 100 次实时请求不会恢复，每一页结果算一次请求。快于上述节奏的请求返回 `429`，并带有 `details.retry_after_seconds`。返回 `400`、`429`、`502` 或 `504` 的请求，以及从未到达市场的请求，不占用这 100 次。

100 次全部用完后，实时请求返回 `403`，`details.code` 为 `live_demo_exhausted`，而可选值请求和其他端点仍可继续使用。24 小时后，所有请求都返回 `401`。订阅后你会得到一个常规密钥，使用你所选套餐的[实时限额](#实时限额)，并且没有总次数上限。

## 付款与账单

套餐通过 Stripe 按月计费。升级立即生效，降级在下一个计费周期生效。你可以在仪表盘中取消订阅或更换银行卡。如需使用加密货币付款，请在我们的 [Discord](https://discord.gg/5AJemzwBtq) 中开一个工单。
