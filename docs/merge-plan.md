# dsh-glassgate 整合方案（v0.2，已实施 M1 + M2 配置统一 + M3）

- 日期：2026-12-18
- 依据：dsh-glassbox 0.3.13（main，2026-12-17）、dsh-privacy-gateway 0.8.4（main，2026-12-12）
- 状态：**已拍板**（名字 dsh-glassgate；composer 占位符不可还原；网关自动层可还原；一次做到 M3）。
- 实施：M0/M1 基线合包完成 → M3 规则内核统一完成 → M2 完成配置统一（Cordis config 的 `composer` 段 + 一次性迁移）与记录统一（一份读模型 + 共用保留策略）。

> 实施记录见文末「实施状态（2026-12-18）」。

## 1. 名字

**首选：`dsh-glassgate` ｜ 中文「玻璃网关」**

- glass = 玻璃盒「看得见」，gate = 网关「拦得住」。
- 2026-12-18 查过：npm 上 404，GitHub 同名仓库 0。

备选：

| 包名 | 中文 | 说明 |
| --- | --- | --- |
| `dsh-cleargate` | 明闸 | 独立品牌，不沾旧名；丢了 glassbox 的延续性 |
| `dsh-glassbox-gateway` | 玻璃盒网关 | 直白、老用户好找；长，且像"玻璃盒的外挂" |
| 沿用 `dsh-glassbox` | 玻璃盒 | 老用户原地升级、免迁移；但名字不再体现网关层 |

## 2. 两个插件各是什么

| | dsh-glassbox 0.3.13 | dsh-privacy-gateway 0.8.4 |
| --- | --- | --- |
| 位置 | 输入框（发送前） | 请求层（出网时） |
| 触发 | 用户勾选、点「一键脱敏」 | 自动拦截 |
| 规则 | 282 条：61 手写 + 221 条 gitleaks 厂商签名；13 类；带置信度/高熵 | 确定性规则：secrets / personal / cookie / words；按 kind 选 mask/warn/block |
| 占位符 | `【手机号】`、`【手机号1】`、`【自定义：备注】` | `⟦DSH_REDACTED:KIND_hash⟧`（出口用 `EGRESS_REDACTED`） |
| 还原 | 不可还原（单向） | 内存值表；`restoreLog` 默认关 |
| 覆盖 | 只有草稿 | 最终 JSON 请求体（dispatcher）/ 序列化前结构化文本（stream）、egressHosts 单向出口、toolGuard |
| 记录 | 仅掩码，localStorage；host 只读观测（seams JSON） | 掩码记录按天 JSONL、HMAC、保留期/体积上限；出站清单 |
| 设置 | 客户端 localStorage（`dshgb.settings.v1`） | Cordis config（可热改的 volatile 字段） |
| 入口 | 侧栏 DSHG 页 5 个页签、输入框 dock、会话隐私视图 | 插件配置页、统计卡、会话「隐私保护」标签、`/privacy` 命令 |
| 体量 | 源码约 12.7k 行 / 49 文件 | 源码约 17.5k 行 / 77 文件 + 约 50 个测试文件 |
| 依赖 | 零运行时依赖；tsdown + vitest；Node ≥20 | `undici@8.12.4`；tsdown + esbuild + node --test；Node ≥24.22.3 |

两者现在就能同装（glassbox README 也是这么写的）。整合的增量价值不在"能一起跑"，而在：**一个包、一套界面、一份配置、一份记录、一套规则**。

## 3. 合并后的形态

一句话：**输入框里看得见，出网前兜得住。**

- 一个包 `dsh-glassgate`，一个 Cordis 条目，一份 `cordis.patch.yml` 只 insert 一行。
- 两层都保留，各自语义不变：
  - 发送前层（glassbox）：默认不自动改、逐项确认、可撤销、只存掩码。
  - 出网层（gateway）：自动兜底；dispatcher 与 llm/stream 两种模式照旧；fail-closed 照旧；出口单向照旧。
