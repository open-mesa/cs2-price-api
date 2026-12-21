# cs2.sh - Counter-Strike 2 饰品的价格 API

cs2.sh 是 CS2 饰品价格 API：7 个交易平台的价格约每 5 分钟更新并附求购价，另有实时在售、5m 至 1d 的 OHLC 历史，以及最早至 2013 年的成交。

- 来自 BUFF、Youpin、CSFloat、Skinport、C5Game、Steam 和 CS.MONEY 的实时价格
- 5 分钟、30 分钟、每小时与每日区间的 OHLC 历史数据
- 完整的 bid/ask 价格，约每 5 分钟更新
- 原生支持变体饰品（Doppler 相位、Case Hardened 分层）
- 多年价格归档，外加 BUFF、Youpin、CSFloat 与 Steam 成交历史
- 全深度 Steam 订单簿与流动性排名
- REST API，JSON 响应

## 文档

- [介绍](docs/introduction.md): cs2.sh 是 Counter-Strike 2 饰品的价格 API：来自每个主要市场的价格、实时挂单、成交和订单簿，历史数据最早可追溯至 2013 年。
- [快速开始](docs/quickstart.md): 获取免费的 cs2.sh 演示密钥，并把本页交给你的 AI 编程智能体来接入 CS2 价格 API：文档、OpenAPI 规范、SDK 和文档 MCP 服务器。
- [使用 API](docs/using-the-api.md): cs2.sh 每个端点的工作方式：API 密钥认证、market_hash_name 饰品命名、Doppler 与 Case Hardened 变体、货币、分页、错误和限制。
- [数据覆盖范围](docs/data-coverage.md): cs2.sh 覆盖的 CS2 市场、字段、刷新频率和历史起始日期：Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY。
- [套餐与价格](docs/pricing.md): cs2.sh CS2 价格 API 套餐：Developer 每月 $75，Scale 每月 $200。对比端点、实时限额和价格历史，并可用免费的 24 小时演示密钥试用。
- [价格与历史](docs/prices-overview.md): 如何选择 cs2.sh 的价格端点：每件 CS2 饰品的最新买/卖价、OHLC 价格历史、自 2022 年起的长期历史，以及按磨损和渐变划分的 BUFF 价格。
- [GET /v1/prices/latest](docs/prices-latest.md): 一次请求获取 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上每件 CS2 饰品的实时买/卖价，约每 5 分钟更新一次。
- [POST /v1/prices/history](docs/prices-history.md): Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上每件 CS2 饰品的 OHLC 价格历史，频率为 5m-1d，数据始于 2025 年 12 月 24 日。
- [POST /v1/archive/history](docs/archive-history.md): 来自 Youpin、BUFF 和 C5Game 的长期 CS2 挂单价格、供应量和成交量历史，频率为 1h-1d，数据始于 2022 年 12 月。
- [GET /v1/market/buff/latest](docs/buff-float-latest.md): 每件 CS2 饰品当前的 BUFF163 价格，按磨损区间、渐变百分比以及磨损与渐变组合区间划分，每 10 分钟更新一次。
- [POST /v1/market/buff/history](docs/buff-float-history.md): CS2 饰品按磨损区间和渐变区间划分的 BUFF163 OHLC 价格历史，频率为 30m-1d，数据始于 2026 年 5 月 19 日。
- [实时挂单、求购订单等](docs/live-overview.md): Youpin、CSFloat 和 Steam 的实时数据：带磨损、图案模板和印花的挂单，求购订单，卖家店铺和市场搜索。
- [GET /v1/live/capabilities](docs/live-capabilities.md): Youpin、CSFloat 和 Steam 每个实时操作的 JSON schema：路径、请求与响应 schema、筛选条件、排序字段和示例请求。
- [Youpin 实时数据](docs/live-youpin.md): cs2.sh 的 Youpin 实时端点：CNY 价格，模板、挂单和卖家 ID，以及一口价、租赁、拍卖和预售挂单。
- [POST /v1/live/youpin/listings](docs/live-youpin-listings.md): Youpin（youpin898）上 CS2 饰品的当前挂单，带磨损、图案模板、相位和印花：一口价、租赁、拍卖和预售，以 CNY 计。
- [POST /v1/live/youpin/search](docs/live-youpin-search.md): 按武器、收藏品系列、稀有度、磨损、颜色、价格或印花在 Youpin（youpin898）上搜索 CS2 饰品，返回每件饰品以 CNY 计的最低价和挂单数。
- [POST /v1/live/youpin/buy_orders](docs/live-youpin-buy-orders.md): Youpin（youpin898）上 CS2 饰品的当前求购订单：每个订单以 CNY 计的价格、数量，以及磨损、相位或渐变条件。
- [POST /v1/live/youpin/float_rank](docs/live-youpin-float-rank.md): Youpin（youpin898）对 CS2 皮肤的磨损排名：它所知道的磨损最低或最高的各件饰品，带图案模板、相位，以及在售饰品的价格。
- [POST /v1/live/youpin/listing_detail](docs/live-youpin-listing-detail.md): 按挂单 ID 获取 Youpin（youpin898）上的单个挂单，带 Youpin 掌握的最完整的饰品数据：磨损、图案模板、相位、印花、挂件和卖家，以 CNY 计。
- [POST /v1/live/youpin/inspect_links](docs/live-youpin-inspect-links.md): 每个请求最多返回 100 个 Youpin（youpin898）挂单的检视链接和 Steam 资产 ID，带磨损、图案模板以及每个印花和挂件的位置。
- [POST /v1/live/youpin/store](docs/live-youpin-store.md): 按用户 ID 获取 Youpin（youpin898）单个卖家的挂单：出售、出租或预售的饰品，带磨损和印花，以 CNY 计。
- [CSFloat 实时数据](docs/live-csfloat.md): cs2.sh 的 CSFloat 实时端点：USD 价格，饰品分组与名称列表，挂单和卖家 ID，拍卖以及印花筛选。
- [POST /v1/live/csfloat/listings](docs/live-csfloat-listings.md): CSFloat 上单个饰品、一个分组或最多 50 个名称的当前挂单，可按磨损、图案模板、相位、印花、挂件和价格筛选。一口价或拍卖。
- [POST /v1/live/csfloat/buy_orders](docs/live-csfloat-buy-orders.md): CSFloat 上单个饰品或单个挂单的当前求购订单，带价格、数量，以及每个订单的磨损、相位和印花条件。
- [POST /v1/live/csfloat/listing_detail](docs/live-csfloat-listing-detail.md): 按挂单 ID 获取 CSFloat 上的单个当前挂单：价格、磨损、图案模板、印花、挂件和卖家。
- [POST /v1/live/csfloat/store](docs/live-csfloat-store.md): 按 SteamID64 获取 CSFloat 单个卖家的当前挂单：一口价或拍卖挂单，带磨损、图案模板、印花和价格。
- [Steam 实时数据](docs/live-steam.md): cs2.sh 的 Steam 实时端点：含手续费的 USD 买家价格，精确名称与分组 ID，以及印花匹配。
- [POST /v1/live/steam/listings](docs/live-steam-listings.md): Steam 社区市场上单个饰品或其所有磨损的当前挂单，带磨损、图案模板、印花、挂件，以及以 USD 计的买家价格。
- [POST /v1/live/steam/search](docs/live-steam-search.md): 按文本、武器、收藏品系列、稀有度、赛事等搜索整个 Steam 社区市场。返回每件饰品以 USD 计的最低价和挂单数。
- [POST /v1/live/steam/buy_orders](docs/live-steam-buy-orders.md): Steam 社区市场上单件 CS2 饰品的当前订单簿：最高求购订单、最低出售订单、数量以及双方的价位，以 USD 计。
- [单笔成交](docs/individual-sales.md): CS2 饰品在 CSFloat 上的单笔成交，每笔成交一行，包含价格、时间、磨损、图案模板、印花和挂件。请求方式、分页与覆盖范围。
- [POST /v1/sales/csfloat](docs/sales-csfloat.md): CS2 饰品在 CSFloat 上的单笔成交：成交价与成交时间、磨损、图案模板、带磨损和位置的印花、挂件，以及饰品的挂单方式，每页 100 笔。
- [成交历史](docs/sale-history.md): Youpin、BUFF、CSFloat 和 Steam 上 CS2 饰品的成交价与成交量历史，最早可追溯到 2013 年。各市场的序列包含什么，从何时开始。
- [POST /v1/archive/youpin](docs/archive-youpin.md): CS2 饰品的 Youpin（youpin898）成交价，频率为 1h-12h，数据始于 2025 年 11 月 12 日。
- [POST /v1/archive/buff](docs/archive-buff.md): CS2 饰品的 BUFF163 成交价和总供应量，频率最高可达 1-3 小时，数据始于 2024 年 9 月 5 日。
- [POST /v1/archive/csfloat](docs/archive-csfloat.md): CS2 饰品的 CSFloat 平均成交价和成交量，频率为 1d，数据始于 2020 年 4 月。
- [POST /v1/archive/steam](docs/archive-steam.md): CS2 饰品在 Steam 社区市场的中位成交价和成交量，频率为 1h-1d，数据始于 2013 年 4 月 26 日。
- [GET /v1/market/csfloat/latest](docs/csfloat-orderbook-latest.md): CS2 饰品当前的 CSFloat 求购订单，包含每个订单的价格和数量，根据流动性每 10-30 分钟更新一次。
- [POST /v1/market/csfloat/history](docs/csfloat-orderbook-history.md): CS2 饰品的 CSFloat 求购订单快照，频率为 1h-1d，数据始于 2026 年 8 月 10 日。
- [GET /v1/market/steam/latest](docs/steam-orderbook-latest.md): 每件已收录 CS2 饰品的 Steam 社区市场完整深度买/卖订单簿，约每 3-10 分钟更新一次。
- [POST /v1/market/steam/history](docs/steam-orderbook-history.md): CS2 饰品的 Steam 社区市场完整深度订单簿快照，频率为 1h-1d，数据始于 2026 年 6 月 9 日。
- [GET /v1/schema](docs/schema.md): 一个 JSON 文件包含每一件 CS2 饰品，随每次游戏更新而更新：约 50,000 件饰品和约 110 个收藏品系列，带有稀有度、外观、磨损区间、id 和图片。
- [GET /v1/liquidity/items](docs/liquidity-items.md): 每件 CS2 饰品的流动性分档（从几乎没有成交到成交量很高）和预估售出时间，每天重新计算。
- [GET /v1/fx](docs/fx.md): USD 兑 AUD、CAD、CHF、CNY、EUR、GBP、JPY、NZD 和 SGD 的当前汇率，即 cs2.sh 换算价格所用的汇率，约每 1 小时更新一次。
- [GET /v1/fx/steam](docs/fx-steam.md): Steam 在社区市场使用的汇率，覆盖全部 39 种 Steam 货币：当前汇率与自 2026 年 12 月 19 日起的历史。
- [GET /v1/account](docs/account.md): 你的 cs2.sh API 密钥的套餐、请求限制和实时限额及各自的剩余额度，以及每个端点和该密钥能否调用。
- [GET /health](docs/health.md): cs2.sh 各市场来源、变体价格、端点数据集和饰品 schema 的当前状态，以及数据库计数。不需要 API 密钥。
- [API 对象](docs/objects.md): cs2.sh API 每个响应对象的字段参考：响应封装、饰品对象、历史分桶、最新价格与 OHLC 来源数据、实时数据行、单笔成交、schema 和错误。

