 # 设置页整合方案（草案 v1）

状态：**已获批准并实施（2026-12-19）**。起草基线 `3a93133`。

> 老大拍板：1 接受（类别一套、网关个人信息默认开）；2 删除放行名单（「默认都是放行的」→ 不再留整值放行例外）；3 叫「词典」；4 每条词条允许自定义替换文本。
> 实施与草案的出入以文末「实施结果」为准（例如没做「放行条目」，直接删掉了 `allow`）。

## 一句话

设置页现在是上下两份设置拼在一起：上面玻璃盒自己的 7 张卡，下面原样嵌着 dsh-privacy-gateway 的 `ConfigSection`（4 组 18 项）。同一件事出现两套控制，有的还互相打架。
方案是 **一套页面、一个概念只出现一次**：两个层开关保留（含义不同），检测类别合成一套 13 类管两层，记录合成三档，词表与放行名单合成一张表（用「处理方式」区分），网关原有项全部搬出来重排，不再整块嵌 ConfigSection。

## 现状（审计）

### 玻璃盒这块（`src/client/ui/SettingsSection.tsx`）

| 卡片 | 控件 | 存哪 |
|---|---|---|
| 总开关 | enabled | `composer.enabled`（Cordis config） |
| 检测类别 | 13 个开关 | `composer.categories` |
| 替换样式 | placeholder / mask、同类编号、预览 | `composer.style`、`numberPlaceholders` |
| 高级与记录 | highEntropy、records 三档、hostObserve、清除记录 | `composer.*` |
| 关于 / 更新 | 版本号 | — |
| 词典 | 词条（值 / 类别 / 备注）+ 导入导出 / 清空 | `composer.dictionary` |
| 语言 | — | 宿主 |

### 网关这块（`src/gateway/client/fields.ts`，4 组 18 项）

- **脱敏**：enabled、intercept、secrets、personal、shape、toolGuard、restoreLog、maskKeys
- **放行名单**：allow
- **记录**：record、keepDays、recordContext、vendorView
- **标签页与 provider**：showPanel、excludeProviders、egressHosts、egressPersonal、egressNonJson

不进页面、只在 cordis.patch.yml 的：actions、cookieNames、cookieKeep、protectEnvBlock、protectTools、excludeHosts、egressMaxBytes、maxValues、keepMegabytes、keepRecords；以及已隐藏的 words。

### 重复和冲突（7 处）

1. **两个「总开关」**：`composer.enabled`（发送前）和 `enabled`（出网）都叫启用/总开关，语义不同。
2. **类别两套**：玻璃盒 13 类；网关只有 `secrets` / `personal` 两个粗开关，且 `personal` 默认关、玻璃盒类别默认全开。
3. **记录两套**：玻璃盒 `records` 三档 + 网关 `record` 布尔，互不联动；keepDays / keepRecords 共用但不在页面上说清。
4. **高熵 / 疑似密钥**：玻璃盒 `highEntropy` 只作用发送前；M3 只把 crypto / network / identity 三类玻璃盒 finder 接进了网关，dsn、suspicious 没有对应产出。
5. **词表**：网关原「词表」(`words`) 被隐藏，只剩 `allow`；玻璃盒词典独立，类别下拉只有 5 个选项。
6. **出口**：egress* 三项被塞在「标签页与 provider」组，名不副实。
7. **看不到的高级项**：intercept、maskKeys、同形假 key、toolGuard 埋在 ConfigSection 的折叠和风险确认里，层次不清晰。

## 目标结构（从上到下）

```
0 保护层
   发送前脱敏（输入框）      [开关]  composer.enabled
   出网脱敏（模型请求）      [开关]  enabled
1 检测内容（两层共用）      [13 个复选框]
   ... dsn / suspicious 标注「仅发送前」
2 替换与还原
   发送前：替换样式、同类编号、预览
   出网：同形假 key、JSON 键也脱敏、会话日志写回真值、工具调用外发保护
3 自定义词表
   每行：词条 | 处理（脱敏 / 放行）| 类别（脱敏时）| 备注 | 删除
   添加 / 导入 / 导出 / 清空
4 记录
   记录方式：持久 / 仅本次 / 关闭
   保留天数、记录上下文、保留发出内容、清除记录
5 出口脱敏
   目标主机、出口也脱敏个人信息、非 JSON 请求
6 界面
   会话顶部隐私标签页、不脱敏的 provider
7 高级（默认折叠）
   highEntropy、hostObserve、intercept、excludeHosts …
8 语言 / 关于与更新（底部）
```

### 逐项归并表