- 界面收口：侧栏一个「隐私中心」页；输入框 dock 保留；会话里只留一个「隐私」标签；插件详情页的配置与统计卡保留（key 换成新包名）。
- 设置收口：Cordis config 为唯一数据源，glassbox 的客户端设置并入（带迁移）。
- 记录收口：一份记录模型、一套保留/清空策略。
- 更新收口：只留一条更新通道（glassbox 的自更新路由或插件页更新，二选一）。

## 4. 必须处理的冲突（按风险排）

1. **占位符协议不同。** glassbox 的 `【手机号】` 是给人看的、单向；gateway 的 `⟦DSH_REDACTED:KIND_hash⟧` 是可还原协议。建议：模型路径保留 gateway 协议；composer 层继续写 `【手机号】`（单向，不入值表），保持"所见即所发"。**要不要让 composer 替换也可还原，需拍板。**
2. **重复脱敏 / 互相踩。** 两层都会扫同一段文本。必须保证：已替换的占位符不被另一层再次命中（幂等）。glassbox 的遮罩样式如 `138****8000` 也不能被 gateway 当手机号再打一遍。要有跨层测试。
3. **规则库重叠。** 两套引擎、两套分类：glassbox 13 类 + 置信度；gateway 是 secrets/personal/words + shape/allow/受保护区域（`<env>`、工具定义）。先做映射与互斥，再谈合一。这是最大工程量。
4. **默认行为冲突。** glassbox 默认不自动改；gateway 默认自动拦。合并后必须保持两个独立开关，不能因为装了合并版把 glassbox 变自动。`restoreLog` 默认仍为 false，否则破坏"记录只留掩码"。
5. **记录两套。** localStorage 掩码记录、seams 观测文件、gateway 的 JSONL + HMAC 三处数据。要定一份主记录与保留策略，否则页面各说各话。
6. **设置两处。** localStorage vs Cordis config。建议以 host config 为准，做成实时生效；老的 `dshgb.settings.v1` 与 `dsh-privacy-gateway` 命名空间值要迁移。
7. **UI 槽位重叠。** 两边都注册 `conversation.view`；侧栏 DSHG 已有 5 个页签，gateway 还有配置页/统计卡。需要去重与重新编排。
8. **构建与版本闸门不同。** vitest vs node --test；tsdown vs tsdown+esbuild；Node ≥20 vs ≥24.22.3 → 取严；DSH 引擎取严 `>=0.2.2-rc.1`。合并后要统一构建脚本，或至少保住两套测试都跑。
9. **升级通道两条。** glassbox 自带 npm 自更新路由（按包名）→ 改名后要指向新包；否则自己更新自己会装错。旧的 `dsh-glassbox`、`dsh-privacy-gateway` 应 deprecate 并给迁移说明。
10. **许可。** 都是 MIT。保留两份 LICENSE、两份版权声明与 THIRD-PARTY-NOTICES（含 gitleaks 规则来源声明）。

## 5. 路线

| 阶段 | 内容 | 验收 |
| --- | --- | --- |
| M0 基线 | 以 glassbox 0.3.13 开仓（tarball 铺进当前目录）；跑通两边现有测试；记录兼容矩阵 | 两套测试全绿 |
| M1 合包共存（最小可用） | 新包名 + 单条目；host 同时挂 gateway 引擎与 glassbox 观测；客户端槽位去重（一个侧栏页、一个会话标签）；只留一条更新通道；`/privacy` 保留 | 装一次，两边功能都在；不重复脱敏；卸载干净 |
| M2 界面与配置统一 | 一份 Cordis config（含热改），迁移 localStorage 设置；一份记录视图（发送前记录 + 脱敏记录 + 出站清单 + 数据流）；一个隐私中心页 | 一个设置页、一份记录、一个入口 |
| M3 内核统一（风险最大） | 规则分类映射 → 共用占位符/值表语义 → 规则库合一；覆盖 dispatcher / stream / egress / composer 四条路径的测试矩阵 | 同一段文本四条路径结果一致：不重复、不漏、可解释 |
| M4 发布 | 1.0.0 起步；旧包 deprecate；迁移文档 | 从两个旧包升上来不丢配置 |