## 什么是 cs2.sh？

cs2.sh 是 Counter-Strike 2 饰品市场的价格 API。它通过一个 REST API 提供 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 与 CS.MONEY 的价格、实时在售、价格历史与成交历史：每件饰品的买卖价，约每 5 分钟更新；实时在售与求购单；`5m` 至 `1d` 间隔的 OHLC 价格历史；以及最早至 2013 年的成交历史。

## cs2.sh 与其他 CS2 饰品价格 API 有何不同？

cs2.sh 提供所覆盖每个交易平台的最佳数据：约每 5 分钟更新的完整 bid/ask 价格、完全实时的数据，以及最早回溯至 2013 年的价格与成交历史。

- 每件饰品的买卖价格，约每 5 分钟更新，并附带挂单与求购数量
- Youpin、CSFloat 与 Steam 的实时在售、求购单、卖家店铺与搜索，每条在售都附带磨损、图案模板与印花
- 每件饰品 5 分钟至每日间隔的 OHLC 价格历史，以及 3 年以上的每小时与每日历史
- 来自 Youpin、BUFF、CSFloat 与 Steam 真实成交的成交价格与成交量历史，Steam 最早至 2013 年
- CSFloat 的单笔成交，附带每件饰品的磨损、图案模板与印花，自 2026 年 11 月 1 日起覆盖率约 99%
- Doppler、Gamma Doppler 与 Case Hardened 变体单独定价
- BUFF 按磨损区间与渐变区间划分的价格、Steam 与 CSFloat 订单簿、饰品流动性，以及包含全部 CS2 饰品的饰品目录

