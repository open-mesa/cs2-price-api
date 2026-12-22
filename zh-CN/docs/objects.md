# API 对象

> https://cs2.sh/zh-cn/docs/objects

cs2.sh API 每个响应对象的字段参考：响应封装、饰品对象、历史分桶、最新价格与 OHLC 来源数据、实时数据行、单笔成交、schema 和错误。

cs2.sh API 的响应对象字段参考。

## 对象分组

- [响应封装](#响应封装)
- [饰品对象](#饰品对象)
- [历史分桶](#历史分桶)
- [最新价格来源数据](#最新价格来源数据)
- [OHLC 来源数据](#ohlc-来源数据)
- [实时数据行](#实时数据行)
- [单笔成交](#单笔成交)
- [饰品 Schema](#饰品-schema)
- [健康状态](#健康状态)
- [错误](#错误)

## 响应封装

### LatestPricesGetResponse

全量饰品快照。由 `GET /v1/prices/latest` 返回，带有共享响应元数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, Item>`](objects.md#item) | 是 | `market_hash_name` 到饰品价格数据的映射。 |

### LatestPricesPostResponse

按饰品过滤的快照。由 `POST /v1/prices/latest` 返回，包含逐饰品 `errors`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, Item>`](objects.md#item) | 是 | `market_hash_name` 到饰品价格数据的映射，过滤到请求的饰品。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

### HistoryResponse

`POST /v1/prices/history` 的响应结构。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `5m`, `30m`, `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, HistoryItem>`](objects.md#historyitem) | 是 | `market_hash_name` 到 OHLC 时间序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

### ArchiveHistoryResponse

`POST /v1/archive/history` 的响应结构。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, ArchiveHistoryItem>`](objects.md#archivehistoryitem) | 是 | `market_hash_name` 到归档时间序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

### ArchiveYoupinResponse

`POST /v1/archive/youpin` 的响应结构。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到 1h 边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到 1h 边界。不含。 |
| `items` | [`Record<string, ArchiveYoupinItem>`](objects.md#archiveyoupinitem) | 是 | `market_hash_name` 到 Youpin 成交序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果并存的按饰品失败（部分成功）。 |

### ArchiveBuffResponse

`POST /v1/archive/buff` 的响应结构。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | sale_price 的货币单位：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，与请求或默认值完全一致。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，与请求或默认值完全一致。不含。 |
| `items` | [`Record<string, ArchiveBuffItem>`](objects.md#archivebuffitem) | 是 | `market_hash_name` 到 BUFF 成交序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果并存的按饰品失败（部分成功）。 |

### ArchiveCSFloatResponse

`POST /v1/archive/csfloat` 的响应结构。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到日边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到日边界。不含。 |
| `items` | [`Record<string, ArchiveCSFloatItem>`](objects.md#archivecsfloatitem) | 是 | `market_hash_name` 到 CSFloat 成交时间序列的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一起返回的逐饰品失败（部分成功）。 |

### ArchiveSteamResponse

`POST /v1/archive/steam` 的响应结构。合法常规饰品无数据时返回饰品级 `not_in_archive`；如果每个合法常规饰品均无数据，端点返回 `404 not_found`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, ArchiveSteamItem>`](objects.md#archivesteamitem) | 是 | `market_hash_name` 到原生 Steam 成交历史分桶的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 部分成功响应中按饰品的错误列表。 |

### BUFFMarketFloatLatestResponse

所有饰品的 BUFF 磨损与渐变范围快照。由 `GET /v1/market/buff/latest` 返回；所有价格均为 USD。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, BUFFMarketFloatItem>`](objects.md#buffmarketfloatitem) | 是 | `market_hash_name` 到逐饰品 BUFF 数据的映射。 |

### BUFFMarketFloatHistoryResponse

由 `POST /v1/market/buff/history` 返回的响应。每个请求的 BUFF 市场磨损/渐变区间都会带有 OHLC 历史。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `30m`, `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, BUFFMarketFloatHistoryItem>`](objects.md#buffmarketfloathistoryitem) | 是 | `market_hash_name` 到逐饰品 BUFF 历史的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 部分成功响应中按饰品的错误列表。 |

### CSFloatBuyOrdersLatestResponse

所有有挂起求购订单的饰品当前的 CSFloat 求购订单簿。由 `GET /v1/market/csfloat/latest` 返回。订单簿在观测时间后 12 小时过期，与 `/v1/prices/latest` 上的 `bid` 使用相同窗口。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, CSFloatBuyOrdersItem>`](objects.md#csfloatbuyordersitem) | 是 | 具有当前求购订单簿的饰品，以 `market_hash_name` 为键。 |

### CSFloatBuyOrdersHistoryResponse

`POST /v1/market/csfloat/history` 的响应结构。没有数据行的有效请求饰品会在 `errors` 中报告。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 生成响应的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, CSFloatBuyOrdersHistoryItem>`](objects.md#csfloatbuyordershistoryitem) | 是 | `market_hash_name` 到所返回求购订单簿历史的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 与成功结果一并返回的逐饰品错误（部分成功）。 |

### SteamOrderbookLatestResponse

所有被追踪常规饰品的最新 Steam 订单簿快照。由 `GET /v1/market/steam/latest` 返回；不支持变体。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | cs2.sh 构建该响应所依据快照的时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `items` | [`Record<string, SteamOrderbookItem>`](objects.md#steamorderbookitem) | 是 | 具有当前订单簿数据的常规饰品，按 `market_hash_name` 键控。 |

### SteamOrderbookHistoryResponse

`POST /v1/market/steam/history` 的响应结构。有合法常规饰品但无数据时会从 `items` 中省略；如果所有合法常规饰品均无数据，则 `items` 为空。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `currency` | `string` | 是 | 响应中所有价格的货币代码：即请求的 `currency`，默认为 `USD`。 |
| `start` | `string (date-time)` | 是 | 查询区间的有效起点，向下对齐到间隔边界。包含。 |
| `end` | `string (date-time)` | 是 | 查询区间的有效终点，向上对齐到间隔边界。不含。 |
| `interval` | `string` | 是 | 允许值: `1h`, `1d`. 请求的分桶间隔。 |
| `items` | [`Record<string, SteamOrderbookHistoryItem>`](objects.md#steamorderbookhistoryitem) | 是 | `market_hash_name` 到返回订单簿历史的映射。 |
| `errors` | [ItemError[]](objects.md#itemerror) | 否 | 部分成功响应中按饰品的错误列表。 |

### SchemaResponse

`GET /v1/schema` 的响应结构：按 `market_hash_name` 键控的完整饰品目录及其元数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `schema_version` | `string` | 是 | 目录 schema 版本。变化时客户端应重新同步。 |
| `generation_id` | `string` | 是 | 此 schema 代次的稳定标识符。 |
| `generated_at` | `string (date-time)` | 是 | 此 schema 代次的构建时间。 |
| `counts` | `object` | 是 | 目录实体计数。 |
| `rarities` | [SchemaRarity[]](objects.md#schemararity) | 是 | 稀有度分层。 |
| `collections` | [`Record<string, SchemaCollection>`](objects.md#schemacollection) | 是 | 按收藏品名称键控的收藏品元数据。 |
| `items` | [`Record<string, SchemaItem>`](objects.md#schemaitem) | 是 | 按 `market_hash_name` 键控的饰品记录。 |

### ItemLiquidityGetResponse

全量饰品流动性快照。由 `GET /v1/liquidity/items` 返回。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 快照计算时间。 |
| `run_date` | `string (date)` | 是 | 每日计算对应的 UTC 日期。 |
| `items` | [`Record<string, ItemLiquidityItem>`](objects.md#itemliquidityitem) | 是 | `market_hash_name` 到饰品流动性数据的映射。 |

### FXResponse

当前汇率。由 `GET /v1/fx` 返回。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `base` | `string` | 是 | 基准货币（始终为 `USD`）。 |
| `updated_at` | `string (date-time)` | 是 | 汇率提供方发布这些汇率的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 采集这些汇率的时间。 |
| `fresh` | `boolean` | 是 | 汇率超过 2 小时时为 `false`。最新价格换算在最长 24 小时内仍会继续使用这些汇率。 |
| `rates` | `Record<string, number>` | 是 | 每 1 USD 可兑换的各货币数量，以货币代码为键。 |

### SteamFXResponse

Steam 的当前汇率。由 `GET /v1/fx/steam` 返回。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `base` | `string` | 是 | 基准货币（始终为 `USD`）。 |
| `updated_at` | `string (date-time)` | 是 | cs2.sh 首次发现 Steam 使用这些汇率的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 最近一次确认 Steam 仍在使用这些汇率的时间。 |
| `fresh` | `boolean` | 是 | 这些汇率最近一次确认距今超过 45 分钟时为 `false`。端点最长 24 小时内仍会返回它们。 |
| `rates` | `Record<string, number>` | 是 | 每 1 USD 可兑换的各货币数量，以货币代码为键。 |
| `rates_low` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最低汇率，以货币代码为键。 |
| `rates_high` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最高汇率，以货币代码为键。 |
| `exact` | `string[]` | 是 | `rates` 值为 Steam 精确汇率的货币。对于其他货币，`rates` 是介于 `rates_low` 和 `rates_high` 之间的估计值。 |

### SteamFXHistoryResponse

`POST /v1/fx/steam/history` 的响应结构。区间早于历史数据的起点时，`data` 为空。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `response_time` | `string (date-time)` | 是 | 响应生成时间。 |
| `base` | `string` | 是 | 基准货币（始终为 `USD`）。 |
| `start` | `string (date-time)` | 是 | 查询区间的起点。 |
| `end` | `string (date-time)` | 是 | 查询区间的终点。 |
| `count` | `integer` | 是 | `data` 中汇率的组数。 |
| `data` | [SteamFXRates[]](objects.md#steamfxrates) | 是 | 该区间内 Steam 使用过的每组汇率，按时间从早到晚排列。 |

### AccountResponse

调用该接口的 API 密钥的套餐、限额和端点权限。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `plan` | `string` | 是 | 允许值: `DEMO`, `developer`, `scale`, `enterprise`, `custom`. 密钥的套餐。演示密钥的套餐为 `DEMO`。 |
| `key` | `object` | 是 | 发起请求的 API 密钥。 |
| `limits` | `object` | 是 | 账户的请求限额。 |
| `live` | `Record<string, object>` | 否 | 每个实时限额当前的剩余次数，键与 `limits.live_requests_per_minute` 相同。演示密钥没有此字段。 |
| `demo` | `object` | 否 | 演示密钥在实时端点以外所有端点上的请求次数和限制。仅演示密钥有此字段。 |
| `live_demo` | `object` | 否 | 演示密钥的实时请求。仅演示密钥有此字段。 |
| `endpoints` | `object[]` | 是 | 每个 `/v1` 端点，每个实时操作各列为一个路径。 |

### LiveResponse

除 Youpin 检视链接外，所有实时数据请求的响应。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场：`youpin`、`csfloat` 或 `steam`。 |
| `operation` | `string` | 否 | 所执行的操作，例如 `listings`。 |
| `data` | `object` | 否 | `raw_response: true`（默认）时为市场自身的 JSON，不做修改。`raw_response: false` 时为该操作的结构化对象，即 `LiveListingsData`、`LiveListingDetailData`、`LiveBuyOrdersData`、`SteamBuyOrderBook`、`LiveFloatRankData` 或 `LiveSearchData` 之一。 |
| `page` | [LivePage](objects.md#livepage) \| `null` | 否 | 下一次请求的分页信息。不分页的操作为 `null`。 |
| `warnings` | [LiveRequestWarning[]](objects.md#liverequestwarning) | 否 | 关于请求本身的提示。没有提示时不返回此字段。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

### LiveInspectLinksResponse

Youpin 检视链接请求的响应。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 始终为 `youpin`。 |
| `operation` | `string` | 否 | 始终为 `inspect_links`。 |
| `data` | [LiveInspectLinksData](objects.md#liveinspectlinksdata) | 否 | 挂单。此操作没有原始形式。 |
| `page` | `null` | 否 | 始终为 `null`，因为响应不分页。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

### LiveOptionsResponse

单个请求字段的可选值。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场。 |
| `operation` | `string` | 否 | 可选值所适用的数据操作。 |
| `field` | `string` | 否 | 可选值所对应的请求字段。 |
| `availability` | `string` | 否 | 是否能为此请求加载可选值。 |
| `completeness` | `string` | 否 | 列表包含全部可接受值时为 `complete`。列表为建议值时为 `partial`，其他值也可能有效。 |
| `options` | [LiveOption[]](objects.md#liveoption) | 否 | 可选值。 |
| `metadata` | `object` | 否 | 关于可选值列表的信息，例如获取时间。 |
| `page` | [LivePage](objects.md#livepage) | 否 | 长列表的分页信息。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

### LiveCapabilitiesResponse

所有实时操作的机器可读 schema。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `contract_version` | `integer` | 否 | 此文档格式的版本。 |
| `markets` | [LiveCapabilitiesMarket[]](objects.md#livecapabilitiesmarket) | 否 | 每个市场一项。 |
| `continuation_schema` | `object` | 否 | 仅含 `cursor` 的下一页请求体的 JSON Schema。 |
| `response_contract` | `object` | 否 | 所有实时响应遵循的简要规则。 |

### SalesResponse

单个饰品的单笔成交，按时间从新到旧。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场：`csfloat`。 |
| `market_hash_name` | `string` | 否 | 所请求的饰品。 |
| `currency` | `string` | 否 | 所有 `price` 的货币。 |
| `start` | `string (date-time)` | 否 | 所查询窗口的起点（UTC），即你发送的值或默认值。 |
| `end` | `string (date-time)` | 否 | 所查询窗口的终点（UTC），即你发送的值或默认值。 |
| `sales` | [Sale[]](objects.md#sale) | 否 | 最多 100 笔成交，按时间从新到旧。`[]` 表示 cs2.sh 在该窗口内未采集到成交，并不表示没有成交。 |
| `page` | [LivePage](objects.md#livepage) | 否 | 下一次请求的分页信息。`page_size` 始终为 100，`total_count` 始终为 `null`，`total_exact` 始终为 `false`。 |
| `response_time` | `string (date-time)` | 否 | cs2.sh 发送响应的时间（UTC）。 |

## 饰品对象

### Item

一个饰品在所有来源上的价格数据。除非 `sources` 将响应限制为所请求的来源，否则所有来源都会出现。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | 否 | 来自 BUFF 的价格数据。 |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | 否 | 来自 Youpin 的价格数据。 |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | 否 | 来自 CSFloat 的当前挂单与求购单价格。 |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | 否 | 来自 Skinport 的价格数据，包括 Skinport 提供的滚动历史窗口。 |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | 否 | 来自 C5Game 的价格数据。Ask 和 bid 来自独立采集流程，因此同一饰品的时间戳可能不同。 |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | 否 | 来自 Steam 社区市场的价格数据。 |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | 否 | 来自 CS.MONEY P2P Market 的价格数据。`bid` 是 Instant Sell 价格，不是求购单。Doppler 或 Gamma Doppler 基础饰品没有 `bid`。在 Market 上没有挂单的饰品可以有 `bid` 而没有 `ask`。 |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | 否 | 来自 CS.MONEY Trade 商店的价格数据。价格是 CS.MONEY 交易余额而非现金，且高于 Market 价格。 |
| `variants` | [`Record<string, Variant>`](objects.md#variant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体价格数据。按显示名称作为键。 |

### Variant

饰品的一个变体（Doppler 或 Gamma Doppler 相位或 Case Hardened 分层）。`youpin` 在每个 Doppler 与 Gamma Doppler 相位上提供 `ask`、`bid` 与 `bid_volume`，大多数饰品还提供 `ask_volume`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 允许值: `p1`, `p2`, `p3`, `p4`, `ruby`, `sapphire`, `blackpearl`, `emerald`, `t1`, `t2`, `t3`, `t4`, `singleblue`. 稳定变体代码。客户端代码应基于此切换。 |
| `buff` | [BUFFSourceData](objects.md#buffsourcedata) | 否 | 来自 BUFF 的价格数据。 |
| `youpin` | [YoupinSourceData](objects.md#youpinsourcedata) | 否 | 来自 Youpin 的价格数据。 |
| `csfloat` | [CsfloatSourceData](objects.md#csfloatsourcedata) | 否 | 来自 CSFloat 的当前挂单与求购单价格。 |
| `skinport` | [SkinportSourceData](objects.md#skinportsourcedata) | 否 | 来自 Skinport 的价格数据，包括 Skinport 提供的滚动历史窗口。 |
| `c5game` | [C5GameSourceData](objects.md#c5gamesourcedata) | 否 | 来自 C5Game 的价格数据。Ask 和 bid 来自独立采集流程，因此同一饰品的时间戳可能不同。 |
| `steam` | [SteamSourceData](objects.md#steamsourcedata) | 否 | 来自 Steam 社区市场的价格数据。 |
| `csmoney` | [CsmoneySourceData](objects.md#csmoneysourcedata) | 否 | 来自 CS.MONEY P2P Market 的价格数据。`bid` 是 Instant Sell 价格，不是求购单。Doppler 或 Gamma Doppler 基础饰品没有 `bid`。在 Market 上没有挂单的饰品可以有 `bid` 而没有 `ask`。 |
| `csmoney_trade` | [CsmoneyTradeSourceData](objects.md#csmoneytradesourcedata) | 否 | 来自 CS.MONEY Trade 商店的价格数据。价格是 CS.MONEY 交易余额而非现金，且高于 Market 价格。 |

### HistoryItem

单个饰品的 OHLC 时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [HistoryBucket[]](objects.md#historybucket) | 是 | 按时间顺序排列的 OHLC 分桶。 |
| `variants` | [`Record<string, HistoryVariant>`](objects.md#historyvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 OHLC 时间序列。按显示名称作为键。 |

### HistoryVariant

一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层的 OHLC 时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [HistoryBucket[]](objects.md#historybucket) | 是 | 按时间顺序排列的 OHLC 分桶。 |

### ArchiveHistoryItem

单个饰品的长期归档时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [ArchiveHistoryBucket[]](objects.md#archivehistorybucket) | 是 | 按时间顺序排列的归档分桶。 |
| `variants` | [`Record<string, ArchiveHistoryVariant>`](objects.md#archivehistoryvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体归档时间序列。按显示名称作为键。 |

### ArchiveHistoryVariant

一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层的长期归档时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [ArchiveHistoryBucket[]](objects.md#archivehistorybucket) | 是 | 按时间顺序排列的归档分桶。 |

### ArchiveYoupinItem

单个饰品的 Youpin 成交历史，每个抽样间隔一条序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `intervals` | `object` | 是 | 按抽样间隔（`1h`、`4h`、`12h`）键控的序列。只有该间隔在请求窗口内被观测过时键才存在。 |
| `variants` | [`Record<string, ArchiveYoupinVariant>`](objects.md#archiveyoupinvariant) | 否 | 具备 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 Youpin 成交历史。以显示名称为键，为空时省略。变体序列绝不会回退到基础历史。 |

### ArchiveYoupinVariant

一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层的 Youpin 成交历史，按抽样间隔各一条独立序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `intervals` | `object` | 是 | 该变体的序列，与饰品的 `intervals` 一样按抽样间隔键控。 |

### ArchiveBuffItem

单件饰品的 BUFF 成交与每日供应量，作为一条按时间顺序排列的序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的数据点数量。 |
| `data` | [ArchiveBuffPoint[]](objects.md#archivebuffpoint) | 是 | 按时间顺序排列的成交和仅供应量数据点，每个时间戳一个点。 |
| `variants` | [`Record<string, ArchiveBuffVariant>`](objects.md#archivebuffvariant) | 否 | 具有 Doppler、Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 BUFF 序列。以显示名称为键，为空时省略。变体序列绝不会回退到基础饰品历史。 |

### ArchiveBuffVariant

一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层的 BUFF 成交与每日供应量。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `count` | `integer` | 是 | `data` 中的数据点数量。 |
| `data` | [ArchiveBuffPoint[]](objects.md#archivebuffpoint) | 是 | 按时间顺序排列的成交和仅供应量数据点，每个时间戳一个点。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 2`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |

### ArchiveCSFloatItem

单个饰品的 CSFloat 成交时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的天数。 |
| `data` | [ArchiveCSFloatBucket[]](objects.md#archivecsfloatbucket) | 是 | 按时间顺序排列的每日成交聚合。 |
| `variants` | [`Record<string, ArchiveCSFloatVariant>`](objects.md#archivecsfloatvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 CSFloat 成交时间序列。按显示名称作为键。 |

### ArchiveCSFloatVariant

一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层的 CSFloat 成交时间序列。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `count` | `integer` | 是 | `data` 中的天数。 |
| `data` | [ArchiveCSFloatBucket[]](objects.md#archivecsfloatbucket) | 是 | 按时间顺序排列的每日成交聚合。 |

### ArchiveSteamItem

单个常规饰品的原生 Steam 成交历史分桶。不返回变体。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的分桶数量。 |
| `data` | [ArchiveSteamBucket[]](objects.md#archivesteambucket) | 是 | 按时间顺序排列的分桶。 |

### BUFFMarketFloatItem

单件饰品的 BUFF 市场磨损/渐变数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `buckets` | [BUFFMarketFloatLatestBucket[]](objects.md#buffmarketfloatlatestbucket) | 否 | 基础饰品挂单的最新 BUFF 区间。 |
| `variants` | [`Record<string, BUFFMarketFloatVariant>`](objects.md#buffmarketfloatvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 BUFF 数据。按显示名称作为键（例如 `Phase 1`、`Ruby`、`Tier 1`）。 |

### BUFFMarketFloatHistoryItem

单件饰品的 BUFF 市场磨损/渐变 OHLC 历史。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `buckets` | [BUFFMarketFloatHistoryBucket[]](objects.md#buffmarketfloathistorybucket) | 否 | 基础饰品挂单各区间的 OHLC 历史。 |
| `variants` | [`Record<string, BUFFMarketFloatHistoryVariant>`](objects.md#buffmarketfloathistoryvariant) | 否 | 带有 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层的饰品的逐变体 OHLC 历史。按显示名称作为键。 |

### BUFFMarketFloatVariant

单个饰品变体（Doppler 或 Gamma Doppler 相位或 Case Hardened 分层）的 BUFF 最新数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `buckets` | [BUFFMarketFloatLatestBucket[]](objects.md#buffmarketfloatlatestbucket) | 是 | 该变体的最新 BUFF 区间。 |

### BUFFMarketFloatHistoryVariant

单个饰品变体的 BUFF OHLC 历史。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `buckets` | [BUFFMarketFloatHistoryBucket[]](objects.md#buffmarketfloathistorybucket) | 是 | 该变体每个区间的 OHLC 历史。 |

### CSFloatBuyOrdersItem

一个基础饰品的求购订单簿。当条目仅用于承载 `variants` 下的相位订单簿时，订单簿字段不出现。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `updated_at` | `string (date-time)` | 否 | 此订单簿的最后更新时间。 |
| `collected_at` | `string (date-time)` | 否 | cs2.sh 采集此订单簿的时间。 |
| `top_generic_bid` | `number \| null` | 否 | 无条件订单中的最高价格（USD）。没有无条件订单时为 `null`。 |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | 否 | 按价格降序的订单阶梯。 |
| `variants` | [`Record<string, CSFloatBuyOrdersVariant>`](objects.md#csfloatbuyordersvariant) | 否 | 以显示名称为键的 Doppler 和 Gamma Doppler 相位订单簿。 |

### CSFloatBuyOrdersVariant

一个 Doppler 或 Gamma Doppler 相位的求购订单簿。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 2`、`Ruby`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `updated_at` | `string (date-time)` | 是 | 此订单簿的最后更新时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 采集此订单簿的时间。 |
| `top_generic_bid` | `number \| null` | 是 | 无条件订单中的最高价格（USD）。没有无条件订单时为 `null`。 |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | 是 | 按价格降序的订单阶梯。 |

### CSFloatBuyOrdersHistoryItem

一个基础饰品的 CSFloat 求购订单簿历史。相位序列嵌套在 `variants` 下。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `count` | `integer` | 是 | `data` 中的数据点数量。 |
| `data` | [CSFloatBuyOrdersHistoryPoint[]](objects.md#csfloatbuyordershistorypoint) | 是 | 按时间顺序排列的数据点。 |
| `variants` | [`Record<string, CSFloatBuyOrdersHistoryVariant>`](objects.md#csfloatbuyordershistoryvariant) | 否 | 以显示名称为键的 Doppler 和 Gamma Doppler 相位序列。 |

### CSFloatBuyOrdersHistoryVariant

一个 Doppler 或 Gamma Doppler 相位的 CSFloat 求购订单簿历史。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 2`、`Ruby`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `count` | `integer` | 是 | `data` 中的数据点数量。 |
| `data` | [CSFloatBuyOrdersHistoryPoint[]](objects.md#csfloatbuyordershistorypoint) | 是 | 按时间顺序排列的数据点。 |

### SteamOrderbookItem

单个常规饰品的最新全深度 Steam 订单簿。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | 是 | Steam 最后更新该订单簿的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 采集该订单簿的时间。 |
| `top` | [SteamOrderbookTop](objects.md#steamorderbooktop) | 是 | Steam 订单簿的盘口顶部：最低卖单与最高买单。某一侧缺失时对应字段为 `null`。 |
| `depth` | [SteamOrderbookDepth](objects.md#steamorderbookdepth) | 是 | 列式表示的全深度 Steam 订单簿档位。 |

### SteamOrderbookHistoryItem

单个常规饰品的 Steam 订单簿分桶快照。不返回变体。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `count` | `integer` | 是 | `data` 中的数据点数量。 |
| `data` | [SteamOrderbookHistoryPoint[]](objects.md#steamorderbookhistorypoint) | 是 | 按时间顺序排列的数据点。 |

### ItemLiquidityItem

单个饰品的流动性分档和预计售出时间。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`。 |
| `liquidity` | `string` | 否 | 允许值: `unknown`, `extremely_illiquid`, `very_illiquid`, `illiquid`, `moderate`, `liquid`, `very_liquid`, `extremely_liquid`. 饰品流动性分档，每日重新计算。 |
| `estimated_sale_time` | `string` | 否 | 允许值: `under 1 hour`, `1 - 2 hours`, `2 - 6 hours`, `6 - 12 hours`, `12 - 24 hours`, `1 - 2 days`, `2 - 3 days`, `3 - 4 days`, `4 - 5 days`, `5 - 7 days`, `7 - 10 days`, `10 - 14 days`, `2 - 3 weeks`, `3 - 4 weeks`, `1 - 1.5 months`, `1.5 - 2 months`, `2+ months`, `unknown`. 竞争性定价挂单售出的第 80 百分位预计等待时间。 |
| `variants` | [`Record<string, ItemLiquidityVariant>`](objects.md#itemliquidityvariant) | 否 | 按显示名称作为键的逐变体饰品流动性。 |

### ItemLiquidityVariant

一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层的流动性分档和预计售出时间。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 基础饰品的 `market_hash_name`。完整变体名称见 `name`。 |
| `name` | `string` | 是 | 变体的完整 `market_hash_name`，例如 `★ Karambit \| Doppler (Factory New) \| Phase 1`。 |
| `display_name` | `string` | 是 | 人类可读的变体标签（例如 `Phase 1`、`Ruby`、`Tier 1`、`Blue Gem`）。 |
| `version` | `string` | 是 | 稳定变体代码。客户端代码应基于此切换。 |
| `liquidity` | `string` | 是 | 允许值: `unknown`, `extremely_illiquid`, `very_illiquid`, `illiquid`, `moderate`, `liquid`, `very_liquid`, `extremely_liquid`. 饰品流动性分档，每日重新计算。 |
| `estimated_sale_time` | `string` | 是 | 允许值: `under 1 hour`, `1 - 2 hours`, `2 - 6 hours`, `6 - 12 hours`, `12 - 24 hours`, `1 - 2 days`, `2 - 3 days`, `3 - 4 days`, `4 - 5 days`, `5 - 7 days`, `7 - 10 days`, `10 - 14 days`, `2 - 3 weeks`, `3 - 4 weeks`, `1 - 1.5 months`, `1.5 - 2 months`, `2+ months`, `unknown`. 竞争性定价挂单售出的第 80 百分位预计等待时间。 |

## 历史分桶

### HistoryBucket

单个 OHLC 时间分桶。`bucket` 是间隔边界（UTC 对齐、确定性）；每个按来源对象上的 `open_time`/`close_time` 是其中实际第一次/最后一次观测时间戳。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 时间分桶的开始时间。UTC 对齐到间隔边界（例如 `1h` 分桶的 `2026-01-08T19:00:00Z`）。确定性。 |
| `buff` | [BUFFOHLCSourceData](objects.md#buffohlcsourcedata) | 否 | BUFF 价格的 OHLC 分桶。 |
| `youpin` | [YoupinOHLCSourceData](objects.md#youpinohlcsourcedata) | 否 | Youpin 价格的 OHLC 分桶。 |
| `csfloat` | [CsfloatOHLCSourceData](objects.md#csfloatohlcsourcedata) | 否 | CSFloat ask 与 bid 价格的 OHLC 分桶。 |
| `skinport` | [SkinportOHLCSourceData](objects.md#skinportohlcsourcedata) | 否 | Skinport ask 价格的 OHLC 分桶。 |
| `c5game` | [C5GameOHLCSourceData](objects.md#c5gameohlcsourcedata) | 否 | C5Game ask 和 bid 价格的 OHLC 分桶。 |
| `steam` | [SteamOHLCSourceData](objects.md#steamohlcsourcedata) | 否 | Steam Community Market ask 和 bid 价格的 OHLC 分桶。 |
| `csmoney` | [CsmoneyOHLCSourceData](objects.md#csmoneyohlcsourcedata) | 否 | CS.MONEY Market ask 与 Instant Sell bid 价格的 OHLC 分桶。 |
| `csmoney_trade` | [CsmoneyTradeOHLCSourceData](objects.md#csmoneytradeohlcsourcedata) | 否 | CS.MONEY Trade 商店价格（ask）与以旧换新价值（bid）的 OHLC 分桶。 |

### ArchiveHistoryBucket

单个归档时间分桶。只有当该来源在此分桶中存在数据时，对应来源键才会出现。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 时间分桶的开始时间（UTC 对齐到间隔边界）。 |
| `aggregate` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |
| `buff` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |
| `youpin` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |
| `c5game` | [ArchiveHistoryPlatformData](objects.md#archivehistoryplatformdata) | 否 | 归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。 |

### ArchiveHistoryPlatformData

归档分桶内的逐来源价格数据。`aggregate` 的价格由 BUFF 和 Youpin 派生；`hourly_volume` 和 `total_supply` 仅在 `aggregate` 来源上填充。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | 是 | 分桶内最后一次观测的实际时间戳。不同于分桶边界。 |
| `ask` | `number \| null` | 是 | 分桶内最后观测到的 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 最后观测到的在售饰品数量。 |
| `bid` | `number \| null` | 是 | 分桶内最后观测到的 bid 价格（USD）。高于该来源 ask 时为 `null`。 |
| `bid_volume` | `integer \| null` | 是 | 最后观测到的求购单数量。 |
| `hourly_volume` | `number \| null` | 否 | 聚合交易量指标（仅 `aggregate` 来源）。 |
| `total_supply` | `number \| null` | 否 | 总市场供应量指标（仅 `aggregate` 来源）。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的观测数量。 |

### ArchiveYoupinSeries

单一抽样间隔下的 Youpin 成交。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `count` | `integer` | 是 | 该条序列中的点数量（即 `data` 的长度），不是成交量。`0` 加空 `data` 表示该间隔被观测过且无成交。 |
| `data` | [ArchiveYoupinPoint[]](objects.md#archiveyoupinpoint) | 是 | 该间隔的成交，按时间顺序排列。 |

### ArchiveYoupinPoint

Youpin 上的一笔成交。Youpin 对每个抽样分桶只保留一笔成交，因此点是一笔真实成交，不是聚合值。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 抽样分桶的起点。 |
| `time` | `string (date-time)` | 是 | 分桶内的实际成交时间。 |
| `price` | `number \| null` | 是 | 成交价（USD），按成交日期各自的历史汇率由 CNY 换算；当该日期的汇率无法解析时为 `null`。 |

### ArchiveBuffPoint

一笔 BUFF 成交，或当天没有成交时的仅供应量数据点。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `time` | `string (date-time)` | 是 | 成交时间，UTC。仅供应量数据点使用中国时区零点（UTC 16:00）的时间戳。 |
| `sale_price` | `number \| null` | 是 | 成交价（USD），按成交日期的历史汇率由 CNY 换算。仅供应量数据点，以及成交日期尚未存储汇率的成交，为 `null`。 |
| `total_supply` | `integer \| null` | 是 | BUFF 在该成交所属中国自然日（UTC+8）报告的总供应量。当天没有报告供应量时为 `null`。 |

### ArchiveCSFloatBucket

CSFloat 上一天的成交数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `date` | `string` | 是 | `YYYY-MM-DD` 格式的日期（UTC）。 |
| `price` | `number \| null` | 是 | 当天所有成交价格的算术平均值（USD）。 |
| `volume` | `integer` | 是 | 当天成交次数。 |

### ArchiveSteamBucket

一个原生 Steam 成交历史分桶。`price` 是 Steam 成交中位价，`volume` 是 Steam 报告的购买次数。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | 原生 Steam 分桶开始时间。 |
| `price` | `number \| null` | 是 | Steam USD 成交中位价。 |
| `raw_price` | `number \| null` | 否 | 取整到分之前的 `price`，即 Steam 报告的原始值。 |
| `volume` | `integer \| null` | 是 | Steam 报告的购买次数。 |

### BUFFMarketFloatLatestBucket

一个由 `bucket_type` 标识的最新 BUFF 磨损或渐变范围区间。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket_id` | `string` | 是 | 稳定的区间标识（例如 `base`、`float:0.15:0.18`、`variant:p2\|float:0.00:0.01`）。 |
| `bucket_type` | `string` | 是 | 允许值: `base`, `float`, `fade`, `float_fade`. 区间分层。 - `base`：对整件饰品或变体的聚合。 - `float`：按磨损区间切分（见 `float`）。 - `fade`：按渐变百分比切分（见 `fade`）。 - `float_fade`：磨损与渐变组合切分。 |
| `float` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `fade` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `updated_at` | `string (date-time)` | 否 | BUFF 上次刷新该区间的时间。 |
| `collected_at` | `string (date-time)` | 否 | cs2.sh 采集此区间的时间。 |
| `ask` | `number` | 否 | 该区间内最低挂单价（USD）。 |
| `avg_ask` | `number` | 否 | 该区间内平均挂单价（USD）。 |
| `bid` | `number` | 否 | BUFF 上的最高求购单价格（USD）。 |
| `ask_volume` | `integer` | 否 | 该区间内在售饰品数量。 |
| `bid_volume` | `integer` | 否 | 针对该区间的活跃求购单数量。 |

### BUFFMarketFloatHistoryBucket

单个 BUFF 市场区间的 OHLC 历史。`data` 按时间顺序排列，每项对应一个间隔。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket_id` | `string` | 是 | 稳定的区间标识（例如 `fade:99:100`、`variant:p2\|float:0.00:0.01`）。 |
| `bucket_type` | `string` | 是 | 允许值: `base`, `float`, `fade`, `float_fade`. 区间分层，参见 `BUFFMarketFloatLatestBucket.bucket_type`。 |
| `float` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `fade` | [BUFFMarketFloatRange](objects.md#buffmarketfloatrange) | 否 | `float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。 |
| `data` | [BUFFMarketFloatHistoryPoint[]](objects.md#buffmarketfloathistorypoint) | 是 | 该区间的 OHLC 观测，按时间顺序排列。 |

### BUFFMarketFloatHistoryPoint

BUFF 市场磨损/渐变区间历史中的单个 OHLC 观测点。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | OHLC 间隔的开始时间（UTC 对齐到间隔边界）。 |
| `updated_at` | `string (date-time)` | 否 | BUFF 在此间隔内最后一次刷新该区间的时间。 |
| `collected_at` | `string (date-time)` | 否 | cs2.sh 在此间隔内采集源数据行的时间。 |
| `open_ask` | `number` | 否 | 间隔内首次观测的挂单价（USD）。 |
| `high_ask` | `number` | 否 | 间隔内最高挂单价（USD）。 |
| `low_ask` | `number` | 否 | 间隔内最低挂单价（USD）。 |
| `close_ask` | `number` | 否 | 间隔内最后一次挂单价（USD）。 |
| `open_avg_ask` | `number` | 否 | 间隔内首次观测的 `avg_ask` 值。 |
| `high_avg_ask` | `number` | 否 | 间隔内最高 `avg_ask` 值。 |
| `low_avg_ask` | `number` | 否 | 间隔内最低 `avg_ask` 值。 |
| `close_avg_ask` | `number` | 否 | 间隔内最后一次 `avg_ask` 值。 |
| `open_bid` | `number` | 否 | 间隔内首次观测的求购价（USD）。 |
| `high_bid` | `number` | 否 | 间隔内最高求购价（USD）。 |
| `low_bid` | `number` | 否 | 间隔内最低求购价（USD）。 |
| `close_bid` | `number` | 否 | 间隔内最后一次求购价（USD）。 |
| `ask_volume` | `integer` | 否 | 间隔内最后一次观测的挂单数量。 |
| `bid_volume` | `integer` | 否 | 间隔内最后一次观测的求购单数量。 |
| `open_time` | `string (date-time)` | 是 | 间隔内首次观测的时间戳。与 `bucket`（间隔边界）不同。 |
| `close_time` | `string (date-time)` | 是 | 间隔内最后一次观测的时间戳。与 `bucket`（间隔边界）不同。 |

### BUFFMarketFloatRange

`float` 或 `fade` 区间的数值范围。`min` 含，`max` 不含。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `min` | `number` | 否 | 下界（含）。 |
| `max` | `number` | 否 | 上界（不含）。 |

### CSFloatBuyOrder

一条挂起的 CSFloat 求购订单。其条件位于 `conditions` 中。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `price` | `number` | 是 | 订单价格（USD）。 |
| `quantity` | `integer` | 否 | 该价格下求购的饰品数量。 |
| `kind` | `string` | 是 | 允许值: `generic`, `paint_index`, `float`, `sticker`, `keychain_pattern`, `paint_seeds`, `keychain`, `mixed`. `conditions` 中匹配规则的摘要。`generic` 没有规则；`mixed` 包含多类规则或 cs2.sh 无法识别的规则。 |
| `conditions` | [CSFloatBuyOrderConditions](objects.md#csfloatbuyorderconditions) | 是 | 挂单必须满足这些规则，此求购订单才会买入。存在多条规则时必须全部满足。`generic` 订单为空。`mixed` 订单还可能原样携带 API 无法识别的 CSFloat 规则键。 |

### CSFloatBuyOrderConditions

挂单必须满足这些规则，此求购订单才会买入。存在多条规则时必须全部满足。`generic` 订单为空。`mixed` 订单还可能原样携带 API 无法识别的 CSFloat 规则键。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `paint_index` | `integer` | 否 | 挂单的 paint index 必须等于此值。 |
| `min_float` | `number` | 否 | 挂单的磨损值必须大于或等于此值。 |
| `max_float` | `number` | 否 | 挂单的磨损值必须小于或等于此值。 |
| `stickers` | [CSFloatStickerCondition[]](objects.md#csfloatstickercondition) | 否 | 挂单必须满足此数组中的每项印花要求。同一印花 ID 重复出现表示要求多枚该印花。 |
| `min_keychain_pattern` | `integer` | 否 | 已挂挂件的图案值必须大于或等于此值。 |
| `max_keychain_pattern` | `integer` | 否 | 已挂挂件的图案值必须小于或等于此值。 |
| `paint_seeds` | `integer[]` | 否 | 挂单的 paint seed 必须等于其中一个值。 |
| `keychains` | [CSFloatKeychainCondition[]](objects.md#csfloatkeychaincondition) | 否 | 挂单必须具有此数组中标识的每个挂件。 |

### CSFloatStickerCondition

挂单必须具有的一枚印花。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `sId` | `integer` | 是 | 挂单必须具有的印花的 CSFloat 数字 ID。 |
| `s` | `integer` | 否 | 必须贴有此印花的槽位，从零开始。省略时，该印花可位于任意槽位。 |

### CSFloatKeychainCondition

挂单必须具有的一个挂件。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `sId` | `integer` | 是 | 挂单必须具有的挂件的 CSFloat 数字 ID。 |

### CSFloatBuyOrdersHistoryPoint

一个 UTC 分桶内观测到的最新求购订单簿。这是某一时刻的订单簿状态，而非 OHLC 数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | UTC 分桶起点。 |
| `updated_at` | `string (date-time)` | 是 | 此分桶中订单簿的最后更新时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 采集此分桶所代表订单簿的时间。 |
| `top_generic_bid` | `number \| null` | 是 | 无条件订单中的最高价格（USD）。没有无条件订单时为 `null`。 |
| `orders` | [CSFloatBuyOrder[]](objects.md#csfloatbuyorder) | 是 | 按价格降序的订单阶梯。 |

### SteamOrderbookTop

Steam 订单簿的盘口顶部：最低卖单与最高买单。某一侧缺失时对应字段为 `null`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `ask` | `number \| null` | 是 | 最低卖单 USD 价格；缺失时为 `null`。 |
| `ask_volume` | `integer \| null` | 是 | Steam 卖单总数量；缺失时为 `null`。 |
| `bid` | `number \| null` | 是 | 最高求购单 USD 价格；缺失时为 `null`。 |
| `bid_volume` | `integer \| null` | 是 | Steam 买单总数量；缺失时为 `null`。 |

### SteamOrderbookDepth

列式表示的全深度 Steam 订单簿档位。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `ask_levels` | `integer` | 是 | `asks` 中的卖单档位数量。 |
| `bid_levels` | `integer` | 是 | `bids` 中的买单档位数量。 |
| `asks` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | 是 | 订单簿某一侧的列式深度。`prices[i]` 与 `volumes[i]` 一一对应；每个 `volume` 是该价格上的数量，不是累计数量。 |
| `bids` | [SteamOrderbookDepthSide](objects.md#steamorderbookdepthside) | 是 | 订单簿某一侧的列式深度。`prices[i]` 与 `volumes[i]` 一一对应；每个 `volume` 是该价格上的数量，不是累计数量。 |

### SteamOrderbookDepthSide

订单簿某一侧的列式深度。`prices[i]` 与 `volumes[i]` 一一对应；每个 `volume` 是该价格上的数量，不是累计数量。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `prices` | `number[]` | 是 | USD 十进制价格。卖单升序，买单降序。 |
| `volumes` | `integer[]` | 是 | 每个对应价格上的数量。 |

### SteamOrderbookHistoryPoint

一个分桶内最新的全深度 Steam 订单簿快照。这不是 OHLC 数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `bucket` | `string (date-time)` | 是 | UTC 分桶开始时间。 |
| `updated_at` | `string (date-time)` | 是 | Steam 最后更新该分桶所代表订单簿的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 采集该分桶所代表订单簿的时间。 |
| `top` | [SteamOrderbookTop](objects.md#steamorderbooktop) | 是 | Steam 订单簿的盘口顶部：最低卖单与最高买单。某一侧缺失时对应字段为 `null`。 |
| `depth` | [SteamOrderbookDepth](objects.md#steamorderbookdepth) | 是 | 列式表示的全深度 Steam 订单簿档位。 |

### SteamFXRates

一组 Steam 汇率。每组从其 `updated_at` 起生效，直到下一组的 `updated_at`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | 是 | cs2.sh 首次发现 Steam 使用这些汇率的时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 最近一次确认 Steam 仍在使用这些汇率的时间。 |
| `rates` | `Record<string, number>` | 是 | 每 1 USD 可兑换的各货币数量，以货币代码为键。 |
| `rates_low` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最低汇率，以货币代码为键。 |
| `rates_high` | `Record<string, number>` | 是 | Steam 对各货币可能使用的最高汇率，以货币代码为键。 |
| `exact` | `string[]` | 是 | `rates` 值为 Steam 精确汇率的货币。对于其他货币，`rates` 是介于 `rates_low` 和 `rates_high` 之间的估计值。 |

## 最新价格来源数据

### YoupinSourceData

来自 Youpin 的价格数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | Youpin 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### BUFFSourceData

来自 BUFF 的价格数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | BUFF 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### CsfloatSourceData

来自 CSFloat 的当前挂单与求购单价格。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | CSFloat 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |

### SteamSourceData

来自 Steam 社区市场的价格数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | Steam 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### SkinportSourceData

来自 Skinport 的价格数据，包括 Skinport 提供的滚动历史窗口。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | Skinport 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `max_ask` | `number \| null` | 是 | 最高挂单价（USD）。 |
| `mean_ask` | `number \| null` | 是 | 平均挂单价（USD）。 |
| `median_ask` | `number \| null` | 是 | 挂单价中位数（USD）。 |
| `24h_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |
| `7d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |
| `30d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |
| `90d_history` | [SkinportPriceWindow](objects.md#skinportpricewindow) \| `null` | 是 | - |

### C5GameSourceData

来自 C5Game 的价格数据。Ask 和 bid 来自独立采集流程，因此同一饰品的时间戳可能不同。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time) \| null` | 是 | C5Game 上次更新此价格的时间。 |
| `collected_at` | `string (date-time) \| null` | 是 | cs2.sh 采集此价格的时间。 |
| `ask` | `number \| null` | 是 | 最低 ask 价格（USD）。 |
| `ask_volume` | `integer \| null` | 是 | 在售饰品数量。 |
| `bid` | `number \| null` | 是 | 最高求购单价格（USD）。 |
| `bid_volume` | `integer \| null` | 是 | 活跃求购单数量。 |

### SkinportPriceWindow

Skinport 提供的滚动价格窗口。当 Skinport 最近没有该饰品成交时，对象为 `null`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `price` | `number` | 是 | 窗口内最近成交价（USD）。 |
| `max_price` | `number` | 是 | 窗口内最高成交价（USD）。 |
| `mean_price` | `number` | 是 | 窗口内平均成交价（USD）。 |
| `median_price` | `number` | 是 | 窗口内成交价中位数（USD）。 |
| `volume` | `integer` | 是 | 窗口内成交次数。 |

## OHLC 来源数据

### YoupinOHLCSourceData

Youpin 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### BUFFOHLCSourceData

BUFF 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### CsfloatOHLCSourceData

CSFloat ask 与 bid 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### SteamOHLCSourceData

Steam Community Market ask 和 bid 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### SkinportOHLCSourceData

Skinport ask 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

### C5GameOHLCSourceData

C5Game ask 和 bid 价格的 OHLC 分桶。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `open_ask` | `number \| null` | 是 | 分桶内第一个 ask 价格。 |
| `high_ask` | `number \| null` | 是 | 分桶内最高 ask 价格。 |
| `low_ask` | `number \| null` | 是 | 分桶内最低 ask 价格。 |
| `close_ask` | `number \| null` | 是 | 分桶内最后一个 ask 价格。 |
| `ask_volume` | `integer \| null` | 是 | 分桶内最后观测到的 ask 成交量。 |
| `open_bid` | `number \| null` | 是 | 分桶内第一个 bid 价格。 |
| `high_bid` | `number \| null` | 是 | 分桶内最高 bid 价格。 |
| `low_bid` | `number \| null` | 是 | 分桶内最低 bid 价格。 |
| `close_bid` | `number \| null` | 是 | 分桶内最后一个 bid 价格。 |
| `bid_volume` | `integer \| null` | 是 | 分桶内最后观测到的 bid 成交量。 |
| `sample_count` | `integer` | 是 | 聚合到此分桶的底层 5 分钟观测数量。 |
| `open_time` | `string (date-time) \| null` | 是 | 此分桶内第一次观测的时间戳。不同于 `bucket`（间隔边界）。 |
| `close_time` | `string (date-time) \| null` | 是 | 此分桶内最后一次观测的时间戳。不同于 `bucket`（间隔边界）。 |

## 实时数据行

### LivePage

实时数据与单笔成交响应的分页信息。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `page_size` | `integer \| null` | 否 | 完整一页的行数，每个操作固定不变。单页可能少于此数。 |
| `has_next` | `boolean` | 否 | 存在下一页时为 `true`。 |
| `next_cursor` | `string \| null` | 否 | 下一页的游标。将其作为 `cursor` 单独发送到同一路径。最后一页为 `null`。 |
| `cursor_expires_at` | `string (date-time) \| null` | 否 | `next_cursor` 失效的时间，各页相同。此后请重新发送原始请求。 |
| `total_count` | `integer \| null` | 否 | 结果总数（若市场提供）。 |
| `total_exact` | `boolean` | 否 | `total_count` 为精确值时为 `true`。为 `false` 时，请依据 `has_next` 而非 `total_count` 判断。 |

### LiveListingsData

listings 与 store 的结构化 `data`，也用于 Youpin 拍卖搜索。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `listings` | [LiveListing[]](objects.md#livelisting) | 否 | 本页的挂单。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### LiveListingDetailData

listing_detail 的结构化 `data`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `listing` | [LiveListing](objects.md#livelisting) | 否 | 完整的挂单。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### LiveBuyOrdersData

Youpin 与 CSFloat 求购订单的结构化 `data`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `buy_orders` | [LiveBuyOrder[]](objects.md#livebuyorder) | 否 | 求购订单。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### SteamBuyOrderBook

Steam 求购订单的结构化 `data`，即汇总后的订单簿。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `currency` | `string \| null` | 否 | 始终为 `USD`。 |
| `highest_buy_order` | `number \| null` | 否 | 最高求购订单的价格。 |
| `lowest_sell_order` | `number \| null` | 否 | 最低出售挂单的价格。 |
| `buy_order_quantity` | `integer \| null` | 否 | 所有求购订单的总数量。 |
| `sell_order_quantity` | `integer \| null` | 否 | 出售挂单的总数。 |
| `buy_levels` | [LivePriceLevel[]](objects.md#livepricelevel) | 否 | 买方，每个价位一项，从高到低。 |
| `sell_levels` | [LivePriceLevel[]](objects.md#livepricelevel) | 否 | 卖方，每个价位一项，从低到高。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### LiveFloatRankData

Youpin 磨损排名的结构化 `data`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `rankings` | [LiveFloatRanking[]](objects.md#livefloatranking) | 否 | 本页的排名饰品。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### LiveInspectLinksData

Youpin 检视链接的 `data`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `listings` | [LiveInspectedListing[]](objects.md#liveinspectedlisting) | 否 | 每个不重复的挂单 ID 一行，按发送顺序排列。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### LiveSearchData

search 的结构化 `data`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `items` | [LiveSearchItem[]](objects.md#livesearchitem) | 否 | 匹配的饰品，每个饰品一行。 |
| `warnings` | [LiveRowWarning[]](objects.md#liverowwarning) | 否 | cs2.sh 无法从数据行中读取的值。 |

### LiveListing

单个挂单，各市场结构一致。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `id` | `string \| null` | 否 | 市场的挂单 ID，可在 listing_detail 请求中用作 `listing.listing_id`。 |
| `listing_type` | `enum` | 否 | 允许值: `buy_now`, `auction`, `pre_sale`, `rental`. 挂单类型，例如 `buy_now` 或 `auction`。 |
| `price` | `number \| null` | 否 | 价格筛选与排序所使用的价格，以 `currency` 计。租赁为 `null`。 |
| `currency` | `string \| null` | 否 | 市场自身的货币：`USD` 或 `CNY`。 |
| `created_at` | `string (date-time) \| null` | 否 | 挂单创建时间（UTC）。Youpin 不提供该时间，因此在 Youpin 上始终为 `null`。 |
| `seller_id` | `string \| null` | 否 | 卖家 ID，可在 store 请求中用作 `seller_id`。 |
| `item` | [LiveItem](objects.md#liveitem) | 否 | 出售的饰品。 |
| `auction` | [LiveAuction](objects.md#liveauction) \| `null` | 否 | 拍卖条款，仅拍卖行有。 |
| `rental` | [LiveRental](objects.md#liverental) \| `null` | 否 | 租赁条款，仅租赁行有。 |
| `pre_sale` | [LivePreSale](objects.md#livepresale) \| `null` | 否 | 预售条款，仅预售行有。 |
| `detail_query` | [LiveQuery](objects.md#livequery) \| `null` | 否 | 此行对应的 listing_detail 请求。市场没有此类请求时为 `null`。 |
| `store_query` | [LiveQuery](objects.md#livequery) \| `null` | 否 | 此行卖家对应的 store 请求。市场没有此类请求时为 `null`。 |

### LiveItem

挂单、排名或详情行中的饰品。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string \| null` | 否 | 英文 Steam 名称，不含变体后缀。 |
| `variant` | `string \| null` | 否 | 变体，例如 `Phase 2`、`Ruby` 或 `Tier 1`。将其以 ` \| <variant>` 追加到 `market_hash_name` 后即为完整名称。 |
| `float` | `number \| null` | 否 | 饰品的磨损值。 |
| `paint_seed` | `integer \| null` | 否 | 图案模板（paint seed），用于确定图案。 |
| `paint_index` | `integer \| null` | 否 | 涂装编号（paint index），用于确定涂装。 |
| `asset_id` | `string \| null` | 否 | 饰品的 Steam 资产 ID。 |
| `name_tag` | `string \| null` | 否 | 饰品名称标签的文本。 |
| `inspect_link` | `string \| null` | 否 | 饰品的检视链接。 |
| `image_url` | `string \| null` | 否 | 饰品图片的 URL。 |
| `stickers` | `array \| null` | 否 | 已贴印花。没有印花时为 `[]`，市场未提供时为 `null`。 |
| `charms` | `array \| null` | 否 | 已挂挂件。 |
| `patches` | `array \| null` | 否 | 已贴布章。 |

### LiveSticker

已贴印花。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string \| null` | 否 | 印花的名称，例如 `Sticker \| Crown (Foil)`。 |
| `slot` | `integer \| null` | 否 | 所贴槽位。槽位可以重复。 |
| `wear` | `number \| null` | 否 | 印花的磨损，取值 0 到 1；市场不提供时为 `null`。CSFloat 不报告未刮擦印花的磨损，因此在 CSFloat 上 `null` 表示未刮擦，且该值从不为 `0`。 |

### LiveCharm

已挂挂件。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string \| null` | 否 | 挂件的名称。 |
| `slot` | `integer \| null` | 否 | 所在的槽位。 |
| `pattern` | `integer \| null` | 否 | 挂件的图案。 |

### LivePatch

已贴布章。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string \| null` | 否 | 布章的名称。 |
| `slot` | `integer \| null` | 否 | 所在的槽位。 |

### LiveAuction

拍卖条款。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `starting_price` | `number \| null` | 否 | 起拍价。在 CSFloat 上为保留价。 |
| `current_bid` | `number \| null` | 否 | 当前最高出价。 |
| `buyout_price` | `number \| null` | 否 | 一口价（如有）。 |
| `bid_count` | `integer \| null` | 否 | 出价次数。 |
| `expires_at` | `string (date-time) \| null` | 否 | 拍卖结束时间（UTC）。 |

### LiveRental

Youpin 租赁条款。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `short_daily_rent` | `number \| null` | 否 | 短租日租金。 |
| `long_daily_rent` | `number \| null` | 否 | 长租日租金。 |
| `deposit` | `number \| null` | 否 | 租赁押金。 |
| `max_days` | `integer \| null` | 否 | 允许的最长租期（天）。 |

### LivePreSale

Youpin 预售条款。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `delivery_time` | `string (date-time) \| null` | 否 | 预计交付时间（UTC）。 |
| `compensation` | `number \| null` | 否 | 延迟交付时支付的补偿。 |

### LiveBuyOrder

单个 Youpin 或 CSFloat 求购订单。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `id` | `string \| null` | 否 | 市场的订单 ID。CSFloat 按价格汇总订单，因此为 `null`。 |
| `market_hash_name` | `string \| null` | 否 | 订单对应的饰品。 |
| `price` | `number \| null` | 否 | 订单的价格，以 `currency` 计。 |
| `currency` | `string \| null` | 否 | 市场自身的货币。 |
| `quantity` | `integer \| null` | 否 | 买家求购的数量。 |
| `created_at` | `string (date-time) \| null` | 否 | 订单创建时间（UTC）。Youpin 不提供该时间，因此在 Youpin 上始终为 `null`。 |
| `conditions` | [LiveBuyOrderConditions](objects.md#livebuyorderconditions) \| `null` | 否 | 订单的限制条件。`null` 表示接受该饰品的任意一件。 |

### LiveBuyOrderConditions

求购订单的要求。仅包含订单实际设置的限制。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `min_float` | `number` | 否 | 订单可接受的最低磨损。 |
| `max_float` | `number` | 否 | 订单可接受的最高磨损。 |
| `variant` | `string` | 否 | 订单要求的变体，例如 `Ruby`。 |
| `paint_seeds` | `integer[]` | 否 | 订单可接受的图案模板。 |
| `min_fade` | `number` | 否 | 订单可接受的最低渐变百分比。 |
| `max_fade` | `number` | 否 | 订单可接受的最高渐变百分比。 |
| `stickers` | [LiveSticker[]](objects.md#livesticker) | 否 | 订单要求的印花。 |

### LivePriceLevel

订单簿的单个价位。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `price` | `number \| null` | 否 | 该价位的价格。 |
| `quantity` | `integer \| null` | 否 | 该价位的数量。 |

### LiveFloatRanking

Youpin 磨损排名中的一件饰品。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `rank` | `integer \| null` | 否 | 饰品的排名位置。 |
| `item` | [LiveItem](objects.md#liveitem) | 否 | 排名饰品。 |
| `listing` | [LiveRankedListing](objects.md#liverankedlisting) \| `null` | 否 | 饰品的当前挂单。未出售时为 `null`。 |

### LiveRankedListing

排名饰品的挂单。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `id` | `string \| null` | 否 | 该挂单的 ID。 |
| `price` | `number \| null` | 否 | 该挂单的价格，以 `currency` 计。 |
| `currency` | `string \| null` | 否 | 始终为 `CNY`。 |
| `detail_query` | [LiveQuery](objects.md#livequery) \| `null` | 否 | 该挂单对应的 listing_detail 请求。 |

### LiveInspectedListing

一个所请求的挂单。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `id` | `string` | 否 | 你发送的挂单 ID。 |
| `item` | [LiveInspectedItem](objects.md#liveinspecteditem) \| `null` | 否 | 挂单中的饰品。该挂单既没有检视链接也没有资产 ID 时为 `null`，例如挂单已售出。 |

### LiveInspectedItem

挂单中的饰品，带有其检视链接所含的数据。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string \| null` | 否 | 英文 Steam 名称，不含变体后缀。 |
| `variant` | `string \| null` | 否 | 变体，例如 `Phase 2`、`Ruby` 或 `Tier 1`。将其以 ` \| <variant>` 追加到 `market_hash_name` 后即为完整名称。 |
| `float` | `number \| null` | 否 | 饰品的磨损值。饰品没有涂装时为 `null`，没有检视链接时通常也为 `null`。 |
| `paint_seed` | `integer \| null` | 否 | 图案模板（paint seed），用于确定图案。饰品没有涂装时为 `null`，没有检视链接时通常也为 `null`。 |
| `paint_index` | `integer \| null` | 否 | 涂装编号（paint index），用于确定涂装。饰品没有涂装时为 `null`，没有检视链接时通常也为 `null`。 |
| `stickers` | `array \| null` | 否 | 已贴印花及其位置。没有印花时为 `[]`，没有检视链接时为 `null`。 |
| `charms` | `array \| null` | 否 | 已挂挂件及其位置。没有挂件时为 `[]`，没有检视链接时为 `null`。 |
| `patches` | `array \| null` | 否 | 探员上已贴的布章。没有布章时为 `[]`，没有检视链接时为 `null`。 |
| `name_tag` | `string \| null` | 否 | 饰品名称标签的文本。 |
| `asset_id` | `string \| null` | 否 | 饰品的 Steam 资产 ID。 |
| `inspect_link` | `string \| null` | 否 | 饰品的检视链接。它包含饰品的数据，包括每个印花和挂件的位置。 |

### LivePlacedSticker

已贴印花及其位置。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string \| null` | 否 | 印花的名称，例如 `Sticker \| Crown (Foil)`。 |
| `slot` | `integer \| null` | 否 | 所贴槽位。槽位可以重复。 |
| `wear` | `number \| null` | 否 | 印花的磨损，未刮过的印花为 `0`，最大为 `1`。 |
| `offset_x` | `number \| null` | 否 | 印花相对于槽位默认位置的水平偏移。未移动过时为 `0`。 |
| `offset_y` | `number \| null` | 否 | 印花相对于槽位默认位置的垂直偏移。未移动过时为 `0`。 |
| `rotation` | `number \| null` | 否 | 印花的旋转角度，以度为单位。 |

### LivePlacedCharm

已挂挂件及其位置。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string \| null` | 否 | 挂件的名称。 |
| `slot` | `integer \| null` | 否 | 所在的槽位。 |
| `pattern` | `integer \| null` | 否 | 挂件的图案。 |
| `offset_x` | `number \| null` | 否 | 挂件在武器上沿 x 轴的位置。 |
| `offset_y` | `number \| null` | 否 | 挂件在武器上沿 y 轴的位置。 |
| `offset_z` | `number \| null` | 否 | 挂件在武器上沿 z 轴的位置。 |

### LiveSearchItem

搜索结果中的一件饰品。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string \| null` | 否 | 饰品的名称。在 Steam 上，分组行使用其分组的名称。 |
| `item_id` | `string \| null` | 否 | 市场的饰品 ID，在 Youpin 上为模板 ID，在 Steam 上为分组 ID。 |
| `lowest_price` | `number \| null` | 否 | 最低挂单价，以 `currency` 计。 |
| `currency` | `string \| null` | 否 | 此行价格的货币。 |
| `listing_count` | `integer \| null` | 否 | 在售挂单的数量。 |
| `highest_buy_order` | `number \| null` | 否 | 最高求购订单的价格（若市场提供）。 |
| `buy_order_quantity` | `integer \| null` | 否 | 求购数量（若市场提供）。 |
| `rental` | [LiveSearchRental](objects.md#livesearchrental) \| `null` | 否 | 饰品的 Youpin 租赁概况，仅租赁搜索返回。 |
| `listings_query` | [LiveQuery](objects.md#livequery) \| `null` | 否 | 此饰品对应的 listings 请求。 |

### LiveSearchRental

搜索行的 Youpin 租赁概况。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `short_daily_rent` | `number \| null` | 否 | 短租的最低日租金。 |
| `long_daily_rent` | `number \| null` | 否 | 长租的最低日租金。 |
| `deposit` | `number \| null` | 否 | 租赁押金。 |
| `listing_count` | `integer \| null` | 否 | 租赁挂单的数量。 |

### LiveQuery

可直接发送的请求。按原样将 `body` POST 到 `path`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `path` | `string` | 否 | 实时数据路径，例如 `/v1/live/csfloat/listing_detail`。 |
| `body` | `object` | 否 | 请求体。 |

### LiveOption

单个可选值。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `label` | `string` | 否 | 可选值的显示文本。 |
| `query` | [LiveQuery](objects.md#livequery) | 否 | 应用此选项后的请求。将 `body` POST 到 `path`。 |

### LiveRequestWarning

关于请求的提示。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `code` | `string` | 否 | 提示代码。例如，`unknown_item` 表示名称不在饰品 schema 中，但 cs2.sh 仍向市场发送了请求。 |
| `field` | `string \| null` | 否 | 提示所涉及的请求字段。 |
| `message` | `string` | 否 | 供人阅读的文本，可能会变化。请依据 `code` 判断。 |

### LiveRowWarning

cs2.sh 无法从市场数据行中读取的值。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `index` | `integer \| null` | 否 | 该行在列表中的位置。警告针对整个响应时为 `null`。 |
| `field` | `string \| null` | 否 | 无法读取的字段。 |
| `code` | `string` | 否 | 允许值: `unparsed_value`, `unknown_currency`, `unknown_variant`, `unmapped_condition`, `unmapped_row`. 无法读取该值的原因。`unmapped_row` 表示 cs2.sh 省略了该行。 |

### LiveCapabilitiesMarket

单个市场的实时操作。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market` | `string` | 否 | 市场：`youpin`、`csfloat` 或 `steam`。 |
| `currency` | `string` | 否 | 市场自身的货币。 |
| `operations` | [`Record<string, LiveCapabilitiesOperation>`](objects.md#livecapabilitiesoperation) | 否 | 按名称索引的操作，例如 `listings`。 |

### LiveCapabilitiesOperation

构建单个操作请求所需的全部信息。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `path` | `string` | 否 | 该操作的数据路径。 |
| `options_path` | `string` | 否 | 该操作的可选值路径。 |
| `required_fields` | `string[]` | 否 | 每个首次请求必须包含的字段。 |
| `required_any_of` | `string[][]` | 否 | 字段组，请求必须从每组中恰好发送一个字段。 |
| `default_listing_type` | `string \| null` | 否 | 省略 `listing_type` 时的默认值。 |
| `listing_modes` | `object` | 否 | 此操作支持的挂单类型及各自的每页行数。 |
| `page_size` | `integer \| null` | 否 | 完整一页的行数。 |
| `sort_fields` | `string[]` | 否 | `sort.field` 可接受的字段。 |
| `common_filters` | `string[]` | 否 | 此操作可接受的筛选条件名称。 |
| `market_parameters` | `string[]` | 否 | 此操作可接受的市场自身请求参数。 |
| `semantics` | `object` | 否 | 筛选条件在此市场上的行为，例如印花匹配方式。 |
| `examples` | `object[]` | 否 | 示例请求体。 |
| `request_schema` | `object` | 否 | 请求体的 JSON Schema（2020-12）。 |
| `options_schema` | `object` | 否 | 可选值请求体的 JSON Schema。 |
| `response_schema` | `object` | 否 | 结构化 `data` 的 JSON Schema。 |

## 单笔成交

### Sale

单笔已完成的成交。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `sale_id` | `string` | 否 | 市场的成交 ID。在 CSFloat 上为已售挂单的 ID。 |
| `time` | `string (date-time)` | 否 | 成交时间（UTC）。 |
| `price` | `number \| null` | 否 | 以响应 `currency` 计的成交价。cs2.sh 没有该成交日的汇率时为 `null`。 |
| `listing_type` | `string \| null` | 否 | 挂单方式，`buy_now` 或 `auction`。 |
| `listed_at` | `string (date-time) \| null` | 否 | 上架时间（UTC）。 |
| `item` | [SaleItem](objects.md#saleitem) | 否 | 成交的饰品。 |

### SaleItem

成交中的饰品。市场未提供的值为 `null`。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `asset_id` | `string \| null` | 否 | 饰品的 Steam 资产 ID。 |
| `float` | `number \| null` | 否 | 饰品的磨损值。 |
| `paint_seed` | `integer \| null` | 否 | 图案模板（paint seed），用于确定图案。 |
| `paint_index` | `integer \| null` | 否 | 涂装编号（paint index），用于确定涂装。 |
| `variant` | `string \| null` | 否 | 成交的变体，例如 `Phase 2`。 |
| `stickers` | `array \| null` | 否 | 已贴印花；没有印花时为 `null`。 |
| `charms` | `array \| null` | 否 | 已挂挂件。没有挂件时为 `[]`，市场未提供时为 `null`。 |
| `patches` | `array \| null` | 否 | 已贴布章。没有布章时为 `[]`，市场未提供时为 `null`。 |

### SaleSticker

成交饰品上的已贴印花。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string \| null` | 否 | 印花的名称，以市场标注为准。 |
| `slot` | `integer \| null` | 否 | 印花所在的槽位。槽位可以重复。 |
| `wear` | `number \| null` | 否 | 印花的磨损，取值 0 到 1。CSFloat 不报告未刮擦印花的磨损，因此其 `wear` 为 `null`，且从不为 `0`。 |
| `offset_x` | `number` | 否 | 印花的水平位置。仅在 CSFloat 提供位置时返回。 |
| `offset_y` | `number` | 否 | 印花的垂直位置。仅在 CSFloat 提供位置时返回。 |
| `rotation` | `number` | 否 | 印花的旋转角度。仅在 CSFloat 提供位置时返回。 |

## 饰品 Schema

### SchemaItem

一条目录记录，在顶层 `items` 映射中按 `market_hash_name` 键控。不适用于该饰品的字段会被省略。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 规范化的 Steam `market_hash_name`，与价格端点一致。 |
| `category` | `string` | 是 | 饰品类别（例如 `skin`、`sticker`、`container`、`agent`）。 |
| `image` | `string` | 是 | `cs2.sh` 提供的图片 URL。 |
| `steam_image` | `string` | 否 | 官方 Steam 图片 URL，可用时提供。 |
| `is_tradable` | `boolean` | 是 | 该饰品是否可交易。 |
| `rarity` | `object` | 否 | 饰品稀有度：`name`、`tier` 和 `color`。 |
| `collections` | `string[]` | 否 | 饰品所属的收藏品。没有时省略。 |
| `containers` | `string[]` | 否 | 掉落该饰品的容器。没有时省略。 |
| `ids` | `object` | 否 | 已知的市场目录 id。 |
| `def_index` | `integer` | 否 | 饰品定义索引。 |
| `base_name` | `string` | 否 | 不含外观后缀的基础饰品名称。仅限皮肤。 |
| `weapon` | `string` | 否 | 武器名称。仅限皮肤。 |
| `finish` | `string` | 否 | 涂装名称。仅限皮肤。 |
| `paint_index` | `integer` | 否 | 涂装索引。仅限皮肤；Doppler 和 Gamma Doppler 基础饰品会省略。 |
| `wears` | `string[]` | 否 | 该饰品存在的外观。仅限有外观分级的饰品。 |
| `has_stattrak` | `boolean` | 否 | 是否存在 StatTrak 版本。仅限有外观分级的饰品。 |
| `has_souvenir` | `boolean` | 否 | 是否存在 Souvenir 版本。仅限有外观分级的饰品。 |
| `float_range` | `object` | 否 | 该饰品的磨损上下界。仅限有外观分级的饰品。 |
| `wear` | `string` | 否 | 该饰品的外观（例如 `Field-Tested`）。仅限有外观分级的饰品。 |
| `wear_float_range` | `object` | 否 | 该外观行自身的磨损上下界，即 `float_range` 截取到该外观区间后的范围。仅限有外观分级的饰品。 |
| `stattrak` | `boolean` | 否 | 该行是否为 StatTrak 版本。 |
| `souvenir` | `boolean` | 否 | 该行是否为 Souvenir 版本。 |
| `variants` | [SchemaItemVariant[]](objects.md#schemaitemvariant) | 否 | 该基础饰品的 Doppler 与 Gamma Doppler 相位或 Case Hardened 分层。 |
| `variant` | `object` | 否 | 变体行回链到其基础饰品。 |
| `phase` | `string` | 否 | 相位或宝石名称。仅限 Doppler 和 Gamma Doppler 变体行。 |
| `color` | `string` | 否 | 十六进制强调色。仅限 Doppler 和 Gamma Doppler 变体行。 |

### SchemaItemVariant

列在基础饰品 `variants` 下的一个 Doppler 或 Gamma Doppler 相位或 Case Hardened 分层。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `market_hash_name` | `string` | 是 | 完整的变体 `market_hash_name`。 |
| `family` | `string` | 是 | 允许值: `doppler`, `gamma_doppler`, `case_hardened`. 变体家族。 |
| `name` | `string` | 是 | 变体名称（例如 `Phase 2`、`Ruby`、`Tier 1`）。 |
| `phase` | `string` | 否 | 相位或宝石名称。Case Hardened 会省略。 |
| `color` | `string` | 否 | 十六进制强调色。Case Hardened 会省略。 |
| `paint_index` | `integer` | 否 | 该变体的涂装索引。 |
| `image` | `string` | 是 | `cs2.sh` 提供的图片 URL。 |
| `steam_image` | `string` | 否 | 官方 Steam 图片 URL，可用时提供。 |

### SchemaCollection

收藏品元数据。在顶层 `collections` 映射中按收藏品名称键控。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `name` | `string` | 是 | 收藏品名称。 |
| `kind` | `string` | 是 | 收藏品类型（例如 `weapon`、`sticker`）。 |
| `release_date` | `string` | 否 | 发布日期（`YYYY-MM-DD`），已知时提供。饰品的发布日期即其收藏品的发布日期。 |
| `released_at` | `string` | 否 | Valve 公布该收藏品的时间（RFC 3339 UTC），已知时提供。 |
| `update_name` | `string` | 否 | Valve 对该次更新的自有名称，例如 `Season 5, Armory, and More`。 |
| `announcement_url` | `string` | 否 | 该次更新的规范 Steam 公告地址。 |
| `image` | `string` | 否 | 由 `cs2.sh` 提供的图片 URL，可用时提供。 |
| `steam_image` | `string` | 否 | 官方 Steam 图片 URL，可用时提供。 |

### SchemaRarity

一个稀有度分层。列在顶层 `rarities` 数组中，并由饰品层的 `rarity` 引用。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `key` | `string` | 是 | 稳定的稀有度键（例如 `ancient`、`legendary`）。 |
| `name` | `string` | 是 | 显示名称（例如 `Covert`、`Classified`）。 |
| `tier` | `integer` | 是 | 数值稀有度分层，随稀有度递增。 |
| `color` | `string` | 是 | 该稀有度的十六进制颜色。 |

## 健康状态

### HealthResponse

cs2.sh 数据来源和公共数据集的当前健康状态。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `status` | `string` | 是 | 允许值: `up`, `degraded`, `down`. API 数据的整体健康状态。 |
| `last_refreshed_at` | `string (date-time)` | 是 | 此健康快照的生成时间。 |
| `schema_ready` | `boolean` | 是 | 饰品 schema 是否可用。 |
| `sources` | [`Record<string, HealthEntry>`](objects.md#healthentry) | 是 | 按来源键控的市场健康状态。 |
| `variants` | [`Record<string, HealthEntry>`](objects.md#healthentry) | 是 | 按来源采集器键控的变体价格健康状态。 |
| `endpoints` | [`Record<string, HealthEntry>`](objects.md#healthentry) | 是 | 按端点名称键控的数据集健康状态。`fx` 报告货币换算所用汇率的状态，`fx/steam` 报告 Steam 汇率的状态。 |
| `stats` | [HealthStats](objects.md#healthstats) | 是 | 上次健康状态刷新时的数据库汇总计数。 |

### HealthEntry

单个来源、变体采集器或端点数据集的新鲜度和状态。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `updated_at` | `string (date-time)` | 是 | 此条目所代表数据的最新来源时间。 |
| `collected_at` | `string (date-time)` | 是 | cs2.sh 最近采集或生成此数据集的时间。 |
| `status` | `string` | 是 | 允许值: `up`, `degraded`, `down`. 根据数据集预期刷新频率计算的健康状态。 |

### HealthStats

上次健康状态刷新时的数据库汇总计数。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `total_events` | `integer` | 是 | 已存储的市场数据事件总数。 |
| `market_hash_names` | `integer` | 是 | 当前市场数据中唯一饰品名称的数量。 |
| `variant_items` | `integer` | 是 | 当前市场数据中唯一变体饰品名称的数量。 |

## 错误

### ItemError

部分成功响应中单个饰品的错误。

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `item` | `string` | 是 | 失败的请求饰品名称。 |
| `code` | `string` | 是 | 允许值: `unknown_item`, `not_in_cache`, `invalid_format`, `not_in_archive`, `unsupported_variant`, `unsupported_source`. 错误代码。 |
| `message` | `string` | 是 | 人类可读错误消息。 |

### ErrorResponse

| 字段 | 类型 | 必需 | 描述 |
| --- | --- | --- | --- |
| `error` | `string` | 是 | 错误代码，例如 `validation_error`、`unauthorized`、`rate_limited`。 |
| `message` | `string` | 是 | 人类可读错误消息。 |
| `request_id` | `string (uuid)` | 否 | 用于支持的唯一请求标识符。 |
| `details` | `object` | 否 | 额外错误详情；结构因错误类型而异。 |