M1/M2 是大头但可控；M3 的规则合一单独拿出来评估，不绑死在前两步里。

## 6. 待拍板

1. **包名**：`dsh-glassgate` 新开，还是沿用 `dsh-glassbox` 原地升级？
2. **composer 替换的值要不要可还原？** 我建议不要（保持"所见即所发"与只存掩码）；只让 gateway 自动层可还原。
3. **先做到 M1/M2 上线，还是一次性做到 M3？** 我建议先 M1→M2，M3 单独排期。

## 7. 实施状态（2026-12-18）

**拍板结果**：名字 `dsh-glassgate`；composer 占位符不可还原；网关自动层可还原；一次做到 M3。

| 阶段 | 状态 | 说明 |
| --- | --- | --- |
| M0 基线 | 完成 | 以 glassbox 0.3.13 铺仓；gateway 0.8.4 的 host / client / 测试并入；`git` 提交 `7609f06`。 |
| M1 合包共存 | 完成 | 单包 `dsh-glassgate@1.0.0`、单 Cordis 条目；host 一份入口同时挂网关引擎与玻璃盒观测；client 一份 `lib/client.js`；`conversation.view` 去重为一个「隐私」页签（网关统计卡嵌进玻璃盒隐私视图，`vendorView` 不再注册第二个页签）；配置页 / 统计卡 / `/privacy` 保留；包名相关行（`PACKAGE` / `ROW_ID` / 更新通道）已改。 |
| M2 界面与配置统一 | 完成 | 一份 Cordis config：玻璃盒设置成为 `dsh-glassgate` 行的 `composer` 段（volatile，热改，跨浏览器），旧 `dshgb.settings.v1` 首次绑定时自动迁移并删键；DSHG → 设置 直接渲染 `ConfigSection`。一个入口、一个设置页完成。记录：一份读模型（`src/shared/privacyRecord.ts`），DSHG → 记录 默认「全部」把两层按时间合并，仍可切到「发送前脱敏 / 网关脱敏」单层视图；清除按钮同时清两边（`resetData`）。两层的写入存储仍分开，但保留策略共用 Cordis config 的 `keepDays` / `keepRecords`。 | 
| M3 内核统一 | 完成 | `src/gateway/redact/glassbox.ts` 互补 finder；kinds `IDENTITY` / `CRYPTO` / `NETWORK` / `DSN` / `SUSPICIOUS`；跨层测试 5 条。提交 `cd78b70`。 |
| M4 发布 | 未开始 | 版本号已到 1.0.0；旧包 deprecate、迁移文档、npm 发布留给后续。 |

### M3 的取舍

- 全 13 类接入网关会打坏 37 个网关测试（公钥、订单号形似手机号、哈希、文件名、短口令、算法名等排除约定被玻璃盒规则绕过）。因此**互补制**：只启用网关没有自有规则的类别。
- 启用 `dsn` / `suspicious` 仍有 4 个网关测试失败（玻璃盒把带口令的 `postgres://…` 整段当连接串吞掉，且命中 `xoxb-` 样式 token）。最终 `GLASSBOX_ONLY = ['crypto', 'network', 'identity']`。
- 这 3 类的**全部规则级命中**参与网关自动脱敏（不过滤 `defaultChecked`，包括私网 IP、MAC、ETH 地址等玻璃盒界面默认不勾的），`highEntropy` 关闭，高熵扫描只留在发送前层。
- 开关：`identity` 跟 `personal`，`crypto` / `network` 跟 `secrets`。
- 结果：网关 721 测试 714 过、7 个上游环境性失败（POSIX chmod / git 换行）；新增跨层 5 条全过；vitest 197 全过；`tsc` 三份 tsconfig 通过；`npm run build` 成功（host 568.89kB ESM + client 661.74kB CJS）。

