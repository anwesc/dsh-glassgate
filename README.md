# dsh-glassgate · 玻璃网关

**DSH 的玻璃网关** — 输入框里看得见，出网前兜得住。

- **发送前层（玻璃盒 dsh-glassbox）**：在本机识别草稿里的敏感信息，逐项确认，一键换成占位符；只存掩码。
- **出网层（网关 dsh-privacy-gateway）**：在请求离开机器前自动脱敏（dispatcher / stream 两种拦截模式），网关自己打的占位符可以从内存值表还原，出口单向脱敏与工具守卫照旧。

一个包、一个 Cordis 条目、一份安装。两个上游：<https://github.com/Seramys/dsh-glassbox>（0.3.13）与 <https://github.com/xbzbing/dsh-privacy-gateway>（0.8.4）。

## 安装

```bash
dsh plugin --profile <profile> add dsh-glassgate
# 或本地 tarball
dsh plugin --profile <profile> add ./dsh-glassgate-1.0.0.tgz
```

安装后完全重启 DSH（桌面端需从托盘退出）以加载客户端 bundle。`cordis.patch.yml` 只 insert 一行 `id: dsh-glassgate`，这是配置名空间，也是插件管理页里那一行配置的 key。

- 左侧栏 **DSHG**：完整页面（概览 / 记录 / 数据流 / 词典 / 设置）。
- 会话页签只留一个 **隐私**：玻璃盒的会话隐私视图 + 出网网关的统计卡（同一页）。
- 插件管理页里的 **dsh-glassgate 配置页**：网关配置（Cordis config，可热改）。
- 命令 `/privacy` 保留。

## 两层怎么配合

| | 发送前（玻璃盒） | 出网（网关） |
|---|---|---|
| 触发 | 你勾选后点「一键脱敏」 | 自动，不需要你点 |
| 范围 | 当前草稿 | 最终请求体（dispatcher）/ 序列化前的结构化文本（stream）、egressHosts 单向出口、工具守卫 |
| 占位符 | `【手机号】`、`【手机号1】`、`【API Key】`、`【自定义：备注】` | `⟦DSH_REDACTED:KIND_hash⟧`（出口用 `EGRESS_REDACTED` 标记，不建值表） |
| 还原 | **不可还原**（单向） | 内存值表可还原；`cordis.patch.yml` 把 `restoreLog` 设为 `true`，网关自己打过码的值在回复里还原 |

拍板结论（2026-12-18，老大）：

1. **composer 的占位符不可还原。** 看到什么就发什么；`【手机号】` 不进网关的值表。
2. **网关自动层可还原。** 只还原网关自己打的 `⟦DSH_REDACTED:…⟧`。
3. **已脱敏的不再脱一遍。** 含 `【手机号】`、`138****8000`、`a***@example.com` 这类已替换文本，网关不命中、不改写、不还原。

三条都有跨层测试（`test/glassbox-interop.test.ts`）：玻璃盒占位符与遮罩样式原样通过网关、回复里还原不回来；网关自己打的占位符可还原且二次脱敏是幂等的；同一段文字里 `【手机号】` 留着、`8.8.8.8` 由网关补打并在回复里还原。

## 规则库统一（M3）

- **网关自有规则仍是自动层的主体**：手机号 / 邮箱 / 身份证 / 银行卡 / API Key / 通用密钥 / PEM 私钥 / 连接串（带 gateway 的排除逻辑：公钥、文件名、短样例、订单号形似手机号、URL 文件名、JSON 数字、标识符边界等）。
- **玻璃盒检测器作为互补 finder 接入网关 Masker**（`src/gateway/redact/glassbox.ts`）：只启用网关没有自有规则的类别 —— **加密地址（crypto）、网络地址（network：IPv4/IPv6/MAC）、其它证件（identity）**。这些类别的全部规则级命中都参与自动脱敏（包括玻璃盒界面里默认不勾的，如私网 IP、MAC、ETH 地址）；玻璃盒的高熵扫描在网关层关闭。
- 每一类都映射成网关自己的 kind：`CRYPTO` / `NETWORK` / `IDENTITY`。所以占位符、记录、审计、还原都走同一套值表与 `KNOWN_KINDS`。
- 门控用一套 13 类：`composer.categories`（两层共用）。`src/shared/categories.ts` 的 `kindCategory()` 把网关 kind 映回类别，`sideEnabled()` 给兼容字段算值；`identity` 属个人信息，`crypto` / `network` 属密钥类。
- 玻璃盒的 phone / email / idcard / bankcard / apikey / secret / pem / dsn 规则不参与网关自动层：网关自有规则在这些类别上更精确（实测若全量启用，会打坏 37 个网关测试的排除约定）。发送前层照旧用玻璃盒全部 282 条规则。

## 配置

网关配置在 Cordis config（插件管理页的 dsh-glassgate 配置页）。常用字段：