## cs2.sh 覆盖哪些交易平台？

七个：Youpin（youpin898）、BUFF（buff.163.com）、CSFloat、Steam 社区市场、Skinport、C5Game 与 CS.MONEY。七个平台都有当前价格与 OHLC 价格历史。Youpin、CSFloat 与 Steam 还提供实时数据。Youpin、BUFF、CSFloat 与 Steam 有成交历史，CSFloat 与 Steam 有订单簿，BUFF 有按磨损区间与渐变区间划分的价格。每个套餐都包含全部交易平台。

## cs2.sh 的价格是多少？

Developer 为 $75/月，Scale 为 $200/月。两者都包含全部七个交易平台、不限量请求与实时数据。Scale 另外提供价格历史、成交历史、单笔成交以及更高的实时限额。完整对比见[定价](https://cs2.sh/pricing)。

## 是否提供免费试用？

是的。[在线演示](https://cs2.sh/demo)在浏览器中直接使用真实数据，无需密钥或注册。如果想要自己的密钥，我们提供免费的 24 小时[演示密钥](docs/pricing.md#演示密钥)，可用于所有端点，包含 100 次请求、每次最多 10 个饰品、最近 30 天的历史和 100 次实时请求。你只需注册，然后在我们的 [Discord](https://discord.gg/5AJemzwBtq) 中开启 demo key 工单，并输入[仪表盘](https://cs2.sh/dashboard)上的账户 ID 即可。

## 可以获取附带磨损、图案模板与印花的实时在售吗？

可以。实时端点会在你发出请求时从 Youpin、CSFloat 与 Steam 获取实时数据：附带磨损、图案模板与印花的在售、求购单、卖家店铺、在售详情、市场搜索，以及 Youpin 的磨损排名。你可以按价格、磨损、图案模板、相位与印花筛选，并对结果排序。例如 `POST /v1/live/csfloat/listings` 这样的请求对应一个交易平台上的一件饰品。共有 14 个实时操作，每个套餐都包含。

## 数据多久更新一次？

最新价格在全部七个交易平台上约每 5 分钟刷新一次，Doppler 等变体约每 5-15 分钟刷新一次。每个价格都带有 `updated_at` 与 `collected_at` 时间戳。实时端点是实时的：每次请求都会在你发出时读取交易平台，cs2.sh 增加的延迟约为 20 毫秒或更少。BUFF 磨损区间与渐变区间每 10 分钟更新一次，Steam 订单簿约每 3-10 分钟更新一次，CSFloat 订单簿约每 10-30 分钟更新一次。

## 历史数据可追溯多远？

最长可达 13 年，取决于数据类型。Steam 社区市场的成交历史回溯至 2013 年 4 月 26 日，CSFloat 成交历史回溯至 2022 年，每小时与每日的买卖价格回溯至 2023 年，BUFF 成交历史回溯至 2024 年 9 月 5 日，Youpin 成交历史回溯至 2025 年 11 月 12 日，`5m` 至 `1d` 间隔的 OHLC 价格历史回溯至 2025 年 12 月 24 日。

BUFF 磨损与渐变区间历史自 2026 年 5 月 19 日起，Steam 订单簿历史自 2026 年 6 月 9 日起，CSFloat 订单簿历史自 2026 年 8 月 10 日起，CSFloat 单笔成交自 2026 年 11 月 1 日起。每个间隔都有单次请求的最大范围，例如 `5m` 为 14 天、`30m` 为 90 天，更长的导出可以拆成几次请求。

## cs2.sh 有真实成交价格吗，还是只有挂单价格？

两者都有。最新价格与价格历史是挂单价格与求购单。成交历史来自真实成交：Steam 的中位成交价与成交量、CSFloat 的每日平均成交价与成交量，以及 BUFF 与 Youpin 的成交价格。单笔成交返回 CSFloat 的逐笔成交，每笔一行，包含价格、时间以及饰品的磨损、图案模板与印花，自 2026 年 11 月 1 日起覆盖率约 99%。

## cs2.sh 有 Doppler 相位与 Case Hardened 价格吗？

有。Doppler（Phase 1-4、Ruby、Sapphire、Black Pearl）、Gamma Doppler（Phase 1-4、Emerald）与 Case Hardened（Tier 1-4、Blue Gem）只要交易平台单独列出，就会按平台与基础饰品分开定价。价格历史以及 Youpin、BUFF 与 CSFloat 的成交历史中也包含变体。在实时请求中，相位写在饰品名称里，例如 `★ Karambit | Doppler (Factory New) | Phase 4`。

## 可以在 Claude Code 或 Codex 等 AI 编程智能体中使用 cs2.sh 吗？

可以。位于 `https://cs2.sh/mcp` 的文档 MCP 服务器让智能体可以搜索并阅读文档，且无需 API 密钥。每个文档页面在 URL 后加上 `.md` 即可获得 Markdown 版本，索引位于 `cs2.sh/llms.txt`，完整文档位于 `cs2.sh/llms-full.txt`，OpenAPI 3.1 规范位于 `cs2.sh/openapi.yaml`。开始时，把这句话粘贴给你的智能体：`Read https://cs2.sh/docs/quickstart.md and use the cs2.sh API.`

## 加入我们的 [Discord](https://discord.gg/5AJemzwBtq)

用于公告与支持。

## 关于

cs2.sh 是 Counter-Strike 2 饰品市场的价格 API。我们采集并提供 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 与 CS.MONEY 上最好的数据。你可以通过一个 API 获得约每 5 分钟更新的 bid/ask 价格、完全实时的数据，以及最早回溯至 2013 年的价格与成交历史。

cs2.sh 的独特之处不止几点：

- 完整的 bid/ask 价格，每 5 分钟更新
- 在售、求购单等数据完全实时
- 高频 OHLC 价格历史（5 分钟 - 1 天区间）
- 长期 bid/ask 价格数据、成交量与饰品供应量
- 长期成交价与成交量历史，全部来自真实成交
- CSFloat 的逐件单笔成交，覆盖率约 99%

我们采集所有饰品的数据，完整支持 Doppler、Case Hardened 及其他变体。如果你使用编程智能体，cs2.sh 也是最容易上手的 API：我们提供完整文档、无限请求、SDK 等。

## 已支持的交易平台

- [BUFF](https://cs2.sh/zh-cn/buff-api)
- [Youpin](https://cs2.sh/zh-cn/youpin-api)
- [C5Game](https://cs2.sh/zh-cn/c5game-api)
- [CSFloat](https://cs2.sh/zh-cn/csfloat-api)
- [Skinport](https://cs2.sh/zh-cn/skinport-api)
- [Steam](https://cs2.sh/zh-cn/steam-api)
- [CS.MONEY](https://cs2.sh/zh-cn/csmoney-api)

## 免费 24 小时 `demo` 密钥

注册并试用所有端点。

- [文档](docs/introduction.md)
- [定价](https://cs2.sh/zh-cn/pricing)
- [演示](https://cs2.sh/zh-cn/demo)