### M2 现在做到哪

- **设置单一数据源**：`src/gateway/config.ts` 的 schema 新增 `composer`（volatile 对象）：13 类开关、style、numberPlaceholders、highEntropy、records、hostObserve，默认值与玻璃盒原默认一致。
- **镜像 + 迁移**：`src/client/store/settings.ts` 的 `createSettingsStore(storage)` 新增 `bindConfig(form)`。绑定时订阅 `configForms` 传来的 `ConfigForm` 快照；写用 `mutate([{ op: 'set', path: ['composer'], value }])`。若 `user.composer` 还不存在且本地有 `dshgb.settings.v1`，迁移写一次后删旧键；已有 composer 不覆盖；写失败回滚到表单快照；表单不在时回退 localStorage。
- **接线**：`src/client/index.ts` 通过 `configForms.get()` + `describe()` 找到本插件 namespace，订阅表单；把 `ConfigSection` 渲染进 DSHG → 设置，`GatewayPanel` 渲染进 DSHG → 记录。
- **记录读模型统一**：`src/shared/privacyRecord.ts` 定义一份 `PrivacyRecord`（层 / 时间 / 会话 / 计数，不存原文），`fromComposerRecord` / `fromGatewayRecord` 投影两侧记录，`mergePrivacyRecords` 合并后按同一 `retainRecords` 规则排序裁剪。DSHG → 记录 默认「全部」（合并时间线），并可切到「发送前脱敏 / 网关脱敏」单层视图；清除按钮两击确认后清 `dshgb.records.v1` 并调网关 `reset` RPC，失败有提示。
- **保留策略统一**：玻璃盒 `createRecordStore` 增 `retention?: () => RetentionPolicy`，每次读写按 Cordis config 的 `keepDays` / `keepRecords` 裁剪（替代原来的 200 条/会话、30 个会话上限）；网关按天文件按 `keepDays` 删除、内存保留 `keepRecords` 条。两层的写入存储仍分开：发送前层在本机 `localStorage`，网关层在主机按天 JSONL。

### M2 验证

- `npm run typecheck`：三份 tsconfig 通过。
- `npx vitest run`：34 文件 / 217 条全过（本轮新增 `tests/shared/privacy-record.test.ts` 5 条、`tests/store/records-retention.test.ts` 2 条、`tests/store/settings-retention.test.ts` 1 条、`tests/client/glassbox-records-merged.test.tsx` 3 条；上一轮 `tests/store/settings-config.test.ts` 8 条、`tests/client/settings-section.test.tsx` 1 条）。
- `npm run test:gateway`：726 条 719 过，7 条同一批上游环境性失败。
- `npm run build`：通过（host 570.18 kB ESM + client 682.72 kB CJS）。

### 词典统一（2026-12-19）

- **一份词典**：`composer.dictionary`（`[{ value, category, note }]`，默认 `[]`，volatile），发送前扫描与网关自动层共用；网关 host 的 `resolveConfig` 把词典条目并入 `words`（去重）→ TERM 规则。旧 `words` 字段保留兼容、配置页隐藏。
- **迁移**：旧 `dshgb.dictionary.v1` 首次绑定表单时迁进 `composer.dictionary` 并删键；config 已有词典不覆盖；旧 settings 快照与旧词典同时存在时一起迁移。
- **命名**：网关配置页 `lists` 组 →「放行名单」（en `Allowlist`）；`allow` 只作用于网关模型请求脱敏（出口与发送前不读）。
- **验证**：vitest 221 条全过（settings-config +4、glassbox-interop +2）；网关 726 条 719 过 + 新增跨层 2 条（共 728）；typecheck 通过；build 通过。