| 字段 | 默认 | 说明 |
|---|---|---|
| `enabled` | `true` | 网关卡关 |
| `intercept` | `dispatcher` | `dispatcher`（最终 JSON 请求体）或 `stream`（序列化前结构化文本） |
| `categories` | 13 类全开（`composer.categories`） | 两层共用的类别开关，见上；旧 `secrets` / `personal` 仅在没有 `categories` 的旧配置里按原含义兼容读取，页面不再显示 |
| `words` | `[]` | 旧版自定义词（兼容保留，已并入词典） |
| `actions` | `{}` | 按 kind 的 `mask` / `warn` / `block` |
| `toolGuard` | `off` | 模型回复里的占位符还原进工具参数：`off` / `warn` / `block` |
| `shape` | `false` | 用同形态的假 key 代替占位符 |
| `restoreLog` | `false`（patch 设为 `true`） | 网关自己的占位符在展示/日志里还原 |
| `maskKeys` | `true` | 键名本身像敏感值时也脱敏 |
| `egressHosts` / `egressPersonal` / `egressNonJson` | `[]` / `true` / `block` | 单向出口（长期存储请求）；默认连个人信息也脱敏 |
| `record` / `keepDays` / `keepMegabytes` / `keepRecords` | `true` / `30` / `100` / `500` | 出站脱敏记录（按天 JSONL、HMAC、保留上限） |
| `vendorView` / `recordContext` | `false` / `true` | 厂商视图 / 记录附带上下文 |
| `showPanel` | `false` | 会话顶部显示隐私页签 |

**设置只有一页，控件跟着管的事走**（2026-12-19）：DSHG → 设置 只放「通用」段——保护开关（发送前 / 出网）、13 类检测内容、替换与还原、高级（highEntropy、intercept、excludeProviders、showPanel）、关于与语言；不再嵌一份网关的 `ConfigSection`。玻璃盒的控件读写 Cordis config 的 `composer` 段（volatile，热改、跨浏览器同步），网关的 15 个页面字段按语义拆进对应页：**记录**页底部有三档记录方式（`composer.records` + 网关 `record` 联动）、`keepDays` / `recordContext` / `vendorView` 和「清除记录」；**数据流**页底部有 Host 观测开关和出口脱敏（`egressHosts` / `egressPersonal` / `egressNonJson`）；**词典**页管发送前与网关共用的那份词典。全部走同一个 `useGatewayConfig`（表单镜像、写队列、风险确认）和玻璃盒的控件样式。13 类只画一套开关：改了它，发送前扫描与网关自动脱敏同时生效。旧 `allow` 放行名单已删除（没有「放行」例外：默认都脱敏）；`egressPersonal` 默认 true。
首次绑定表单时会把旧的 `localStorage` 快照（`dshgb.settings.v1`）迁移一次并删掉旧键；已有 `composer` 时不覆盖。表单不可用时回退到 `localStorage`。

**一份词典（2026-12-19）**：发送前与网关共用同一份词典，存在 Cordis config 的 `composer.dictionary`（`[{ value, category, note, replacement?, replacementText? }]`，volatile，热改，跨浏览器同步）。**DSHG → 词典** 的增删改直接写回 `composer.dictionary`；网关 host 的 `resolveConfig` 把这些词并入 `words`（去重）走 TERM 规则。每条词条可选自己的替换方式（`replacement`）：`placeholder` 占位符、`mask` 掩码、`custom` 自定义文本（`replacementText`）；留空则跟随全局样式。旧 `localStorage` 词典（`dshgb.dictionary.v1`）在首次绑定表单时迁移并删键（config 已有词典时不覆盖）；旧 `words` 仍可从 Cordis config 手写（兼容保留），但已从配置页隐藏。
记录模式在设置页是一个三档选择：持久保存写 `composer.records=persist` + `record=true`，仅本次会话写 `session` + `record=false`，关闭写 `off` + `record=false`。两个字段都是 Cordis config 的普通字段（可手改）：不一致时页面按更保守的一档显示并提示。关闭/降档先走网关的风险确认，确认落地后才写发送前层。

## 记录

- 两层各有自己的写入存储：玻璃盒发送前层写 `localStorage` 的 `dshgb.records.v1`（类别、时间、规则、掩码摘要与占位符，绝不存原文）；网关层写按天 JSONL（HMAC，记录里是占位符不是真值）。数据流图读宿主的 seams 观测。
- 读模型是一份：`src/shared/privacyRecord.ts` 把两边投影成同一种 `PrivacyRecord`（层 / 时间 / 会话 / 计数），不保存原文。
- DSHG → 记录 默认「全部」：发送前与网关两层按时间合并成一条时间线；也可切到「发送前脱敏」「网关脱敏」单独看（网关卡内还有出站清单）。会话隐私页签仍是隐私视图 + 网关统计卡。
- 保留策略共用同一组 Cordis config：`keepDays`（默认 30 天）与 `keepRecords`（默认 500 条）。玻璃盒 localStorage 记录每次读写时按同一组值裁剪（替代原来的 200 条/会话、30 个会话上限）；网关按天文件按 `keepDays` 删除，内存保留 `keepRecords` 条。
- 设置里的「清除记录」两击确认后会同时清掉玻璃盒记录和网关记录（`reset` RPC），失败会提示。

