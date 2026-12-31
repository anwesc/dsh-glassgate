# dshmarket 上架准备

更新时间：2026-12-31

## 现状

- **npm 已发布**：`dsh-glassgate@1.0.8`（Trusted Publishing，带 provenance；图片输入标记「未扫描」并可拦截、toolGuard 放行 host、自定义词条变体归一、隐私页 UI 改版），`dist-tags.latest = 1.0.8`。仓库 `https://github.com/anwesc/dsh-glassgate` 公开，带 `dsh-plugin` topic，`package.json` 有 `dsh.bundle.patch` 与 `engines.dsh`，`icon.png` 为 128×128 PNG。
- **dshmarket 没有单独的「申请」入口。** 市场的插件目录来自精选列表 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。上架 = 给那个仓库提一个 PR，只新增一个文件：`data/plugins/anwesc__dsh-glassgate.yml`。
- **唯一剩余的前置条件：仓库创建满 1 天。** 仓库 `created_at` 是 2026-12-19T07:24:53Z（北京时间 15:24），所以最早在 **2026-12-20 15:24（北京时间）之后**再提。

## 收录用文案（一句话 + 功能点）

条目 YAML 里的 `description` 只能是**单行一句话**；功能点放在 PR 正文里。

### 一句话简介

- `description.zh`：发送前在输入框逐项确认并脱敏，出网前自动兜底脱敏，只还原网关自己写入的占位符。
- `description.en`：Confirms each sensitive item in the composer before redaction, automatically redacts outbound requests, and restores only the gateway's own placeholders.

### 功能点（PR 正文 / 市场介绍用）

- **发送前脱敏**：本地识别草稿里的 13 类敏感信息（282 条规则），逐项确认后一键替换为占位符或掩码；支持忽略误报、撤销、复制脱敏版。
- **出网自动脱敏**：请求离开本机前自动脱敏，支持 `dispatcher` / `stream` 两种拦截模式；另有出口脱敏与工具参数守卫。
- **占位符边界**：发送前层的替换不可还原；网关只还原本网关写入内存值表的占位符；已脱敏文本不重复脱敏。
- **记录与数据流**：发送前与出网记录合并为一条时间线，可按类别 / 会话筛选；数据流按轮次展示 Host 观测到的命中类别与数量（只记数量，不存原文）。
- **共用一套配置**：13 类开关与词典两层共用；逐词条可设替换方式，词典支持导入 / 导出 JSON。
- **自动更新**：检查 npm 新版本，在页面内一键更新。

## 要新增的条目文件

路径：`data/plugins/anwesc__dsh-glassgate.yml`

```yaml
url: https://github.com/anwesc/dsh-glassgate
name: anwesc/dsh-glassgate
category: security
description:
  en: Confirms each sensitive item in the composer before redaction, automatically redacts outbound requests, and restores only the gateway's own placeholders.
  zh: 发送前在输入框逐项确认并脱敏，出网前自动兜底脱敏，只还原网关自己写入的占位符。
icon: https://raw.githubusercontent.com/anwesc/dsh-glassgate/main/icon.png
```

- `category: security` 是 contributing.md 列出的有效值之一，也最贴近插件的用途（隐私脱敏）。
- `icon` 可选；不想要这个字段就整行删掉。
- 描述只写功能，不写「最强」「第一」这类词。不要手动改 README——它是从 `data/plugins/*.yml` 生成的。
- `description.en` 必须单行、以句号结尾；描述里如果有 `: ` 需要给整行加引号（上面这句没有）。

## PR 文案

标题：`Add anwesc/dsh-glassgate`

正文：

```
Adds dsh-glassgate to the Security & Permissions category.

It merges dsh-glassbox (composer-side, visible item-by-item redaction) and
dsh-privacy-gateway (automatic outbound redaction with placeholder restore)
into one bundle: one package, one config, one settings page.

- npm: dsh-glassgate
- repo: https://github.com/anwesc/dsh-glassgate
- the two upstreams: https://github.com/Seramys/dsh-glassbox and
  https://github.com/xbzbing/dsh-privacy-gateway

What it does:

- Pre-send redaction: detects 13 categories locally in the draft (282 rules),
  lets you confirm each item, then replaces it with a placeholder or mask.
- Automatic outbound redaction (dispatcher / stream), egress redaction and a
  tool-call guard.
- Composer placeholders are one-way; the gateway restores only the
  placeholders it wrote itself.
- Records, data flow, dictionary and settings shared across both layers.
- Checks npm for updates and updates from within the UI.
```

## 条件核对

| 要求（来自 awesome-dsh-plugin contributing.md） | 状态 |
|---|---|
| 仓库创建满 1 天 | 到 2026-12-20 15:24 后满足 |
| 已加 `dsh-plugin` topic | 已满足 |
| `dsh.bundle` manifest | 已满足（`package.json` → `dsh.bundle.patch` = `./cordis.patch.yml`） |
| 真实可用代码 | 已满足（vitest 256、网关测试 742 全过，CI 全绿，Ubuntu + Windows） |
| npm 上有可安装的包 | 已满足（`dsh-glassgate@1.0.8`） |
| 声明 `engines.dsh` | 已满足（`>=0.3.0-rc.4`，当前运行的 DSH 版本） |
| 描述如实、分类合理 | 条目里已按实际功能写 |