| 现在 | 新位置 / 处理 |
|---|---|
| composer.enabled | 「保护层 · 发送前脱敏」；hint 改成「关掉后输入框不再预脱敏」 |
| composer.categories（13） | 「检测内容」共用网格；网关层按 类别→kind 映射接入（见下表） |
| enabled | 「保护层 · 出网脱敏（模型请求）」 |
| secrets / personal | 从页面删除，由 13 类映射替代；旧字段保留在 schema 里兼容读入 |
| intercept | 高级 |
| shape / maskKeys / restoreLog / toolGuard | 「替换与还原 · 出网」 |
| style / numberPlaceholders | 「替换与还原 · 发送前」 |
| highEntropy / hostObserve | 高级，注明「只作用发送前」/「只统计」 |
| records | 「记录 · 记录方式」三档，同时写 `composer.records` 与 `gateway.record` |
| record / keepDays / recordContext / vendorView | 记录 |
| allow | 并入「自定义词表」的「放行」条目（见下） |
| dictionary | 「自定义词表」 |
| showPanel / excludeProviders | 界面 |
| egressHosts / egressPersonal / egressNonJson | 「出口脱敏」 |
| words | 隐藏字段；首次绑定迁移进词表后清空，或保持兼容并写明 |
| excludeHosts、actions、cookieNames、cookieKeep、protectEnvBlock、protectTools、egressMaxBytes、maxValues、keepMegabytes、keepRecords | 不进页面，留在 cordis.patch.yml，写进文档 |
| 语言 / 关于与更新 | 保留在底部 |

### 类别 → 网关 kind 映射

| 类别（玻璃盒键） | 网关 kind |
|---|---|
| 手机号 phone | PHONE |
| 身份证号 idcard | ID_CARD |
| 银行卡号 bankcard | BANK_CARD |
| 邮箱 email | EMAIL |
| 其它证件 identity | IDENTITY（玻璃盒 finder） |
| 加密地址 crypto | CRYPTO（玻璃盒 finder） |
| IP / MAC network | NETWORK（玻璃盒 finder） |
| API Key apikey | API_KEY |
| 密钥 secret | SECRET、TOKEN、COOKIE、PASSWORD |
| PEM 私钥 pem | PRIVATE_KEY |
| 连接串 dsn | —（仅发送前） |
| 疑似密钥 suspicious | —（仅发送前） |
| 自定义词条 dictionary | TERM（来自 words / dictionary 的整值匹配） |

网关要改的是 `src/gateway/redact/mask.ts`：现在用 `options.secrets` / `options.personal` 两个布尔门控（例如 `#fingerprint`、`#kindOn`、规则过滤），要换成按 kind→类别 判断；`resolveConfig` 把 `composer.categories` 一并带出来。

## 需要拍板的 4 件事（附我的推荐）

### A. 类别统一成一套（推荐）

13 个开关同时管发送前和出网。**副作用**：网关的 `personal` 原来默认关，统一后邮箱/手机号/身份证/银行卡在出网层会默认开 —— 更安全，但脱敏范围变大。推荐接受；不想变就单独把网关层那 4 类默认改成关，但那又回到两套语义了。
旧 `secrets` / `personal` 字段留在 schema 里不炸配置校验，但引擎不再读。

### B. 「放行名单」不单独列，并进词表（推荐）

词表每条加一列「处理」：**脱敏**（默认）/ **放行**。
- 「放行」= 旧 `allow` 的语义：整值、不分大小写，只对**网关模型请求脱敏**生效（出口脱敏和发送前扫描不读）。要不要让它对发送前也生效，可以另说（要改扫描器）。
- 旧 `allow` 数据不丢：读取时并入词表展示。
- 命名统一用「**自定义词表**」，页签也从「词典」改成「词表」。

### C. 记录三档联动两个字段（推荐）

| 页面选项 | composer.records | gateway.record |
|---|---|---|
| 持久保存 | `persist` | `true` |
| 仅本次会话 | `session` | `false`（网关只留内存） |
| 关闭 | `off` | `false` |

页面写入时两处一起写；页面读取时两处不一致就按更保守的一边显示并提示。keepDays / keepRecords 本来就共用。清除记录已经会同时清两层。

### D. 要不要「每条词条自定义替换文本」？（推荐暂不做）

现有词典**确实有替换功能**：发送前命中 → `【自定义：备注】`（占位符）或同类别掩码；出网命中 → 网关 `⟦DSH_REDACTED:TERM_…⟧`，restoreLog 打开时还原。有测试覆盖（`test/glassbox-interop.test.ts` 7/7 通过）。
这次把 UI 说清楚：类别下拉放开到全部 13 类，加一句「命中后替换成该类别的占位符/掩码」。
任意自定义替换文本是新功能：占位符要能走网关的还原表，会和现有协议冲突，建议先不做，真需要单列。

## 实施步骤（批准后）

1. **数据层 / 门控**（先不动 UI）
   - 新增 `src/shared/categories.ts`：kind→类别映射、`categoryAllowed`。
   - `mask.ts` 换门控；`resolveConfig` 带上 `composer.categories`。
   - `allow` + 词表「放行」条目合并读；`words` 迁移进 dictionary。
   - 补按类别门控的测试（每个 kind 关掉自己那类后不再命中）。
2. **UI 重画**
   - 新组件用玻璃盒的 `SettingsCard` / 开关 / 下拉 / 分段控件；保留危险操作的确认（`riskOf`）。
   - 不再嵌 `ConfigSection`；插件详情页那两处注册如果还用它，复用同一个新组件。
   - 中英文案重写；`fields.test.ts` 的组/文案约束跟着改。