## 检测范围（发送前层，玻璃盒 282 条规则）

全部本地、确定性规则：282 条（61 条手写 + 221 条移植自 gitleaks 的厂商签名），13 类：手机号、身份证、银行卡、加密地址、自定义词条、邮箱、IP/MAC、其它证件、API Key、密钥、PEM 私钥、连接串、疑似密钥。每条命中带规则 id、可读名称与置信度；规则库结构见 [docs/rules.md](docs/rules.md)。

误报防线：边界检查、校验位、Luhn、纯十六进制摘要排除、占位值排除、超长连续字符扫描视图等；仍误报可以整条忽略（忽略状态只在当前草稿内有效）。

## 更新

插件自己检查 npm 上的新版本，不等插件市场刷新目录。有新版时 **DSHG 页面右上角**出现「↑ 更新」按钮；**设置 → 关于**里也能「检查更新」并看到当前版本、安装方式与包名。包名已随合并改为 `dsh-glassgate`。网关原有配置页和 `/privacy` 命令保留原样。

## 兼容性

- Node `>=24.22.3`（网关要求，取严）。
- DSH 引擎 `>=0.2.2-rc.1`。
- 运行时依赖：`undici@8.12.4`（网关拦截层）。客户端 bundle 由宿主提供 React / Cordis。
- 测试：vitest（盒侧 232，35 个文件）+ `node --test`（网关侧 727 条，720 通过、7 条 Windows 环境性失败）。

## 已知边界

- 两层记录仍分开写入（发送前层在本机 `localStorage`，网关层在主机按天 JSONL）；合并发生在读模型与界面上，两边互不改写。`keepDays` / `keepRecords` 对两边生效，网关磁盘总量仍另受 `keepMegabytes` 约束。
- 玻璃盒层不自动替换、不拦截发送；保护生效的前提是你点了按钮。
- 不做语义识别（姓名、地址、公司名）；只承诺规则表里的类别。
- 高熵串默认只提示，避免误伤哈希与 Base64；大段草稿（>512KB）不自动扫描。
- 玻璃盒的占位符不可还原（设计如此）；网关的还原依赖内存值表，重启即失效。
- Windows 上有 7 个网关测试是上游的环境性失败（POSIX `chmod` 权限位 0o600 / git 换行），不是功能回归。

## 开发与测试

```bash
npm ci
npm run test:box       # vitest：检测、替换、组件、隐私哨兵、页面、性能（232）
npm run test:gateway   # node --test：网关 + 跨层（727，其中 7 条为 Windows 环境性失败）
npm test
npm run typecheck      # 三份 tsconfig
npm run build          # lib/index.js（host） + lib/client.js（client）
```

结构：

- `src/client/`：玻璃盒（检测器 282 条规则、UI、store、DSHG 页）。
- `src/gateway/`：网关（engine、dispatcher/stream、egress、guard、records、client 配置页与统计卡）。
- `src/gateway/redact/glassbox.ts`：玻璃盒检测器接入网关的互补 finder。
- `src/gateway/client/GatewayPanel.ts`：网关统计卡，嵌进玻璃盒的会话隐私视图，替代原先重复的第二个会话页签。
- `src/gateway/client/useGatewayConfig.ts`：网关配置控件的共用 hook（表单、写队列、风险确认、provider 列表）；设置页与插件详情页各处的网关配置页都用它。
- `src/shared/categories.ts`：13 类统一门控（`kindCategory`、`sideEnabled`、`readCategories`）。
- `src/shared/privacyRecord.ts`：两层记录共用的读模型与保留策略（`PrivacyRecord`、`retentionOf`、`retainRecords`、`mergePrivacyRecords`）。
- `src/shared/dictionary.ts`：两层共用的词典类型与净化（`DictionaryEntry`、`sanitizeDictionary`、`dictionaryWords`），存在 `composer.dictionary`。
- `src/gateway/redact/kinds.ts` / `ids.ts`：新增 `IDENTITY` / `CRYPTO` / `NETWORK` / `DSN` / `SUSPICIOUS` kind，`IDENTITY` 属于 `personal`。
- `docs/gateway/adr/`：网关的架构决策记录；`docs/merge-plan.md`：整合方案与实施状态。
- `test/glassbox-interop.test.ts`：跨层占位符/值表/幂等测试。

## 许可

MIT。包含两份上游许可：`LICENSE`、`LICENSE-privacy-gateway`、`THIRD-PARTY-NOTICES.md`（含 gitleaks 规则来源声明）。Logo 与品牌资源归原作者所有。
