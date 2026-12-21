# 介绍

> https://cs2.sh/zh-cn/docs/introduction

cs2.sh 是 Counter-Strike 2 饰品的价格 API：来自每个主要市场的价格、实时挂单、成交和订单簿，历史数据最早可追溯至 2013 年。

cs2.sh 是面向 Counter-Strike 2 饰品市场的价格 API。它提供 Youpin、BUFF、CSFloat、Steam、Skinport、C5Game 和 CS.MONEY 上的价格、实时挂单、价格历史和成交历史。

## 为什么选择 cs2.sh

- 全部七个市场上每件饰品的买价（bid）和卖价（ask），约每 5 分钟更新一次
- Youpin、CSFloat 和 Steam 上的 14 种实时操作：带磨损、图案模板和印花的挂单、求购订单、卖家店铺和搜索
- 全部七个市场上 `5m`、`30m`、`1h` 和 `1d` 间隔的 OHLC 价格历史，自 2025 年 12 月 24 日起
- 3 年以上的小时级和日级买/卖价、成交量和饰品供应量
- 来自真实成交的成交历史：Steam 自 2013 年起，CSFloat 自 2022 年起，BUFF 自 2024 年起，Youpin 自 2025 年起
- CSFloat 单笔成交，附带磨损、图案模板和印花，自 2026 年 11 月 1 日起覆盖约 99%
- Doppler 与 Gamma Doppler 各相位、Case Hardened 各等级单独定价
- 按磨损和渐变区间划分的 BUFF 价格、完整深度的 Steam 订单簿和 CSFloat 求购订单，均有历史数据
- 饰品流动性，以及涵盖约 50,000 件 CS2 饰品的 schema
- Steam 社区市场汇率，覆盖全部 39 种 Steam 货币，历史数据自 2026 年 12 月 19 日起
- 每个套餐都不限请求量

[数据覆盖范围](data-coverage.md)列出每个市场的端点、刷新频率和起始日期。

cs2.sh 的目标是提供最好的价格数据，并让它易于用来构建，因为它往往是网站、自动化交易系统、机器人或应用中不可或缺的一部分。我们承担持续、高频数据采集带来的所有麻烦（我们已累计 400 亿+ 事件，并且还在增加），让你可以专注于构建对你真正重要的东西。

简而言之，cs2.sh 是用心打造、注重质量的产品。如果你也看重这一点，你大概会喜欢这个 API :)。

## 立即试用

如果你想试用 API，可以在注册后到我们的 [Discord](https://discord.gg/5AJemzwBtq) 开启 demo key 工单，并输入你的[仪表盘](https://cs2.sh/zh-cn/dashboard)上的账户 ID，获得一个免费的 24 小时演示密钥。它可以调用所有端点，但有[限额](pricing.md#演示密钥)。我们还提供覆盖所有端点的实时交互式 API 演示，可以在[这里](https://cs2.sh/zh-cn/demo)查看。

**免费 24 小时 `demo` 密钥**

注册并试用所有端点。

要让 AI 编程智能体接入 cs2.sh，见[快速开始](quickstart.md)。Python、TypeScript 和 Go 的 SDK 在 [GitHub](https://github.com/open-mesa/cs2sh-sdks) 上。

## 支持

请先查阅这些文档，它们几乎涵盖了端点、数据覆盖范围、套餐以及其他 API 相关问题的方方面面。

如有其他问题，可以通过邮件（[hello@cs2.sh](mailto:hello@cs2.sh)）或通过 [Discord](https://discord.gg/5AJemzwBtq)（创建工单）联系我们。

**加入我们的 [Discord](https://discord.gg/5AJemzwBtq)**

用于公告与支持。
