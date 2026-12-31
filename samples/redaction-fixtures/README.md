# 脱敏验证样张（dsh-glassgate）

12 个带合成敏感信息的文件，用来验证修复后的发送前层（玻璃盒）和出网层（网关）。
**全部是虚构数据**：姓名/地址/号码是编的，邮箱用 RFC 保留的 `*.example.cn`，IP 用文档网段，密钥是随机生成的假串，`10-演示私钥.pem` 是现场新生成、没有用于任何服务的 RSA 临时密钥——都只适合拿来测脱敏，别当真实信息用。

## 先跑一键校验

在仓库根目录：

```powershell
node samples/redaction-fixtures/verify.mjs
```

脚本只在本地调用 `src/` 的真实检测器（`scanDraft` + 网关 `Masker.maskJSON`），不联网、不打印原值。
它拿 [manifest.json](manifest.json) 的基线逐文件核对「默认勾选 / 默认未勾选 / 出网层命中」，全部一致时退出码为 0。
基线假设：**13 类全开、highEntropy = hint、词典已加载 `dictionary.json` 的 3 个词条**。

当前基线合计：发送前层 200 条命中（180 条默认勾选、20 条默认未勾选）；出网层 194 条。
`⚠` 行是样张暴露的现有边界，不是基线失败；见下文「实测看到的边界」。

## 文件清单

「发送前层」列是 `类别×条数`；「默认未勾选」为空的写 `—`。出网层列是整段文件当一条 user message 时的命中数。

| 文件 | 场景 | 发送前层默认勾选（条） | 默认未勾选（条） | 出网层（条） |
| --- | --- | --- | --- | --- |
| [01-客服回访记录.md](01-客服回访记录.md) | 客服回访正文，姓名/地址/电话/证件/银行卡/邮箱齐全 | 23：identity×7 phone×4 email×5 bankcard×2 idcard×1 dictionary×4 | — | 23 |
| [02-客户名单.csv](02-客户名单.csv) | CSV 表格；引号内的备注列也放标签文本 | 33：identity×11 phone×5 bankcard×5 email×5 idcard×4 dictionary×3 | — | 32 |
| [03-订单接口响应.json](03-订单接口响应.json) | 嵌套 JSON；含 JWT、API Key、回调 URL token | 17：identity×4 apikey×3 phone×2 bankcard×2 dictionary×2 email×1 idcard×1 network×1 dsn×1 | — | 17 |
| [04-生产配置.yaml](04-生产配置.yaml) | YAML；DSN、各厂商 Key、webhook、网络地址 | 21：apikey×8 dictionary×3 email×3 secret×3 dsn×2 network×2 | 2：network×2 | 22 |
| [05-环境变量.env](05-环境变量.env) | KEY=VALUE 环境变量 | 18：apikey×10 dsn×3 secret×3 dictionary×1 email×1 | — | 18 |
| [06-网关访问日志.log](06-网关访问日志.log) | 纯文本日志，混合 IP/邮箱/卡号/JWT/Cookie | 16：network×4 phone×3 email×2 dsn×2 dictionary×2 apikey×1 bankcard×1 secret×1 | 2：network×2 | 17 |
| [07-结算报表.sql](07-结算报表.sql) | SQL INSERT/UPDATE/注释 | 26：bankcard×5 dictionary×5 identity×4 phone×4 idcard×4 email×4 | — | 26 |
| [08-客户端代码.ts](08-客户端代码.ts) | TS 源码里的硬编码假凭据、钱包地址 | 15：apikey×4 identity×3 dictionary×2 dsn×2 phone×2 email×1 network×1 | 2：crypto×2 | 16 |
| [09-证件申请材料.txt](09-证件申请材料.txt) | 身份证 + 护照/通行证/学号/工号/SSN 等 | 10：identity×6 phone×1 email×1 idcard×1 dictionary×1 | 9：identity×9 | 19 |
| [10-演示私钥.pem](10-演示私钥.pem) | 新生成的 2048 位 RSA 私钥（仅测试） | 1：pem×1 | — | 1 |
| [11-高熵令牌.txt](11-高熵令牌.txt) | 两个 40 位高熵串，测 suspicious | — | 2：suspicious×2 | 0 |
| [12-边界对照组.txt](12-边界对照组.txt) | 已打码、占位符、校验位错、示例邮箱、私网 IP | — | 3：network×3 | 3 |

