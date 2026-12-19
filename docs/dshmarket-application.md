# dshmarket 上架准备

更新时间：2026-12-19

## 现状

- **npm 包名 `dsh-glassgate` 未被占用，可用。** `registry.npmjs.org/dsh-glassgate` 返回 404，`npm view dsh-glassgate` 也是 E404。还没发布：本机 `npm whoami` 返回 401（没有登录 npm），需要先 `npm login` 再 `npm publish`。
- **dshmarket 没有单独的「申请」入口。** 市场的插件目录来自精选列表 [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。上架 = 给那个仓库提一个 PR，只新增一个文件：`data/plugins/anwesc__dsh-glassgate.yml`。
- 仓库已带 `dsh-plugin` topic（`deepseek-harness, dsh-plugin, pii, privacy, redaction, secret-scanning`），`package.json` 里有 `dsh.bundle.patch`，根目录有 128×128 的 PNG 图标 `icon.png`。

## 提 PR 之前的两件事

1. **先发 npm。** 目录里的 npm 映射只认识已发布的包。
   ```sh
   npm login
   npm publish
   npm view dsh-glassgate version
   ```
2. **等仓库满 1 天。** 仓库 `created_at` 是 2026-12-19T07:24:53Z（北京时间 15:24）。投递后自动检查要求仓库创建满 24 小时，所以最早在 **2026-12-20 15:24（北京时间）之后**再提。

## 要新增的条目文件

路径：`data/plugins/anwesc__dsh-glassgate.yml`

```yaml
url: https://github.com/anwesc/dsh-glassgate
name: anwesc/dsh-glassgate
category: security
description:
  en: Visible per-item redaction in the composer plus automatic outbound redaction at the gateway, with restore of the values the gateway masked.
  zh: 发送前在输入框逐项确认脱敏，出网时自动兜底脱敏，并可还原网关自己打上的占位符。
icon: https://raw.githubusercontent.com/anwesc/dsh-glassgate/main/icon.png
```

- `category: security` 是 contributing.md 列出的有效值之一，也最贴近插件的用途（隐私脱敏）。
- `icon` 可选；不想要这个字段就整行删掉。地址指向仓库根目录的 `icon.png`（128×128，PNG）。
- 描述只写功能，不写「最强」「第一」这类词。不要手动改 README——它是从 `data/plugins/*.yml` 生成的。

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
```

## 条件核对

| 要求（来自 awesome-dsh-plugin contributing.md） | 状态 |
|---|---|
| 仓库创建满 1 天 | 到 2026-12-20 15:24 后满足 |
| 已加 `dsh-plugin` topic | 已满足 |
| `dsh.bundle` manifest | 已满足（`package.json` → `dsh.bundle.patch` = `./cordis.patch.yml`） |
| 真实可用代码 | 已满足（2026-12-19：vitest 242、网关测试 728 全过，CI 全绿） |
| npm 上有可安装的包 | **未满足**，需先 `npm publish` |
| 描述如实、分类合理 | 条目里已按实际功能写 |