3. **数据迁移**
   - 旧 `words` → 词表（category=dictionary）；旧 `allow` → 放行条目；去重；一次写回。
4. **文档 + 验证**
   - README 设置段、merge-plan、CHANGELOG。
   - typecheck、vitest、node --test、build；装好的实例里重载看一眼。

预计 2–3 个提交。

## 风险

- 类别统一是行为改动：合并后网关个人信息层默认开，会把以前没管的邮箱/手机号也脱敏；可能影响某些对话（token 变多）。确认后再做。
- 旧 `secrets` / `personal` 用户配置会被忽略 → 写进 CHANGELOG 并说明。
- 两个记录字段手改后不一致 → 定义以保守为准。
- 改完要 build + 重载插件才在已装实例生效。

## 已拍板（2026-12-19）

1. 类别统一成一套，并接受网关个人信息默认变开 → **接受**。
2. 放行名单并入词表做「放行」条目，还是干脆删掉？ → **删掉**：没有放行例外，默认都脱敏。
3. 叫「词表」还是「词典」？ → **词典**（页签与文案保持「词典」）。
4. 要不要每条词条自定义替换文本？ → **允许**：每条词条可选占位符 / 掩码 / 自定义文本。

## 实施结果

- **数据层**：新增 `src/shared/categories.ts`；`src/gateway/redact/mask.ts` 的 finder 门控改为按类别（`kindCategory`），新增 `composer.categories`；`resolveConfig` 用 `readCategories`。旧 `secrets` / `personal` 仅在旧配置（无 `categories`）里按原义映射，resolved 里的 `secrets` / `personal` 是从类别算出的兼容读数。
- **删 `allow`**：`MaskOptions` / `#allow` / `#arrayPolicy` / `allowed()`、`PrivacyGatewayConfig.allow`、schema 与配置页字段、测试里的放行断言都删掉。`words` 仍为兼容读取，`composer.dictionary` 仍并入 `words`（TERM）。
- **词典**：`DictionaryEntry` 加 `replacement`（`placeholder` / `mask` / `custom`）与 `replacementText`；`replacementText` 最长 200 字。`replace.ts` 的 `styleOf` 让词条自己的选择压过全局样式；`custom` 用其原文替换；没有文本时回落到全局样式。词典 UI 类别下拉放开到 13 类，并有替换方式选择。
- **设置页**：`SettingsSection.tsx` 重写为一份网格：发送前 / 出网两个开关并排（各叫各的）→ 13 类共享开关 → 替换与还原（样式、同类编号、预览 + 网关的 shape / maskKeys / restoreLog / toolGuard）→ 记录（三档联动 + keepDays / recordContext / vendorView + 清除）→ 出口脱敏 → 高级（highEntropy、hostObserve、intercept、excludeProviders、showPanel）→ 关于 / 词典 / 语言。不再嵌 `ConfigSection`；网关控件从 `useGatewayConfig` 来（从 `ConfigSection` 抽出，插件详情页也共用）。
- **记录联动**：`mergedRecordMode` 取两边更保守的一档；不一致时显示 `settings.recordsMismatch`。`setRecordMode` 先 `gw.write(record, want)`（可能弹风险确认），成功后才 `patch({records})`；取消 / 失败两边都不变。
- **验证**：typecheck 过；vitest 35 文件 232 条全过（含新增 `tests/client/settings-gateway-merge.test.tsx` 5 条、词典替换测试）；`node --test` 727 条 720 过 / 7 条 Windows 环境性失败（同基线）；`npm run build` 重打 `lib/`；README / README.en / CHANGELOG 更新。

## 第二轮（2026-12-19 晚）

老大看过后提了三点：设置页配色与控件要跟玻璃盒统一；配置项回到它管的页面去；个人信息默认要脱敏。做法：

- **控件样式统一**：新增 `src/client/ui/GatewayField.tsx`，网关的开关 / 下拉 / 计数 / 词表 / provider 网格改用玻璃盒的控件与 CSS 类（`.dshgb-gwfield-*`）；`Select` 加 `disabled`。设置页不再画第二套表单。
- **按页归位**：`SettingsSection` 增加 `part` 参数，只渲染当前页那一段。`general`（设置页）= 保护开关、13 类、替换与还原、高级、关于、语言；`records`（记录页底部）= 三档记录方式、`keepDays` / `recordContext` / `vendorView`、清除记录；`flow`（数据流页底部）= `hostObserve` + 出口脱敏 `egressHosts` / `egressPersonal` / `egressNonJson`。设置页不再画词典卡（词典页已有）。
- **默认值**：`egressPersonal` 默认 `false` → `true`（`config.ts` 的 schema 与 `defaults` 两处）；`composer.categories` 仍 13 类全开。
- **测试**：`SettingsSection` 三个新增测试按 `part` 重写断言；`settings-facade.test.tsx` 改为点「记录」页签后找清除按钮。
- **验证**：typecheck 过；vitest 35 文件 232 条全过；`node --test` 727 条 720 过 / 7 条 Windows 环境性失败（同基线）。