另有：

- [dictionary.json](dictionary.json)：3 条自定义词条（词典 JSON 导入格式：`[{ value, category, note }]`）。不导入的话，上面 `dictionary` 的 23 条都不会出现。
- [manifest.json](manifest.json)：每文件「默认勾选 / 未勾选 / 出网层 kind 计数」的当前基线。
- [verify.mjs](verify.mjs)：上述一键校验脚本。

## 手动在界面里验证

1. **导入词典**：玻璃网关 → 词典 → 导入 → 选 `dictionary.json`。
2. **发送前层**：把某个文件的正文粘进输入框（先试 `01`）。检测栏会逐项列出。注意默认勾选差异：
   `09` 的护照/通行证/SSN/学号/工号、`04`/`06` 的低置信网络地址、`08` 的加密地址、`11` 的高熵串都**默认不勾选**，要手动勾上才会替换。然后点「脱敏所选」。
3. **出网层**：用 `@` 引用一个文件，让模型读它或总结它；也可把正文直接发出去。之后看 玻璃网关 → 记录 / 数据流 或会话「隐私」页签的命中。
4. **@ 引用的边界**：草稿里只有文件引用 chip，文件正文不在草稿里，所以发送前层看不到文件里的命中；这里测的是出网层。想测发送前层请粘贴正文。

## 实测看到的边界（脚本的 ⚠ 会打出来）

- **默认未勾选 ≠ 已脱敏**。`09` 的 9 条其它证件、`04`/`06` 的私网 IP 和 MAC、`08` 的 2 个加密地址、`11` 的 2 个高熵串都不在默认勾选里，得手动选。反过来，**出网层不看默认勾选框**，它会连 `08` 的加密地址也替换。
- **两层覆盖不完全重合**。当前基线里，出网层输出仍含这些发送前层已勾选的原值：`02` 的 1 个 IBAN、`04` 的 1 个飞书 webhook、`06` 里 `account=` 后的 2 个手机号、`08` 的 1 个 Bearer 串、`07` 里无标签的 2 个重复姓名。拿它们验证时，别假设「发送前层能认，出网层就一定认」。
- **无标签语义不识别**。`12` 最后一行的普通姓名、`07` INSERT 里的 `display_name` 都不会被认；`07` 的姓名在注释里被标签命中，但 INSERT 里相同的名字仍会留下（脚本 ⚠ `identity×2`）。
- **占位符会被二次命中**。点「脱敏所选」后，`身份证号：【证件号1】` 或 `access_token=【连接串1】` 这种形态会再触发 `assign`/`assign.cn` 规则，复扫出现新的 `secret` 命中——不是原值泄露，是占位符本身被当成赋值内容。脚本的「替换后复扫」⚠ 就是它。
- **高熵串只发送前层提示**。`11` 在 `highEntropy: hint` 下是 2 条低置信、默认不勾选的 `suspicious`；出网层不跑高熵 finder（0 条）。
- `12` 在发送前层是 0 条默认勾选，但仍有 3 条低置信私网 IPv4 提示（默认不勾选）；出网层会替换它们。

## 说明

- 想让样张更符合自己的测试：直接在 `samples/redaction-fixtures/` 里改文件即可；`manifest.json` 只是当前版本的基线快照，规则改动后计数不一致时应先看差异，别直接改基线了事。
- 这里只放文本/配置类文件；PDF、图片、Office 渲染页图这类二进制/图片内容当前不在这套文本规则的覆盖内。
