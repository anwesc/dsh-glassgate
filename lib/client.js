window.__ModuleLoader__.load({
	id: "dsh-glassgate",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_dom = require("react-dom");
		let react_jsx_runtime = require("react/jsx-runtime");
		let _deepseek_ai_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");
		// src/client/kit.ts
		/** Resolve the session the main view is retaining, never throwing. */
		function createSessionSource(service) {
			const read = () => {
				try {
					return Object.values(service?.list?.getSnapshot().byId ?? {}).find((row) => (row?.retainedBy?.mainView ?? 0) > 0)?.id;
				} catch {
					return;
				}
			};
			return {
				get: read,
				subscribe: (listener) => service?.list?.subscribe?.(listener) ?? (() => {})
			};
		}
		// src/client/locale/zh.ts
		var zh_default = {
			settingsNav: "玻璃网关",
			nav: "玻璃网关",
			"page.title": "玻璃网关",
			"page.subtitle": "敏感信息防护 · 发送前与出网同一套规则",
			"page.tab.overview": "概览",
			"page.tab.records": "记录",
			"page.tab.flow": "数据流",
			"page.tab.dictionary": "词典",
			"page.tab.settings": "设置",
			"page.overview.ring": "已启用 {on} / {total} 类",
			"page.overview.ringLabel": "类别启用",
			"page.overview.headline": "你看到的，就是模型收到的。",
			"page.overview.note": "敏感信息在本机识别、由你逐项确认；原文不出本机，记录只留掩码。",
			"page.overview.eyebrow": "敏感信息防护总览",
			"page.overview.metaLocal": "本地检测",
			"page.overview.metaMasked": "只存掩码",
			"page.overview.on": "防护开启",
			"page.overview.off": "防护关闭",
			"page.stat.session": "本会话脱敏",
			"page.stat.sessionHint": "当前会话内的脱敏次数",
			"page.stat.categoriesHint": "本会话命中过的类别",
			"page.stat.recordsHint": "本地留存的掩码记录",
			"page.stat.seamsHint": "宿主观测到的出网环节",
			"page.stat.categories": "覆盖类别",
			"page.stat.records": "留存记录",
			"page.stat.seams": "出网观测",
			"page.recent": "最近记录",
			"page.recentHint": "只保留掩码预览与占位符",
			"page.viewAll": "查看全部",
			"page.quick": "快捷入口",
			"page.quick.records": "查看全部脱敏记录，按类别筛选",
			"page.quick.flow": "宿主观测到的数据流向",
			"page.quick.dictionary": "管理自定义词条",
			"page.quick.settings": "检测类别、替换样式与关于",
			"page.records.all": "全部",
			"page.records.empty": "还没有记录。发一条消息，命中后在这里出现。",
			"page.records.emptyHint": "记录保存在本机浏览器中，重启后仍在。",
			"page.records.statRecords": "留存记录数",
			"page.records.statCategories": "覆盖类别",
			"page.records.statItems": "脱敏项数",
			"page.records.emptyFilter": "这个类别还没有记录。",
			"page.records.note": "只保留掩码预览与占位符；原文从未写入。",
			"page.records.source.aria": "记录来源",
			"page.records.source.all": "全部",
			"page.records.source.composer": "发送前脱敏",
			"page.records.source.gateway": "出网脱敏",
			"page.records.layer.composer": "发送前脱敏",
			"page.records.layer.gateway": "出网脱敏",
			"page.records.images": "含图片 {n} 张 · 未扫描",
			"page.records.mergedNote": "发送前与出网两层的记录按时间合并；发送前记录在本机，出网记录在主机。",
			"page.records.gatewayFeedFailed": "未能读取出网记录。",
			"page.records.showMore": "显示更多（还有 {n} 条）",
			"page.records.showLess": "收起",
			"page.records.shown": "已显示 {shown} / {total} 条",
			"page.scope.aria": "记录范围",
			"page.scope.all": "全部会话",
			"page.scope.session": "当前会话",
			"page.flow.noSession": "打开一个会话后，在这里查看它的数据流。",
			"page.flow.noSessionHint": "有观测数据后会自动显示。",
			"page.flow.sessionPick": "会话",
			"page.flow.observeOff": "Host 侧观测已关闭",
			"page.flow.observeOffHint": "在「数据流」页底部开启 Host 侧观测。",
			"page.flow.statSteps": "观测环节",
			"page.flow.statItems": "命中项",
			"page.flow.statCategories": "涉及类别",
			"page.tab.feedback": "反馈",
			"feedback.eyebrow": "FEEDBACK",
			"feedback.title": "反馈与建议",
			"feedback.note": "问题、建议或疑问都会成为 GitHub 上的一条 issue。提交前你可以检查并编辑最终内容，点「提交到 GitHub」后在 GitHub 页面确认即可。",
			"feedback.chipPublic": "内容公开",
			"feedback.chipNoLogin": "无需登录插件",
			"feedback.category": "类型",
			"feedback.categoryHint": "决定打开哪个 GitHub issue 模板",
			"feedback.content": "内容",
			"feedback.contentHint": "标题一句话说清问题，描述里可以附上复现步骤",
			"feedback.fieldTitle": "标题",
			"feedback.fieldDesc": "描述",
			"feedback.markdownHint": "支持 Markdown。提交前请确认内容里没有 token、密钥或私有地址。",
			"feedback.diagnostics": "诊断信息",
			"feedback.diagnosticsHint": "只带版本、系统、当前页与最近一条错误摘要；不含插件路径、记录内容或日志原文",
			"feedback.include": "附带诊断信息",
			"feedback.preview": "GitHub Issue 预览",
			"feedback.bodyEditable": "正文（可编辑）",
			"feedback.noTitle": "（还没有标题）",
			"feedback.resetBody": "恢复自动生成",
			"feedback.edited": "已手动编辑，改动会原样提交；描述变化不再覆盖这份预览。",
			"feedback.tooLong": "内容较长，GitHub 可能拒绝超长链接。可以精简描述，或先复制 Markdown 再粘贴到 GitHub。",
			"feedback.submit": "提交到 GitHub",
			"feedback.copy": "复制 Markdown",
			"feedback.footnote": "会在新标签页打开 github.com/{repo}，点 Submit new issue 才会真正提交。",
			"feedback.safetyTitle": "提交前自查",
			"feedback.safetyBody": "诊断信息只包含版本、系统、当前页和最近一条错误摘要。预览里的内容会原样进入 GitHub issue，请确认没有 token、密钥或私有地址。",
			"feedback.copied": "已复制 Markdown",
			"feedback.copyFailed": "剪贴板不可用，请手动选择预览内容复制",
			"feedback.needTitle": "先写标题和描述，再提交到 GitHub",
			"feedback.opened": "已在新标签页打开 GitHub，确认后点 Submit new issue",
			"feedback.unknown": "未知",
			"feedback.none": "无",
			"feedback.cat.bug": "Bug 报告",
			"feedback.cat.bug.hint": "检测不准、替换出错、界面异常",
			"feedback.cat.bug.titlePlaceholder": "Bug 报告：一句话描述",
			"feedback.cat.feature": "功能建议",
			"feedback.cat.feature.hint": "新的能力或改进想法",
			"feedback.cat.feature.titlePlaceholder": "功能建议：一句话描述",
			"feedback.cat.question": "问题咨询",
			"feedback.cat.question.hint": "使用方式、配置疑问",
			"feedback.cat.question.titlePlaceholder": "问题咨询：一句话描述",
			"feedback.diag.version": "玻璃网关版本",
			"feedback.diag.dsh": "DSH 版本",
			"feedback.diag.system": "系统",
			"feedback.diag.profile": "Profile",
			"feedback.diag.page": "当前页",
			"feedback.diag.error": "最近错误",
			"page.dictionary.note": "公司名、项目代号、内部术语；命中后按类别归类，也可逐条覆盖替换方式。",
			"update.button": "更新",
			"update.tip": "有新版本 {latest}，点击更新",
			"update.downloading": "正在下载…",
			"update.installing": "正在安装…",
			"update.verifying": "正在校验…",
			"update.restarting": "已更新，正在重启插件…",
			"update.done": "已更新到 {latest}。",
			"update.preparing": "准备更新…",
			"update.available": "发现新版本 {latest}（当前 {current}）。",
			"update.current": "已是最新版本 {current}。",
			"update.failed": "检查失败：",
			"about.title": "关于",
			"about.version": "当前版本",
			"about.install": "安装方式",
			"about.package": "包名",
			"about.npm": "npm 包（随 DSH profile 安装）",
			"about.local": "本地源码（开发链接）",
			"about.unknown": "未知",
			"about.check": "检查更新",
			"about.checking": "检查中…",
			"about.update": "更新到 {latest}",
			"about.updating": "更新中 {percent}%",
			"settings.title": "敏感信息防护",
			"settings.masterHint": "发送前在草稿里脱敏，出网时再按同一套类别与词典拦一次。",
			"settings.enabledHint": "在草稿里把命中的敏感信息换成占位符或掩码。",
			"settings.categoriesHint": "已启用 {on} / {total} 类 · 两层共用",
			"settings.styleHint": "发送前把命中的值换成什么，下方实时预览效果。",
			"settings.styleMaskHint": "保留部分字符，如 138****8000",
			"settings.styleTagHint": "整段替换为标签，如【手机号】",
			"settings.previewLabel": "实时预览",
			"settings.previewBefore": "原文",
			"settings.previewAfter": "脱敏后",
			"settings.behavior": "高级",
			"settings.hostObserveHint": "统计工具结果与模型流中的命中数量，不记内容。",
			"settings.flowHint": "决定「数据流」是否显示 Host 侧的命中计数；出站脱敏的规则也在这个页面下面。",
			"settings.enabled": "启用发送前脱敏",
			"settings.categories": "检测类别",
			"settings.style": "替换样式",
			"settings.styleMask": "掩码（保留部分字符）",
			"settings.styleTag": "占位符（如【手机号】）",
			"settings.numberPlaceholders": "多个同类占位符编号",
			"settings.highEntropy": "高熵字符串检测",
			"settings.highEntropyOff": "关闭",
			"settings.highEntropyHint": "提示",
			"settings.highEntropyCheck": "严格",
			"settings.records": "记录方式",
			"settings.recordsOff": "不记录",
			"settings.recordsSession": "仅本次会话",
			"settings.recordsPersist": "本地持久化",
			"settings.recordTitle": "记录",
			"settings.recordHint": "两层共用一档：持久保存时发送前记录写本地、出网记录也写盘；仅本次会话时只留内存。",
			"settings.recordsMismatch": "两个记录开关的当前值不一致，已按更保守的一档显示。",
			"settings.egress": "出口脱敏",
			"settings.egressHint": "发给记忆或存储服务的请求在离开本机前脱敏，且永不还原。",
			"settings.advanced": "高级",
			"settings.clearRecords": "清除记录",
			"settings.clearConfirm": "再次点击确认清除",
			"settings.cleared": "已清除",
			"settings.clearGatewayFailed": "出网记录未能清除，请稍后重试",
			"settings.recordsUnit": "条记录",
			"settings.language": "语言",
			"settings.languageHost": "跟随宿主",
			"dock.summary": "检测到敏感信息",
			"dock.itemsUnit": "项",
			"dock.view": "查看",
			"dock.dismiss": "忽略",
			"dock.collapse": "收起",
			"dock.long": "内容较长，点击扫描",
			"dock.scan": "扫描",
			"dock.apply": "脱敏所选",
			"dock.applyOne": "一键脱敏",
			"dock.undo": "撤销",
			"dock.applied": "已脱敏",
			"dock.remaining": "仍有",
			"dock.stale": "草稿刚变化，已重新检测",
			"dock.copy": "复制脱敏版",
			"dock.copied": "已复制脱敏版",
			"dock.copyUnavailable": "剪贴板不可用，未复制；可手动选择并复制",
			"dock.chipsHint": "草稿含文件引用，整段替换会丢失引用",
			"dock.undoUnavailable": "草稿已变化，无法撤销",
			"category.phone": "手机号",
			"category.idcard": "身份证号",
			"category.bankcard": "银行卡号",
			"category.crypto": "加密地址",
			"category.dictionary": "自定义词条",
			"category.email": "邮箱",
			"category.network": "IP / MAC",
			"category.identity": "其它证件",
			"category.apikey": "API Key",
			"category.secret": "密钥",
			"category.pem": "PEM 私钥",
			"category.dsn": "连接串",
			"category.suspicious": "疑似密钥",
			"reason.checksum": "校验位通过",
			"reason.label": "带标签",
			"reason.prefix": "厂商前缀",
			"reason.context": "赋值/协议上下文",
			"reason.entropy": "高熵串",
			"reason.shape": "固定格式",
			"reason.dictionary": "来自你的词典",
			"dock.ignoreItem": "忽略",
			"dock.ignoreItemHint": "本会话不再提示这一项（误报）",
			"dictionary.legend": "自定义词典",
			"dictionary.countLabel": "个词条",
			"dictionary.empty": "还没有词条。公司名、项目代号、内部术语都可以加进来。",
			"dictionary.valueLabel": "词条内容",
			"dictionary.valuePlaceholder": "例如：星河项目",
			"dictionary.valueHint": "最多 {max} 个字符；匹配时不区分大小写。",
			"dictionary.categoryLabel": "命中类别",
			"dictionary.categoryHint": "用于归类命中记录，不改变替换文本。",
			"dictionary.noteLabel": "备注",
			"dictionary.notePlaceholder": "例如：公司名",
			"dictionary.noteHint": "占位符模式下会显示为【自定义：备注】；其他模式只用于辨认。",
			"dictionary.add": "添加",
			"dictionary.addNew": "添加词条",
			"dictionary.edit": "编辑",
			"dictionary.editTitle": "编辑词条",
			"dictionary.save": "保存",
			"dictionary.cancel": "取消",
			"dictionary.remove": "删除词条",
			"dictionary.removeShort": "删除",
			"dictionary.export": "导出 JSON",
			"dictionary.import": "导入 JSON",
			"dictionary.clear": "清空",
			"dictionary.clearConfirm": "确认清空 {count} 个词条",
			"dictionary.clearDone": "已清空 {count} 个词条。",
			"dictionary.replacementLabel": "发送前替换方式",
			"dictionary.replacementHint": "只作用于发送前层；出网自动脱敏有独立的还原机制。",
			"dictionary.replacement.inherit": "跟随全局",
			"dictionary.replacement.placeholder": "占位符",
			"dictionary.replacement.mask": "掩码",
			"dictionary.replacement.custom": "自定义文本",
			"dictionary.replacementTextLabel": "替换为",
			"dictionary.replacementTextPlaceholder": "填写替换显示的文本",
			"dictionary.replacementTextHint": "只作用于发送前层：点「一键脱敏」后，模型将收到这段文本。",
			"dictionary.effectLabel": "实际效果",
			"dictionary.effect.inherit": "使用全局替换设置",
			"dictionary.effect.customMissing": "未填写文本，命中时按全局设置替换",
			"dictionary.error.valueEmpty": "词条内容不能为空。",
			"dictionary.error.valueLong": "词条内容最多 {max} 个字符。",
			"dictionary.error.duplicate": "已有相同的词条（不区分大小写）。",
			"dictionary.error.customRequired": "选择「自定义文本」时，必须填写替换文本。",
			"dictionary.error.saveFailed": "保存失败：词条为空、过长或重复。",
			"dictionary.error.importInvalid": "导入失败：请选择有效的 JSON 文件。",
			"dictionary.error.importEmpty": "没有可导入的有效词条。",
			"dictionary.import.confirmTitle": "确认导入",
			"dictionary.import.confirmBody": "将用文件中的 {count} 个词条替换现有的 {current} 个词条。",
			"dictionary.import.confirmAction": "确认替换",
			"dictionary.import.skipped": "另有 {count} 条格式不正确的记录将被忽略。",
			"dictionary.import.done": "已导入 {count} 个词条。",
			"dictionary.import.skippedDone": "已忽略 {count} 条格式不正确的记录。",
			"receipt.title": "隐私回执",
			"receipt.note": "模型收到的就是右列内容；原文从未离开本机。",
			"receipt.empty": "还没有脱敏记录。",
			"receipt.view": "回执",
			"privacy.tab": "隐私",
			"privacy.title": "会话隐私",
			"privacy.subtitle": "本会话里你脱敏了什么、哪些内容绕过了输入框。",
			"privacy.overview": "会话概览",
			"privacy.kpi.actions": "脱敏动作",
			"privacy.kpi.items": "覆盖 {n} 项",
			"privacy.kpi.seams": "绕过输入框",
			"privacy.kpi.seamsSub": "宿主观测到、未经发送前脱敏",
			"privacy.emptyTitle": "本会话还没有脱敏动作",
			"privacy.emptyHint": "在输入框检测到敏感信息后，勾选并点「一键脱敏」；这里会出现每次替换的对照。",
			"privacy.refresh": "刷新",
			"privacy.empty": "这个会话还没有脱敏动作。",
			"privacy.disabled": "记录已关闭，看不到隐私视图。",
			"privacy.summary": "共 {actions} 次脱敏，{items} 项",
			"privacy.via.replace": "替换草稿",
			"privacy.via.copy": "复制脱敏版",
			"privacy.seamsTitle": "出网与工具侧（Host 观测）",
			"privacy.seamsNote": "这些计数的原文不在输入框里，由宿主侧观察得到；只记数量，不记内容。",
			"privacy.seam.llm": "模型流",
			"privacy.seam.tool": "工具结果",
			"privacy.seam.user": "用户消息",
			"privacy.seam.redacted": "已脱敏",
			"privacy.seam.unhandled": "未经过脱敏",
			"privacy.autoRefresh": "自动刷新",
			"privacy.gatewaySection": "出网自动脱敏",
			"privacy.bound": "这条已脱敏",
			"privacy.boundHint": "宿主侧观察到的这段文本，正是这次脱敏产生的",
			"privacy.alert.title": "有内容绕过了输入框",
			"privacy.alert.body": "{n} 处接缝观测到敏感信息，但没有对应的脱敏动作——这些内容可能是工具结果、文件内容或历史消息带出去的。",
			"workflow.title": "隐私工作流",
			"workflow.meta": "{turns} 轮 · {steps} 个环节",
			"workflow.note": "按时间顺序列出敏感信息流经的每一步：你发出的、模型决定调用的、工具返回的、模型回复的。",
			"workflow.all": "全部",
			"workflow.turn": "第 {n} 轮",
			"workflow.turnMeta": "{n} 个环节",
			"workflow.kind.user": "用户消息",
			"workflow.kind.toolCall": "工具调用",
			"workflow.kind.toolResult": "工具结果",
			"workflow.kind.assistant": "助手回复",
			"workflow.kind.context": "上下文",
			"workflow.kind.system": "系统",
			"workflow.detail.total": "本环节命中 {n} 项",
			"workflow.detail.title": "环节详情",
			"workflow.detail.noTool": "（无工具）",
			"workflow.detail.close": "关闭详情",
			"workflow.detail.time": "时间",
			"workflow.detail.turn": "轮次",
			"workflow.detail.gap": "距上一步",
			"workflow.detail.status": "状态",
			"workflow.detail.ok": "正常",
			"workflow.detail.breakdown": "类别分布",
			"workflow.detail.note": "这一步的文本里检测到上述敏感信息。原文不会出现在这里，只保留类别与数量。",
			"flow.title": "隐私数据流",
			"flow.note": "每次发送前，脱敏层在你和模型之间看见的敏感信息。",
			"flow.empty": "这个会话还没有观测到出网或工具环节。发一条消息后，宿主侧会开始记录数据流向。",
			"flow.turn": "第 {n} 轮",
			"flow.view.label": "查看方式",
			"flow.view.time": "按时间",
			"flow.view.category": "按类别",
			"flow.summary.title": "项敏感信息，出现在 {steps} 个环节里",
			"flow.summary.sub": "本次会话共 {n} 个环节。这里只记录数量，不保存原文。",
			"flow.filter": "按类别筛选",
			"flow.filter.all": "全部 {n}",
			"flow.filter.meta": "含「{name}」的环节 · {n} 轮",
			"flow.timeline.meta": "共 {n} 轮",
			"flow.expandAll": "全部展开",
			"flow.collapseAll": "全部收起",
			"flow.quickCollapse": "快速收起",
			"flow.turnMeta": "{steps} 步 · 命中 {items} 项",
			"flow.turnMeta.clean": "{steps} 步 · 未发现",
			"flow.hits": "{n} 项",
			"flow.step.user": "你发出的消息",
			"flow.step.toolCall": "调用工具",
			"flow.step.toolResult": "工具返回结果",
			"flow.step.assistant": "助手回复",
			"flow.step.context": "上下文送入模型",
			"flow.step.system": "系统提示",
			"flow.category.lead": "按类别看：哪类敏感信息最多，它又流过了哪些环节。",
			"flow.category.empty": "这次会话没有命中任何敏感信息。",
			"flow.category.meta": "{items} 项 · {steps} 个环节",
			"workflow.detail.tool": "工具",
			"workflow.detail.error": "状态",
			"workflow.detail.errorYes": "调用失败",
			"workflow.emptyFilter": "这个类别没有流经任何环节。",
			"settings.hostObserve": "Host 侧观测（工具结果 / 模型流计数）",
			"badge.clean": "草稿中没有待处理的敏感信息",
			"badge.outstanding": "还有 {n} 项敏感信息未处理"
		};
		// src/client/locale/en.ts
		var en_default = {
			settingsNav: "Glassgate",
			nav: "Glassgate",
			"page.title": "Glassgate",
			"page.subtitle": "Sensitive data protection · one rule set, before sending and outbound",
			"page.tab.overview": "Overview",
			"page.tab.records": "Records",
			"page.tab.flow": "Data flow",
			"page.tab.dictionary": "Dictionary",
			"page.tab.settings": "Settings",
			"page.overview.ring": "{on} / {total} categories on",
			"page.overview.ringLabel": "categories on",
			"page.overview.headline": "What you see is what the model receives.",
			"page.overview.note": "Sensitive values are detected locally and confirmed item by item; raw values never leave this machine and records keep masks only.",
			"page.overview.eyebrow": "Sensitive-data protection overview",
			"page.overview.metaLocal": "detected locally",
			"page.overview.metaMasked": "masks only",
			"page.overview.on": "Protection on",
			"page.overview.off": "Protection off",
			"page.stat.session": "Redactions this session",
			"page.stat.sessionHint": "redaction actions in this session",
			"page.stat.categoriesHint": "categories hit this session",
			"page.stat.recordsHint": "masked records kept locally",
			"page.stat.seamsHint": "outbound steps observed by the host",
			"page.stat.categories": "Categories covered",
			"page.stat.records": "Records kept",
			"page.stat.seams": "Outbound observations",
			"page.recent": "Recent records",
			"page.recentHint": "masked previews and placeholders only",
			"page.viewAll": "View all",
			"page.quick": "Shortcuts",
			"page.quick.records": "All redaction records, filter by category",
			"page.quick.flow": "Host-observed data flow",
			"page.quick.dictionary": "Manage custom terms",
			"page.quick.settings": "Categories, replacement style and About",
			"page.records.all": "All",
			"page.records.empty": "No records yet. They appear here once a draft is redacted.",
			"page.records.emptyHint": "Records are kept in this browser and survive restarts.",
			"page.records.statRecords": "records kept",
			"page.records.statCategories": "categories covered",
			"page.records.statItems": "items redacted",
			"page.records.images": "{n} image(s) · not scanned",
			"page.records.emptyFilter": "No records in this category yet.",
			"page.records.note": "Masked previews and placeholders only; the raw text is never stored.",
			"page.records.source.aria": "Record source",
			"page.records.source.all": "All",
			"page.records.source.composer": "Composer redactions",
			"page.records.source.gateway": "Outbound redactions",
			"page.records.layer.composer": "Composer",
			"page.records.layer.gateway": "Outbound",
			"page.records.mergedNote": "Pre-send and outbound records merged by time. Pre-send records live in this browser; outbound records live on the host.",
			"page.records.gatewayFeedFailed": "The outbound records could not be read.",
			"page.records.showMore": "Show more ({n} left)",
			"page.records.showLess": "Show less",
			"page.records.shown": "Showing {shown} of {total}",
			"page.scope.aria": "Record scope",
			"page.scope.all": "All sessions",
			"page.scope.session": "Current session",
			"page.flow.noSession": "Open a session to see its data flow here.",
			"page.flow.noSessionHint": "It appears automatically once there is data.",
			"page.flow.sessionPick": "Session",
			"page.flow.observeOff": "Host-side observation is off",
			"page.flow.observeOffHint": "Turn on Host-side observation at the bottom of the Data flow page.",
			"page.flow.statSteps": "observed steps",
			"page.flow.statItems": "items hit",
			"page.flow.statCategories": "categories",
			"page.tab.feedback": "Feedback",
			"feedback.eyebrow": "FEEDBACK",
			"feedback.title": "Feedback & ideas",
			"feedback.note": "A problem, an idea or a question becomes a GitHub issue. Review and edit the final text before submitting; the GitHub page is where it is actually filed.",
			"feedback.chipPublic": "public",
			"feedback.chipNoLogin": "no plugin login",
			"feedback.category": "Type",
			"feedback.categoryHint": "Chooses which GitHub issue template opens",
			"feedback.content": "Details",
			"feedback.contentHint": "One clear title, reproduction steps in the description",
			"feedback.fieldTitle": "Title",
			"feedback.fieldDesc": "Description",
			"feedback.markdownHint": "Markdown is supported. Check there is no token, key or private address before submitting.",
			"feedback.diagnostics": "Diagnostics",
			"feedback.diagnosticsHint": "Versions, system, current tab and the last error summary only — no paths, record content or logs",
			"feedback.include": "Attach diagnostics",
			"feedback.preview": "GitHub issue preview",
			"feedback.bodyEditable": "Body (editable)",
			"feedback.noTitle": "(no title yet)",
			"feedback.resetBody": "Restore auto-generated",
			"feedback.edited": "Edited by hand — your text is submitted as-is and no longer follows the description.",
			"feedback.tooLong": "Long content; GitHub may reject an over-long link. Shorten it or copy the Markdown instead.",
			"feedback.submit": "Submit to GitHub",
			"feedback.copy": "Copy Markdown",
			"feedback.footnote": "Opens github.com/{repo} in a new tab; the issue is filed when you press Submit new issue.",
			"feedback.safetyTitle": "Before you submit",
			"feedback.safetyBody": "Diagnostics carry only versions, system, current tab and the last error summary. The preview is filed verbatim — check there is no token, key or private address.",
			"feedback.copied": "Markdown copied",
			"feedback.copyFailed": "Clipboard unavailable — select the preview and copy it manually",
			"feedback.needTitle": "Write a title and description first",
			"feedback.opened": "GitHub opened in a new tab — press Submit new issue there",
			"feedback.unknown": "unknown",
			"feedback.none": "none",
			"feedback.cat.bug": "Bug report",
			"feedback.cat.bug.hint": "Wrong detection, bad replacement, broken UI",
			"feedback.cat.bug.titlePlaceholder": "Bug: one-line summary",
			"feedback.cat.feature": "Feature request",
			"feedback.cat.feature.hint": "A new capability or an improvement",
			"feedback.cat.feature.titlePlaceholder": "Feature: one-line summary",
			"feedback.cat.question": "Question",
			"feedback.cat.question.hint": "Usage or configuration help",
			"feedback.cat.question.titlePlaceholder": "Question: one-line summary",
			"feedback.diag.version": "Glassgate version",
			"feedback.diag.dsh": "DSH",
			"feedback.diag.system": "System",
			"feedback.diag.profile": "Profile",
			"feedback.diag.page": "Tab",
			"feedback.diag.error": "Last error",
			"page.dictionary.note": "Company names, project codenames and internal terms; each hit keeps its category and can override the global replacement.",
			"update.button": "Update",
			"update.tip": "Version {latest} is available — click to update",
			"update.downloading": "Downloading…",
			"update.installing": "Installing…",
			"update.verifying": "Verifying…",
			"update.restarting": "Updated — restarting the plugin…",
			"update.done": "Updated to {latest}.",
			"update.preparing": "Preparing update…",
			"update.available": "Version {latest} is available (you have {current}).",
			"update.current": "You are on the latest version {current}.",
			"update.failed": "Check failed: ",
			"about.title": "About",
			"about.version": "Version",
			"about.install": "Installed as",
			"about.package": "Package",
			"about.npm": "npm package (inside a DSH profile)",
			"about.local": "Local source (development link)",
			"about.unknown": "unknown",
			"about.check": "Check for updates",
			"about.checking": "Checking…",
			"about.update": "Update to {latest}",
			"about.updating": "Updating {percent}%",
			"settings.title": "Sensitive data protection",
			"settings.masterHint": "Redacts the draft before sending, then checks outbound traffic again with the same categories and dictionary.",
			"settings.enabledHint": "Replaces detected sensitive items in the draft with placeholders or masks.",
			"settings.categoriesHint": "{on} / {total} categories on · shared by both layers",
			"settings.styleHint": "What the composer replaces a hit with — live preview below.",
			"settings.styleMaskHint": "keeps part of the value, e.g. 138****8000",
			"settings.styleTagHint": "replaces the whole value, e.g. [phone]",
			"settings.previewLabel": "Live preview",
			"settings.previewBefore": "Original",
			"settings.previewAfter": "Redacted",
			"settings.behavior": "Advanced",
			"settings.hostObserveHint": "Counts hits in tool results and model streams, never content.",
			"settings.flowHint": "Whether the Data flow page shows host-side hit counts; egress masking rules sit below on this page too.",
			"settings.enabled": "Redact before sending",
			"settings.categories": "Detection categories",
			"settings.style": "Replacement style",
			"settings.styleMask": "Mask (keep part of the value)",
			"settings.styleTag": "Placeholder (e.g. [phone])",
			"settings.numberPlaceholders": "Number multiple placeholders",
			"settings.highEntropy": "High-entropy string detection",
			"settings.highEntropyOff": "Off",
			"settings.highEntropyHint": "Hint",
			"settings.highEntropyCheck": "Strict",
			"settings.records": "Record mode",
			"settings.recordsOff": "Do not record",
			"settings.recordsSession": "This session only",
			"settings.recordsPersist": "Persist locally",
			"settings.recordTitle": "Records",
			"settings.recordHint": "One choice for both layers: persist writes the pre-send log locally and turns the outbound disk record on; session only keeps both in memory.",
			"settings.recordsMismatch": "The two record switches disagree; showing the more conservative mode.",
			"settings.egress": "Egress masking",
			"settings.egressHint": "Requests to memory or storage services are masked before leaving this machine, and never restored.",
			"settings.advanced": "Advanced",
			"settings.clearRecords": "Clear records",
			"settings.clearConfirm": "Click again to confirm",
			"settings.cleared": "Cleared",
			"settings.clearGatewayFailed": "The outbound records could not be cleared; try again",
			"settings.recordsUnit": "records",
			"settings.language": "Language",
			"settings.languageHost": "Follow host",
			"dock.summary": "Sensitive data detected",
			"dock.itemsUnit": "items",
			"dock.view": "View",
			"dock.dismiss": "Dismiss",
			"dock.collapse": "Hide",
			"dock.long": "Content is large — scan manually",
			"dock.scan": "Scan",
			"dock.apply": "Redact selected",
			"dock.applyOne": "Redact all",
			"dock.undo": "Undo",
			"dock.applied": "Redacted",
			"dock.remaining": "Still",
			"dock.stale": "Draft changed — re-scanned",
			"dock.copy": "Copy redacted version",
			"dock.copied": "Redacted version copied",
			"dock.copyUnavailable": "Clipboard unavailable — copy the redacted text manually",
			"dock.chipsHint": "Draft has file references; replacing would drop them",
			"dock.undoUnavailable": "Draft changed — undo unavailable",
			"category.phone": "Phone number",
			"category.idcard": "ID card",
			"category.bankcard": "Bank card",
			"category.crypto": "Crypto address",
			"category.dictionary": "Custom term",
			"category.email": "Email",
			"category.network": "IP / MAC",
			"category.identity": "Other ID",
			"category.apikey": "API Key",
			"category.secret": "Secret",
			"category.pem": "PEM private key",
			"category.dsn": "Connection string",
			"category.suspicious": "Suspicious key",
			"reason.checksum": "checksum verified",
			"reason.label": "explicit label",
			"reason.prefix": "vendor prefix",
			"reason.context": "assignment or protocol context",
			"reason.entropy": "high entropy",
			"reason.shape": "fixed shape",
			"reason.dictionary": "from your dictionary",
			"dock.ignoreItem": "Ignore",
			"dock.ignoreItemHint": "Do not report this item again in this session (false positive)",
			"dictionary.legend": "Custom dictionary",
			"dictionary.countLabel": "terms",
			"dictionary.empty": "No terms yet. Company names, project codenames and internal terms all belong here.",
			"dictionary.valueLabel": "Term",
			"dictionary.valuePlaceholder": "e.g. Project Orion",
			"dictionary.valueHint": "Up to {max} characters. Matching ignores case.",
			"dictionary.categoryLabel": "Report as",
			"dictionary.categoryHint": "Groups hits by category in your records.",
			"dictionary.noteLabel": "Note",
			"dictionary.notePlaceholder": "e.g. company name",
			"dictionary.noteHint": "Shown as 【自定义：note】 in placeholder mode; in other modes it is for reference only.",
			"dictionary.add": "Add",
			"dictionary.addNew": "Add term",
			"dictionary.edit": "Edit",
			"dictionary.editTitle": "Edit term",
			"dictionary.save": "Save",
			"dictionary.cancel": "Cancel",
			"dictionary.remove": "Remove term",
			"dictionary.removeShort": "Remove",
			"dictionary.export": "Export JSON",
			"dictionary.import": "Import JSON",
			"dictionary.clear": "Clear",
			"dictionary.clearConfirm": "Confirm clearing {count} terms",
			"dictionary.clearDone": "Cleared {count} terms.",
			"dictionary.replacementLabel": "Pre-send replacement",
			"dictionary.replacementHint": "Pre-send only; gateway auto-redaction has its own reversible markers.",
			"dictionary.replacement.inherit": "Follow global",
			"dictionary.replacement.placeholder": "Placeholder",
			"dictionary.replacement.mask": "Masked",
			"dictionary.replacement.custom": "Custom text",
			"dictionary.replacementTextLabel": "Replace with",
			"dictionary.replacementTextPlaceholder": "Text shown instead of the term",
			"dictionary.replacementTextHint": "Pre-send only: the model receives this text after you redact the draft.",
			"dictionary.effectLabel": "Effective replacement",
			"dictionary.effect.inherit": "Uses the global replacement setting",
			"dictionary.effect.customMissing": "No text yet; hits currently follow the global setting",
			"dictionary.error.valueEmpty": "Term cannot be empty.",
			"dictionary.error.valueLong": "A term can be at most {max} characters.",
			"dictionary.error.duplicate": "That term already exists (case-insensitive).",
			"dictionary.error.customRequired": "Enter the replacement text, or choose another replacement mode.",
			"dictionary.error.saveFailed": "Could not save. Check that the term is not empty, too long or a duplicate.",
			"dictionary.error.importInvalid": "Import failed: choose a valid JSON file.",
			"dictionary.error.importEmpty": "No valid terms found in that file.",
			"dictionary.import.confirmTitle": "Confirm import",
			"dictionary.import.confirmBody": "Importing {count} term(s) will replace the current {current}.",
			"dictionary.import.confirmAction": "Replace list",
			"dictionary.import.skipped": "{count} malformed record(s) will be ignored.",
			"dictionary.import.done": "Imported {count} term(s).",
			"dictionary.import.skippedDone": "Ignored {count} malformed record(s).",
			"receipt.title": "Privacy receipts",
			"receipt.note": "What the model received is the right column; raw values never left this machine.",
			"receipt.empty": "No redactions yet.",
			"receipt.view": "Receipts",
			"privacy.tab": "Privacy",
			"privacy.title": "Session privacy",
			"privacy.subtitle": "What you redacted in this session, and what bypassed the composer.",
			"privacy.overview": "Session overview",
			"privacy.kpi.actions": "Redaction actions",
			"privacy.kpi.items": "{n} item(s) covered",
			"privacy.kpi.seams": "Bypassed the composer",
			"privacy.kpi.seamsSub": "Seen by the host without pre-send redaction",
			"privacy.emptyTitle": "No redaction actions in this session yet",
			"privacy.emptyHint": "When sensitive data shows up in the composer, tick it and press “Redact”; each replacement is listed here.",
			"privacy.refresh": "Refresh",
			"privacy.empty": "No redactions in this session yet.",
			"privacy.disabled": "Records are off, so there is no privacy view to show.",
			"privacy.summary": "{actions} redaction(s), {items} item(s)",
			"privacy.via.replace": "draft replaced",
			"privacy.via.copy": "redacted copy",
			"privacy.seamsTitle": "Outbound and tool seams (host observation)",
			"privacy.seamsNote": "These counts come from the host half; only counts are kept, never content.",
			"privacy.seam.llm": "model stream",
			"privacy.seam.tool": "tool result",
			"privacy.seam.user": "user message",
			"privacy.seam.redacted": "redacted",
			"privacy.seam.unhandled": "not redacted",
			"privacy.autoRefresh": "Auto-refresh",
			"privacy.gatewaySection": "Outbound redaction (automatic)",
			"privacy.bound": "this one was redacted",
			"privacy.boundHint": "The text the host observed is exactly what this redaction produced",
			"privacy.alert.title": "Something bypassed the composer",
			"privacy.alert.body": "{n} seam observation(s) found sensitive data with no matching redaction — it may have left through a tool result, a file, or an earlier message.",
			"workflow.title": "Privacy workflow",
			"workflow.meta": "{turns} turn(s) · {steps} step(s)",
			"workflow.note": "Every step sensitive data passed through, in order: what you sent, what the model chose to call, what the tool returned, what the model answered.",
			"workflow.all": "All",
			"workflow.turn": "Turn {n}",
			"workflow.turnMeta": "{n} step(s)",
			"workflow.kind.user": "User message",
			"workflow.kind.toolCall": "Tool call",
			"workflow.kind.toolResult": "Tool result",
			"workflow.kind.assistant": "Assistant",
			"workflow.kind.context": "Context",
			"workflow.kind.system": "System",
			"workflow.detail.total": "{n} hit(s) in this step",
			"workflow.detail.title": "Step detail",
			"workflow.detail.noTool": "(no tool)",
			"workflow.detail.close": "Close detail",
			"workflow.detail.time": "Time",
			"workflow.detail.turn": "Turn",
			"workflow.detail.gap": "Since previous",
			"workflow.detail.status": "Status",
			"workflow.detail.ok": "OK",
			"workflow.detail.breakdown": "By category",
			"workflow.detail.note": "This step's text contained the categories above. Raw values never appear here — only categories and counts.",
			"flow.title": "Data flow",
			"flow.note": "What the redaction layer saw between you and the model, right before each send.",
			"flow.empty": "No outbound or tool steps observed in this session yet. The host starts recording the flow once a message is sent.",
			"flow.turn": "Turn {n}",
			"flow.view.label": "View",
			"flow.view.time": "By time",
			"flow.view.category": "By category",
			"flow.summary.title": "sensitive items seen across {steps} step(s)",
			"flow.summary.sub": "{n} step(s) in this session. Only counts are recorded — never the raw values.",
			"flow.filter": "Filter by category",
			"flow.filter.all": "All {n}",
			"flow.filter.meta": "Steps with {name} · {n} turn(s)",
			"flow.timeline.meta": "{n} turn(s)",
			"flow.expandAll": "Expand all",
			"flow.collapseAll": "Collapse all",
			"flow.quickCollapse": "Collapse all",
			"flow.turnMeta": "{steps} step(s) · {items} item(s) hit",
			"flow.turnMeta.clean": "{steps} step(s) · nothing found",
			"flow.hits": "{n} item(s)",
			"flow.step.user": "Your message",
			"flow.step.toolCall": "Tool call",
			"flow.step.toolResult": "Tool result",
			"flow.step.assistant": "Assistant reply",
			"flow.step.context": "Context sent to model",
			"flow.step.system": "System prompt",
			"flow.category.lead": "By category: which kind of sensitive data appeared most, and where it went.",
			"flow.category.empty": "No sensitive items were hit in this session.",
			"flow.category.meta": "{items} item(s) · {steps} step(s)",
			"workflow.detail.tool": "Tool",
			"workflow.detail.error": "Status",
			"workflow.detail.errorYes": "Call failed",
			"workflow.emptyFilter": "This category did not pass through any step.",
			"settings.hostObserve": "Host-side observation (tool/model counts)",
			"badge.clean": "No sensitive data left in the draft",
			"badge.outstanding": "{n} sensitive item(s) still unhandled"
		};
		// src/client/locale/index.ts
		/** Locale namespace this plugin registers with the host. */
		const NS$1 = "glassbox";
		// src/shared/privacyRecord.ts
		const DAY_MS = 864e5;
		/** Defaults mirror the gateway config schema's `keepDays` / `keepRecords`. */
		const DEFAULT_RETENTION = {
			keepDays: 30,
			keepRecords: 500
		};
		function positiveInt(value, min) {
			if (typeof value !== "number" || !Number.isFinite(value) || value < min) return void 0;
			return Math.floor(value);
		}
		/**
		* The retention policy out of a namespace section value (what a settings
		* snapshot carries). Missing or malformed fields fall back to the defaults,
		* so an old host without the fields keeps working.
		*/
		function retentionOf(section) {
			const out = { ...DEFAULT_RETENTION };
			if (section === null || typeof section !== "object" || Array.isArray(section)) return out;
			const value = section;
			const days = positiveInt(value.keepDays, 1);
			const count = positiveInt(value.keepRecords, 10);
			if (days !== void 0) out.keepDays = days;
			if (count !== void 0) out.keepRecords = count;
			return out;
		}
		/**
		* The single retention rule: of records stamped `at` (epoch ms), keep those
		* inside the last `keepDays` days, newest first, at most `keepRecords`.
		*/
		function retainRecords(records, now, policy) {
			const oldest = now - policy.keepDays * DAY_MS;
			const kept = records.filter((record) => Number.isFinite(record.at) && record.at >= oldest);
			kept.sort((a, b) => b.at - a.at);
			return kept.slice(0, Math.max(0, policy.keepRecords));
		}
		function counted(items) {
			const byKind = /* @__PURE__ */ new Map();
			for (const item of items) byKind.set(item.kind, (byKind.get(item.kind) ?? 0) + item.count);
			return [...byKind].map(([kind, count]) => ({
				kind,
				count
			}));
		}
		function totalOf(items) {
			return items.reduce((sum, item) => sum + item.count, 0);
		}
		/** Projects a composer-side redaction record onto the unified model. */
		function fromComposerRecord(record) {
			const items = counted(record.items.map((item) => ({
				kind: item.category,
				count: item.count
			})));
			return {
				id: `composer:${record.id}`,
				at: record.at,
				layer: "composer",
				session: record.session,
				total: totalOf(items),
				items,
				...record.undone === true ? { undone: true } : {}
			};
		}
		/** Projects a gateway-side request record onto the unified model; undefined when its time is unreadable. */
		function fromGatewayRecord(record) {
			const at = Date.parse(record.time);
			if (!Number.isFinite(at)) return void 0;
			const items = counted(record.values.map((value) => ({
				kind: value.kind,
				count: value.n
			})));
			return {
				id: `gateway:${record.key}`,
				at,
				layer: "gateway",
				...record.session !== void 0 && record.session !== "" ? { session: record.session } : {},
				total: typeof record.n === "number" && Number.isFinite(record.n) ? record.n : totalOf(items),
				items,
				...typeof record.images === "number" && Number.isFinite(record.images) && record.images > 0 ? { images: record.images } : {}
			};
		}
		/**
		* The one combined list: both layers projected onto `PrivacyRecord`, put
		* through the same retention policy, newest first. Ties keep the left input
		* first (composer before gateway).
		*/
		function mergePrivacyRecords(composer, gateway, now, policy) {
			return retainRecords([...composer, ...gateway], now, policy);
		}
		// src/client/store/records.ts
		/** localStorage key the records array lives under. */
		const RECORDS_KEY = "dshgb.records.v1";
		/** Per-session cap on kept records; older ones are evicted on append. */
		const MAX_RECORDS_PER_SESSION = 200;
		/** Cap on distinct sessions kept, evicting by the oldest most-recent record. */
		const MAX_SESSIONS = 30;
		/**
		* djb2 (initial 5381) over UTF-16 code units, unsigned, base36. Hashes a
		* session id so raw session identifiers never reach localStorage.
		*/
		function hashSessionId(id) {
			let h = 5381;
			for (let i = 0; i < id.length; i++) h = h * 33 + id.charCodeAt(i) >>> 0;
			return h.toString(36);
		}
		/** Orders by `at` descending, most recently appended first on ties. */
		function compareSlotsNewestFirst(a, b) {
			if (a.rec.at !== b.rec.at) return b.rec.at - a.rec.at;
			return b.index - a.index;
		}
		/** Copies an item with exactly the five schema fields, dropping anything else. */
		function normalizeItem(item) {
			return {
				category: item.category,
				ruleId: item.ruleId,
				count: item.count,
				previews: [...item.previews],
				placeholder: item.placeholder
			};
		}
		/** Deep-enough copy so callers can never mutate stored records. */
		function cloneRecord(rec) {
			const copy = {
				id: rec.id,
				at: rec.at,
				session: rec.session,
				items: rec.items.map(normalizeItem),
				via: rec.via
			};
			if (rec.undone === true) copy.undone = true;
			if (rec.fingerprint !== void 0) copy.fingerprint = rec.fingerprint;
			return copy;
		}
		/** Stable session id when the platform lacks crypto.randomUUID. */
		function defaultId() {
			const randomUUID = globalThis.crypto?.randomUUID;
			if (typeof randomUUID === "function") return randomUUID.call(globalThis.crypto);
			return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
		}
		/** Parses the stored array, skipping anything malformed; failures yield []. */
		function loadRecords(storage) {
			if (storage === null) return [];
			let raw;
			try {
				raw = storage.getItem(RECORDS_KEY);
			} catch {
				return [];
			}
			if (raw === null) return [];
			let parsed;
			try {
				parsed = JSON.parse(raw);
			} catch {
				return [];
			}
			if (!Array.isArray(parsed)) return [];
			const records = [];
			for (const entry of parsed) {
				if (entry === null || typeof entry !== "object") continue;
				const r = entry;
				if (typeof r.id !== "string" || typeof r.at !== "number" || typeof r.session !== "string" || !Array.isArray(r.items)) continue;
				if (r.via !== "replace" && r.via !== "copy") continue;
				const items = [];
				for (const rawItem of r.items) {
					if (rawItem === null || typeof rawItem !== "object") continue;
					const item = rawItem;
					if (typeof item.category !== "string" || typeof item.ruleId !== "string" || typeof item.count !== "number" || typeof item.placeholder !== "string") continue;
					if (!Array.isArray(item.previews)) continue;
					const previews = item.previews.filter((p) => typeof p === "string");
					items.push({
						category: item.category,
						ruleId: item.ruleId,
						count: item.count,
						previews,
						placeholder: item.placeholder
					});
				}
				const rec = {
					id: r.id,
					at: r.at,
					session: r.session,
					items,
					via: r.via
				};
				if (r.undone === true) rec.undone = true;
				records.push(rec);
			}
			return records;
		}
		/** Writes the plain records array; write failures degrade to in-memory records. */
		function persistRecords(storage, records) {
			if (storage === null) return;
			try {
				storage.setItem(RECORDS_KEY, JSON.stringify(records));
			} catch {}
		}
		/**
		* Keeps the latest MAX_RECORDS_PER_SESSION records per session and at most
		* MAX_SESSIONS sessions, ranked by each session's most recent record.
		* Append order (array order) is preserved in the result.
		*/
		function pruneRecords(records) {
			if (records.length === 0) return records;
			const bySession = /* @__PURE__ */ new Map();
			records.forEach((rec, index) => {
				const slot = {
					rec,
					index
				};
				const list = bySession.get(rec.session);
				if (list === void 0) bySession.set(rec.session, [slot]);
				else list.push(slot);
			});
			const sessions = [...bySession.values()].map((list) => ({
				list,
				newest: list.reduce((a, b) => compareSlotsNewestFirst(b, a) < 0 ? b : a)
			}));
			sessions.sort((a, b) => compareSlotsNewestFirst(a.newest, b.newest));
			const kept = [];
			for (const session of sessions.slice(0, MAX_SESSIONS)) {
				const newestFirst = [...session.list].sort(compareSlotsNewestFirst);
				kept.push(...newestFirst.slice(0, MAX_RECORDS_PER_SESSION));
			}
			if (kept.length === records.length) return records;
			kept.sort((a, b) => a.index - b.index);
			return kept.map((slot) => slot.rec);
		}
		/**
		* The shared retention rule: drop records older than `keepDays` and keep the
		* newest `keepRecords` in all (newest by `at`; append order breaks ties).
		* Append order is preserved in the result, like the legacy per-session prune.
		*/
		function pruneByRetention(records, now, policy) {
			const oldest = now - policy.keepDays * DAY_MS;
			const fresh = records.filter((rec) => Number.isFinite(rec.at) && rec.at >= oldest);
			if (fresh.length <= policy.keepRecords) return fresh.length === records.length ? records : fresh;
			return fresh.map((rec, index) => ({
				rec,
				index
			})).sort(compareSlotsNewestFirst).slice(0, Math.max(0, policy.keepRecords)).sort((a, b) => a.index - b.index).map((slot) => slot.rec);
		}
		/**
		* localStorage-backed masked-redaction record store. Storage is optional and
		* every access is failure-tolerant: null storage or a throwing getItem/setItem
		* degrades to in-memory behavior without throwing. Items are normalized to
		* exactly the schema fields on append, so raw values are never persisted, and
		* only RECORDS_KEY is ever written.
		*/
		function createRecordStore(storage, options) {
			const now = options?.now ?? (() => Date.now());
			const newId = options?.id ?? defaultId;
			const retention = options?.retention;
			const prune = (list) => retention === void 0 ? pruneRecords(list) : pruneByRetention(list, now(), retention());
			let records = prune(loadRecords(storage));
			return {
				append(record) {
					const full = {
						id: newId(),
						at: now(),
						session: record.session,
						items: record.items.map(normalizeItem),
						via: record.via,
						...record.fingerprint !== void 0 ? { fingerprint: record.fingerprint } : {}
					};
					records = prune([...records, full]);
					persistRecords(storage, records);
					return cloneRecord(full);
				},
				list(session) {
					records = prune(records);
					return records.map((rec, index) => ({
						rec,
						index
					})).filter((slot) => slot.rec.session === session).sort(compareSlotsNewestFirst).map((slot) => cloneRecord(slot.rec));
				},
				listAll() {
					records = prune(records);
					return records.map((rec, index) => ({
						rec,
						index
					})).sort(compareSlotsNewestFirst).map((slot) => cloneRecord(slot.rec));
				},
				markUndone(id) {
					let changed = false;
					const next = records.map((rec) => {
						if (rec.id !== id || rec.undone === true) return rec;
						changed = true;
						return {
							...rec,
							undone: true
						};
					});
					if (!changed) return;
					records = next;
					persistRecords(storage, records);
				},
				clear() {
					records = [];
					if (storage === null) return;
					try {
						const removeItem = storage.removeItem;
						if (typeof removeItem === "function") removeItem.call(storage, RECORDS_KEY);
						else storage.setItem(RECORDS_KEY, "[]");
					} catch {}
				},
				count() {
					records = prune(records);
					return records.length;
				}
			};
		}
		// src/shared/dictionary.ts
		/**
		* The user's custom dictionary, shared by the composer (glassbox) scanner and
		* the gateway host layer. Both read the same entries out of the plugin's
		* Cordis config (`composer.dictionary`), so this module only holds the pure
		* shape and validation neither side can disagree on.
		*/
		/** Categories a dictionary entry can report as. */
		const DICTIONARY_CATEGORIES = [
			"phone",
			"idcard",
			"bankcard",
			"crypto",
			"email",
			"network",
			"identity",
			"apikey",
			"secret",
			"pem",
			"dsn",
			"suspicious",
			"dictionary"
		];
		/**
		* How a dictionary hit is replaced in the draft. No value (undefined) follows
		* the global replace style; the explicit ones override it for that entry:
		* `placeholder` (the category label), `mask` (the masked shape) or `custom`
		* (the entry's own `replacementText`, verbatim).
		*/
		const DICTIONARY_REPLACEMENTS = [
			"placeholder",
			"mask",
			"custom"
		];
		/** localStorage key the dictionary lived under before it moved into the config. */
		const DICTIONARY_KEY = "dshgb.dictionary.v1";
		const CATEGORIES$1 = new Set(DICTIONARY_CATEGORIES);
		const REPLACEMENTS = new Set(DICTIONARY_REPLACEMENTS);
		/** The category an entry reports as: an unknown one falls back to `dictionary`. */
		function normalizeDictionaryCategory(value) {
			return typeof value === "string" && CATEGORIES$1.has(value) ? value : "dictionary";
		}
		/** Whether a parsed value is a usable entry. */
		function isValidDictionaryEntry(value) {
			if (value === null || typeof value !== "object") return false;
			const candidate = value;
			if (typeof candidate.value !== "string" || candidate.value.length === 0) return false;
			if (candidate.value.length > 200) return false;
			if (typeof candidate.category !== "string" || !CATEGORIES$1.has(candidate.category)) return false;
			if (candidate.note !== void 0 && typeof candidate.note !== "string") return false;
			if (candidate.replacement !== void 0 && (typeof candidate.replacement !== "string" || !REPLACEMENTS.has(candidate.replacement))) return false;
			if (candidate.replacementText !== void 0 && (typeof candidate.replacementText !== "string" || candidate.replacementText.length > 200)) return false;
			return true;
		}
		/** Deep-copies valid entries out of an unknown payload, capping the count. */
		function sanitizeDictionary(parsed) {
			if (!Array.isArray(parsed)) return [];
			const seen = /* @__PURE__ */ new Set();
			const entries = [];
			for (const raw of parsed) {
				if (!isValidDictionaryEntry(raw)) continue;
				const key = raw.value.toLowerCase();
				if (seen.has(key)) continue;
				seen.add(key);
				entries.push({
					value: raw.value,
					category: raw.category,
					...raw.note !== void 0 && raw.note !== "" ? { note: raw.note } : {},
					...raw.replacement !== void 0 ? { replacement: raw.replacement } : {},
					...raw.replacementText !== void 0 && raw.replacementText !== "" ? { replacementText: raw.replacementText } : {}
				});
				if (entries.length >= 500) break;
			}
			return entries;
		}
		// src/client/store/dictionary.ts
		/** Builds one stored entry: trims the value, normalises the category, drops empty optionals. */
		function draftEntry(entry) {
			return {
				value: entry.value.trim(),
				category: normalizeDictionaryCategory(entry.category),
				...entry.note !== void 0 && entry.note !== "" ? { note: entry.note } : {},
				...entry.replacement !== void 0 ? { replacement: entry.replacement } : {},
				...entry.replacementText !== void 0 && entry.replacementText !== "" ? { replacementText: entry.replacementText } : {}
			};
		}
		/**
		* The entry after a patch. An undefined note / replacement field drops the key;
		* an undefined `value` or `category` leaves that field as it is.
		*/
		function patchedEntry(current, patch) {
			const value = "value" in patch ? (patch.value ?? "").trim() : current.value;
			const category = patch.category !== void 0 ? normalizeDictionaryCategory(patch.category) : current.category;
			const note = "note" in patch ? patch.note : current.note;
			const replacement = "replacement" in patch ? patch.replacement : current.replacement;
			const replacementText = "replacementText" in patch ? patch.replacementText : current.replacementText;
			return {
				value,
				category,
				...note !== void 0 && note !== "" ? { note } : {},
				...replacement !== void 0 ? { replacement } : {},
				...replacementText !== void 0 && replacementText !== "" ? { replacementText } : {}
			};
		}
		/**
		* Applies an update to the entry found by its current value and returns the
		* next list. Invalid results (empty / over-long / colliding renamed value) are
		* rejected as a whole so callers never persist a half-valid entry.
		*/
		function editedEntries(entries, value, patch) {
			const index = entries.findIndex((candidate) => candidate.value === value);
			if (index < 0) return null;
			const next = patchedEntry(entries[index], patch);
			if (next.value.length === 0 || next.value.length > 200) return null;
			const key = next.value.toLowerCase();
			if (entries.some((candidate, i) => i !== index && candidate.value.toLowerCase() === key)) return null;
			return entries.map((candidate, i) => i === index ? next : candidate);
		}
		/**
		* Standalone store: the pre-config behaviour, localStorage-backed with an
		* in-memory fallback. Storage is optional and every access is failure-tolerant.
		*/
		function createLocalDictionaryStore(storage) {
			let entries = load(storage);
			const subscribers = /* @__PURE__ */ new Set();
			function persist() {
				if (storage === null) return;
				try {
					storage.setItem(DICTIONARY_KEY, JSON.stringify(entries));
				} catch {}
			}
			function load(storage) {
				if (storage === null) return [];
				try {
					const raw = storage.getItem(DICTIONARY_KEY);
					if (raw === null) return [];
					return sanitizeDictionary(JSON.parse(raw));
				} catch {
					return [];
				}
			}
			function announce() {
				for (const fn of subscribers) fn(entries);
			}
			return {
				get() {
					return entries;
				},
				add(entry) {
					const value = entry.value.trim();
					if (value.length === 0 || value.length > 200) return false;
					if (entries.some((candidate) => candidate.value.toLowerCase() === value.toLowerCase())) return false;
					const next = draftEntry(entry);
					entries = sanitizeDictionary([...entries, next].slice(-500));
					persist();
					announce();
					return true;
				},
				update(value, patch) {
					const next = editedEntries(entries, value, patch);
					if (next === null) return false;
					entries = next;
					persist();
					announce();
					return true;
				},
				remove(value) {
					entries = entries.filter((candidate) => candidate.value !== value);
					persist();
					announce();
				},
				clear() {
					entries = [];
					persist();
					announce();
				},
				/** Replaces the whole dictionary from an imported payload. */
				import(parsed) {
					const incoming = sanitizeDictionary(parsed);
					if (incoming.length === 0) return 0;
					entries = incoming;
					persist();
					announce();
					return incoming.length;
				},
				subscribe(fn) {
					subscribers.add(fn);
					return () => {
						subscribers.delete(fn);
					};
				}
			};
		}
		/**
		* Config-backed store: the settings store's `dictionary` is the single source
		* of truth (the plugin's Cordis config), and every edit goes through its
		* `set`, which writes the whole composer section. No localStorage of its own.
		*/
		function createConfigDictionaryStore(settings) {
			let entries = settings.get().dictionary;
			const subscribers = /* @__PURE__ */ new Set();
			function sync() {
				const next = settings.get().dictionary;
				if (next === entries) return;
				entries = next;
				for (const fn of subscribers) fn(entries);
			}
			settings.subscribe(sync);
			function write(next) {
				settings.set({ dictionary: next });
				sync();
			}
			return {
				get() {
					return entries;
				},
				add(entry) {
					const value = entry.value.trim();
					if (value.length === 0 || value.length > 200) return false;
					if (entries.some((candidate) => candidate.value.toLowerCase() === value.toLowerCase())) return false;
					const next = draftEntry(entry);
					write([...entries, next].slice(-500));
					return true;
				},
				update(value, patch) {
					const next = editedEntries(entries, value, patch);
					if (next === null) return false;
					write(next);
					return true;
				},
				remove(value) {
					write(entries.filter((candidate) => candidate.value !== value));
				},
				clear() {
					write([]);
				},
				import(parsed) {
					const incoming = sanitizeDictionary(parsed);
					if (incoming.length === 0) return 0;
					write(incoming);
					return incoming.length;
				},
				subscribe(fn) {
					subscribers.add(fn);
					return () => {
						subscribers.delete(fn);
					};
				}
			};
		}
		/**
		* The dictionary store.
		*
		* With a settings store the dictionary lives in the plugin's Cordis config
		* (`composer.dictionary`) and both the composer and the gateway host read the
		* same entries. Without one (tests, degraded hosts) it keeps the original
		* localStorage-backed behaviour.
		*/
		function createDictionaryStore(storage, settings) {
			return settings === void 0 ? createLocalDictionaryStore(storage) : createConfigDictionaryStore(settings);
		}
		/**
		* In-memory receipts for the current page lifetime. No storage: closing the
		* window forgets them, which is the right retention for a UI affordance.
		*/
		function createReceiptStore() {
			const bySession = /* @__PURE__ */ new Map();
			let seq = 0;
			return {
				/** Adds one receipt; returns it. Capping drops the oldest in that session. */
				append(sessionId, items, fingerprint) {
					if (items.length === 0) return null;
					seq += 1;
					const receipt = {
						id: `r${seq}`,
						at: Date.now(),
						items: [...items],
						...fingerprint !== void 0 ? { fingerprint } : {}
					};
					const list = bySession.get(sessionId) ?? [];
					list.push(receipt);
					if (list.length > 50) list.splice(0, list.length - 50);
					bySession.set(sessionId, list);
					return receipt;
				},
				list(sessionId) {
					return bySession.get(sessionId) ?? [];
				},
				/** Receipts that have not been used yet (the privacy view consumes all). */
				count(sessionId) {
					return (bySession.get(sessionId) ?? []).length;
				}
			};
		}
		// src/client/store/seams.ts
		/** Route paths; the host registers the same literals. */
		const INFO_PATH = "/dsh-glassbox/api/info";
		const SEAMS_PATH = "/dsh-glassbox/api/seams";
		const SEAMS_SESSIONS_PATH = "/dsh-glassbox/api/seams/sessions";
		/** How long a fetch result is reused before asking again. */
		const CACHE_MS = 5e3;
		/**
		* Fetches the seam observations for one session, with a short cache and no
		* throwing: the caller renders an empty section on any failure.
		*/
		function createSeamClient(fetchImpl = globalThis.fetch) {
			const cache = /* @__PURE__ */ new Map();
			return {
				async get(sessionId) {
					if (fetchImpl === void 0) return [];
					const cached = cache.get(sessionId);
					if (cached !== void 0 && Date.now() - cached.at < CACHE_MS) return cached.observations;
					try {
						const response = await fetchImpl(`${SEAMS_PATH}?session=${encodeURIComponent(sessionId)}`, {
							credentials: "same-origin",
							headers: { accept: "application/json" }
						});
						if (!response.ok) return [];
						const body = await response.json();
						if (body === null || typeof body !== "object") return [];
						const raw = body.observations;
						if (!Array.isArray(raw)) return [];
						const observations = raw.filter(isObservation);
						cache.set(sessionId, {
							at: Date.now(),
							observations
						});
						return observations;
					} catch {
						return [];
					}
				},
				/** Every session with observations, newest first. Never throws. */
				async sessions() {
					if (fetchImpl === void 0) return [];
					try {
						const response = await fetchImpl(SEAMS_SESSIONS_PATH, {
							credentials: "same-origin",
							headers: { accept: "application/json" }
						});
						if (!response.ok) return [];
						const body = await response.json();
						if (body === null || typeof body !== "object") return [];
						const raw = body.sessions;
						if (!Array.isArray(raw)) return [];
						return raw.filter(isSeamSession);
					} catch {
						return [];
					}
				}
			};
		}
		/** Reads the host's diagnostics facts; never throws. */
		async function fetchHostInfo(fetchImpl = globalThis.fetch) {
			if (fetchImpl === void 0) return null;
			try {
				const response = await fetchImpl(INFO_PATH, {
					credentials: "same-origin",
					headers: { accept: "application/json" }
				});
				if (!response.ok) return null;
				const body = await response.json();
				if (typeof body.version !== "string") return null;
				return {
					version: body.version,
					profile: typeof body.profile === "string" ? body.profile : "desktop",
					installKind: body.installKind === "local" ? "local" : "npm",
					platform: typeof body.platform === "string" ? body.platform : "unknown",
					arch: typeof body.arch === "string" ? body.arch : "unknown",
					node: typeof body.node === "string" ? body.node : "unknown",
					...typeof body.dshVersion === "string" ? { dshVersion: body.dshVersion } : {}
				};
			} catch {
				return null;
			}
		}
		/** Whether a parsed item is a session summary. */
		function isSeamSession(value) {
			if (value === null || typeof value !== "object") return false;
			const candidate = value;
			return typeof candidate.session === "string" && typeof candidate.count === "number" && typeof candidate.lastAt === "number" && (candidate.title === void 0 || typeof candidate.title === "string");
		}
		/** Whether one parsed item has the shape the view renders. */
		function isObservation(value) {
			if (value === null || typeof value !== "object") return false;
			const candidate = value;
			if (typeof candidate.at !== "number" || typeof candidate.seam !== "string") return false;
			if (typeof candidate.total !== "number") return false;
			if (candidate.counts === null || typeof candidate.counts !== "object") return false;
			if (candidate.fingerprint !== void 0 && typeof candidate.fingerprint !== "string") return false;
			if (candidate.kind !== void 0 && typeof candidate.kind !== "string") return false;
			if (candidate.tool !== void 0 && typeof candidate.tool !== "string") return false;
			if (candidate.error !== void 0 && typeof candidate.error !== "boolean") return false;
			if (candidate.turn !== void 0 && typeof candidate.turn !== "number") return false;
			return true;
		}
		// src/client/store/settings.ts
		/** localStorage key the settings snapshot lives under (the pre-config source, and the fallback when no settings service is there). */
		const SETTINGS_KEY = "dshgb.settings.v1";
		/** Everything on, placeholder style, persist records. */
		const DEFAULT_SETTINGS = {
			enabled: true,
			/** Host-half seam observation (counts only, never text). */
			hostObserve: true,
			categories: {
				phone: true,
				idcard: true,
				bankcard: true,
				crypto: true,
				dictionary: true,
				email: true,
				network: true,
				identity: true,
				apikey: true,
				secret: true,
				pem: true,
				dsn: true,
				suspicious: true
			},
			style: "placeholder",
			numberPlaceholders: true,
			highEntropy: "hint",
			records: "persist",
			dictionary: []
		};
		/** Fresh copy of the defaults (categories included). */
		function defaultsSnapshot() {
			return {
				...DEFAULT_SETTINGS,
				categories: { ...DEFAULT_SETTINGS.categories },
				dictionary: []
			};
		}
		/**
		* Shallow-merges `patch` over `base`, skipping undefined values, and
		* deep-merges `categories` over the base categories so partial or older
		* stored payloads stay valid without deeper validation.
		*/
		function mergeSettings(base, patch) {
			const merged = { ...base };
			const writable = merged;
			for (const key of Object.keys(patch)) {
				if (key === "categories") continue;
				const value = patch[key];
				if (value !== void 0) writable[key] = value;
			}
			const patchCategories = patch.categories;
			merged.categories = patchCategories !== void 0 && typeof patchCategories === "object" ? {
				...merged.categories,
				...patchCategories
			} : { ...base.categories };
			if (patch.dictionary !== void 0) merged.dictionary = sanitizeDictionary(patch.dictionary);
			return merged;
		}
		/** The stored snapshot as a plain object, or undefined when absent/unreadable/not an object. */
		function storedSettings(storage) {
			if (storage === null) return void 0;
			let raw;
			try {
				raw = storage.getItem(SETTINGS_KEY);
			} catch {
				return;
			}
			if (raw === null) return void 0;
			let parsed;
			try {
				parsed = JSON.parse(raw);
			} catch {
				return;
			}
			if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return void 0;
			return parsed;
		}
		/**
		* The `composer` object out of a namespace section value. Undefined when the
		* host does not serve one (an older host, or this row is not the plugin's).
		*/
		function composerSection(value) {
			if (value === null || typeof value !== "object" || Array.isArray(value)) return void 0;
			const section = value.composer;
			return section !== null && typeof section === "object" && !Array.isArray(section) ? section : void 0;
		}
		/**
		* The composer side of a hosted config section as Settings, filling every
		* absent or wrongly-typed field from the defaults. Undefined when the host
		* serves no `composer` object at all.
		*/
		function decodeComposer(section) {
			if (section === null || typeof section !== "object" || Array.isArray(section)) return void 0;
			const out = defaultsSnapshot();
			const c = section;
			if (typeof c.enabled === "boolean") out.enabled = c.enabled;
			if (c.categories !== null && typeof c.categories === "object" && !Array.isArray(c.categories)) {
				const categories = c.categories;
				for (const key of Object.keys(out.categories)) if (typeof categories[key] === "boolean") out.categories[key] = categories[key];
			}
			if (c.style === "placeholder" || c.style === "mask") out.style = c.style;
			if (typeof c.numberPlaceholders === "boolean") out.numberPlaceholders = c.numberPlaceholders;
			if (c.highEntropy === "off" || c.highEntropy === "hint" || c.highEntropy === "check") out.highEntropy = c.highEntropy;
			if (c.records === "persist" || c.records === "session" || c.records === "off") out.records = c.records;
			if (typeof c.hostObserve === "boolean") out.hostObserve = c.hostObserve;
			out.dictionary = sanitizeDictionary(c.dictionary);
			return out;
		}
		/** The plain `composer` object a config write carries (what the host's schema validates). */
		function composerValue(settings) {
			return {
				...settings,
				categories: { ...settings.categories },
				dictionary: settings.dictionary.map((entry) => ({ ...entry }))
			};
		}
		/** Whether the user layer already has a `composer` object (so migration must not run). */
		function userHasComposer(user) {
			return user !== null && typeof user === "object" && !Array.isArray(user) && Object.prototype.hasOwnProperty.call(user, "composer");
		}
		/** Writes the full snapshot; write failures degrade to in-memory settings. */
		function persistSettings(storage, settings) {
			if (storage === null) return;
			try {
				storage.setItem(SETTINGS_KEY, JSON.stringify(settings));
				clearStoredDictionary(storage);
			} catch {}
		}
		/** Drops the legacy snapshot once the config is the source of truth. */
		function clearStoredSettings(storage) {
			if (storage === null) return;
			try {
				const removable = storage;
				if (typeof removable.removeItem === "function") removable.removeItem(SETTINGS_KEY);
				else storage.setItem(SETTINGS_KEY, "null");
			} catch {}
		}
		/** The pre-config dictionary snapshot, if any is left in localStorage. */
		function storedDictionary(storage) {
			if (storage === null) return [];
			let raw;
			try {
				raw = storage.getItem(DICTIONARY_KEY);
			} catch {
				return [];
			}
			if (raw === null) return [];
			try {
				return sanitizeDictionary(JSON.parse(raw));
			} catch {
				return [];
			}
		}
		/** Drops the legacy dictionary snapshot once the config is the source of truth. */
		function clearStoredDictionary(storage) {
			if (storage === null) return;
			try {
				const removable = storage;
				if (typeof removable.removeItem === "function") removable.removeItem(DICTIONARY_KEY);
				else storage.setItem(DICTIONARY_KEY, "null");
			} catch {}
		}
		/**
		* Settings store. Two sources, one shape:
		*  - no settings service (`bindConfig` never called, or called with undefined):
		*    the original localStorage-backed store;
		*  - bound to the plugin's Cordis config form: the `composer` object of that
		*    namespace is the source of truth, `set` writes it through the form, and
		*    a localStorage snapshot left by an older version is migrated once (the
		*    user layer has no `composer` yet). Changes from another browser/tab
		*    arrive through the form's snapshot subscription.
		*
		* Storage is optional and every access is failure-tolerant: a null storage or
		* a throwing getItem/setItem degrades to in-memory behavior without throwing.
		*/
		function createSettingsStore(storage) {
			let settings = loadSettings(storage);
			const subscribers = /* @__PURE__ */ new Set();
			/**
			* The shared record retention, read from the same config section value as
			* the gateway host: one `keepDays` / `keepRecords` for both stores.
			*/
			let retention = { ...DEFAULT_RETENTION };
			let form;
			let offForm;
			let formReady = false;
			let migrationTried = false;
			/** A change made before the form became ready, written once it is. */
			let pendingWrite;
			function notify() {
				for (const fn of subscribers) fn(settings);
			}
			function writeComposer(next) {
				const f = form;
				if (f === void 0) return;
				const value = composerValue(next);
				const write = f.mutate !== void 0 ? f.mutate([{
					op: "set",
					path: ["composer"],
					value
				}]) : f.set("composer", value);
				Promise.resolve(write).then((ok) => {
					if (form !== f) return;
					if (ok) {
						clearStoredSettings(storage);
						clearStoredDictionary(storage);
						return;
					}
					adopt();
				}, () => {
					if (form === f) adopt();
				});
			}
			function adopt() {
				const f = form;
				if (f === void 0) return;
				let snap;
				try {
					snap = f.getSnapshot();
				} catch {
					return;
				}
				if (snap.status !== "ready") {
					formReady = false;
					return;
				}
				const nextRetention = retentionOf(snap.value);
				if (nextRetention.keepDays !== retention.keepDays || nextRetention.keepRecords !== retention.keepRecords) {
					retention = nextRetention;
					notify();
				}
				const decoded = decodeComposer(composerSection(snap.value));
				if (decoded === void 0) {
					formReady = false;
					return;
				}
				formReady = true;
				if (pendingWrite !== void 0) {
					const next = pendingWrite;
					pendingWrite = void 0;
					if (JSON.stringify(next) !== JSON.stringify(settings)) {
						settings = next;
						notify();
					}
					writeComposer(next);
					return;
				}
				if (!migrationTried) {
					migrationTried = true;
					const legacyDictionary = storedDictionary(storage);
					if (!userHasComposer(snap.user) && snap.writable !== false) {
						const legacy = storedSettings(storage);
						if (legacy !== void 0) {
							settings = mergeSettings(defaultsSnapshot(), legacy);
							if (settings.dictionary.length === 0 && legacyDictionary.length > 0) settings.dictionary = legacyDictionary;
							notify();
							writeComposer(settings);
							return;
						}
					}
					if (legacyDictionary.length > 0) {
						if (decoded.dictionary.length > 0) clearStoredDictionary(storage);
						else if (snap.writable !== false) {
							settings = {
								...decoded,
								dictionary: legacyDictionary
							};
							notify();
							writeComposer(settings);
							return;
						}
					}
				}
				if (JSON.stringify(decoded) !== JSON.stringify(settings)) {
					settings = decoded;
					notify();
				}
			}
			return {
				get() {
					return settings;
				},
				/** The shared record retention (config `keepDays` / `keepRecords`, else the defaults). */
				retention() {
					return retention;
				},
				set(patch) {
					settings = mergeSettings(settings, patch);
					if (form === void 0) persistSettings(storage, settings);
					else if (formReady) writeComposer(settings);
					else pendingWrite = settings;
					notify();
				},
				subscribe(fn) {
					subscribers.add(fn);
					return () => {
						subscribers.delete(fn);
					};
				},
				/**
				* Follows the plugin's config form; undefined falls back to localStorage.
				* Returns the disposer. Binding the same form again is a no-op.
				*/
				bindConfig(next) {
					if (next === form) return () => {};
					if (offForm !== void 0) {
						offForm();
						offForm = void 0;
					}
					form = next;
					formReady = false;
					migrationTried = false;
					pendingWrite = void 0;
					if (next === void 0) {
						retention = { ...DEFAULT_RETENTION };
						return () => {};
					}
					const onChange = () => {
						adopt();
					};
					offForm = next.subscribe(onChange);
					adopt();
					return () => {
						if (form === next) {
							offForm?.();
							offForm = void 0;
							form = void 0;
							formReady = false;
						}
					};
				}
			};
		}
		/** Reads and merges the stored snapshot; any failure yields the defaults. */
		function loadSettings(storage) {
			const base = defaultsSnapshot();
			const stored = storedSettings(storage);
			const settings = stored === void 0 ? base : mergeSettings(base, stored);
			if (settings.dictionary.length === 0) {
				const legacy = storedDictionary(storage);
				if (legacy.length > 0) settings.dictionary = legacy;
			}
			return settings;
		}
		// src/client/detector/types.ts
		/** Display order used by the settings page and the record breakdown. */
		const CATEGORY_ORDER = [
			"phone",
			"idcard",
			"bankcard",
			"crypto",
			"dictionary",
			"email",
			"network",
			"identity",
			"apikey",
			"secret",
			"pem",
			"dsn",
			"suspicious"
		];
		// src/client/ui/Select.tsx
		/**
		* A dropdown that can actually be styled.
		*
		* A native `<select>`'s popup is drawn by the browser/OS: its border, hover
		* highlight and item padding ignore every CSS rule (that blue row is the
		* platform's own). This component draws the list itself so it matches the card
		* language, while keeping the ARIA listbox pattern and full keyboard support:
		* Enter/Space opens, arrows move, Home/End jump, Escape closes, and a click
		* outside closes without selecting.
		*
		* ## Why the list lives in a portal
		*
		* Cards clip their own content (`overflow: hidden`, for the hover sheen), so a
		* list rendered inside the card would be cut off at the card's edge. It is
		* mounted on `document.body` and positioned from the trigger's rect instead,
		* and follows the trigger on scroll and resize.
		*
		* ## Why focus does not scroll
		*
		* `element.focus()` scrolls the focused node into view by default, which made
		* the whole page jump every time a dropdown opened. Every focus call here
		* passes `preventScroll`.
		*/
		function Select$1({ label, value, options, onChange, className, preferAbove = false, disabled = false }) {
			const [open, setOpen] = (0, react.useState)(false);
			const [active, setActive] = (0, react.useState)(() => Math.max(0, options.findIndex((option) => option.value === value)));
			const [placement, setPlacement] = (0, react.useState)({
				top: 0,
				left: 0,
				width: 0,
				above: false
			});
			const root = (0, react.useRef)(null);
			const trigger = (0, react.useRef)(null);
			const list = (0, react.useRef)(null);
			const listId = (0, react.useId)();
			const current = options.find((option) => option.value === value) ?? options[0];
			const place = (0, react.useCallback)(() => {
				const node = trigger.current;
				if (node === null) return;
				const rect = node.getBoundingClientRect();
				const roomBelow = window.innerHeight - rect.bottom;
				const above = preferAbove ? rect.top > 180 : roomBelow < 240 && rect.top > roomBelow;
				setPlacement({
					top: above ? rect.top - 5 : rect.bottom + 5,
					left: rect.left,
					width: rect.width,
					above
				});
			}, [preferAbove]);
			(0, react.useLayoutEffect)(() => {
				if (!open) return;
				place();
				const onScroll = () => {
					place();
				};
				window.addEventListener("scroll", onScroll, true);
				window.addEventListener("resize", onScroll);
				return () => {
					window.removeEventListener("scroll", onScroll, true);
					window.removeEventListener("resize", onScroll);
				};
			}, [open, place]);
			(0, react.useEffect)(() => {
				if (open) list.current?.focus({ preventScroll: true });
			}, [open]);
			(0, react.useEffect)(() => {
				if (!open) return;
				const onPointer = (event) => {
					const target = event.target;
					if (root.current?.contains(target) === true) return;
					if (list.current?.contains(target) === true) return;
					setOpen(false);
				};
				const onKey = (event) => {
					if (event.key === "Escape") {
						event.stopPropagation();
						setOpen(false);
						trigger.current?.focus({ preventScroll: true });
					}
				};
				document.addEventListener("pointerdown", onPointer);
				document.addEventListener("keydown", onKey);
				return () => {
					document.removeEventListener("pointerdown", onPointer);
					document.removeEventListener("keydown", onKey);
				};
			}, [open]);
			const openList = () => {
				setActive(Math.max(0, options.findIndex((option) => option.value === value)));
				setOpen(true);
			};
			const choose = (index) => {
				const option = options[index];
				if (option === void 0) return;
				onChange(option.value);
				setOpen(false);
				trigger.current?.focus({ preventScroll: true });
			};
			const onTriggerKey = (event) => {
				if (disabled) return;
				if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					openList();
				}
			};
			const onListKey = (event) => {
				if (event.key === "ArrowDown") {
					event.preventDefault();
					setActive((index) => Math.min(options.length - 1, index + 1));
				} else if (event.key === "ArrowUp") {
					event.preventDefault();
					setActive((index) => Math.max(0, index - 1));
				} else if (event.key === "Home") {
					event.preventDefault();
					setActive(0);
				} else if (event.key === "End") {
					event.preventDefault();
					setActive(options.length - 1);
				} else if (event.key === "Enter" || event.key === " ") {
					event.preventDefault();
					choose(active);
				} else if (event.key === "Escape") {
					event.preventDefault();
					setOpen(false);
					trigger.current?.focus({ preventScroll: true });
				} else if (event.key === "Tab") setOpen(false);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: `dshgb-select${className === void 0 ? "" : ` ${className}`}`,
				ref: root,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					ref: trigger,
					className: "dshgb-select-trigger",
					"aria-label": label,
					"aria-haspopup": "listbox",
					"aria-expanded": open,
					"aria-controls": open ? listId : void 0,
					disabled,
					onClick: () => {
						if (disabled) return;
						if (open) setOpen(false);
						else openList();
					},
					onKeyDown: onTriggerKey,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-select-value",
						children: current?.label ?? ""
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
						className: "dshgb-select-chevron",
						viewBox: "0 0 16 16",
						width: "12",
						height: "12",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							d: "m4 6.5 4 4 4-4",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.6",
							strokeLinecap: "round",
							strokeLinejoin: "round"
						})
					})]
				}), open && (0, react_dom.createPortal)(/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-scope dshgb-select-list",
					role: "listbox",
					id: listId,
					"aria-label": label,
					tabIndex: -1,
					ref: list,
					style: {
						top: placement.above ? void 0 : placement.top,
						bottom: placement.above ? window.innerHeight - placement.top : void 0,
						left: placement.left,
						width: Math.max(placement.width, 150)
					},
					onKeyDown: onListKey,
					children: options.map((option, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						role: "option",
						"aria-selected": option.value === value,
						className: "dshgb-select-option",
						"data-active": index === active ? "true" : void 0,
						"data-selected": option.value === value ? "true" : void 0,
						onPointerEnter: () => {
							setActive(index);
						},
						onClick: () => {
							choose(index);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: option.label }), option.value === value && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							className: "dshgb-select-tick",
							viewBox: "0 0 12 12",
							width: "11",
							height: "11",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: "M2 6.2 4.8 9 10 3.4",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.8",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						})]
					}, option.value))
				}), document.body)]
			});
		}
		// src/client/ui/DictionarySection.tsx
		/** Categories a dictionary entry can report as: the same 13 the detector uses. */
		const ENTRY_CATEGORIES = ["dictionary", ...CATEGORY_ORDER.filter((category) => category !== "dictionary")];
		const EMPTY_DRAFT = {
			value: "",
			category: "dictionary",
			replacement: "",
			replacementText: "",
			note: ""
		};
		function draftOf(entry) {
			return {
				value: entry.value,
				category: entry.category,
				replacement: entry.replacement ?? "",
				replacementText: entry.replacementText ?? "",
				note: entry.note ?? ""
			};
		}
		/** The label a dictionary placeholder shows, with or without a note. */
		function placeholderLabel(note) {
			return note !== "" ? `【自定义：${note}】` : "【自定义】";
		}
		/**
		* What this entry will actually show when it hits. It mirrors the detector's
		* rules: an empty custom text falls back to the global style, because that is
		* what the replacement engine does.
		*/
		function replacementEffect(t, entry) {
			if (entry.replacement === void 0) return t("dictionary.effect.inherit");
			if (entry.replacement === "placeholder") return `${t("dictionary.replacement.placeholder")} → ${placeholderLabel(entry.note ?? "")}`;
			if (entry.replacement === "mask") return t("dictionary.replacement.mask");
			const text = entry.replacementText ?? "";
			if (text === "") return t("dictionary.effect.customMissing");
			return `${t("dictionary.replacement.custom")} → ${text}`;
		}
		/**
		* One form for both adding a term and editing an existing one. Every field
		* that the saved entry actually stores is visible and labelled, including the
		* per-entry replacement that used to live only in the list rows.
		*/
		function EntryForm({ t, mode, initial, entries, originalValue, onSubmit, onCancel }) {
			const [draft, setDraft] = (0, react.useState)(initial);
			const [error, setError] = (0, react.useState)(null);
			const uid = (0, react.useId)();
			const ids = {
				title: `${uid}-title`,
				value: `${uid}-value`,
				valueHint: `${uid}-value-hint`,
				valueError: `${uid}-value-error`,
				replacementText: `${uid}-replacement-text`,
				replacementTextHint: `${uid}-replacement-text-hint`,
				replacementTextError: `${uid}-replacement-text-error`,
				note: `${uid}-note`,
				noteHint: `${uid}-note-hint`
			};
			const valueError = error !== null && error.field === "value" ? error : null;
			const replacementTextError = error !== null && error.field === "replacementText" ? error : null;
			const formError = error !== null && error.field === "form" ? error.message : null;
			const update = (patch) => {
				setDraft((current) => ({
					...current,
					...patch
				}));
				setError(null);
			};
			const submit = (event) => {
				event.preventDefault();
				const value = draft.value.trim();
				let nextError = null;
				if (value === "") nextError = {
					field: "value",
					message: t("dictionary.error.valueEmpty")
				};
				else if (value.length > 200) nextError = {
					field: "value",
					message: t("dictionary.error.valueLong").replace("{max}", String(200))
				};
				else if (entries.some((entry) => entry.value !== originalValue && entry.value.toLowerCase() === value.toLowerCase())) nextError = {
					field: "value",
					message: t("dictionary.error.duplicate")
				};
				else if (draft.replacement === "custom" && draft.replacementText.trim() === "") nextError = {
					field: "replacementText",
					message: t("dictionary.error.customRequired")
				};
				if (nextError !== null) {
					setError(nextError);
					return;
				}
				if (!onSubmit({
					...draft,
					value
				})) setError({
					field: "form",
					message: t("dictionary.error.saveFailed")
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: "dshgb-dict-form",
				"aria-labelledby": ids.title,
				onSubmit: submit,
				noValidate: true,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						id: ids.title,
						className: "dshgb-dict-form-title",
						children: mode === "add" ? t("dictionary.addNew") : t("dictionary.editTitle")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-dict-form-grid",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-dict-field dshgb-dict-field-wide",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "dshgb-dict-label",
										htmlFor: ids.value,
										children: t("dictionary.valueLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										id: ids.value,
										type: "text",
										className: "dshgb-dictionary-input",
										value: draft.value,
										maxLength: 200,
										placeholder: t("dictionary.valuePlaceholder"),
										autoFocus: true,
										"aria-invalid": valueError !== null ? true : void 0,
										"aria-describedby": valueError !== null ? ids.valueError : ids.valueHint,
										onChange: (event) => update({ value: event.target.value })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										id: ids.valueHint,
										className: "dshgb-dict-field-hint",
										children: t("dictionary.valueHint").replace("{max}", String(200))
									}),
									valueError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										id: ids.valueError,
										className: "dshgb-dict-field-error",
										role: "alert",
										children: valueError.message
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-dict-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-dict-label",
										children: t("dictionary.categoryLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Select$1, {
										label: t("dictionary.categoryLabel"),
										preferAbove: true,
										value: draft.category,
										options: ENTRY_CATEGORIES.map((category) => ({
											value: category,
											label: t(`category.${category}`)
										})),
										onChange: (category) => update({ category })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-dict-field-hint",
										children: t("dictionary.categoryHint")
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-dict-field",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-dict-label",
										children: t("dictionary.replacementLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Select$1, {
										label: t("dictionary.replacementLabel"),
										preferAbove: true,
										value: draft.replacement,
										options: [
											{
												value: "",
												label: t("dictionary.replacement.inherit")
											},
											{
												value: "placeholder",
												label: t("dictionary.replacement.placeholder")
											},
											{
												value: "mask",
												label: t("dictionary.replacement.mask")
											},
											{
												value: "custom",
												label: t("dictionary.replacement.custom")
											}
										],
										onChange: (replacement) => update({ replacement })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-dict-field-hint",
										children: t("dictionary.replacementHint")
									})
								]
							}),
							draft.replacement === "custom" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-dict-field dshgb-dict-field-wide",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "dshgb-dict-label",
										htmlFor: ids.replacementText,
										children: t("dictionary.replacementTextLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										id: ids.replacementText,
										type: "text",
										className: "dshgb-dictionary-input",
										value: draft.replacementText,
										maxLength: 200,
										placeholder: t("dictionary.replacementTextPlaceholder"),
										"aria-invalid": replacementTextError !== null ? true : void 0,
										"aria-describedby": replacementTextError !== null ? ids.replacementTextError : ids.replacementTextHint,
										onChange: (event) => update({ replacementText: event.target.value })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										id: ids.replacementTextHint,
										className: "dshgb-dict-field-hint",
										children: t("dictionary.replacementTextHint")
									}),
									replacementTextError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										id: ids.replacementTextError,
										className: "dshgb-dict-field-error",
										role: "alert",
										children: replacementTextError.message
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-dict-field dshgb-dict-field-wide",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										className: "dshgb-dict-label",
										htmlFor: ids.note,
										children: t("dictionary.noteLabel")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										id: ids.note,
										type: "text",
										className: "dshgb-dictionary-input",
										value: draft.note,
										maxLength: 40,
										placeholder: t("dictionary.notePlaceholder"),
										"aria-describedby": ids.noteHint,
										onChange: (event) => update({ note: event.target.value })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										id: ids.noteHint,
										className: "dshgb-dict-field-hint",
										children: t("dictionary.noteHint")
									})
								]
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-dict-form-foot",
						children: [formError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshgb-dict-field-error",
							role: "alert",
							children: formError
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-dict-form-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-settings-btn",
								onClick: onCancel,
								children: t("dictionary.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "dshgb-settings-btn dshgb-dict-primary",
								children: mode === "add" ? t("dictionary.add") : t("dictionary.save")
							})]
						})]
					})
				]
			});
		}
		/**
		* The custom dictionary manager: a summary list with per-entry editing, one
		* shared add/edit form, plus JSON import and export. Import and clear both ask
		* for confirmation first, because each replaces or removes the whole list.
		*/
		function DictionarySection({ t, store }) {
			const [entries, setEntries] = (0, react.useState)(() => store.get());
			const [editing, setEditing] = (0, react.useState)(null);
			const [showAdd, setShowAdd] = (0, react.useState)(false);
			const [importPreview, setImportPreview] = (0, react.useState)(null);
			const [notice, setNotice] = (0, react.useState)(null);
			const [ioError, setIoError] = (0, react.useState)(null);
			const [clearArmed, setClearArmed] = (0, react.useState)(false);
			const fileInput = (0, react.useRef)(null);
			(0, react.useEffect)(() => store.subscribe((list) => setEntries(list)), [store]);
			(0, react.useEffect)(() => {
				setClearArmed(false);
				setImportPreview(null);
			}, [entries]);
			const resetTransient = () => {
				setClearArmed(false);
				setImportPreview(null);
				setIoError(null);
				setNotice(null);
			};
			const openAdd = () => {
				resetTransient();
				setEditing(null);
				setShowAdd(true);
			};
			const startEdit = (value) => {
				resetTransient();
				setShowAdd(false);
				setEditing(value);
			};
			const saveNew = (draft) => {
				const ok = store.add({
					value: draft.value.trim(),
					category: draft.category,
					...draft.note !== "" ? { note: draft.note } : {},
					...draft.replacement !== "" ? { replacement: draft.replacement } : {},
					...draft.replacement === "custom" ? { replacementText: draft.replacementText } : {}
				});
				if (ok) setShowAdd(false);
				return ok;
			};
			const saveEdit = (originalValue, draft) => {
				const patch = {
					value: draft.value.trim(),
					category: draft.category,
					note: draft.note === "" ? void 0 : draft.note,
					replacement: draft.replacement === "" ? void 0 : draft.replacement,
					replacementText: draft.replacement === "custom" ? draft.replacementText : void 0
				};
				const ok = store.update(originalValue, patch);
				if (ok) setEditing(null);
				return ok;
			};
			const remove = (value) => {
				setNotice(null);
				setIoError(null);
				store.remove(value);
			};
			const stageImport = async (file) => {
				setNotice(null);
				setIoError(null);
				try {
					const parsed = JSON.parse(await file.text());
					if (!Array.isArray(parsed)) {
						setImportPreview(null);
						setIoError(t("dictionary.error.importInvalid"));
						return;
					}
					const incoming = sanitizeDictionary(parsed);
					if (incoming.length === 0) {
						setImportPreview(null);
						setIoError(t("dictionary.error.importEmpty"));
						return;
					}
					setImportPreview({
						entries: incoming,
						skipped: Math.max(0, parsed.length - incoming.length)
					});
				} catch {
					setImportPreview(null);
					setIoError(t("dictionary.error.importInvalid"));
				}
			};
			const confirmImport = () => {
				if (importPreview === null) return;
				const skipped = importPreview.skipped;
				const count = store.import(importPreview.entries);
				if (count === 0) {
					setImportPreview(null);
					setIoError(t("dictionary.error.importEmpty"));
					return;
				}
				const done = t("dictionary.import.done").replace("{count}", String(count));
				setNotice(skipped > 0 ? `${done} ${t("dictionary.import.skippedDone").replace("{count}", String(skipped))}` : done);
				setImportPreview(null);
				setIoError(null);
				setClearArmed(false);
				setEditing(null);
				setShowAdd(false);
			};
			const clearAll = () => {
				if (!clearArmed) {
					setImportPreview(null);
					setIoError(null);
					setNotice(null);
					setClearArmed(true);
					return;
				}
				const count = entries.length;
				store.clear();
				setClearArmed(false);
				setImportPreview(null);
				setIoError(null);
				setEditing(null);
				setShowAdd(false);
				setNotice(t("dictionary.clearDone").replace("{count}", String(count)));
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-dictionary",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-dict-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshgb-dict-count",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-dict-count-num",
								children: entries.length
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshgb-dict-count-max",
								children: ["/ ", 500]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-dict-count-label",
							children: t("dictionary.countLabel")
						})]
					}),
					entries.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-dict-empty",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-dict-empty-mark",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
								viewBox: "0 0 24 24",
								width: "20",
								height: "20",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.6",
								strokeLinecap: "round",
								strokeLinejoin: "round",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 5.5h10.5A2 2 0 0 1 17.5 7.5v11H6.5A1.5 1.5 0 0 1 5 17Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 17a1.5 1.5 0 0 1 1.5-1.5h11M8.5 9h5.5" })]
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("dictionary.empty") })]
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						className: "dshgb-dictionary-list",
						"data-editing": editing !== null ? "true" : void 0,
						children: entries.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
							className: "dshgb-dict-item",
							children: editing === entry.value ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EntryForm, {
								t,
								mode: "edit",
								initial: draftOf(entry),
								entries,
								originalValue: entry.value,
								onSubmit: (draft) => saveEdit(entry.value, draft),
								onCancel: () => setEditing(null)
							}) : (() => {
								const effect = replacementEffect(t, entry);
								const customMissing = entry.replacement === "custom" && (entry.replacementText ?? "") === "";
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-dict-row",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-dict-main",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dshgb-dict-line",
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-dictionary-value",
													children: entry.value
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-dict-badge",
													children: t(`category.${entry.category}`)
												}),
												entry.note !== void 0 && entry.note !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
													className: "dshgb-dict-note",
													title: entry.note,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-dict-meta-tag",
														children: t("dictionary.noteLabel")
													}), entry.note]
												})
											]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dshgb-dict-effect",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-dict-meta-tag",
												children: t("dictionary.effectLabel")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-dict-effect-value",
												"data-warn": customMissing ? "true" : void 0,
												title: effect,
												children: effect
											})]
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-dict-actions",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-dict-action",
											onClick: () => startEdit(entry.value),
											children: t("dictionary.edit")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-dict-action",
											"aria-label": `${t("dictionary.remove")} ${entry.value}`,
											onClick: () => remove(entry.value),
											children: t("dictionary.removeShort")
										})]
									})]
								});
							})()
						}, entry.value))
					}),
					showAdd ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EntryForm, {
						t,
						mode: "add",
						initial: EMPTY_DRAFT,
						entries,
						onSubmit: saveNew,
						onCancel: () => setShowAdd(false)
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "dshgb-dict-addtoggle",
						onClick: openAdd,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-dict-plus",
							"aria-hidden": "true",
							children: "＋"
						}), t("dictionary.addNew")]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-dictionary-io",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-settings-btn",
								onClick: () => {
									const blob = new Blob([JSON.stringify(entries, null, 2)], { type: "application/json" });
									const url = URL.createObjectURL(blob);
									const link = document.createElement("a");
									link.href = url;
									link.download = "dsh-glassbox-dictionary.json";
									link.click();
									URL.revokeObjectURL(url);
								},
								children: t("dictionary.export")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-settings-btn",
								onClick: () => fileInput.current?.click(),
								children: t("dictionary.import")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								ref: fileInput,
								type: "file",
								accept: "application/json,.json",
								hidden: true,
								onChange: (event) => {
									const input = event.currentTarget;
									const file = input.files?.[0];
									if (file !== void 0) stageImport(file);
									input.value = "";
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-settings-btn dshgb-dict-clearbtn",
								onClick: clearAll,
								disabled: entries.length === 0,
								children: clearArmed ? t("dictionary.clearConfirm").replace("{count}", String(entries.length)) : t("dictionary.clear")
							})
						]
					}),
					importPreview !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
						className: "dshgb-dict-confirm",
						role: "group",
						"aria-label": t("dictionary.import.confirmTitle"),
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
								className: "dshgb-dict-confirm-title",
								children: t("dictionary.import.confirmTitle")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-dict-confirm-text",
								children: t("dictionary.import.confirmBody").replace("{count}", String(importPreview.entries.length)).replace("{current}", String(entries.length))
							}),
							importPreview.skipped > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-dict-confirm-note",
								children: t("dictionary.import.skipped").replace("{count}", String(importPreview.skipped))
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-dict-confirm-actions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshgb-settings-btn dshgb-dict-primary",
									onClick: confirmImport,
									children: t("dictionary.import.confirmAction")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshgb-settings-btn",
									onClick: () => setImportPreview(null),
									children: t("dictionary.cancel")
								})]
							})
						]
					}),
					ioError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-dictionary-error",
						role: "alert",
						children: ioError
					}),
					notice !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-dictionary-notice",
						role: "status",
						children: notice
					})
				]
			});
		}
		// src/client/store/feedback.ts
		/**
		* Feedback: the same flow as DSHQ's page, in the glassbox design language.
		*
		* A report becomes a GitHub issue in this repository. The form composes the
		* body (description + an optional diagnostics block), the preview is editable,
		* and submitting opens the prefilled `issues/new` URL in a new tab — nothing is
		* sent anywhere by the plugin itself.
		*
		* Categories map one-to-one onto the repository's issue templates
		* (`.github/ISSUE_TEMPLATE/{bug,feature,question}.yml`), whose `details` field
		* is what GitHub prefills from the URL.
		*/
		const FEEDBACK_REPO = "anwesc/dsh-glassgate";
		const ISSUE_NEW_URL = `https://github.com/${FEEDBACK_REPO}/issues/new`;
		const FEEDBACK_CATEGORIES = [
			{
				key: "bug",
				label: "Bug 报告",
				hint: "检测不准、替换出错、界面异常",
				placeholder: "发生了什么？期望是什么？可以附上复现步骤…"
			},
			{
				key: "feature",
				label: "功能建议",
				hint: "新的能力或改进想法",
				placeholder: "想解决什么问题？你期待它怎么工作？"
			},
			{
				key: "question",
				label: "问题咨询",
				hint: "使用方式、配置疑问",
				placeholder: "你想了解什么？已经试过哪些做法？"
			}
		];
		function formatDiagnostics(d) {
			return [
				"### 诊断信息",
				"",
				`- dsh-glassgate：${d.version}`,
				`- DSH：${d.dshVersion}`,
				`- 系统：${d.system}`,
				`- Profile：${d.profile}`,
				`- 当前页：${d.page}`,
				`- 最近错误：${d.lastError}`
			].join("\n");
		}
		/** The final Markdown body: description, then the optional diagnostics. */
		function composeIssueBody(description, diagnostics) {
			const text = description.trim();
			if (diagnostics === null) return text;
			const block = formatDiagnostics(diagnostics);
			return text === "" ? block : `${text}\n\n---\n\n${block}`;
		}
		/**
		* Builds the prefilled `issues/new` URL.
		*
		* The repository uses YAML issue forms, and GitHub ignores a generic `body=`
		* parameter for those: the prefill has to target the form field's `id`, which
		* every template here names `details`. The template file is the category name.
		*/
		function buildIssueUrl(category, title, body) {
			const params = new URLSearchParams();
			params.set("template", `${category}.yml`);
			if (title.trim() !== "") params.set("title", title.trim());
			if (body.trim() !== "") params.set("details", body.trim());
			return `${ISSUE_NEW_URL}?${params.toString()}`;
		}
		/** Shortens a diagnostic value to one line. */
		function truncate(value, max) {
			const text = value.replace(/\s+/g, " ").trim();
			return text.length > max ? `${text.slice(0, max - 1)}…` : text;
		}
		// src/client/ui/FeedbackTab.tsx
		/**
		* The feedback tab: compose a GitHub issue in the glassbox design language.
		*
		* The flow is DSHQ's, reproduced: pick a category, write a title and a
		* description, optionally attach a diagnostics block, review (and edit) the
		* exact Markdown that will be filed, then either copy it or open the prefilled
		* `issues/new` URL in a new tab. The plugin sends nothing itself.
		*/
		const TITLE_MAX = 120;
		const DESC_MAX = 6e3;
		/** GitHub rejects very long query strings; past this the copy route is offered. */
		const URL_MAX = 7500;
		const CATEGORY_ICON = {
			bug: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 20 20",
				width: "17",
				height: "17",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "5.4",
					y: "6.2",
					width: "9.2",
					height: "8.4",
					rx: "4.2"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7.6 3.6 8.6 5.4M12.4 3.6l-1 1.8M3.4 9.6h2M14.6 9.6h2M3.8 14.4l1.7-1M16.2 14.4l-1.7-1M8 9.4v1.6M12 9.4v1.6" })]
			}),
			feature: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 20 20",
				width: "17",
				height: "17",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10 2.6a5 5 0 0 0-2.9 9.1c.4.3.6.8.6 1.3v.6h4.6v-.6c0-.5.2-1 .6-1.3A5 5 0 0 0 10 2.6Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 16.2h4M8.6 18h2.8" })]
			}),
			question: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 20 20",
				width: "17",
				height: "17",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.7",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.2 4.6h13.6v9.2H9.4L5.2 17v-3.2H3.2Z" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8.1 8.1a1.9 1.9 0 1 1 2.6 1.8c-.4.2-.6.5-.6.9v.3" }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "10.1",
						cy: "12.3",
						r: ".8",
						fill: "currentColor",
						stroke: "none"
					})
				]
			})
		};
		function FeedbackTab({ t, fromPage, lastError }) {
			const [category, setCategory] = (0, react.useState)("bug");
			const [title, setTitle] = (0, react.useState)("");
			const [description, setDescription] = (0, react.useState)("");
			const [includeDiagnostics, setIncludeDiagnostics] = (0, react.useState)(true);
			const [manualBody, setManualBody] = (0, react.useState)(null);
			const [host, setHost] = (0, react.useState)(null);
			const [status, setStatus] = (0, react.useState)(null);
			(0, react.useEffect)(() => {
				let cancelled = false;
				fetchHostInfo().then((info) => {
					if (!cancelled) setHost(info);
				});
				return () => {
					cancelled = true;
				};
			}, []);
			const selected = FEEDBACK_CATEGORIES.find((item) => item.key === category) ?? FEEDBACK_CATEGORIES[0];
			const diagnostics = (0, react.useMemo)(() => ({
				version: host?.version ?? t("feedback.unknown"),
				dshVersion: host?.dshVersion ?? t("feedback.unknown"),
				profile: host?.profile ?? "desktop",
				system: host === null ? typeof navigator === "undefined" ? "unknown" : navigator.userAgent : `${host.platform} ${host.arch} · Node ${host.node}`,
				page: fromPage,
				lastError: lastError !== void 0 && lastError !== "" ? truncate(lastError, 180) : t("feedback.none")
			}), [
				host,
				fromPage,
				lastError,
				t
			]);
			const autoBody = composeIssueBody(description, includeDiagnostics ? diagnostics : null);
			const body = manualBody ?? autoBody;
			const edited = manualBody !== null && manualBody !== autoBody;
			const url = buildIssueUrl(category, title, body);
			const tooLong = url.length > URL_MAX;
			const canSubmit = title.trim() !== "" && description.trim() !== "";
			const copy = async () => {
				const markdown = title.trim() === "" ? body : `# ${title.trim()}\n\n${body}`;
				try {
					await navigator.clipboard.writeText(markdown);
					setStatus({
						kind: "ok",
						message: t("feedback.copied")
					});
				} catch {
					setStatus({
						kind: "error",
						message: t("feedback.copyFailed")
					});
				}
			};
			const submit = () => {
				if (!canSubmit) {
					setStatus({
						kind: "error",
						message: t("feedback.needTitle")
					});
					return;
				}
				window.open(url, "_blank", "noopener,noreferrer");
				setStatus({
					kind: "ok",
					message: t("feedback.opened")
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-fb",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-card dshgb-fb-hero",
					style: { ["--i"]: 0 },
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-fb-hero-mark",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							width: "20",
							height: "20",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.7",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 4.6h16v11H10l-4.4 3.4V15.6H4Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8.6 8.4h6.8M8.6 11.4h4.4" })]
						})
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-fb-hero-copy",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshgb-page-eyebrow",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-eyebrow-dot",
									"aria-hidden": "true"
								}), t("feedback.eyebrow")]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("feedback.title") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("feedback.note") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-fb-hero-meta",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-chip",
										children: FEEDBACK_REPO
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-chip",
										children: t("feedback.chipPublic")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-chip",
										children: t("feedback.chipNoLogin")
									})
								]
							})
						]
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-fb-grid",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-fb-col",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dshgb-page-card",
								style: { ["--i"]: 1 },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-page-section-head",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("feedback.category") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dshgb-page-section-sub",
										children: t("feedback.categoryHint")
									})] })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-fb-cats",
									role: "radiogroup",
									"aria-label": t("feedback.category"),
									children: FEEDBACK_CATEGORIES.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": item.key === category,
										className: "dshgb-fb-cat",
										"data-on": item.key === category ? "true" : "false",
										"data-kind": item.key,
										onClick: () => {
											setCategory(item.key);
										},
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshgb-fb-cat-top",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-fb-cat-icon",
													"aria-hidden": "true",
													children: CATEGORY_ICON[item.key]
												}), item.key === category && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-fb-cat-tick",
													"aria-hidden": "true",
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
														viewBox: "0 0 12 12",
														width: "10",
														height: "10",
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
															d: "M2 6.2 4.8 9 10 3.4",
															fill: "none",
															stroke: "currentColor",
															strokeWidth: "2",
															strokeLinecap: "round",
															strokeLinejoin: "round"
														})
													})
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-fb-cat-label",
												children: t(`feedback.cat.${item.key}`)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-fb-cat-hint",
												children: t(`feedback.cat.${item.key}.hint`)
											})
										]
									}, item.key))
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dshgb-page-card",
								style: { ["--i"]: 2 },
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										className: "dshgb-page-section-head",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("feedback.content") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshgb-page-section-sub",
											children: t("feedback.contentHint")
										})] })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "dshgb-fb-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshgb-fb-fieldhead",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("feedback.fieldTitle") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshgb-fb-count",
												children: [
													title.length,
													" / ",
													TITLE_MAX
												]
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											className: "dshgb-fb-input",
											value: title,
											maxLength: TITLE_MAX,
											placeholder: t(`feedback.cat.${category}.titlePlaceholder`),
											onChange: (event) => {
												setTitle(event.target.value);
											}
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "dshgb-fb-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshgb-fb-fieldhead",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("feedback.fieldDesc") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshgb-fb-count",
												children: [
													description.length,
													" / ",
													DESC_MAX
												]
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
											className: "dshgb-fb-textarea",
											value: description,
											maxLength: DESC_MAX,
											placeholder: selected.placeholder,
											onChange: (event) => {
												setDescription(event.target.value);
											}
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dshgb-fb-hint",
										children: t("feedback.markdownHint")
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dshgb-page-card",
								style: { ["--i"]: 3 },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-page-section-head",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("feedback.diagnostics") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dshgb-page-section-sub",
										children: t("feedback.diagnosticsHint")
									})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "dshgb-fb-switch",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												type: "checkbox",
												className: "dshgb-set-input",
												"aria-label": t("feedback.include"),
												checked: includeDiagnostics,
												onChange: (event) => {
													setIncludeDiagnostics(event.target.checked);
												}
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-set-switch",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dshgb-set-switch-knob" })
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-fb-switchlabel",
												children: t("feedback.include")
											})
										]
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-fb-diag",
									"data-dim": includeDiagnostics ? void 0 : "true",
									children: [
										[t("feedback.diag.version"), diagnostics.version],
										[t("feedback.diag.dsh"), diagnostics.dshVersion],
										[t("feedback.diag.system"), diagnostics.system],
										[t("feedback.diag.profile"), diagnostics.profile],
										[t("feedback.diag.page"), diagnostics.page],
										[t("feedback.diag.error"), diagnostics.lastError]
									].map(([label, value]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-fb-diagrow",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-fb-diaglabel",
											children: label
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-fb-diagvalue",
											title: value,
											children: value
										})]
									}, label))
								})]
							})
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("aside", {
						className: "dshgb-fb-side",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: "dshgb-page-card dshgb-fb-preview",
							style: { ["--i"]: 4 },
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-fb-preview-head",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
											viewBox: "0 0 16 16",
											width: "14",
											height: "14",
											"aria-hidden": "true",
											fill: "currentColor",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 .8a7.2 7.2 0 0 0-2.28 14.03c.36.07.49-.16.49-.35v-1.23c-2 .43-2.42-.96-2.42-.96-.33-.83-.8-1.05-.8-1.05-.66-.45.05-.44.05-.44.72.05 1.1.74 1.1.74.65 1.11 1.7.79 2.11.6.07-.47.25-.79.46-.97-1.6-.18-3.28-.8-3.28-3.56 0-.79.28-1.43.74-1.94-.08-.18-.32-.91.07-1.9 0 0 .6-.19 1.97.73a6.8 6.8 0 0 1 3.58 0c1.36-.92 1.96-.73 1.96-.73.4.99.15 1.72.08 1.9.46.51.73 1.15.73 1.94 0 2.77-1.68 3.38-3.29 3.55.26.23.49.66.49 1.34v1.99c0 .2.13.42.5.35A7.2 7.2 0 0 0 8 .8Z" })
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("feedback.preview") }),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-fb-badge",
											children: t("feedback.chipPublic")
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-fb-preview-body",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-fb-preview-label",
											children: t("feedback.fieldTitle")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											className: "dshgb-fb-preview-title",
											children: title.trim() === "" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-fb-placeholder",
												children: t("feedback.noTitle")
											}) : title.trim()
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dshgb-fb-preview-subhead",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-fb-preview-label",
												children: t("feedback.bodyEditable")
											}), manualBody !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "dshgb-page-link",
												onClick: () => {
													setManualBody(null);
												},
												children: t("feedback.resetBody")
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
											className: "dshgb-fb-preview-text",
											value: body,
											spellCheck: false,
											onChange: (event) => {
												setManualBody(event.target.value);
											}
										}),
										edited && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshgb-fb-hint",
											children: t("feedback.edited")
										}),
										tooLong && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshgb-fb-warn",
											children: t("feedback.tooLong")
										})
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-fb-actions",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-fb-submit",
											disabled: !canSubmit,
											onClick: submit,
											children: t("feedback.submit")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-fb-copy",
											onClick: () => {
												copy();
											},
											children: t("feedback.copy")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshgb-fb-footnote",
											children: t("feedback.footnote").replace("{repo}", FEEDBACK_REPO)
										}),
										status !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshgb-fb-status",
											"data-kind": status.kind,
											role: "status",
											"aria-live": "polite",
											children: status.message
										})
									]
								})
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: "dshgb-page-card dshgb-fb-safety",
							style: { ["--i"]: 5 },
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-fb-safety-mark",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
									viewBox: "0 0 20 20",
									width: "15",
									height: "15",
									fill: "none",
									stroke: "currentColor",
									strokeWidth: "1.7",
									strokeLinecap: "round",
									strokeLinejoin: "round",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M10 2.6 16 5v4.6c0 4-2.5 6.7-6 7.8-3.5-1.1-6-3.8-6-7.8V5Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m7.4 10 1.9 1.9 3.4-3.6" })]
								})
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "dshgb-fb-safety-title",
								children: t("feedback.safetyTitle")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("feedback.safetyBody") })] })]
						})]
					})]
				})]
			});
		}
		// src/client/ui/logo.ts
		/**
		* The DSHG product mark, inlined as a data URI.
		*
		* The client bundle is one module the shell loads through its module table;
		* there is no static-asset route behind `dsh-app://`, so an `<img src="./logo.png">`
		* would not resolve. The artwork is the package icon (violet G ring with the
		* whale in its opening), keyed out of its white background and cropped to the
		* artwork bounds so the ring fills its 16px rail slot like DSHQ and DSHC.
		*/
		const DSHG_LOGO_DATA_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAF4AAABeCAYAAACq0qNuAAA2KUlEQVR4nMV9B5wcxZnvV9Xdk2fzrlY5B1YCjMHkDAJJJIHQCoSMbMDGCdtn+73z2ced7xmf72zOPmwDxgaMQICSjUWQCBYyCCEQIimsEopopdXGmZ083V31fl9VdU/P7uzuSPa713drVrPd1VVfffWF/xeGgLo4586vQAjp95nzed/PSl3O84ONjVepsbyPcg6Ecx4khAQBwM85V3/NiJ8jRwAy3fhbGoLBENTWAtTU4K1B512cc24TQvCBBA7ZZ/wS75drHHqe/WlUDn2c58hQxPH+re/LSt03GNEHnjCIizFB2Ij6ofv2dQRibfqVuaR2RTYLZ8a7mC/RA5BOcshnAcw8PoOPcKAEgBoEfH4Av59DuIpAZQ1h4Up6TPexdV3He568/rZhSYAgJ4TkAKCHEGCFeQ5OqHLWN9TavfcU3zkIUct5WTmELzwHXmJXEEJCra0dkSN79FuTcbLwyD4W7jxik3SKhDijQUqJnxAKlAJQ5CzCxewJVVwmfggwBsAZB5txYJwDZ/gryWgaT1TXEzZiHLVqR8D7He29P1pwZ20P50GLENLhbELf6XpPQKn/DkarwQivD0XcwTag1N+8zw0mShjjlBDSkMslK99/07qz7SCfe3A3hFMxK6JpGv4QTacQjiBxJYsQwoECJTgscrojeJDYgK8iRHESERMRm8NBYwwitkUivV0cuo8zsG3WSGjw/K6jWXtSk3U0nej+MufjOjjnaQAS907d+cX738FESinmK0m7UkQb9IEhBi2DwykANLy59mijmQ0+vut9c1jPcRrVKQ3rPkIMH3I1UpkDLsHmuEgcgIvJItfLgTjY8mP8FbhgWAJE7IZ4QH4m/qYmwBjuHACnYJkMsjkAy+Q2gNUxcQZNTT1df/miq7UHAaKdANCNp6DUCSi1znK5vqSML1c5eHd1oB3uK8O5XHLDqkcPNjIWeXzvR3Yjs7QGn49Sv58IEWJzpf6c8cRzuHoxomfScg5IFfGJQ1x5V+G9QtyoVeJ8xJ+cZ/Ft+CoKVh4gk2HcslmmYSTv+uwFvvcvv167FyBy9L77IH7vvYUNKEWjocROKRqdEOHLkWteoguCPwEUFkPdxtdaRxz/1Hi85V3eCFxvCIQoNQxFGNC8toYgnqCVInxhTt53cklLsVn4jCS6lDiO3HfudIS3egZPE6dSLYhNwO3GzwjkMgC5LMvVjWBt58zUX790VvXPOOefUErsMgRCSVqVoldJq2awwQa6+nMBJ4xBCCA1/vXV+d+89xdzkp3XG0NhjVIdlZ9HJEshUjwWvktMXnyiPlcb4t7j/MN5v/OMK6AVh+OGKAXsvgTvRTHFpY5AwcS4MDcJUMikOWRyVmbsFLa3ujbzhcXfGnfs2WehY+HCwbm/XNoNaE4OppEHux9vWboU6G23wegPNsZu3PRy7qvdbdr4UNDQfQEAZgMwKYjVkVDjqXHwD3Jlkuh9ZyH1pfOLIqgrSQriz7thKNqd5TobJFwCNZjNURfgCUDWxzlyTilaRBRSCcYYmMdnNQeOzJwbugvAaDlR7h+U8KWuchRIX1nOGNcIMU9Ztzrxu7fX2tN8YFQGoujJOCKWkn4cKzhViQ0klBDuUugMuD6HgI5oUpyv2N8VO5yzIkZnTClnJXbwTmEUSbmm7pGKmjPcAAKmSSCVsu1xU1nL+VfD7edc2LCfEJ6UZlNpIg/FuK452VdhljNQ8T1i3tqube1NG9eQpUf20VMiEb+uaShDUYkJP7LgseAlJIpHGQKArXiBKoIgs6L8FadBmIgOfZ3nCBAUW+KjggJVSldZ55KbnXc4Gy/J6+hej9morCgcxkLi6wDRSk07sBOmtx40V4HZ8xTn1X9obITWtrbiJZVr/fUTNQO5ws5npcSNpAlEH7lvz/iutsiTthloilZomjzyHAiyjbhJURvURirR4loiilPlxKTJgmLCtgnYNoBtSd3AGLeAMZMDsaX/hBdaTUQDTgxCiY7TpBqAhj86vl7IcORs3D9HqboUEBaSUuTC8XJPlNxpG+U/BcimCDftXPe8LwZevXR29Y/OJ3zf2xy3fmhiey+X44eCA5zPSihRyjkZ8c76jq+1Hgw3B/2BcRVVlDJbCABBWkfeSqBEbgB6nI4cEQJDKlJlXQCYJkICHCybZwBYrLoOWN1ICrXDqB0MsaO6oe2hFNo1ypKEENviJMxNMsy0ycRcBsZ2HWd621ELuo8SaqagUqc0qGmEGH6kpWIIeQjFNNAblv6Aw1WK6HjyxAIovoT7g5xoplG76rHM9czmdRtZ9T2/nsI/uWcPYeVYfC7dypXnpURNJAI0keBjNr7a/YO/rMzeGAr5a3x+jQjrA2W5eETJS8eJUgqVIKGdg88ZJ5QKzs6lGbcslolUsfi4aXq2dhh/48j+2P033hmJh0JB4DyIQyHwZQrJJJjVURSgEUIMzjkyFCGkG15clohWVld9vbudz9q7g4U6j9lhwrSo4afE8MnpWZwBIZqYpNAZqBckDwNqUQebkx4zcIri0wJIJs30vDv8r1xxbfWXCYEuL4nKFjUOccvHaIAwxkdvfLXz315bad0QifgrdZ0LolPpenp8AyVghF5zRA6KX8aF42RTyKZRldnt408hqTGT6cujJ5oPjptS26ugyDiSqDC1Ynu+9JKU8pRUq0QsiPPe8Hsb7ObDn/DPb30vX5Hu1er8Pk03AijTlDWkBkC8Ryhd4fzKMSWspAbFeZsEuruzhxpGHrzgp787/6jScydO+KGuwlESBG58e13n/3r12fztkUigRtOVSYdnVig3aXEURI2ajJwcFyIF7eUULtFqP+WzpC2bjN+x8FsN7ZwH00hsKg0gl7yu2T/EHEtBu+pvKN8F+rljR0fDsX3GQ5vX58d1H6cNgZCmoUNn20oEoS4RChjfWlDOajM56o3eHm6Dltn2uct653zha01tjgo7KVEzkGXjPiAJF9myofNrLy3J/0M4HGjQfCAmipzumImS8LQEb3JONQr5HPB8nqUmNME+Tnu+eOtXxrYRQtoJkYpq6MujGfsQ3aVQSQK4BMTzVx9rTw3fvDH/2LoXcsPNjNYQiVI0qMBGkxLFpTJ9HM5HulONQLzbtiOVZsv0z2UWLf7ahB1eXOekZfzAZqW009c/d3DGW68YK4NGaKIRRCCLASUoXos8/yLCMHU8cUNSSWCRCuvg2VfSleddWfUY53w/pQ7BT+gQDnwNSPiCD6EgHMo5F6Dd7m2+J3Z8yKeGgrpfNxhYqEG4tAJQtgvQnxBIdFv2hGl2y02L/YvGT61qoZTinSd09bNqBruW38xpLBZr+niz/0md+Cf4QkDwaFIhX3B+pWSvkLWCS2yLQCZtZZrOpHsvnE0WN4ysOkAIT4BYe3lwaqmr5LNlw9mcUUraGBvRcckccuvrL3X/ZPVTubNIRh8RjhJqW9LtRaaxGAZhbPuCq0jLwq9EFgGElRd74nMfEI/ve9XVcdrZSSaveCT/VG+nv6mqWqOC6MJG93iNLsdKvBwNBJSHuRxwy7Q6L7qGvnrxNRX3AcBer1g5WaL/PZ6VhKP2tGlsd0tL9Zf3tewdtW93eEm8y2iKVhMNTd9shnAzb6Vv/Lxv18wbqu9YuRJampvRqiqAqaXMyYFMzLIgAyXXazas6XrgL6vseZXVfkRdhMmotEmfgRTROXBNI5BNC59n/9XN5OEzLqxcUV9PjnV2AStHWf5PXnIDpAd+ZP/xpmd/bz+1byeZBqBrumF9uuBLwRcvuqrq13Pnwr4//xmtrIFF2VC4fb8nS8n15cs5bQgfOnXDamN1IBgcoxsisCPGcOGnPtocTUVNo5BOExt4rmXG2dnPX/f5UfsIgbS0ak6M6H+LKCp3XC+jScwpOfX1l3I/7+nkDf5g8q5r5o87RCmatnRIiKyUl98XHun3gPdScMCkJfe3rfx0jzEjXEkpxwCzGkX+jzQNHUOSY5hJo5DNArPt/I5zLrUWXT6vwUX1yEkQ8EQJX879pcKUBdHjKt4a5Zh1lG9xlbYSS4JkpS6185Vvv9p1z8GddGJltU4Zs4WdKwZzHAaFbUuUlXOiUzDzlFtW9sCk03pvv3zeOEX0gjw8UYKVS/TBImKDwSKlflcBcAwDnvDl3cxSpnkROtn3euwxoD09PaPeXWdfGwj4QsKdELCuNzqn4AAl68VYjEAum++5agF9/KyLx+1Dc2sQ667o+lu5uu+CB1J05QYwTuZy3lvYQPk+73yKOL74WAhur13/AvtlbwcZWVFDEAWSpqxrOhacJcnrnBONQiJu5y6aTd846+KKpZRCqpjo/R2fk1mUd77lht6KN0TO5UTwlXKvcgBGJyrgTsj54+OPA2090N74wXpzWiCE7gRH11SyOmKxBatRynhUmBqBdIKzqafD7kuuq/jnadOgFb30v5dO5OWmTpTYmD4cLmBsxngNx+Brf9t+yHl4N/Fkwn9FDlQf87F2/Wr9l6m43VBRIyFTR3kKl8IbQcLPNQJWnvJAKH/4c5eTxatWwZ49e0opo5NTrCd7lbLSkOhvvdrzzXSCTbtqXu23CYHO4k0tX5+U+r0c5iipXPk/A+nqStR+vMmc6g8aBo6J3qkAKsSYDoDhShxOCQaI7fQVc+kL46dUHZowVSCqf5eLlFBUA6VZDHVNnMhJNpurfefV7O1th6jfF2gdtXz5SJVDU34mXPF7nXvLV/CuqPFyO/wYKndtyX8r1k6r/YGCNBLBCnmXJ8RGAJ2kTIrxsZPt1vNnBR8khMcds/FkTUfe56fUPWrZAz5XikB790KwZUv6qmxCr6uq9Y9IxsNPzJ/PJwtQhgw9Rt/rwQc5ZYzXcQ7DHLFVPD/v+0lpGe+5Qp9sM2cahhZU6VsiL0AFAopMSBE2sNF2t+KfOY/8mnPfkULY+sQJzE/gmMgMEKkovT+DLR7Xlk7AbNsmwVCEalvfZpM3vBz/IWMwhTEeve228nhFvZt+/etkwvo13b//P99qXf3Ru50TykSviwmvLBn68rIDdQd3spDfjzCvoLyIOhPMzRA4qXOmUN8CZNKMT5xBj592fnDNeAqZcp0kchKnwSWu6+BADecwgnMYqX4aB2EofKdh23QaoeAjlINh6ME3nod5zz4Uf+HddYnvPf10biJjPHzaaQXEr++mSlwfIpyTqW+83PnTNc/kr2jd758W7zYWIdYv5MAQaysl4+t8/soHgLFazSh4qLwoBOR4S5xjugTnZu+U0/SHAQLthzBkXAY9eZ+0kOK/lSJYUe5lPZCM/sQvjlaOn1L3T2aOnN/bw325LAHNYG3DRsevu2TOuLYBXo10CeA5EQYD5RAM0OAnW2HCrg/Yt7dsSC84Z2bu4a1bK55dtAg6nn5aTFWkH2L8AwNirftTwePHtLl7t1tfev8tNjoYDAQIsRNEwzxMSa2hmK8f4Qkh+sG91gTdpxsq27YwgAsSKEmPUfcMh5EToOczF0RfJASzbcsjdh+lhAur5pz7ZQC6C47sxXxGgGANwKhRQWAsKObxyvKDdbpR9dChXTC6/UiN1rYXqqkOAaRJLsesMVNYhzP2AFILidOOp0MATlzgADwUwQOtRbtaIfLco9b/tnKxmqeeqvzvpUuJb+WSvcMDes3jrQd4fSIu8vNpMmmGwKIVwYifICFsZiU/3Hx8+SVXVyfl+8vkeDVR8s4bBytb9wd0v08k9IgBRGjFSZFzBlWLMnN2ZsJU7U1CSEzStuwkVsI5VGHFx7KHPq1uHF1xbypGzo53gZHu1UXhAea446nz+UyIVltAKIODuys1liN1Pr+uhyNEpHAgAyST3LpgNt18+Y01dxNSi4R159pnw7OazjfYFpwCjITVPTLbgHMeqgBCUkbjq6vyt512VnrjpvW5f3vvlegYQmCYrulovAkyBAPSrUGUCrOO60fo7MvfrU8VXjd4xkERx3POK61c9B4zZ1eGQkqpevJehNZwuZ5xyyQQDEOsdpT1MwBAwg9pjl0v47URznMjNr6c/s7BnXBF26Fo8NOdUG1oJICLwaCJ8z7MpUmnARKdCFhQCPh0oLLSRubAACFmFnggwDrPvcz+2pw5ZOfal0H4e6XezznvtfLx3+tG+BbLhLCmOSmZMtaKKRy+ACdmXh/31AOZp44eIDXhUFAzAjIei4Y15ubjscEUckI5z+U4mzKDdgSDVUWRqLJFDUbi4138Kk2jwpqRGWDFR1ZGUSVXY97L5FNprukzVTHnYDgmWSk7++mnOX2ek7Fb1vcs/GgjX9xznI7w+bRgOEQIcq4ijViceNZNxeMgMgE4HmmZ5CTTQ1TwmQCYFodY3KJr1xYdyCIYRMldzvm4+MHdHYlDO1ljuBJPntTFMtREMNmW6xqnxw7r9T58L2AePb6HEqSJk3+DKCyzMKvCag/6EncAVLT3ZbqBiN9X+5NjB22/pjk5Md48XrnQQqY+wcVm60fxzaqmqJ+r7n3pypWg3XYbaVr3XM8z6/7Evpfq9k2sqNRDgRAhqOCU6EEiqGOP0KCEB5EwNnKZU6SgXDiVBAWazsGytIa1z/iWbHy1dQZCAT9v4IJHSpmonPPEjLO1P5iWmcBcHicVTWy0TGAjeJJ8aNWJ30WSmSA6Mr00q2VeZSJu21fN1dvmLBzXhnHjcrEfj8EPsGfPp9BxlIuUN5k369jtcotR5js5MiIDl7GeT7Z2/hgLuZwd7rvjeM2fz+nNN+ebVj/R9fSW18iZ0UigEgkuxsCQCHrFAoOV2+yOo9KvZYp1YTzpyKl8HZyGzbHojHYcpdPffCG4+o0XE7/63nGYwkW5T/GC8f6rKUmddXHNyrOv0A7Ee5D0VCSoOpYyyilFXLlWkdikEmTVhdKwu9O2TzmDtcyaH1w8b55Q2K7TeCLmJHnhiVg0Ga+jFVWS4xCJlHklIutNpZ9L8YMVdzXDCFv4lWqU7e5O98W6o1HMNiOT1y5PPLVzM22qqtI1AaphVYxIfHJT3CUOVBDOBS+5qDjBY1gVFKjIZw2GgFp5Y8ybz9s3HdkXn3HBlfx2zqvdqJfz+Ksc+Iqb4WDzKt/t3V2Zpbs+5E3RqKYBZRwZDYuzCh6xLGCQeAIHDeOvWZFFZp12Ntm56Bv+RSubjZY//mngUGCpy+viVpxzycgvEY1UELQUXAvGIy8VN+L/o2JtGEkhVFtbZIf3hZYTCajasKb7+x/9lUyurPRp7rZQ5BmvIHNSuOS/HPfFqQhxFLz8vGDeFtS/PEEodioq9cCBFm3Gisf4yvff6r2TMT6isbHgzuPVvArYypXhlsXfrlx00WzYnkxb8Wy6UDzCVaIqk0eB46nKpgBiPbYN1Dw29/P6lrv/MXpbZG2kpXkltYcANPtdXnQywBg5XyNaQPJhcT2RRAgK3jCzGdQNF/mLqpaoeGD897JlQDevbx+9aS2/LBIJB0UBmQiQQ0kcXGbsFrJEpGJ1oAlRzarkj7MpmPuuTqO4UwJ5Nmc8UkloJmVMevEp84epWPyctraqH/MVfA9dUJDD8+cTe8UK347mW2tvHDE+dtPGV9i9bQcpikFXMZo28GSCpXWd9Y4YR9j0M7X2UeOtO6d/purY03N4x21r3NzNkyM8iq1sGkYI+0LIM6+vpCovHGBMyr+8LwTbOOd5r6fmncSCBdDw5z9ofwBOR2GCqGPfEuKkxKnz77xP/VeIHfU7alrHRpPwqHxGmrYq57FIPOFpocSyGA8EgWh5o37dc+zG7o749JnNbDFjmMuDVd7ScGpuRhHBD3FetXr7e13fObyHVfpDcpNNCyAQsdJXN+tL4p3x31x7a0MCIIR5NO3SiutvOveNsQ6EoHo5nqR68TjKii6CUIBaIlUpy04qv1CCFPKGj+8ghOS9L3a4Hb3R9c8dGLbng1BjKBykTp58EQDC5a+qBElxuaNUnR8VLVJ/cKqABS4heEEpwMKOyW2hlFhYvaxzCEdp4IO32IwDu+GP585MPMNY9ClCUBnyXsw6ZAxoy0et0R3vadQfCAgLCpdoWRyCQd570Uz/bwDG7ZYWrMdzH0SkSwI7ka7+XnRRzDWTEjFV13FyZCnD5TrIlBsus00dtE/QeR3g3fUMKn9LOKnXDeHuSW1dIC+47C0GlDUgBGuR5BvlLapyW+VQF0KNyuJwrCxnCwo1P67SFRnukQpCE93G+JeWmt/a+XHPwqkztOdGTDYf5bwumUql6zev9y1hFm3QgrI+Sih6m4M/hAv3o4eLQJwQb4NHqAqxH+XT4M0W59DpzVIocqDyuUKwAa0LiQWr0lPPfeLvnGU2vX7sjTMvrcyWithwntYP7bJHGr6AhmRDZWyaatO4FDdov6Ppivk3iHIKUYMekhjAKadRhcVICCHj3BhMQcmKEyCNUWnq2q6ocqramAXc5+fE8GnR/dtYZPcH7CvRSm1hRW0PS8WZFu/SGoIRSgVwhuvGiJoN0DiCNrz+YvcLrYeY7fNTRVdV+yMuWggOCf1dMBbwMk3Gho0i+2deH/kGLPftdHamiPCYbO8s0uEwx4YuKvplWOJCuMHtrHs4inYZyPNPfxo5frRai4TFy6FmOMCI8RqEo5Jq6RSD3k4GPZ0c4t0UzBQFjQL4JOYERLjnaGF7IjvOpno3WP2PVMpy9kFfhVPWioXEkMun3PJkgceEMeeThs0shNsOSGw7ENJUgYJ04KQHyaGqhtP1a5KNB3dpEAxhrwRHzChv11GGjr0tarKkFySMUoTNM1ZjNs2eunZB7Ry4BdpKYTV9DlEhy92RtZILFTeFFGjS/4rW1jd8AWwWxVSP6kZObvlGEHS9PwptWwy62i04vNeG/dstOHYQwExTQFcdKy/Q3ndZvGB9ulQvYEmS3xHF2rzrWdh7ZANEg3UwZdTlMGHEhcCsPJh2XolR6eDoPgDdR0WMUlaVU0lY6briHEi0Ek+hDrX1mgDsCh6Hozjlv4tOoMOA6N3ieaeGsf19s/7aBeACI0WUwNpOx22WYCTK3IIykZsjX4LFYN1dWKzR/+KcB5hFLiCUBnAhgSAHXddEjauXcARPtE6hYYQPGkYAnHUJh+NHTNj6bh52vW9DKqkBmnby3CnQyPUgCzWvjn1IiQ6ZXC+80/IE9KaPQC6Xho/3rYbpY+bAFWd9FwwaBtPOYmKYJBpzanmkt+rNdkbFWlGJGwMQ6+ZgaNJD7ldx4soILz8ojlflykIwW8XiuIjwBkIFHoXnDFwktRwrziQ0CHpQlrr0C/Xptk3GUAI6io9UQiJ7GJstvVEgftDmGTbKBzNH+eDMi/Pw9isZ2LGZA9V08PlEC5QiOx6JhfiJI4ps2wKfEYVbL8HohQl72l6Ctz76HWw/8BLEUsfghgv/E3w0Ank75xWoalMLpwZ/zBzA8NEEkgkTMikAX1WxaVioFscdV8zqsXic46laW4AldFeBUYu8uUBYOiiiEFEkTXoHcsp9pbNEKATPnTNqFiKafQkp4FUbNMGVGhYiEEgn2aDRJar0khPXran3wbWLKmDe3X4IV5pi83C2Dm4ketM4O+bwBKWQS3O4el4F3LCoDs6adBeMajgddN0PRzo/gpc2/Yus4lYERwZmotBMijTHIXNMyfFTKBzeb7lELpi4Dm+KOJb4QMBOal6yGFf11FGcKjcl2J/wKPOCUU3WeCrGcpKVpGXhcQzkEz7OyHTOuVGKiTWNoMctXHp0tXs63ajYoJezCWJxjMCk6UFY/N0ITDrdhkQvEwpUNGVyD3hfJwbA8JtA9DTYpgl+PQx5loVgoBoOHNsAb+/4Lfj0kPC8VSMhF8EU4Jio/iAQCAGMGAOwd4cF/oBUqk5lvmOZyQ2UWI5X2DjQh6S73Ei03gbCali4gmCg2jHkhInmbICYnMRo1ejUZ5r8dOwV1pd42AdM01grZ9zCXcfquKMHrHLo7l6ORYDcH44a0Hx3BZxzBUCqV26gY+m7xx2JYAmUEl5ZxuGlJQT8PgqZXFxYIGjd+ANV8OG+FXC4YwsYekhW9qmsCfdcEwxnMpgwhUAub0PrIQ6BgCbsKyeZy4PPuaWYRXqwMDNJScbB5xuA8GjG+wy2jTOex5Ctc2wUNqmGUe1GpFWgx3oQYkBIrfgihGQpYZuZzXOoUNFOP/yJKCgqK3HVe7nczylcPb8CLrpOYOAFC8QhOjanUOLC50OzVD48afTlYJppsCxUqgQyZgze3/M0nkllGjoOmgLeBfLK4IwLdNj2QQZsUziUCjMqkLwgyfvshMvxBZ2ILBIKD0B4DGZoBmwC4Fm32YUDUrmjSkGMnI9Y1/FPMepeMse+96O3Oh9h3O5F6wctg2OHAGKd5mBB6AEvx4xFEXDZdZVwwSwKyRgWvKmOG6Lpg/QoZVMIWSaZziXh9EkL4MrP/hNEgvWgEx+MrDoNpo2eg8HpAq6i4gs2MJ7Lcl7fCHz0eM4/2JjnkQpcIkLYMsaKBgKWlmKpvqv3VO6HY39Jq0YuEhE0pFe0egCrhnOe6k33rKZG+B+YDVgsLOVfAVxRilWigAbl/PgRRvd/1BFirM61bJRDwW/5Sm1i6UOM5TMA/qDNU0lCdn6Yh/Nm+gYryBuE+nLbkcZX3RyBRCwBW9+yIVQpG8A59zj4jtO9g+VzcPa0L8D0cdcJsRP014KmhcDEjkAK7RSbqjY4k7TZzOuNrvc3pmv37WS0ts7m6ZRTIuhwsXwmEJT9EtDpEsEUFbdwAUVloFDOoLZGQ7zeZTkvSMZnXjs8vfXNXpbsRtNPxVlktpjChcVSxP2aAZBMQLg95lswHuABRPwKkX0kUA0fNbEnu/sDxn1+QnwGhe1bbDjrUlvY9Cd1uSWSFK5fHIHOYz1w7JAhbH1kEgGKK/PSNRIAIJ2Ng0YCEA6GwbJzYOWTmHjoOozyh3GsSvT57PbG0fyOQ/vYv8+/I1zv92sO6uCCd6h7Er229t6buQbGCEUnyROVccUfXkIwE7Cj1eSoSi3pS3gcNASNY1N8VzsDP9bZolXpQrCOtYMyD4+eKJ2PJnsAs6ceUw01vVd62Gi6Zvu79h2cG2HdYLzzKCEtW7Jw+nlhwaXChDxR2iuuNgwN5n05Co/clwDTNICgl+vCBArLF9aAbOqB3iljOXWPJKZDHoyfotWR7GXs6huNtjPOrdl2xrkwRyYwlZoDoZYVm7RpXepZQowGR+wIu91BU5XrJDWbnfEZbJ3XkO+bH2+PGKN3WmjclgpuOAoW0EoQSpPs28HChGT6jCMmFz/lVPvhilo7nsvJaaFm3/SqCbmsdVKy3kt83Li6YX6Yc6sfa2flop1ekzgH2SJFOVlK7uJpULaoy+0qmyydBl5TB4fOv5x8ccUKOEYIaaOUtsof4vmhrYe38eSm9eaCTJpHdN0r2dX63X3Adi8ENB9JdLTFn8Qge0nCI9dWVPOnOWcJVIoOufupbWGDATF8BA7uYdqSB9rrRbFIMRzAa4bX9Jx6jt6aS9siZVvTOe9up/DXl9InRHg3UdZz4WnBz884PwJnXEQhEUNMRJl7HkPDtdNlYF2O5xJdKGLsHYKWTGpOs7GyYWT1gQUL+jb/cYLw8l9jTiXB9qP2lYTQICraAoiEIFshTif665oADcOBXX9TRcrbm6EoywDFw+Sp+urKWp5GiJjzQllhocVJYRLYfYlQ2lA3rPJxLEv3ThUfXLYMOiZOtr7sD5nHclkJG4SCBN5fz2HPtoxLvKEuvM/ZqOKQobSjr10YhbqRFtbTqs9YkUPkeMOOL+KGLzGvGrPQYty+bDbdd/4VFY+q6FRhHU5mg/rvjBnC0g9+vDkb0HWJgYiqexd2KDApzsWyGIydpDEI1hRc7L4cjzsSrYumx0/T0/kctrFw3GTUzmi6UbUYFXbgDIJ+ne7Ywob19KRqf/5zz3gcYOFCwsbPaGg9e6a+JZ20crjfNmPcMCi8uDQHnW25IYlv2zZs35KA1oM5NyXbud+JTAVDOiy4OwycmOJoS33kKFqnbYsSOWpNOA+UzYkY2GMnspa5t0dub6Yr9w+WYo7v27YNQh++k7rm8CcsjLUDom+fG8bsk8ODf2LMGjNOP4i4WxGtS4yfHjORrLFsO41onFduObkm2CxNOVjY8Qh62mn11nfMH3z3u7yqOD8d4Den8O7Lrg3/cMQ4tjvZi4A3ylTGcykNlj+cgXh3viTxnX8f3JOBJ+5Pw6P/kYKlv45B68Gsq5QdCwPvHTMhCDcuDghQy3HyHBHjnhQlgzBoKpKReoH5gvmWa+ezRatXGy2rYEE/FiiRslGxc5v5FWYbFbpRABU9eV4SLiCylRcH1nl4X/weQkhR2WZJpThuOnm4qpb0YoqeDF0VQH/3mDocxBn4A1rgww3WBaaZGv7AA8Vj3rOLsJUrfXumfja3mEHuQDZLhEzVfYzHOjRY+qs0dB0vEN9rkuKFYFl1nQ4UdNj9AYXf/zQDr/0pAbaF9bbyGefZsy+JwlU36xDvkdlACs4sZh7lPWNnvaoaOH7GGdnFe1qHtTQ3Y0nowErHyZpobY0Ne+cvmapAUBPpCk5TUklzJW5k7hFHhHPsRN3+4neGdXk7d/cjvHoBHz68JjblNP14JoNh3wI+L4nhhNuUvYx4ux+g7Yg27O1XzR/dcw+v7sv1zc3EvvSakftnL/Q9mUnlOq0cKjQOvgDjsXYdlvwiA3u3S5nvFSX43+o6H5xxoQ7plA3BKOoVDdY9x+CRf0/C0cNSVDn0wvtn31wJl11HIN6TV1EiJzPBBT0EF9sm47Nv0nOLvzeO3nQTltIUss4GquprbuYNO97LPx7v1hqCIYHdyFIZp4zAyRRSXq5lcX7aWb4EISFvrLA04dXV3tnZfodl2u2WRcDGDphFTTQd3EbaTGiyBILUv+EV6+yjR+Ojli8vtnDEmaGQPOey6sdnLaR/TiSzMTMvAjSg+2yeS1FY9lAeXl6egGSv5W6AI1KuvDECVQ1MtJ9FSzcSBTiyn8Bvf5KBja8lBTTr3ItO0I23V8FV8zTojZkCZkBjwo0zqL6S/gAhLzxjjfqvH3S88JfnY39665X2UzmH4aqDkwr3OscPYNlN2L0k3rh2ZarRH9CF1dGvRFNg8/JRNCR0jfWOnQi/RQilH4MXiFM4ZsqCGP7b+46/cWi3PjFcIRq2O7Hn4gFUMSC6zok4Z+dcSrbN/ULlzZTC/r4NMVXb29EbX4l9f+0K8ybD8NeHQiJECYRrJJPkUFHH4NRzNZh+pg/qG3WBi7Qfy8MT96cgk9AA0zXQFhf9Y2zAXmYw7TMAs+YHYdS4QNHc3nqtF/78JHqqGgTCaGrajnmpgBQNchns9Mcsf4B1TvkMjX/2fOPRcy+ueoQQSBZ74rxx1RNta55fmj+tug6j3m7KRBEuqXrc80zahglT4dN//M+qy2eQwP4dfZT2YP3jU6ed53tu3/bcVznzRTh2n5YNxzx75nbUI9ziPBKm9N319oTh4+OfZ6zyv7wwghxTBMM+Zazqx75IfN8ry7J3J2K+CZEKjaLGCIYJZBKUvPE8g02vpCFaBYCYUVeHDXZeA+waYjv5PgJc4RCKUtj1MYd9O1Mw48wsnHGBH0ZPMCAcoXDhzAo+6ZQMLPt9CnZ+JKFZRC4xe1AE1CmHcAWOo+mWqTe+9yYb9t5b6bt8tPcZzseoyg4AvgK0Jb/a2bjuJV9jJBqiwqN3uqmrLhtO/MmRxpbJ8p+7yL+dc39vX6IPSHgk1le/ComHHw49tvn17Lzjh1k4FC14EDJDSi5cpH4oZAyT9H0+LfLy8vyimhEdz61YUb8dg1HFxBf5wW2MVT4Sqmp9bctr2pN7tvJJPkMP+gNoJnEeRPffpiSGxQgio8EAA4mu5IVMbpVQNUaK/EEAbmmwZQOHLW+loaIKeFUtgnNS9CQTduaCmUbs+FGb7dluUUJpta5BgAvTU60HIBOM8thFVwSTo6f6ZL4UB7gZVlCYP7dpz93+JRr4se16UXKH7B7rJPWifOQ8nyNQ1wjd00+n3//976Gr0B98CFHj7jSHyrfXdf3wT7/Lf6Wi2hcRNRnECaU42rYQeRcuF8VeBpyNnmLu+Ma9wUXNzeGWFStIv55dpNBTftKbL8e+vfmv9qzOY2S4rhO/SPFwc9uJKDYUoT5HVntStKXvqaKn2HpU5PDIOG8uY5u1w9ix2Qv8f710dtXPOE/HH/rZ0aqmU+t+YOXJedmsjJ6FQjSvGfyvNsTuv2L22B6ZokcYIb+ljN09dfmjbc+uWZ6fXlXr03CzMCVI5mB5VaTkRMxESMQYm7/Y2Hr1zdVzsO2Wk95YFuHx+jrh5DcMJj70o7ZVh/bqM6JVFJdWSGH2SLlCT0YQxO+NM/tzl/GWBXfVLmomvGUFL0V8Aj8ARn7CSWWeJ0dsXGP+aOtm6+yjB3gVFoJpOhDEQkSeq6o3kq+Vc2AiuCjfjZuD5q9pivze9IgxvOfcS/y7r7xB+w5ApJWQ/4gB/BNjjGEWdhWiuhio9xQ1iv6WhcqWbxLOfzV2/drOXy35ZeqqaIXPJ0+H8lbRO3aLIiVcgUrMzBMIh8xj/3Bv6Jq3Pnhl6y233FK69/BghHe6M2WOfXLax++E1kQigUb09pyWWIU8HJmnIgPFIqlVGMuJBLMvv562zGmuGpD4HuUlKv8IyVW/92Zm/rFPYfHeFjPcdhioadEoARrEllWOmHPNPHRUbJ7hnMWGjSRs8nQ9M3oiXX3RlfRRgGj3448/3nXnnXcOAUx41KNaAmN8+Dvru77z6P2JO/2BYCWKOrfnh6dIQlIQs+KkgZGMMeuWu413Zl5fezO2czzh3sKFSaCfMLntpcbOtr88Z9dX1mgachqyjZLsnnQu19bHifNohGpvvMCaNBJbuoJXLWpu5i0rVxbLfLe2X4hO3jVrlr977drArznnTyDqueqZ45FhdTV3WSa5LNnL61NJTrEoAu3kUIRARSWKCfbXre+233/Pv9b0AlRhwCHN7+G99DeDV5iXZrZ/JZz/28h3N3Tc/fgvk4sMI1SBmc6qs7mbVujk+oh2oGjJaBxSSc5HjLEPXzKr5utXXcUHbTBEypnYvHlAlyxJTv/F9+NLkz3+6aEKoNI+lsR3gjOFZapSFHloIZm07XOvgJZ5d0QXAfha0H8pRfyifgouuuh+XRHm8BSSEwvPuWJCGhkKpi2jurwv4ecRTv/IycSN69q/+4f/Tt6kkWBtIIRVfk4XakeTKYWqiK4a+0IqYSa/9N3Ar865rPpnlNLev5nwShRoj/5076nbPwi+EKkMjtR8In27oKw9a6AiWOKmuAmFF49b9vhTeMs1t/Lbx02uP0ApQVOTlyb8QNNytrnPC4deSlnrI4Q0rXuh/YlnH0lPNYxA0PBzzA/C06WSkJVIFQpdeqgo6hGzwc6rM2/wbb/17tqbKb1jP8ATg562IXqSuaU3+LvN2OTW9S927Xh+qVlfWS1yu1QBY/HiZcKXFKsIKNpgc9n4nk//w3/l/zj71p5nOa95AgCwSKBfRcXAZYrensHlc/PALUzEb+jUVcZisbErH0s+uWmd3RQKYadn9BlU23sXACtYcELLYYjKQMeRsYbhdsv1iwK3NzevPDAU0QuUGnSxhUWcS4BuYnzas490PLN5HZ9eXa9rbqdVJyyr8hmcpCM3sVNZO9k043lmJc+fqe+/eKb2xYaRVUcefBC6v/GNgb9zqdRcBipkHqQrk2dc+V+l0Ce+va7zm889mb6ms42MqajWhY2IUk32X/NCJcrxcsQYZcKKyedyhy643J4bGTVuO4JtQxFdzKGcm7wLaG7m2ooVqaZf/HPv0k8/0ZuqqqmGnKELLayGVN86IJWRRLEEDo6914WrTyCVZKyqlh29eI6x5bJrwvcS4jvufOmVfKdDpNKdsQebYylDwUtwp5/ws4990tjdFnrig7etSbrmC4YjsmWvkOdCjqj78f9U/BmtAHngMG0D+93nM4u+Hlp20dXV36OUirLTcq4TEozO8VyxgmvnnRlreuz+9NJ4t95UVYOcr+waJQs9hqYMQDtKWFUNUtGAAlvfWrmR43j7WZf43v/M+fxfampquhBUamoi6V27CoLcuxGliNpvYX1Wppw17J0Q+O1/7GzQ9erH330j22hbRgNCFgLldDJM3XwiT06R5wtF0ENHTCYZt+1bvuTfMXNuzQJC7tsLcG/ZfSkHFDWluKyvMvrg3damPz/Gl2aTgaZwFdUQ+HcaPEuIWob8BXzsJL0os5Mh9yvdnEkzyFs8V1sPPaef64uNnUgfPuMC3xrO/WitiF7yAoAtms5ASlbRiQnnCLNEo6jLDn/SVrVvr/8HWzenz/twUz5AuNEQilCKcWOhQPuUH4kYrUpUKsxbJZcIB9G058z3t8z/Yt0iQlbsgD5BlKFOaT8Hqm/VWt+rP/Hbm156ylra02k0VaLYUVYA4tSFLzkpFdgmakDH50Xux36V+C00LD58DElPOVXP1A0jL8dT6QevvakqwblsneKhuMyekO248a2ylA8Aens7AvtajFmxbr547/Z8486PLC3eA9WaRgOYh4M1EjKFTzZ0dOfkccycTAGVOyra8uJPIm7ZV88zWm65q34RIStbAJrLkutemhZR1kv8wUw7R9mIliqMaQcOtDf98RF76ZFPtKaqWgyBIyUINhX2Zne6wkdehZxF53OJzMiGDRgcx5JJrInTDRavbSCsrlGDumE6VFYTzOLKEQ16APsoMAhbFq9J9JoUv72y47gN7ccYScR4SHm9GtYvYT4lqktZIShD/g4mJCS5tGIKCUweDAqRTATcshnbvnaBr+XGz9d5iO6N+5V39buzHEVWfK/kfNNMNT3168TS7ZuhKRwxNMTRVQWFuwQJahWKyhyE0y34Ut9MUxhcopPMlJuBdaeyNEdqE6WuUZUjVCtKOvESOY4GFTAylsDLbzMTGalSDHpSzj2r8ThdHiAeTUaNQyYL3DTN9C1fCrdceV31nZSu2lng9L8T4eU7T0TvcqFw588nTa/+sevJl1flJhqGEQ5gY3/8tiZR0OU4P4WySAHtOl3mXL/QdQFUrrrUih4g1KG6BOeKsBOR1yIo7aKXLpqpsiNKKueCYyZfodKGCXDcuN4YY5qeP7zoG5E1F8+seYCQZ/YB3MZOlugD9hYux0Yu/rv4qz1/PuxYsaJmfrS6+64XnsnOj3XqY6OVMiqKY1DRv8BbEq/CB0XEUL97zAhZn+SsUc5CpmT3m0NxGwBnfKcDiLczSNECMB3R2Ry5o8LstTD9w7LHTuQtZ51r337xzJpDhPwgDvBT19AssnxO4CLlE3fok6BEj2gfu2d7+/iNr7ElH73DJhqaEQqGlNWg2pxxF0/vw4FFeY8K7ilhSha+e67wbtfkFEV0KoeyT/Gc59h4eFyOzdAUohLiTSQ4Nwy7d/Y8/8G5twVu5xy/lsLrHPWFL8j/G8IXCDv43+UYrt08ccPr3V978/ns9cdb6eiAX9exrMVSuTloeha+bk6VxXs9RZX12/89hQ2ShjdTmQmuNlH3OWWQ/QkvU63dbFBhIuKVRdPWZLlJM+jhWTcEHjrz/KrVK26Gwwv+WBR4Oilil43HuzedwBeDFzxNFwepICQ19rXncw9vXGuO6+qg9YZBdQzLKXteoa0ymCGX5JCj/9ykklabogpkXBOwaEkSw8CSHekTFb7LyU33xm91wHxLrBRJYxDFtoaNgmMzbwhsuXw2etP+Q9jrpnR22f9nwntPQekTwd1ekR0dscaPN8FD76zLjm1rpTWapgUCAaywkBQXbaocg86rFL36R6VCo+mHMIT0jIs3yrVMPCnbhbXIPUBaYkIptm+0bJ4dOQ66L5nl33fJLN89Pl+k9ddToeebe5xoVCkC/w8R/m+5nAi8+mb6+hwkat9Za/7j9vfzF+7eageZrdVTTdraomZBmZEioIJEFmapU7+him4cXMj9drWCiCmwtFupJ4PXIq1O9mywRd0la2/6LM1+9rzApstmGz8BiGBX7U6nt1hh3X1FVf8V/s0yvt8NJdC+v20jBGcK3ATjnn9++mBDKFT5u5YPzeEHdtvUzNFqQkkADSD0LmWpi+NJutT2fBWpJ34vvzrUxRKRtCZ+B30e2yiiHuAm1VjXxGmaPeNMX0f38d47bv9mQztAECvTYvJLwAYD5QYi8ACfq49LWYwlPVfv1bfZTTny/kQ3gXNej1WELyw7XBWpiN57/Kh99qG9ltF2xKa5NAnZNmA7Rp9TRC7bXksAUa7MkdiOVyrGNQnhWcMHyYaRlI2brNujxmq7W4/3fG/xlxq7OQ/iN2SKhj9qZS7BT8SJLLmqAejl/FvNurwHBvt8KHxniGlC4f3FrW4/fOdIKJ8N3ZDLk8szSX5KTzfTEz02ZJIgGrLJBpxog4MoAg5FCVRUaVBVDXYwSvbrPvbXeDy+bM7cxhRACG82Oeddha+3c+PKfSnXH94sNfMyYhh9r36EHwpmLZfw3n+Xc/GiOGuxza2gHGzSg/FWzIEpa2AFNGI+eoZznvRWYvwtCvFErqEI/38B0qqvgVT0vJYAAAAASUVORK5CYII=";
		// src/client/ui/GlassboxLogo.tsx
		/**
		* Render the mark at a square size.
		* @param props - pixel size, an optional class name, and extra inline style.
		*/
		function GlassboxLogo({ size = 24, className, style }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
				src: DSHG_LOGO_DATA_URI,
				width: size,
				height: size,
				alt: "",
				"aria-hidden": "true",
				draggable: false,
				className,
				style: {
					display: "block",
					width: size,
					height: size,
					objectFit: "contain",
					...style
				}
			});
		}
		/** Resting opacity: the shell's own entries sit dimmed; the open one is full. */
		const RESTING_OPACITY = .62;
		/**
		* The sidebar entry icon; the shell passes { size, active }.
		*
		* Size and dimming match DSHQ's `DshqIcon` exactly — default 16px, 0.62 at
		* rest — because the host renders every `sidebar.panellist` icon at 16px and a
		* larger mark makes the plugin's row sit out of line with DSHQ and DSHC.
		*/
		function GlassboxIcon({ size = 16, active = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GlassboxLogo, {
				size,
				style: {
					opacity: active === true ? 1 : RESTING_OPACITY,
					transition: "opacity .15s ease"
				}
			});
		}
		// src/client/ui/PrivacyFlow.tsx
		/** Locale key per step kind: what a person would say happened. */
		const STEP_KEY = {
			user: "flow.step.user",
			"tool-call": "flow.step.toolCall",
			"tool-result": "flow.step.toolResult",
			assistant: "flow.step.assistant",
			context: "flow.step.context",
			system: "flow.step.system"
		};
		/** Colours for the small kind glyph square and its label. */
		const KIND_STYLE = {
			user: {
				color: "#4f46e5",
				bg: "#eef0fe",
				glyph: "M12 12a4 4 0 100-8 4 4 0 000 8zm-7 9a7 7 0 0114 0"
			},
			"tool-call": {
				color: "#b45309",
				bg: "#fef3c7",
				glyph: "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.8-3.8a6 6 0 01-7.9 7.9l-6.4 6.4a2 2 0 01-2.8-2.8l6.4-6.4a6 6 0 017.9-7.9l-3.8 3.8z"
			},
			"tool-result": {
				color: "#92400e",
				bg: "#fef3c7",
				glyph: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
			},
			assistant: {
				color: "#0369a1",
				bg: "#e0f2fe",
				glyph: "M8 10h8M8 14h5m7-2a9 9 0 11-3.6-7.2L21 4v9a9 9 0 01-9 9z"
			},
			context: {
				color: "#475569",
				bg: "#f1f5f9",
				glyph: "M4 6h16M4 12h16M4 18h10"
			},
			system: {
				color: "#475569",
				bg: "#f1f5f9",
				glyph: "M12 3l8 4v5c0 4.5-3.2 7.9-8 9-4.8-1.1-8-4.5-8-9V7l8-4z"
			}
		};
		/** Sort order for categories: the ones users worry about first. */
		const CATEGORY_WEIGHT = {
			apikey: 0,
			pem: 0,
			secret: 1,
			idcard: 1,
			bankcard: 1,
			dsn: 1,
			phone: 2,
			crypto: 2,
			dictionary: 2,
			email: 3,
			identity: 3,
			network: 4,
			suspicious: 5
		};
		/** Accent per category, used by the dots, the tags and the breakdown bars. */
		const CATEGORY_COLOR = {
			apikey: "#d1445f",
			pem: "#d1445f",
			secret: "#d97706",
			idcard: "#d97706",
			bankcard: "#d97706",
			dsn: "#d97706",
			phone: "#4f46e5",
			crypto: "#4f46e5",
			dictionary: "#4f46e5",
			email: "#0ea5e9",
			identity: "#0ea5e9",
			network: "#94a3b8",
			suspicious: "#94a3b8"
		};
		const weightOf = (category) => CATEGORY_WEIGHT[category] ?? 9;
		const colorOf = (category) => CATEGORY_COLOR[category] ?? "#94a3b8";
		/** The categories of one step, heaviest first. */
		function categoriesOf(counts) {
			return Object.entries(counts).sort((a, b) => weightOf(a[0]) - weightOf(b[0]) || b[1] - a[1]);
		}
		/** How many items each category contributed across a set of steps, largest first. */
		function totalsOf(steps) {
			const summed = /* @__PURE__ */ new Map();
			for (const step of steps) for (const [category, value] of Object.entries(step.observation.counts)) summed.set(category, (summed.get(category) ?? 0) + value);
			return [...summed.entries()].sort((a, b) => b[1] - a[1] || weightOf(a[0]) - weightOf(b[0]));
		}
		const pad = (value) => String(value).padStart(2, "0");
		/** Wall-clock time of an observation: HH:mm, or HH:mm:ss in the rows. */
		function clock(at, seconds = true) {
			const date = new Date(at);
			const base = `${pad(date.getHours())}:${pad(date.getMinutes())}`;
			return seconds ? `${base}:${pad(date.getSeconds())}` : base;
		}
		/** How long without a turn counter still reads as "the next turn started". */
		const SILENCE_MS = 9e4;
		/**
		* The privacy flow, as a short report instead of a long list:
		*
		* - A summary first: how many items were seen, in how many steps, and a
		*   category filter to narrow the timeline.
		* - "By time": one collapsible card per turn, newest first, all collapsed by
		*   default so a long session still opens as a short report. A row says in
		*   plain words what happened and how many items it hit; clicking it unfolds
		*   the detail (time, turn, status, share).
		* - "By category": the report the other way round — which categories appeared,
		*   how many items each, and on which steps. All groups start closed.
		* - Whenever anything is open, a sticky button at the flow's bottom-right
		*   collapses every turn, step detail and category again in one click without
		*   scrolling back up — and it stays inside the report, off the host sidebar.
		*/
		function PrivacyFlow({ observations, t, showHead = true }) {
			const [view, setView] = (0, react.useState)("time");
			const [filter, setFilter] = (0, react.useState)(null);
			const [expanded, setExpanded] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [selected, setSelected] = (0, react.useState)(null);
			const [openCat, setOpenCat] = (0, react.useState)(null);
			const { lanes, totals, groups, itemCount, hitSteps, count } = (0, react.useMemo)(() => {
				const sorted = [...observations].sort((a, b) => a.at - b.at);
				if (sorted.length === 0) return {
					lanes: [],
					totals: [],
					groups: [],
					itemCount: 0,
					hitSteps: 0,
					count: 0
				};
				let lane = 0;
				const buckets = /* @__PURE__ */ new Map();
				sorted.forEach((observation, index) => {
					if (observation.turn !== void 0) lane = observation.turn;
					else if (index === 0 || observation.kind === "user" || observation.at - sorted[index - 1].at > SILENCE_MS) lane += 1;
					if (lane === 0) lane = 1;
					const bucket = buckets.get(lane) ?? [];
					bucket.push({
						id: `n${index}`,
						observation
					});
					buckets.set(lane, bucket);
				});
				const laneList = [...buckets.keys()].sort((a, b) => a - b).map((number, index) => ({
					index,
					number,
					steps: buckets.get(number)
				}));
				const summed = /* @__PURE__ */ new Map();
				let itemCount = 0;
				let hitSteps = 0;
				for (const observation of sorted) {
					let stepTotal = 0;
					for (const [category, value] of Object.entries(observation.counts)) {
						summed.set(category, (summed.get(category) ?? 0) + value);
						stepTotal += value;
					}
					if (stepTotal > 0) hitSteps += 1;
					itemCount += stepTotal;
				}
				const totals = [...summed.entries()].sort((a, b) => b[1] - a[1] || weightOf(a[0]) - weightOf(b[0]));
				const byCategory = /* @__PURE__ */ new Map();
				for (const laneItem of laneList) for (const step of laneItem.steps) for (const [category, value] of Object.entries(step.observation.counts)) {
					if (value <= 0) continue;
					const group = byCategory.get(category) ?? {
						items: 0,
						steps: []
					};
					group.items += value;
					group.steps.push({
						lane: laneItem,
						step,
						count: value
					});
					byCategory.set(category, group);
				}
				return {
					lanes: laneList,
					totals,
					groups: [...byCategory.entries()].map(([category, group]) => ({
						category,
						items: group.items,
						steps: group.steps
					})).sort((a, b) => b.items - a.items || weightOf(a.category) - weightOf(b.category)),
					itemCount,
					hitSteps,
					count: sorted.length
				};
			}, [observations]);
			if (count === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: "dshgb-pcard dshgb-flow",
				children: showHead ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("header", {
					className: "dshgb-flow-head",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: t("flow.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-flow-note",
						children: t("flow.empty")
					})] })
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dshgb-flow-empty",
					children: t("flow.empty")
				})
			});
			const activeFilter = filter !== null && totals.some(([category]) => category === filter) ? filter : null;
			const visibleLanes = activeFilter === null ? lanes : lanes.map((lane) => ({
				...lane,
				steps: lane.steps.filter((step) => (step.observation.counts[activeFilter] ?? 0) > 0)
			})).filter((lane) => lane.steps.length > 0);
			const allExpanded = visibleLanes.length > 0 && visibleLanes.every((lane) => expanded.has(lane.number));
			const chooseFilter = (next) => {
				if (next === activeFilter) return;
				setFilter(next);
				setSelected(null);
				setExpanded(/* @__PURE__ */ new Set());
			};
			const toggleAll = () => {
				setExpanded(allExpanded ? /* @__PURE__ */ new Set() : new Set(visibleLanes.map((lane) => lane.number)));
			};
			const toggleLane = (number) => {
				const closing = expanded.has(number);
				const next = new Set(expanded);
				if (closing) next.delete(number);
				else next.add(number);
				setExpanded(next);
				if (closing) setSelected(null);
			};
			const anythingOpen = view === "time" ? visibleLanes.some((lane) => expanded.has(lane.number)) : openCat !== null;
			const collapseEverything = () => {
				setExpanded(/* @__PURE__ */ new Set());
				setSelected(null);
				setOpenCat(null);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "dshgb-pcard dshgb-flow",
				"data-view": view,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-flow-bar",
						children: [showHead && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-flow-title",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: t("flow.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-flow-note",
								children: t("flow.note")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-flow-tabs",
							role: "tablist",
							"aria-label": t("flow.view.label"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": view === "time",
								className: "dshgb-flow-tab",
								"data-active": view === "time" ? "true" : void 0,
								onClick: () => {
									setView("time");
								},
								children: t("flow.view.time")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": view === "category",
								className: "dshgb-flow-tab",
								"data-active": view === "category" ? "true" : void 0,
								onClick: () => {
									setView("category");
								},
								children: t("flow.view.category")
							})]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-flow-summary",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-flow-sumline",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-flow-bignum",
								children: itemCount
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-flow-sumtext",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-flow-sumtitle",
									children: t("flow.summary.title").replace("{steps}", String(hitSteps))
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-flow-sumsub",
									children: t("flow.summary.sub").replace("{n}", String(count))
								})]
							})]
						}), view === "time" && totals.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-flow-filters",
							role: "group",
							"aria-label": t("flow.filter"),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-flow-filterlabel",
									children: t("flow.filter")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshgb-flow-filter",
									"data-active": activeFilter === null ? "true" : void 0,
									"aria-pressed": activeFilter === null,
									onClick: () => {
										chooseFilter(null);
									},
									children: t("flow.filter.all").replace("{n}", String(itemCount))
								}),
								totals.map(([category, value]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "dshgb-flow-filter",
									"data-active": activeFilter === category ? "true" : void 0,
									"aria-pressed": activeFilter === category,
									onClick: () => {
										chooseFilter(category);
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-flow-dot",
											style: { background: colorOf(category) }
										}),
										t(`category.${category}`),
										" ",
										value
									]
								}, category))
							]
						})]
					}),
					view === "time" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-flow-turnbar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: activeFilter === null ? t("flow.timeline.meta").replace("{n}", String(lanes.length)) : t("flow.filter.meta").replace("{name}", t(`category.${activeFilter}`)).replace("{n}", String(visibleLanes.length)) }), visibleLanes.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-flow-linkbtn",
							onClick: toggleAll,
							children: allExpanded ? t("flow.collapseAll") : t("flow.expandAll")
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshgb-flow-turns",
						children: [...visibleLanes].reverse().map((lane) => {
							const open = expanded.has(lane.number);
							const laneTotals = totalsOf(lane.steps);
							const laneItems = laneTotals.reduce((sum, [, value]) => sum + value, 0);
							const first = lane.steps[0].observation.at;
							const last = lane.steps[lane.steps.length - 1].observation.at;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
								className: "dshgb-flow-lane",
								"data-open": open ? "true" : "false",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "dshgb-flow-lanehead",
									"aria-expanded": open,
									onClick: () => {
										toggleLane(lane.number);
									},
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-flow-lanename",
											children: t("flow.turn").replace("{n}", String(lane.number))
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshgb-flow-lanerange",
											children: [
												clock(first, false),
												" – ",
												clock(last, false)
											]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-flow-lanecats",
											children: laneTotals.map(([category, value]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshgb-flow-tag",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-flow-dot",
														style: { background: colorOf(category) }
													}),
													t(`category.${category}`),
													" ×",
													value
												]
											}, category))
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-flow-lanemeta",
											children: laneItems > 0 ? t("flow.turnMeta").replace("{steps}", String(lane.steps.length)).replace("{items}", String(laneItems)) : t("flow.turnMeta.clean").replace("{steps}", String(lane.steps.length))
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-flow-chev",
											"aria-hidden": "true",
											children: open ? "▴" : "▾"
										})
									]
								}), open && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
									className: "dshgb-flow-steps",
									children: lane.steps.map((step) => {
										const observation = step.observation;
										const kind = observation.kind ?? "system";
										const style = KIND_STYLE[kind] ?? KIND_STYLE.system;
										const isOpen = selected === step.id;
										const entries = categoriesOf(observation.counts);
										const stepItems = entries.reduce((sum, [, value]) => sum + value, 0);
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
											className: "dshgb-flow-step",
											"data-open": isOpen ? "true" : "false",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "dshgb-flow-node",
												"aria-expanded": isOpen,
												onClick: () => {
													setSelected(isOpen ? null : step.id);
												},
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-flow-glyph",
														style: {
															background: style.bg,
															color: style.color
														},
														children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { kind })
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-flow-time",
														children: clock(observation.at)
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "dshgb-flow-what",
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: t(STEP_KEY[kind]) }),
															observation.tool !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: "dshgb-flow-tool",
																children: observation.tool
															}),
															observation.error === true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																className: "dshgb-flow-badge",
																children: t("workflow.detail.errorYes")
															})
														]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-flow-hits",
														"data-zero": stepItems === 0 ? "true" : void 0,
														children: stepItems === 0 ? "—" : t("flow.hits").replace("{n}", String(stepItems))
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-flow-chev",
														"aria-hidden": "true",
														children: isOpen ? "▴" : "▾"
													})
												]
											}), isOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "dshgb-flow-detail",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
														className: "dshgb-flow-props",
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("workflow.detail.time") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: clock(observation.at) })] }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("workflow.detail.turn") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: t("flow.turn").replace("{n}", String(lane.number)) })] }),
															/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("workflow.detail.status") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
																"data-error": observation.error === true ? "true" : void 0,
																children: observation.error === true ? t("workflow.detail.errorYes") : t("workflow.detail.ok")
															})] })
														]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
														className: "dshgb-flow-breakdown",
														children: entries.map(([category, value]) => {
															const share = observation.total === 0 ? 0 : Math.round(value / observation.total * 100);
															return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
																className: "dshgb-flow-meter",
																children: [
																	/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																		className: "dshgb-flow-meterlabel",
																		children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																			className: "dshgb-flow-dot",
																			style: { background: colorOf(category) }
																		}), t(`category.${category}`)]
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																		className: "dshgb-flow-metertrack",
																		children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																			className: "dshgb-flow-meterfill",
																			style: {
																				width: `${Math.max(4, share)}%`,
																				background: colorOf(category)
																			}
																		})
																	}),
																	/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
																		className: "dshgb-flow-metervalue",
																		children: ["×", value]
																	})
																]
															}, category);
														})
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
														className: "dshgb-flow-detailnote",
														children: t("workflow.detail.note")
													})
												]
											})]
										}, step.id);
									})
								})]
							}, lane.number);
						})
					})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-flow-catlead",
						children: groups.length === 0 ? t("flow.category.empty") : t("flow.category.lead")
					}), groups.map((group) => {
						const open = openCat === group.category;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-flow-catblock",
							"data-open": open ? "true" : "false",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dshgb-flow-cathead",
								"aria-expanded": open,
								onClick: () => {
									setOpenCat(open ? null : group.category);
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-flow-catdot",
										style: { background: colorOf(group.category) }
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-flow-catname",
										children: t(`category.${group.category}`)
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-flow-catcount",
										children: t("flow.category.meta").replace("{items}", String(group.items)).replace("{steps}", String(group.steps.length))
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-flow-chev",
										"aria-hidden": "true",
										children: open ? "▴" : "▾"
									})
								]
							}), open && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: "dshgb-flow-catlist",
								children: [...group.steps].reverse().map(({ lane, step, count: hits }) => {
									const observation = step.observation;
									const kind = observation.kind ?? "system";
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
										className: "dshgb-flow-catrow",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-flow-time",
												children: clock(observation.at)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshgb-flow-what",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: t(STEP_KEY[kind]) }), observation.tool !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-flow-tool",
													children: observation.tool
												})]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-flow-catturn",
												children: t("flow.turn").replace("{n}", String(lane.number))
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-flow-catcount-cell",
												children: t("flow.hits").replace("{n}", String(hits))
											})
										]
									}, step.id);
								})
							})]
						}, group.category);
					})] }),
					anythingOpen && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "dshgb-flow-float",
						onClick: collapseEverything,
						"aria-label": t("flow.quickCollapse"),
						title: t("flow.quickCollapse"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							viewBox: "0 0 24 24",
							fill: "none",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: "M6 13l6-6 6 6M6 19l6-6 6 6",
								stroke: "currentColor",
								strokeWidth: "2.1",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						}), t("flow.quickCollapse")]
					})
				]
			});
		}
		/** A glyph for a kind. */
		function Glyph({ kind }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: KIND_STYLE[kind].glyph,
					stroke: "currentColor",
					strokeWidth: "1.9",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		// src/client/detector/rules/dictionary.ts
		/**
		* User-declared terms as rules. Each entry becomes one case-insensitive rule
		* with a word-boundary-ish edge: a term that sits inside a longer alphanumeric
		* token (an id, a domain name) is almost never what the user meant.
		*
		* Escaping discipline: the entry is a **literal** — every regex metacharacter
		* in it is escaped, so `C++` matches `C++` and not "C followed by anything".
		*/
		function escapeLiteral(value) {
			return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}
		/**
		* Rules built from the dictionary. One per entry; the id embeds a sanitized
		* fragment of the term so the UI can tell two entries apart without showing
		* the raw value (which would defeat the masking discipline if a log printed it).
		*/
		function dictionaryRules(entries) {
			return entries.map((entry) => {
				const rule = {
					id: `dictionary.${entry.category}.${hashTerm(entry.value)}`,
					label: entry.note !== void 0 ? `自定义：${entry.note}` : "自定义词条",
					category: entry.category,
					confidence: "high",
					defaultChecked: true,
					reason: "dictionary",
					fromDictionary: true,
					pattern: new RegExp(`(?<![0-9A-Za-z])(?:${escapeLiteral(entry.value)})(?![0-9A-Za-z])`, "gi")
				};
				if (entry.note !== void 0) rule.dictionaryNote = entry.note;
				if (entry.replacement !== void 0) rule.dictionaryReplacement = entry.replacement;
				if (entry.replacementText !== void 0) rule.dictionaryText = entry.replacementText;
				return rule;
			});
		}
		/** djb2 over the term; short, deterministic, non-reversible (it is the value's hash, not the value). */
		function hashTerm(value) {
			let hash = 5381;
			for (let i = 0; i < value.length; i += 1) hash = (hash << 5) + hash + value.charCodeAt(i) | 0;
			return (hash >>> 0).toString(36);
		}
		// src/client/detector/rules.gitleaks.ts
		const GITLEAKS_RULES = [
			{
				id: "gl.1password-secret-key",
				pattern: "\\bA3-[A-Z0-9]{6}-(?:(?:[A-Z0-9]{11})|(?:[A-Z0-9]{6}-[A-Z0-9]{5}))-[A-Z0-9]{5}-[A-Z0-9]{5}-[A-Z0-9]{5}\\b",
				flags: "",
				entropy: 3.8,
				keywords: ["a3-"],
				allow: []
			},
			{
				id: "gl.1password-service-account-token",
				pattern: "ops_eyJ[a-zA-Z0-9+/]{250,}={0,3}",
				flags: "",
				entropy: 4,
				keywords: ["ops_"],
				allow: []
			},
			{
				id: "gl.adafruit-api-key",
				pattern: "[\\w.-]{0,50}?(?:adafruit)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["adafruit"],
				allow: []
			},
			{
				id: "gl.adobe-client-id",
				pattern: "[\\w.-]{0,50}?(?:adobe)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["adobe"],
				allow: []
			},
			{
				id: "gl.adobe-client-secret",
				pattern: "\\b(p8e-[a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["p8e-"],
				allow: []
			},
			{
				id: "gl.age-secret-key",
				pattern: "AGE-SECRET-KEY-1[QPZRY9X8GF2TVDW0S3JN54KHCE6MUA7L]{58}",
				flags: "",
				keywords: ["age-secret-key-1"],
				allow: []
			},
			{
				id: "gl.airtable-api-key",
				pattern: "[\\w.-]{0,50}?(?:airtable)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{17})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["airtable"],
				allow: []
			},
			{
				id: "gl.airtable-personnal-access-token",
				pattern: "\\b(pat[[:alnum:]]{14}\\.[a-f0-9]{64})\\b",
				flags: "",
				keywords: ["airtable"],
				allow: []
			},
			{
				id: "gl.algolia-api-key",
				pattern: "[\\w.-]{0,50}?(?:algolia)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["algolia"],
				allow: []
			},
			{
				id: "gl.alibaba-access-key-id",
				pattern: "\\b(LTAI[a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["ltai"],
				allow: []
			},
			{
				id: "gl.alibaba-secret-key",
				pattern: "[\\w.-]{0,50}?(?:alibaba)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{30})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["alibaba"],
				allow: []
			},
			{
				id: "gl.anthropic-admin-api-key",
				pattern: "\\b(sk-ant-admin01-[a-zA-Z0-9_\\-]{93}AA)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				keywords: ["sk-ant-admin01"],
				allow: []
			},
			{
				id: "gl.anthropic-api-key",
				pattern: "\\b(sk-ant-api03-[a-zA-Z0-9_\\-]{93}AA)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				keywords: ["sk-ant-api03"],
				allow: []
			},
			{
				id: "gl.artifactory-api-key",
				pattern: "\\bAKCp[A-Za-z0-9]{69}\\b",
				flags: "",
				entropy: 4.5,
				keywords: ["akcp"],
				allow: []
			},
			{
				id: "gl.artifactory-reference-token",
				pattern: "\\bcmVmd[A-Za-z0-9]{59}\\b",
				flags: "",
				entropy: 4.5,
				keywords: ["cmvmd"],
				allow: []
			},
			{
				id: "gl.asana-client-id",
				pattern: "[\\w.-]{0,50}?(?:asana)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["asana"],
				allow: []
			},
			{
				id: "gl.asana-client-secret",
				pattern: "[\\w.-]{0,50}?(?:asana)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["asana"],
				allow: []
			},
			{
				id: "gl.atlassian-api-token",
				pattern: "[\\w.-]{0,50}?(?:(?:ATLASSIAN|[Aa]tlassian)|(?:CONFLUENCE|[Cc]onfluence)|(?:JIRA|[Jj]ira))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20}[a-f0-9]{4})(?:[\\x60'\"\\s;]|\\\\[nr]|$)|\\b(ATATT3[A-Za-z0-9_\\-=]{186})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3.5,
				keywords: [
					"atlassian",
					"confluence",
					"jira",
					"atatt3"
				],
				allow: []
			},
			{
				id: "gl.authress-service-client-access-key",
				pattern: "\\b((?:sc|ext|scauth|authress)_[a-z0-9]{5,30}\\.[a-z0-9]{4,6}\\.(?:acc)[_-][a-z0-9-]{10,32}\\.[a-z0-9+/_=-]{30,120})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: [
					"sc_",
					"ext_",
					"scauth_",
					"authress_"
				],
				allow: []
			},
			{
				id: "gl.aws-access-token",
				pattern: "\\b((?:A3T[A-Z0-9]|AKIA|ASIA|ABIA|ACCA)[A-Z2-7]{16})\\b",
				flags: "",
				entropy: 3,
				keywords: [
					"a3t",
					"akia",
					"asia",
					"abia",
					"acca"
				],
				allow: [".+EXAMPLE$"]
			},
			{
				id: "gl.aws-amazon-bedrock-api-key-long-lived",
				pattern: "\\b(ABSK[A-Za-z0-9+/]{109,269}={0,2})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["absk"],
				allow: []
			},
			{
				id: "gl.aws-amazon-bedrock-api-key-short-lived",
				pattern: "bedrock-api-key-YmVkcm9jay5hbWF6b25hd3MuY29t",
				flags: "",
				entropy: 3,
				keywords: ["bedrock-api-key-"],
				allow: []
			},
			{
				id: "gl.azure-ad-client-secret",
				pattern: "(?:^|[\\\\'\"\\x60\\s>=:(,)])([a-zA-Z0-9_~.]{3}\\dQ~[a-zA-Z0-9_~.-]{31,34})(?:$|[\\\\'\"\\x60\\s<),])",
				flags: "",
				entropy: 3,
				keywords: ["q~"],
				allow: []
			},
			{
				id: "gl.beamer-api-token",
				pattern: "[\\w.-]{0,50}?(?:beamer)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(b_[a-z0-9=_\\-]{44})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["beamer"],
				allow: []
			},
			{
				id: "gl.bitbucket-client-id",
				pattern: "[\\w.-]{0,50}?(?:bitbucket)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["bitbucket"],
				allow: []
			},
			{
				id: "gl.bitbucket-client-secret",
				pattern: "[\\w.-]{0,50}?(?:bitbucket)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["bitbucket"],
				allow: []
			},
			{
				id: "gl.bittrex-access-key",
				pattern: "[\\w.-]{0,50}?(?:bittrex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["bittrex"],
				allow: []
			},
			{
				id: "gl.bittrex-secret-key",
				pattern: "[\\w.-]{0,50}?(?:bittrex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["bittrex"],
				allow: []
			},
			{
				id: "gl.cisco-meraki-api-key",
				pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:(?:[Mm]eraki|MERAKI))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["meraki"],
				allow: []
			},
			{
				id: "gl.clickhouse-cloud-api-secret-key",
				pattern: "\\b(4b1d[A-Za-z0-9]{38})\\b",
				flags: "",
				entropy: 3,
				keywords: ["4b1d"],
				allow: []
			},
			{
				id: "gl.clojars-api-token",
				pattern: "CLOJARS_[a-z0-9]{60}",
				flags: "i",
				entropy: 2,
				keywords: ["clojars_"],
				allow: []
			},
			{
				id: "gl.cloudflare-api-key",
				pattern: "[\\w.-]{0,50}?(?:cloudflare)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["cloudflare"],
				allow: []
			},
			{
				id: "gl.cloudflare-global-api-key",
				pattern: "[\\w.-]{0,50}?(?:cloudflare)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{37})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["cloudflare"],
				allow: []
			},
			{
				id: "gl.cloudflare-origin-ca-key",
				pattern: "\\b(v1\\.0-[a-f0-9]{24}-[a-f0-9]{146})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["cloudflare", "v1.0-"],
				allow: []
			},
			{
				id: "gl.codecov-access-token",
				pattern: "[\\w.-]{0,50}?(?:codecov)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["codecov"],
				allow: []
			},
			{
				id: "gl.cohere-api-token",
				pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:cohere|CO_API_KEY)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-zA-Z0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 4,
				keywords: ["cohere", "co_api_key"],
				allow: []
			},
			{
				id: "gl.coinbase-access-token",
				pattern: "[\\w.-]{0,50}?(?:coinbase)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["coinbase"],
				allow: []
			},
			{
				id: "gl.confluent-access-token",
				pattern: "[\\w.-]{0,50}?(?:confluent)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["confluent"],
				allow: []
			},
			{
				id: "gl.confluent-secret-key",
				pattern: "[\\w.-]{0,50}?(?:confluent)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["confluent"],
				allow: []
			},
			{
				id: "gl.contentful-delivery-api-token",
				pattern: "[\\w.-]{0,50}?(?:contentful)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{43})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["contentful"],
				allow: []
			},
			{
				id: "gl.curl-auth-header",
				pattern: "\\bcurl\\b(?:.*?|.*?(?:[\\r\\n]{1,2}.*?){1,5})[ \\t\\n\\r](?:-H|--header)(?:=|[ \\t]{0,5})(?:\"(?:Authorization:[ \\t]{0,5}(?:Basic[ \\t]([a-z0-9+/]{8,}={0,3})|(?:Bearer|(?:Api-)?Token)[ \\t]([\\w=~@.+/-]{8,})|([\\w=~@.+/-]{8,}))|(?:(?:X-(?:[a-z]+-)?)?(?:Api-?)?(?:Key|Token)):[ \\t]{0,5}([\\w=~@.+/-]{8,}))\"|'(?:Authorization:[ \\t]{0,5}(?:Basic[ \\t]([a-z0-9+/]{8,}={0,3})|(?:Bearer|(?:Api-)?Token)[ \\t]([\\w=~@.+/-]{8,})|([\\w=~@.+/-]{8,}))|(?:(?:X-(?:[a-z]+-)?)?(?:Api-?)?(?:Key|Token)):[ \\t]{0,5}([\\w=~@.+/-]{8,}))')(?:\\B|\\s|$)",
				flags: "i",
				entropy: 2.75,
				keywords: ["curl"],
				allow: []
			},
			{
				id: "gl.curl-auth-user",
				pattern: "\\bcurl\\b(?:.*|.*(?:[\\r\\n]{1,2}.*){1,5})[ \\t\\n\\r](?:-u|--user)(?:=|[ \\t]{0,5})(\"(:[^\"]{3,}|[^:\"]{3,}:|[^:\"]{3,}:[^\"]{3,})\"|'([^:']{3,}:[^']{3,})'|((?:\"[^\"]{3,}\"|'[^']{3,}'|[\\w$@.-]+):(?:\"[^\"]{3,}\"|'[^']{3,}'|[\\w${}@.-]+)))(?:\\s|$)",
				flags: "",
				entropy: 2,
				keywords: ["curl"],
				allow: [
					"hash:4b439fa365473f9f",
					"hash:8c5f24b5cc02719d",
					"[^:]+:\\[[^]]+]",
					"hash:3ec53c162bf705fc"
				]
			},
			{
				id: "gl.databricks-api-token",
				pattern: "\\b(dapi[a-f0-9]{32}(?:-\\d)?)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["dapi"],
				allow: []
			},
			{
				id: "gl.datadog-access-token",
				pattern: "[\\w.-]{0,50}?(?:datadog)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["datadog"],
				allow: []
			},
			{
				id: "gl.defined-networking-api-token",
				pattern: "[\\w.-]{0,50}?(?:dnkey)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(dnkey-[a-z0-9=_\\-]{26}-[a-z0-9=_\\-]{52})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["dnkey"],
				allow: []
			},
			{
				id: "gl.digitalocean-access-token",
				pattern: "\\b(doo_v1_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["doo_v1_"],
				allow: []
			},
			{
				id: "gl.digitalocean-pat",
				pattern: "\\b(dop_v1_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["dop_v1_"],
				allow: []
			},
			{
				id: "gl.digitalocean-refresh-token",
				pattern: "\\b(dor_v1_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["dor_v1_"],
				allow: []
			},
			{
				id: "gl.discord-api-token",
				pattern: "[\\w.-]{0,50}?(?:discord)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["discord"],
				allow: []
			},
			{
				id: "gl.discord-client-id",
				pattern: "[\\w.-]{0,50}?(?:discord)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{18})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["discord"],
				allow: []
			},
			{
				id: "gl.discord-client-secret",
				pattern: "[\\w.-]{0,50}?(?:discord)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["discord"],
				allow: []
			},
			{
				id: "gl.doppler-api-token",
				pattern: "dp\\.pt\\.[a-z0-9]{43}",
				flags: "i",
				entropy: 2,
				keywords: ["dp.pt."],
				allow: []
			},
			{
				id: "gl.droneci-access-token",
				pattern: "[\\w.-]{0,50}?(?:droneci)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["droneci"],
				allow: []
			},
			{
				id: "gl.dropbox-api-token",
				pattern: "[\\w.-]{0,50}?(?:dropbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{15})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["dropbox"],
				allow: []
			},
			{
				id: "gl.dropbox-long-lived-api-token",
				pattern: "[\\w.-]{0,50}?(?:dropbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{11}(AAAAAAAAAA)[a-z0-9\\-_=]{43})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["dropbox"],
				allow: []
			},
			{
				id: "gl.dropbox-short-lived-api-token",
				pattern: "[\\w.-]{0,50}?(?:dropbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(sl\\.[a-z0-9\\-=_]{135})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["dropbox"],
				allow: []
			},
			{
				id: "gl.duffel-api-token",
				pattern: "duffel_(?:test|live)_[a-z0-9_\\-=]{43}",
				flags: "i",
				entropy: 2,
				keywords: ["duffel_"],
				allow: []
			},
			{
				id: "gl.dynatrace-api-token",
				pattern: "dt0c01\\.[a-z0-9]{24}\\.[a-z0-9]{64}",
				flags: "i",
				entropy: 4,
				keywords: ["dt0c01."],
				allow: []
			},
			{
				id: "gl.easypost-api-token",
				pattern: "\\bEZAK[a-z0-9]{54}\\b",
				flags: "i",
				entropy: 2,
				keywords: ["ezak"],
				allow: []
			},
			{
				id: "gl.easypost-test-api-token",
				pattern: "\\bEZTK[a-z0-9]{54}\\b",
				flags: "i",
				entropy: 2,
				keywords: ["eztk"],
				allow: []
			},
			{
				id: "gl.etsy-access-token",
				pattern: "[\\w.-]{0,50}?(?:(?:ETSY|[Ee]tsy))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["etsy"],
				allow: []
			},
			{
				id: "gl.facebook-access-token",
				pattern: "\\b(\\d{15,16}(\\||%)[0-9a-z\\-_]{27,40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["facebook"],
				allow: []
			},
			{
				id: "gl.facebook-page-access-token",
				pattern: "\\b(EAA[MC][a-z0-9]{100,})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 4,
				keywords: ["eaam", "eaac"],
				allow: []
			},
			{
				id: "gl.facebook-secret",
				pattern: "[\\w.-]{0,50}?(?:facebook)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["facebook"],
				allow: []
			},
			{
				id: "gl.fastly-api-token",
				pattern: "[\\w.-]{0,50}?(?:fastly)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["fastly"],
				allow: []
			},
			{
				id: "gl.finicity-api-token",
				pattern: "[\\w.-]{0,50}?(?:finicity)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["finicity"],
				allow: []
			},
			{
				id: "gl.finicity-client-secret",
				pattern: "[\\w.-]{0,50}?(?:finicity)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["finicity"],
				allow: []
			},
			{
				id: "gl.finnhub-access-token",
				pattern: "[\\w.-]{0,50}?(?:finnhub)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["finnhub"],
				allow: []
			},
			{
				id: "gl.flickr-access-token",
				pattern: "[\\w.-]{0,50}?(?:flickr)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["flickr"],
				allow: []
			},
			{
				id: "gl.flutterwave-encryption-key",
				pattern: "FLWSECK_TEST-[a-h0-9]{12}",
				flags: "i",
				entropy: 2,
				keywords: ["flwseck_test"],
				allow: []
			},
			{
				id: "gl.flutterwave-public-key",
				pattern: "FLWPUBK_TEST-[a-h0-9]{32}-X",
				flags: "i",
				entropy: 2,
				keywords: ["flwpubk_test"],
				allow: []
			},
			{
				id: "gl.flutterwave-secret-key",
				pattern: "FLWSECK_TEST-[a-h0-9]{32}-X",
				flags: "i",
				entropy: 2,
				keywords: ["flwseck_test"],
				allow: []
			},
			{
				id: "gl.flyio-access-token",
				pattern: "\\b((?:fo1_[\\w-]{43}|fm1[ar]_[a-zA-Z0-9+\\/]{100,}={0,3}|fm2_[a-zA-Z0-9+\\/]{100,}={0,3}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 4,
				keywords: [
					"fo1_",
					"fm1",
					"fm2_"
				],
				allow: []
			},
			{
				id: "gl.frameio-api-token",
				pattern: "fio-u-[a-z0-9\\-_=]{64}",
				flags: "i",
				keywords: ["fio-u-"],
				allow: []
			},
			{
				id: "gl.freshbooks-access-token",
				pattern: "[\\w.-]{0,50}?(?:freshbooks)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["freshbooks"],
				allow: []
			},
			{
				id: "gl.gcp-api-key",
				pattern: "\\b(AIza[\\w-]{35})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 4,
				keywords: ["aiza"],
				allow: [
					"hash:739ddd87d20ff850",
					"hash:f09512740efbcadd",
					"hash:0af7ca9d52c5906a",
					"hash:4e1351cbe54c5cf0",
					"hash:b8782c2e56a1596f",
					"hash:965bd60aae0c9c9f",
					"hash:1845a427a9706a7c",
					"hash:00d9b068ab995481",
					"hash:af8fab00fc361e05",
					"hash:722ef8d0f173f3a1",
					"hash:c8a510e91928fb92",
					"hash:1751c16caa2d7ad1",
					"hash:f50c0e72ff2eb25b",
					"hash:6a41f911b36487e2",
					"hash:8ee1d8478d9d4ab4",
					"hash:b188721196ab7e8e"
				]
			},
			{
				id: "gl.generic-api-key",
				pattern: "[\\w.-]{0,50}?(?:access|auth|(?:[Aa]pi|API)|credential|creds|key|passw(?:or)?d|secret|token)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([\\w.=-]{10,150}|[a-z0-9][a-z0-9+/]{11,}={0,3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3.5,
				keywords: [
					"access",
					"api",
					"auth",
					"key",
					"credential",
					"creds",
					"passwd",
					"password",
					"secret",
					"token"
				],
				allow: [
					"^[a-zA-Z_.-]+$",
					"hash:a817ed442510945e",
					"hash:4f5a363e8ef68a98",
					"hash:1d4655dd85a67969",
					"hash:b7a71774840bb9a3",
					"hash:56691f398835a8d2",
					"hash:448c63e79f2c10b3"
				]
			},
			{
				id: "gl.github-app-token",
				pattern: "(?:ghu|ghs)_[0-9a-zA-Z]{36}",
				flags: "",
				entropy: 3,
				keywords: ["ghu_", "ghs_"],
				allow: []
			},
			{
				id: "gl.github-fine-grained-pat",
				pattern: "github_pat_\\w{82}",
				flags: "",
				entropy: 3,
				keywords: ["github_pat_"],
				allow: []
			},
			{
				id: "gl.github-oauth",
				pattern: "gho_[0-9a-zA-Z]{36}",
				flags: "",
				entropy: 3,
				keywords: ["gho_"],
				allow: []
			},
			{
				id: "gl.github-pat",
				pattern: "ghp_[0-9a-zA-Z]{36}",
				flags: "",
				entropy: 3,
				keywords: ["ghp_"],
				allow: []
			},
			{
				id: "gl.github-refresh-token",
				pattern: "ghr_[0-9a-zA-Z]{36}",
				flags: "",
				entropy: 3,
				keywords: ["ghr_"],
				allow: []
			},
			{
				id: "gl.gitlab-cicd-job-token",
				pattern: "glcbt-[0-9a-zA-Z]{1,5}_[0-9a-zA-Z_-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["glcbt-"],
				allow: []
			},
			{
				id: "gl.gitlab-deploy-token",
				pattern: "gldt-[0-9a-zA-Z_\\-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["gldt-"],
				allow: []
			},
			{
				id: "gl.gitlab-feature-flag-client-token",
				pattern: "glffct-[0-9a-zA-Z_\\-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["glffct-"],
				allow: []
			},
			{
				id: "gl.gitlab-feed-token",
				pattern: "glft-[0-9a-zA-Z_\\-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["glft-"],
				allow: []
			},
			{
				id: "gl.gitlab-incoming-mail-token",
				pattern: "glimt-[0-9a-zA-Z_\\-]{25}",
				flags: "",
				entropy: 3,
				keywords: ["glimt-"],
				allow: []
			},
			{
				id: "gl.gitlab-kubernetes-agent-token",
				pattern: "glagent-[0-9a-zA-Z_\\-]{50}",
				flags: "",
				entropy: 3,
				keywords: ["glagent-"],
				allow: []
			},
			{
				id: "gl.gitlab-oauth-app-secret",
				pattern: "gloas-[0-9a-zA-Z_\\-]{64}",
				flags: "",
				entropy: 3,
				keywords: ["gloas-"],
				allow: []
			},
			{
				id: "gl.gitlab-pat",
				pattern: "glpat-[\\w-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["glpat-"],
				allow: []
			},
			{
				id: "gl.gitlab-pat-routable",
				pattern: "\\bglpat-[0-9a-zA-Z_-]{27,300}\\.[0-9a-z]{2}[0-9a-z]{7}\\b",
				flags: "",
				entropy: 4,
				keywords: ["glpat-"],
				allow: []
			},
			{
				id: "gl.gitlab-ptt",
				pattern: "glptt-[0-9a-f]{40}",
				flags: "",
				entropy: 3,
				keywords: ["glptt-"],
				allow: []
			},
			{
				id: "gl.gitlab-rrt",
				pattern: "GR1348941[\\w-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["gr1348941"],
				allow: []
			},
			{
				id: "gl.gitlab-runner-authentication-token",
				pattern: "glrt-[0-9a-zA-Z_\\-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["glrt-"],
				allow: []
			},
			{
				id: "gl.gitlab-runner-authentication-token-routable",
				pattern: "\\bglrt-t\\d_[0-9a-zA-Z_\\-]{27,300}\\.[0-9a-z]{2}[0-9a-z]{7}\\b",
				flags: "",
				entropy: 4,
				keywords: ["glrt-"],
				allow: []
			},
			{
				id: "gl.gitlab-scim-token",
				pattern: "glsoat-[0-9a-zA-Z_\\-]{20}",
				flags: "",
				entropy: 3,
				keywords: ["glsoat-"],
				allow: []
			},
			{
				id: "gl.gitlab-session-cookie",
				pattern: "_gitlab_session=[0-9a-z]{32}",
				flags: "",
				entropy: 3,
				keywords: ["_gitlab_session="],
				allow: []
			},
			{
				id: "gl.gitter-access-token",
				pattern: "[\\w.-]{0,50}?(?:gitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["gitter"],
				allow: []
			},
			{
				id: "gl.gocardless-api-token",
				pattern: "[\\w.-]{0,50}?(?:gocardless)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(live_[a-z0-9\\-_=]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["live_", "gocardless"],
				allow: []
			},
			{
				id: "gl.grafana-api-key",
				pattern: "\\b(eyJrIjoi[A-Za-z0-9]{70,400}={0,3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["eyjrijoi"],
				allow: []
			},
			{
				id: "gl.grafana-cloud-api-token",
				pattern: "\\b(glc_[A-Za-z0-9+/]{32,400}={0,3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["glc_"],
				allow: []
			},
			{
				id: "gl.grafana-service-account-token",
				pattern: "\\b(glsa_[A-Za-z0-9]{32}_[A-Fa-f0-9]{8})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["glsa_"],
				allow: []
			},
			{
				id: "gl.harness-api-key",
				pattern: "(?:pat|sat)\\.[a-zA-Z0-9_-]{22}\\.[a-zA-Z0-9]{24}\\.[a-zA-Z0-9]{20}",
				flags: "",
				keywords: ["pat.", "sat."],
				allow: []
			},
			{
				id: "gl.hashicorp-tf-api-token",
				pattern: "[a-z0-9]{14}\\.(?:atlasv1)\\.[a-z0-9\\-_=]{60,70}",
				flags: "i",
				entropy: 3.5,
				keywords: ["atlasv1"],
				allow: []
			},
			{
				id: "gl.heroku-api-key",
				pattern: "[\\w.-]{0,50}?(?:heroku)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["heroku"],
				allow: []
			},
			{
				id: "gl.heroku-api-key-v2",
				pattern: "\\b((HRKU-AA[0-9a-zA-Z_-]{58}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 4,
				keywords: ["hrku-aa"],
				allow: []
			},
			{
				id: "gl.hubspot-api-key",
				pattern: "[\\w.-]{0,50}?(?:hubspot)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9A-F]{8}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["hubspot"],
				allow: []
			},
			{
				id: "gl.huggingface-access-token",
				pattern: "\\b(hf_(?:[a-z]{34}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["hf_"],
				allow: []
			},
			{
				id: "gl.huggingface-organization-api-token",
				pattern: "\\b(api_org_(?:[a-z]{34}))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["api_org_"],
				allow: []
			},
			{
				id: "gl.infracost-api-token",
				pattern: "\\b(ico-[a-zA-Z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["ico-"],
				allow: []
			},
			{
				id: "gl.intercom-api-key",
				pattern: "[\\w.-]{0,50}?(?:intercom)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{60})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["intercom"],
				allow: []
			},
			{
				id: "gl.intra42-client-secret",
				pattern: "\\b(s-s4t2(?:ud|af)-[abcdef0123456789]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: [
					"intra",
					"s-s4t2ud-",
					"s-s4t2af-"
				],
				allow: []
			},
			{
				id: "gl.jfrog-api-key",
				pattern: "[\\w.-]{0,50}?(?:jfrog|artifactory|bintray|xray)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{73})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"jfrog",
					"artifactory",
					"bintray",
					"xray"
				],
				allow: []
			},
			{
				id: "gl.jfrog-identity-token",
				pattern: "[\\w.-]{0,50}?(?:jfrog|artifactory|bintray|xray)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"jfrog",
					"artifactory",
					"bintray",
					"xray"
				],
				allow: []
			},
			{
				id: "gl.jwt",
				pattern: "\\b(ey[a-zA-Z0-9]{17,}\\.ey[a-zA-Z0-9\\/\\\\_-]{17,}\\.(?:[a-zA-Z0-9\\/\\\\_-]{10,}={0,2})?)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["ey"],
				allow: []
			},
			{
				id: "gl.jwt-base64",
				pattern: "\\bZXlK(?:(?<alg>aGJHY2lPaU)|(?<apu>aGNIVWlPaU)|(?<apv>aGNIWWlPaU)|(?<aud>aGRXUWlPaU)|(?<b64>aU5qUWlP)|(?<crit>amNtbDBJanBi)|(?<cty>amRIa2lPaU)|(?<epk>bGNHc2lPbn)|(?<enc>bGJtTWlPaU)|(?<jku>cWEzVWlPaU)|(?<jwk>cWQyc2lPb)|(?<iss>cGMzTWlPaU)|(?<iv>cGRpSTZJ)|(?<kid>cmFXUWlP)|(?<key_ops>clpYbGZiM0J6SWpwY)|(?<kty>cmRIa2lPaUp)|(?<nonce>dWIyNWpaU0k2)|(?<p2c>d01tTWlP)|(?<p2s>d01uTWlPaU)|(?<ppt>d2NIUWlPaU)|(?<sub>emRXSWlPaU)|(?<svt>emRuUWlP)|(?<tag>MFlXY2lPaU)|(?<typ>MGVYQWlPaUp)|(?<url>MWNtd2l)|(?<use>MWMyVWlPaUp)|(?<ver>MlpYSWlPaU)|(?<version>MlpYSnphVzl1SWpv)|(?<x>NElqb2)|(?<x5c>NE5XTWlP)|(?<x5t>NE5YUWlPaU)|(?<x5ts256>NE5YUWpVekkxTmlJNkl)|(?<x5u>NE5YVWlPaU)|(?<zip>NmFYQWlPaU))[a-zA-Z0-9\\/\\\\_+\\-\\r\\n]{40,}={0,2}",
				flags: "",
				entropy: 2,
				keywords: ["zxlk"],
				allow: []
			},
			{
				id: "gl.kraken-access-token",
				pattern: "[\\w.-]{0,50}?(?:kraken)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9\\/=_\\+\\-]{80,90})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["kraken"],
				allow: []
			},
			{
				id: "gl.kucoin-access-token",
				pattern: "[\\w.-]{0,50}?(?:kucoin)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["kucoin"],
				allow: []
			},
			{
				id: "gl.kucoin-secret-key",
				pattern: "[\\w.-]{0,50}?(?:kucoin)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["kucoin"],
				allow: []
			},
			{
				id: "gl.launchdarkly-access-token",
				pattern: "[\\w.-]{0,50}?(?:launchdarkly)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["launchdarkly"],
				allow: []
			},
			{
				id: "gl.linear-api-key",
				pattern: "lin_api_[a-z0-9]{40}",
				flags: "i",
				entropy: 2,
				keywords: ["lin_api_"],
				allow: []
			},
			{
				id: "gl.linear-client-secret",
				pattern: "[\\w.-]{0,50}?(?:linear)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["linear"],
				allow: []
			},
			{
				id: "gl.linkedin-client-id",
				pattern: "[\\w.-]{0,50}?(?:linked[_-]?in)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{14})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: [
					"linkedin",
					"linked_in",
					"linked-in"
				],
				allow: []
			},
			{
				id: "gl.linkedin-client-secret",
				pattern: "[\\w.-]{0,50}?(?:linked[_-]?in)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: [
					"linkedin",
					"linked_in",
					"linked-in"
				],
				allow: []
			},
			{
				id: "gl.lob-api-key",
				pattern: "[\\w.-]{0,50}?(?:lob)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}((live|test)_[a-f0-9]{35})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["test_", "live_"],
				allow: []
			},
			{
				id: "gl.lob-pub-api-key",
				pattern: "[\\w.-]{0,50}?(?:lob)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}((test|live)_pub_[a-f0-9]{31})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"test_pub",
					"live_pub",
					"_pub"
				],
				allow: []
			},
			{
				id: "gl.looker-client-id",
				pattern: "[\\w.-]{0,50}?(?:looker)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["looker"],
				allow: []
			},
			{
				id: "gl.looker-client-secret",
				pattern: "[\\w.-]{0,50}?(?:looker)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["looker"],
				allow: []
			},
			{
				id: "gl.mailchimp-api-key",
				pattern: "[\\w.-]{0,50}?(?:MailchimpSDK.initialize|mailchimp)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{32}-us\\d\\d)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["mailchimp"],
				allow: []
			},
			{
				id: "gl.mailgun-private-api-token",
				pattern: "[\\w.-]{0,50}?(?:mailgun)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(key-[a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["mailgun"],
				allow: []
			},
			{
				id: "gl.mailgun-pub-key",
				pattern: "[\\w.-]{0,50}?(?:mailgun)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(pubkey-[a-f0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["mailgun"],
				allow: []
			},
			{
				id: "gl.mailgun-signing-key",
				pattern: "[\\w.-]{0,50}?(?:mailgun)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-h0-9]{32}-[a-h0-9]{8}-[a-h0-9]{8})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["mailgun"],
				allow: []
			},
			{
				id: "gl.mapbox-api-token",
				pattern: "[\\w.-]{0,50}?(?:mapbox)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(pk\\.[a-z0-9]{60}\\.[a-z0-9]{22})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["mapbox"],
				allow: []
			},
			{
				id: "gl.mattermost-access-token",
				pattern: "[\\w.-]{0,50}?(?:mattermost)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{26})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["mattermost"],
				allow: []
			},
			{
				id: "gl.maxmind-license-key",
				pattern: "\\b([A-Za-z0-9]{6}_[A-Za-z0-9]{29}_mmk)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 4,
				keywords: ["_mmk"],
				allow: []
			},
			{
				id: "gl.messagebird-api-token",
				pattern: "[\\w.-]{0,50}?(?:message[_-]?bird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{25})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"messagebird",
					"message-bird",
					"message_bird"
				],
				allow: []
			},
			{
				id: "gl.messagebird-client-id",
				pattern: "[\\w.-]{0,50}?(?:message[_-]?bird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"messagebird",
					"message-bird",
					"message_bird"
				],
				allow: []
			},
			{
				id: "gl.microsoft-teams-webhook",
				pattern: "https://[a-z0-9]+\\.webhook\\.office\\.com/webhookb2/[a-z0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}@[a-z0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}/IncomingWebhook/[a-z0-9]{32}/[a-z0-9]{8}-([a-z0-9]{4}-){3}[a-z0-9]{12}",
				flags: "",
				keywords: [
					"webhook.office.com",
					"webhookb2",
					"incomingwebhook"
				],
				allow: []
			},
			{
				id: "gl.netlify-access-token",
				pattern: "[\\w.-]{0,50}?(?:netlify)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{40,46})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["netlify"],
				allow: []
			},
			{
				id: "gl.new-relic-browser-api-token",
				pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(NRJS-[a-f0-9]{19})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["nrjs-"],
				allow: []
			},
			{
				id: "gl.new-relic-insert-key",
				pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(NRII-[a-z0-9-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["nrii-"],
				allow: []
			},
			{
				id: "gl.new-relic-user-api-id",
				pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"new-relic",
					"newrelic",
					"new_relic"
				],
				allow: []
			},
			{
				id: "gl.new-relic-user-api-key",
				pattern: "[\\w.-]{0,50}?(?:new-relic|newrelic|new_relic)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(NRAK-[a-z0-9]{27})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["nrak"],
				allow: []
			},
			{
				id: "gl.notion-api-token",
				pattern: "\\b(ntn_[0-9]{11}[A-Za-z0-9]{32}[A-Za-z0-9]{3})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 4,
				keywords: ["ntn_"],
				allow: []
			},
			{
				id: "gl.npm-access-token",
				pattern: "\\b(npm_[a-z0-9]{36})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["npm_"],
				allow: []
			},
			{
				id: "gl.nytimes-access-token",
				pattern: "[\\w.-]{0,50}?(?:nytimes|new-york-times,|newyorktimes)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9=_\\-]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: [
					"nytimes",
					"new-york-times",
					"newyorktimes"
				],
				allow: []
			},
			{
				id: "gl.octopus-deploy-api-key",
				pattern: "\\b(API-[A-Z0-9]{26})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["api-"],
				allow: []
			},
			{
				id: "gl.okta-access-token",
				pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:(?:[Oo]kta|OKTA))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(00[\\w=\\-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 4,
				keywords: ["okta"],
				allow: []
			},
			{
				id: "gl.openai-api-key",
				pattern: "\\b(sk-(?:proj|svcacct|admin)-(?:[A-Za-z0-9_-]{74}|[A-Za-z0-9_-]{58})T3BlbkFJ(?:[A-Za-z0-9_-]{74}|[A-Za-z0-9_-]{58})\\b|sk-[a-zA-Z0-9]{20}T3BlbkFJ[a-zA-Z0-9]{20})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["t3blbkfj"],
				allow: []
			},
			{
				id: "gl.openshift-user-token",
				pattern: "\\b(sha256~[\\w-]{43})(?:[^\\w-]|$)",
				flags: "",
				entropy: 3.5,
				keywords: ["sha256~"],
				allow: []
			},
			{
				id: "gl.perplexity-api-key",
				pattern: "\\b(pplx-[a-zA-Z0-9]{48})(?:[\\x60'\"\\s;]|\\\\[nr]|$|\\b)",
				flags: "",
				entropy: 4,
				keywords: ["pplx-"],
				allow: []
			},
			{
				id: "gl.plaid-api-token",
				pattern: "[\\w.-]{0,50}?(?:plaid)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(access-(?:sandbox|development|production)-[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["plaid"],
				allow: []
			},
			{
				id: "gl.plaid-client-id",
				pattern: "[\\w.-]{0,50}?(?:plaid)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{24})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3.5,
				keywords: ["plaid"],
				allow: []
			},
			{
				id: "gl.plaid-secret-key",
				pattern: "[\\w.-]{0,50}?(?:plaid)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{30})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3.5,
				keywords: ["plaid"],
				allow: []
			},
			{
				id: "gl.planetscale-api-token",
				pattern: "\\b(pscale_tkn_[\\w=\\.-]{32,64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["pscale_tkn_"],
				allow: []
			},
			{
				id: "gl.planetscale-oauth-token",
				pattern: "\\b(pscale_oauth_[\\w=\\.-]{32,64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["pscale_oauth_"],
				allow: []
			},
			{
				id: "gl.planetscale-password",
				pattern: "\\b(pscale_pw_[\\w=\\.-]{32,64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["pscale_pw_"],
				allow: []
			},
			{
				id: "gl.postman-api-token",
				pattern: "\\b(PMAK-[a-f0-9]{24}\\-[a-f0-9]{34})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["pmak-"],
				allow: []
			},
			{
				id: "gl.prefect-api-token",
				pattern: "\\b(pnu_[a-zA-Z0-9]{36})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["pnu_"],
				allow: []
			},
			{
				id: "gl.private-key",
				pattern: "-----BEGIN[ A-Z0-9_-]{0,100}PRIVATE KEY(?: BLOCK)?-----[\\s\\S-]{64,}?KEY(?: BLOCK)?-----",
				flags: "i",
				keywords: ["-----begin"],
				allow: []
			},
			{
				id: "gl.privateai-api-token",
				pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:private[_-]?ai)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{32})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: [
					"privateai",
					"private_ai",
					"private-ai"
				],
				allow: []
			},
			{
				id: "gl.pulumi-api-token",
				pattern: "\\b(pul-[a-f0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["pul-"],
				allow: []
			},
			{
				id: "gl.pypi-upload-token",
				pattern: "pypi-AgEIcHlwaS5vcmc[\\w-]{50,1000}",
				flags: "",
				entropy: 3,
				keywords: ["pypi-ageichlwas5vcmc"],
				allow: []
			},
			{
				id: "gl.rapidapi-access-token",
				pattern: "[\\w.-]{0,50}?(?:rapidapi)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9_-]{50})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["rapidapi"],
				allow: []
			},
			{
				id: "gl.readme-api-token",
				pattern: "\\b(rdme_[a-z0-9]{70})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["rdme_"],
				allow: []
			},
			{
				id: "gl.rubygems-api-token",
				pattern: "\\b(rubygems_[a-f0-9]{48})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["rubygems_"],
				allow: []
			},
			{
				id: "gl.scalingo-api-token",
				pattern: "\\b(tk-us-[\\w-]{48})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["tk-us-"],
				allow: []
			},
			{
				id: "gl.sendbird-access-id",
				pattern: "[\\w.-]{0,50}?(?:sendbird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["sendbird"],
				allow: []
			},
			{
				id: "gl.sendbird-access-token",
				pattern: "[\\w.-]{0,50}?(?:sendbird)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["sendbird"],
				allow: []
			},
			{
				id: "gl.sendgrid-api-token",
				pattern: "\\b(SG\\.[a-z0-9=_\\-\\.]{66})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["sg."],
				allow: []
			},
			{
				id: "gl.sendinblue-api-token",
				pattern: "\\b(xkeysib-[a-f0-9]{64}\\-[a-z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 2,
				keywords: ["xkeysib-"],
				allow: []
			},
			{
				id: "gl.sentry-access-token",
				pattern: "[\\w.-]{0,50}?(?:sentry)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["sentry"],
				allow: []
			},
			{
				id: "gl.sentry-org-token",
				pattern: "\\bsntrys_eyJpYXQiO[a-zA-Z0-9+/]{10,200}(?:LCJyZWdpb25fdXJs|InJlZ2lvbl91cmwi|cmVnaW9uX3VybCI6)[a-zA-Z0-9+/]{10,200}={0,2}_[a-zA-Z0-9+/]{43}(?:[^a-zA-Z0-9+/]|$)",
				flags: "",
				entropy: 4.5,
				keywords: ["sntrys_eyjpyxqio"],
				allow: []
			},
			{
				id: "gl.sentry-user-token",
				pattern: "\\b(sntryu_[a-f0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3.5,
				keywords: ["sntryu_"],
				allow: []
			},
			{
				id: "gl.settlemint-application-access-token",
				pattern: "\\b(sm_aat_[a-zA-Z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["sm_aat"],
				allow: []
			},
			{
				id: "gl.settlemint-personal-access-token",
				pattern: "\\b(sm_pat_[a-zA-Z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["sm_pat"],
				allow: []
			},
			{
				id: "gl.settlemint-service-access-token",
				pattern: "\\b(sm_sat_[a-zA-Z0-9]{16})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 3,
				keywords: ["sm_sat"],
				allow: []
			},
			{
				id: "gl.shippo-api-token",
				pattern: "\\b(shippo_(?:live|test)_[a-fA-F0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["shippo_"],
				allow: []
			},
			{
				id: "gl.shopify-access-token",
				pattern: "shpat_[a-fA-F0-9]{32}",
				flags: "",
				entropy: 2,
				keywords: ["shpat_"],
				allow: []
			},
			{
				id: "gl.shopify-custom-access-token",
				pattern: "shpca_[a-fA-F0-9]{32}",
				flags: "",
				entropy: 2,
				keywords: ["shpca_"],
				allow: []
			},
			{
				id: "gl.shopify-private-app-access-token",
				pattern: "shppa_[a-fA-F0-9]{32}",
				flags: "",
				entropy: 2,
				keywords: ["shppa_"],
				allow: []
			},
			{
				id: "gl.shopify-shared-secret",
				pattern: "shpss_[a-fA-F0-9]{32}",
				flags: "",
				entropy: 2,
				keywords: ["shpss_"],
				allow: []
			},
			{
				id: "gl.sidekiq-secret",
				pattern: "[\\w.-]{0,50}?(?:BUNDLE_ENTERPRISE__CONTRIBSYS__COM|BUNDLE_GEMS__CONTRIBSYS__COM)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-f0-9]{8}:[a-f0-9]{8})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["bundle_enterprise__contribsys__com", "bundle_gems__contribsys__com"],
				allow: []
			},
			{
				id: "gl.sidekiq-sensitive-url",
				pattern: "\\bhttps?://([a-f0-9]{8}:[a-f0-9]{8})@(?:gems.contribsys.com|enterprise.contribsys.com)(?:[\\/|\\#|\\?|:]|$)",
				flags: "i",
				keywords: ["gems.contribsys.com", "enterprise.contribsys.com"],
				allow: []
			},
			{
				id: "gl.slack-app-token",
				pattern: "xapp-\\d-[A-Z0-9]+-\\d+-[a-z0-9]+",
				flags: "i",
				entropy: 2,
				keywords: ["xapp"],
				allow: []
			},
			{
				id: "gl.slack-bot-token",
				pattern: "xoxb-[0-9]{10,13}-[0-9]{10,13}[a-zA-Z0-9-]*",
				flags: "",
				entropy: 3,
				keywords: ["xoxb"],
				allow: []
			},
			{
				id: "gl.slack-config-access-token",
				pattern: "xoxe.xox[bp]-\\d-[A-Z0-9]{163,166}",
				flags: "i",
				entropy: 2,
				keywords: ["xoxe.xoxb-", "xoxe.xoxp-"],
				allow: []
			},
			{
				id: "gl.slack-config-refresh-token",
				pattern: "xoxe-\\d-[A-Z0-9]{146}",
				flags: "i",
				entropy: 2,
				keywords: ["xoxe-"],
				allow: []
			},
			{
				id: "gl.slack-legacy-bot-token",
				pattern: "xoxb-[0-9]{8,14}-[a-zA-Z0-9]{18,26}",
				flags: "",
				entropy: 2,
				keywords: ["xoxb"],
				allow: []
			},
			{
				id: "gl.slack-legacy-token",
				pattern: "xox[os]-\\d+-\\d+-\\d+-[a-fA-F\\d]+",
				flags: "",
				entropy: 2,
				keywords: ["xoxo", "xoxs"],
				allow: []
			},
			{
				id: "gl.slack-legacy-workspace-token",
				pattern: "xox[ar]-(?:\\d-)?[0-9a-zA-Z]{8,48}",
				flags: "",
				entropy: 2,
				keywords: ["xoxa", "xoxr"],
				allow: []
			},
			{
				id: "gl.slack-user-token",
				pattern: "xox[pe](?:-[0-9]{10,13}){3}-[a-zA-Z0-9-]{28,34}",
				flags: "",
				entropy: 2,
				keywords: ["xoxp-", "xoxe-"],
				allow: []
			},
			{
				id: "gl.slack-webhook-url",
				pattern: "(?:https?://)?hooks.slack.com/(?:services|workflows|triggers)/[A-Za-z0-9+/]{43,56}",
				flags: "",
				keywords: ["hooks.slack.com"],
				allow: []
			},
			{
				id: "gl.snyk-api-token",
				pattern: "[\\w.-]{0,50}?(?:snyk[_.-]?(?:(?:api|oauth)[_.-]?)?(?:key|token))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["snyk"],
				allow: []
			},
			{
				id: "gl.sonar-api-token",
				pattern: "[\\w.-]{0,50}?(?:sonar[_.-]?(login|token))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}((?:squ_|sqp_|sqa_)?[a-z0-9=_\\-]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				group: 2,
				keywords: ["sonar"],
				allow: []
			},
			{
				id: "gl.sourcegraph-access-token",
				pattern: "\\b(\\b(sgp_(?:[a-fA-F0-9]{16}|local)_[a-fA-F0-9]{40}|sgp_[a-fA-F0-9]{40}|[a-fA-F0-9]{40})\\b)(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["sgp_", "sourcegraph"],
				allow: []
			},
			{
				id: "gl.square-access-token",
				pattern: "\\b((?:EAAA|sq0atp-)[\\w-]{22,60})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: ["sq0atp-", "eaaa"],
				allow: []
			},
			{
				id: "gl.squarespace-access-token",
				pattern: "[\\w.-]{0,50}?(?:squarespace)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["squarespace"],
				allow: []
			},
			{
				id: "gl.stripe-access-token",
				pattern: "\\b((?:sk|rk)_(?:test|live|prod)_[a-zA-Z0-9]{10,99})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 2,
				keywords: [
					"sk_test",
					"sk_live",
					"sk_prod",
					"rk_test",
					"rk_live",
					"rk_prod"
				],
				allow: []
			},
			{
				id: "gl.sumologic-access-id",
				pattern: "[\\w.-]{0,50}?(?:[\\w.-]{0,50}?(?:(?:[Ss]umo|SUMO))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3})(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(su[a-zA-Z0-9]{12})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["sumo"],
				allow: []
			},
			{
				id: "gl.sumologic-access-token",
				pattern: "[\\w.-]{0,50}?(?:(?:[Ss]umo|SUMO))(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{64})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3,
				keywords: ["sumo"],
				allow: []
			},
			{
				id: "gl.telegram-bot-api-token",
				pattern: "[\\w.-]{0,50}?(?:telegr)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{5,16}:(?:A)[a-z0-9_\\-]{34})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["telegr"],
				allow: []
			},
			{
				id: "gl.travisci-access-token",
				pattern: "[\\w.-]{0,50}?(?:travis)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{22})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["travis"],
				allow: []
			},
			{
				id: "gl.twilio-api-key",
				pattern: "SK[0-9a-fA-F]{32}",
				flags: "",
				entropy: 3,
				keywords: ["sk"],
				allow: []
			},
			{
				id: "gl.twitch-api-token",
				pattern: "[\\w.-]{0,50}?(?:twitch)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{30})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["twitch"],
				allow: []
			},
			{
				id: "gl.twitter-access-secret",
				pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{45})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["twitter"],
				allow: []
			},
			{
				id: "gl.twitter-access-token",
				pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([0-9]{15,25}-[a-zA-Z0-9]{20,40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["twitter"],
				allow: []
			},
			{
				id: "gl.twitter-api-key",
				pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{25})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["twitter"],
				allow: []
			},
			{
				id: "gl.twitter-api-secret",
				pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{50})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["twitter"],
				allow: []
			},
			{
				id: "gl.twitter-bearer-token",
				pattern: "[\\w.-]{0,50}?(?:twitter)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(A{22}[a-zA-Z0-9%]{80,100})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["twitter"],
				allow: []
			},
			{
				id: "gl.typeform-api-token",
				pattern: "[\\w.-]{0,50}?(?:typeform)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(tfp_[a-z0-9\\-_\\.=]{59})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["tfp_"],
				allow: []
			},
			{
				id: "gl.vault-batch-token",
				pattern: "\\b(hvb\\.[\\w-]{138,300})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "",
				entropy: 4,
				keywords: ["hvb."],
				allow: []
			},
			{
				id: "gl.vault-service-token",
				pattern: "\\b((?:hvs\\.[\\w-]{90,120}|s\\.(?:[a-z0-9]{24})))(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				entropy: 3.5,
				keywords: ["hvs.", "s."],
				allow: ["s\\.[A-Za-z]{24}"]
			},
			{
				id: "gl.yandex-access-token",
				pattern: "[\\w.-]{0,50}?(?:yandex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(t1\\.[A-Z0-9a-z_-]+[=]{0,2}\\.[A-Z0-9a-z_-]{86}[=]{0,2})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["yandex"],
				allow: []
			},
			{
				id: "gl.yandex-api-key",
				pattern: "[\\w.-]{0,50}?(?:yandex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(AQVN[A-Za-z0-9_\\-]{35,38})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["yandex"],
				allow: []
			},
			{
				id: "gl.yandex-aws-access-token",
				pattern: "[\\w.-]{0,50}?(?:yandex)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}(YC[a-zA-Z0-9_\\-]{38})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["yandex"],
				allow: []
			},
			{
				id: "gl.zendesk-secret-key",
				pattern: "[\\w.-]{0,50}?(?:zendesk)(?:[ \\t\\w.-]{0,20})[\\s'\"]{0,3}(?:=|>|:{1,3}=|\\|\\||:|=>|\\?=|,)[\\x60'\"\\s=]{0,5}([a-z0-9]{40})(?:[\\x60'\"\\s;]|\\\\[nr]|$)",
				flags: "i",
				keywords: ["zendesk"],
				allow: []
			}
		];
		// src/client/detector/fingerprint.ts
		/**
		* A stable, non-reversible fingerprint of one text.
		*
		* Two 32-bit FNV-1a lanes with different offsets, hex-joined: 64 bits of
		* collision space is plenty for "is this the same draft" inside one session,
		* and the value cannot be walked back to the text it came from.
		*
		* Both halves compute it: the host over the text it sees at a seam, the client
		* over the redacted draft it just produced. The two never coincide — a
		* redacted draft contains only placeholders — so this is a correlation aid,
		* not a join key.
		*/
		function textFingerprint(text) {
			let a = 2166136261;
			let b = 16777619;
			for (let i = 0; i < text.length; i += 1) {
				const code = text.charCodeAt(i);
				a ^= code;
				a = Math.imul(a, 16777619);
				b ^= code + i;
				b = Math.imul(b, 2166136261);
			}
			return (a >>> 0).toString(16).padStart(8, "0") + (b >>> 0).toString(16).padStart(8, "0");
		}
		// src/client/detector/gitleaks.ts
		/**
		* Adapter from the generated gitleaks rule table to this plugin's `Rule` shape.
		*
		* gitleaks patterns are built for whole-file scanning: many of them embed a
		* context window (`[\w.-]{0,50}?(?:stripe)…`) and capture the secret in a
		* group. Two consequences for a composer draft:
		*
		*  - The capture group is the value worth redacting, so it becomes the hit.
		*  - gitleaks' `keywords` list is a scanning-speed hint: the vendor word is
		*    already inside the pattern's context window, so requiring it up front
		*    never changes the result, only the work done. The engine uses it as a
		*    gate over the lowercased draft.
		*
		* Entropy and allowlist checks are applied to the captured value, matching
		* gitleaks' intent.
		*/
		/** Shannon entropy in bits per character (same measure the engine uses). */
		function entropy(value) {
			const counts = /* @__PURE__ */ new Map();
			for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
			let bits = 0;
			for (const count of counts.values()) {
				const p = count / value.length;
				bits -= p * Math.log2(p);
			}
			return bits;
		}
		const compiled = /* @__PURE__ */ new Map();
		/** One compiled RegExp per rule, reused across scans. */
		function regexOf(rule) {
			const key = rule.id;
			const cached = compiled.get(key);
			if (cached !== void 0) return cached;
			let regex;
			try {
				regex = new RegExp(rule.pattern, `${rule.flags}g`);
			} catch {
				compiled.set(key, null);
				return null;
			}
			compiled.set(key, regex);
			return regex;
		}
		/**
		* Rules whose only capture group wraps the whole secret (gitleaks' authoring
		* convention) report that group; rules with several groups keep the whole
		* match, since the extra groups are usually fragments of the match, not the
		* secret (e.g. the Microsoft Teams webhook's UUID segments).
		*/
		function groupOf(rule) {
			if (rule.group !== void 0) return rule.group;
			return countCaptures(rule.pattern) === 1 ? 1 : void 0;
		}
		function countCaptures(pattern) {
			let count = 0;
			let inClass = false;
			for (let i = 0; i < pattern.length; i += 1) {
				const ch = pattern.charAt(i);
				if (ch === "\\") {
					i += 1;
					continue;
				}
				if (inClass) {
					if (ch === "]") inClass = false;
					continue;
				}
				if (ch === "[") {
					inClass = true;
					continue;
				}
				if (ch === "(") {
					if (pattern.charAt(i + 1) !== "?" || pattern.charAt(i + 2) === "<") count += 1;
				}
			}
			return count;
		}
		/** A bare hex digest is a hash, never a credential, whatever a rule may say. */
		const HEX_DIGEST = /^[0-9a-f]{32}$|^[0-9a-f]{40}$|^[0-9a-f]{56}$|^[0-9a-f]{64}$/i;
		/** Generic heuristics that lean on a key-like word alone are medium, not high. */
		const GENERIC_RULES = /* @__PURE__ */ new Set(["gl.generic-api-key"]);
		const allowCache = /* @__PURE__ */ new Map();
		/**
		* Splits an allowlist into regexes and `hash:` fingerprints.
		*
		* The generated table stores literal example keys as `hash:<fnv>` so neither
		* the source nor the bundle contains a credential-shaped string (GitHub's
		* secret scanning flags those on every push, and the bundler would fold any
		* split literal back together). Comparing a fingerprint keeps the exclusion
		* exact without keeping the key.
		*/
		function allowsOf(rule) {
			const cached = allowCache.get(rule.id);
			if (cached !== void 0) return cached;
			const regexes = [];
			const hashes = [];
			for (const source of rule.allow) {
				if (source.startsWith("hash:")) {
					hashes.push(source.slice(5));
					continue;
				}
				try {
					regexes.push(new RegExp(source));
				} catch {}
			}
			const entry = {
				regexes,
				hashes
			};
			allowCache.set(rule.id, entry);
			return entry;
		}
		/**
		* gitleaks rules as plugin rules. Every one is classified `apikey` (they are
		* credential signatures by construction) with high confidence, because a
		* vendor-prefixed key pattern is far more specific than a generic assignment.
		*/
		/** `gl.stripe-access-token` → `Stripe access token`. */
		function humanLabel(id) {
			const rest = id.replace(/^gl\./, "");
			const words = rest.split("-").filter((part) => part.length > 0);
			const vendor = words[0] ?? rest;
			const vendorLabel = vendor.charAt(0).toUpperCase() + vendor.slice(1);
			return words.length === 1 ? vendorLabel : `${vendorLabel} ${words.slice(1).join(" ")}`;
		}
		const GITLEAKS_AS_RULES = GITLEAKS_RULES.map((rule) => {
			const adapter = {
				id: rule.id,
				label: humanLabel(rule.id),
				category: "apikey",
				confidence: GENERIC_RULES.has(rule.id) ? "medium" : "high",
				defaultChecked: true,
				trim: true,
				get pattern() {
					return regexOf(rule) ?? /$^/g;
				},
				exclude: (value) => {
					if (HEX_DIGEST.test(value)) return true;
					if (rule.entropy !== void 0 && entropy(value) < rule.entropy) return true;
					const allow = allowsOf(rule);
					if (allow.hashes.length > 0 && allow.hashes.includes(textFingerprint(value))) return true;
					return allow.regexes.some((regex) => regex.test(value));
				}
			};
			const group = groupOf(rule);
			if (group !== void 0) adapter.group = group;
			if (rule.keywords.length > 0) adapter.keywords = rule.keywords.map((keyword) => keyword.toLowerCase());
			return adapter;
		});
		// src/client/detector/rules/data.ts
		/**
		* Reference data the rules lean on: code sets, allowlists and small
		* classification helpers. Kept apart from the rule definitions so the rules
		* file reads as a table and this file as the tables it references.
		*/
		/** GB/T 2260 现用省级行政区划代码前两位。 */
		const CN_PROVINCE_CODES = /* @__PURE__ */ new Set([
			"11",
			"12",
			"13",
			"14",
			"15",
			"21",
			"22",
			"23",
			"31",
			"32",
			"33",
			"34",
			"35",
			"36",
			"37",
			"41",
			"42",
			"43",
			"44",
			"45",
			"46",
			"50",
			"51",
			"52",
			"53",
			"54",
			"61",
			"62",
			"63",
			"64",
			"65",
			"71",
			"81",
			"82",
			"91"
		]);
		/**
		* Mainland area codes (3- and 4-digit) a landline number can start with.
		* A code outside this set is far more likely an order number than a phone.
		*/
		const CN_AREA_CODES = /* @__PURE__ */ new Set([
			"010",
			"020",
			"021",
			"022",
			"023",
			"024",
			"025",
			"027",
			"028",
			"029",
			"0311",
			"0312",
			"0313",
			"0314",
			"0315",
			"0316",
			"0317",
			"0318",
			"0319",
			"0335",
			"0349",
			"0351",
			"0352",
			"0353",
			"0354",
			"0355",
			"0356",
			"0357",
			"0358",
			"0359",
			"0370",
			"0371",
			"0372",
			"0373",
			"0374",
			"0375",
			"0376",
			"0377",
			"0379",
			"0391",
			"0392",
			"0393",
			"0394",
			"0395",
			"0396",
			"0398",
			"0410",
			"0411",
			"0412",
			"0413",
			"0414",
			"0415",
			"0416",
			"0417",
			"0418",
			"0419",
			"0421",
			"0427",
			"0429",
			"0431",
			"0432",
			"0433",
			"0434",
			"0435",
			"0436",
			"0437",
			"0438",
			"0439",
			"0451",
			"0452",
			"0453",
			"0454",
			"0455",
			"0456",
			"0457",
			"0458",
			"0459",
			"0464",
			"0467",
			"0468",
			"0469",
			"0470",
			"0471",
			"0472",
			"0473",
			"0474",
			"0475",
			"0476",
			"0477",
			"0478",
			"0479",
			"0482",
			"0483",
			"0510",
			"0511",
			"0512",
			"0513",
			"0514",
			"0515",
			"0516",
			"0517",
			"0518",
			"0519",
			"0523",
			"0527",
			"0530",
			"0531",
			"0532",
			"0533",
			"0534",
			"0535",
			"0536",
			"0537",
			"0538",
			"0539",
			"0543",
			"0546",
			"0550",
			"0551",
			"0552",
			"0553",
			"0554",
			"0555",
			"0556",
			"0557",
			"0558",
			"0559",
			"0561",
			"0562",
			"0563",
			"0564",
			"0565",
			"0566",
			"0570",
			"0571",
			"0572",
			"0573",
			"0574",
			"0575",
			"0576",
			"0577",
			"0578",
			"0579",
			"0580",
			"0591",
			"0592",
			"0593",
			"0594",
			"0595",
			"0596",
			"0597",
			"0598",
			"0599",
			"0701",
			"0710",
			"0711",
			"0712",
			"0713",
			"0714",
			"0715",
			"0716",
			"0717",
			"0718",
			"0719",
			"0722",
			"0724",
			"0728",
			"0730",
			"0731",
			"0732",
			"0733",
			"0734",
			"0735",
			"0736",
			"0737",
			"0738",
			"0739",
			"0743",
			"0744",
			"0745",
			"0746",
			"0750",
			"0751",
			"0752",
			"0753",
			"0754",
			"0755",
			"0756",
			"0757",
			"0758",
			"0759",
			"0760",
			"0762",
			"0763",
			"0766",
			"0768",
			"0769",
			"0770",
			"0771",
			"0772",
			"0773",
			"0774",
			"0775",
			"0776",
			"0777",
			"0778",
			"0779",
			"0790",
			"0791",
			"0792",
			"0793",
			"0794",
			"0795",
			"0796",
			"0797",
			"0798",
			"0799",
			"0810",
			"0812",
			"0813",
			"0814",
			"0816",
			"0817",
			"0818",
			"0825",
			"0826",
			"0827",
			"0830",
			"0831",
			"0832",
			"0833",
			"0834",
			"0835",
			"0836",
			"0837",
			"0838",
			"0839",
			"0851",
			"0852",
			"0853",
			"0854",
			"0855",
			"0856",
			"0857",
			"0858",
			"0859",
			"0870",
			"0871",
			"0872",
			"0873",
			"0874",
			"0875",
			"0876",
			"0877",
			"0878",
			"0879",
			"0881",
			"0883",
			"0886",
			"0887",
			"0888",
			"0890",
			"0891",
			"0892",
			"0893",
			"0894",
			"0895",
			"0896",
			"0897",
			"0898",
			"0899",
			"0901",
			"0902",
			"0903",
			"0906",
			"0908",
			"0909",
			"0910",
			"0911",
			"0912",
			"0913",
			"0914",
			"0915",
			"0916",
			"0917",
			"0919",
			"0930",
			"0931",
			"0932",
			"0933",
			"0934",
			"0935",
			"0936",
			"0937",
			"0938",
			"0939",
			"0941",
			"0943",
			"0951",
			"0952",
			"0953",
			"0954",
			"0955",
			"0970",
			"0971",
			"0972",
			"0973",
			"0974",
			"0975",
			"0976",
			"0977",
			"0979",
			"0981",
			"0982",
			"0983"
		]);
		/** RFC1918 / link-local / CGNAT addresses are context, not secrets. */
		function isPrivateIPv4(value) {
			const [a, b] = value.split(".").map(Number);
			if (a === 10) return true;
			if (a === 172 && b >= 16 && b <= 31) return true;
			if (a === 192 && b === 168) return true;
			if (a === 100 && b >= 64 && b <= 127) return true;
			return false;
		}
		/**
		* Documentation and example domains (RFC 2606, RFC 6761, and the `.tld`
		* placeholders format guides use). Mail sent here never leaves the machine,
		* so flagging it only teaches users to distrust the bar.
		*/
		const PLACEHOLDER_DOMAINS = /* @__PURE__ */ new Set([
			"example.com",
			"example.org",
			"example.net",
			"example.cn",
			"test.com",
			"test.cn",
			"invalid",
			"localhost",
			"local"
		]);
		/** Whether an email domain is a documentation placeholder. */
		function isPlaceholderEmailDomain(domain) {
			return PLACEHOLDER_DOMAINS.has(domain.toLowerCase());
		}
		/** Local parts that only appear in templates, examples and tooling. */
		const PLACEHOLDER_LOCALS = /* @__PURE__ */ new Set([
			"noreply",
			"no-reply",
			"user",
			"your",
			"test",
			"foo",
			"a",
			"me"
		]);
		/** Whether an email local part is a template placeholder. */
		function isPlaceholderEmailLocal(local) {
			return PLACEHOLDER_LOCALS.has(local.toLowerCase());
		}
		/** Git hosting domains: `git@github.com` is an SSH address, not a mailbox. */
		const SCM_DOMAINS = /* @__PURE__ */ new Set([
			"github.com",
			"gitlab.com",
			"bitbucket.org",
			"gitee.com"
		]);
		/** Whether this looks like an SSH/SCM address rather than a mailbox. */
		function isScmAddress(local, domain) {
			if (!SCM_DOMAINS.has(domain.toLowerCase())) return false;
			return /^(?:git|ssh|hg|svn|root|deploy|bot)$/i.test(local);
		}
		/**
		* Values that look like a secret but are placeholders: template variables,
		* angle-bracket hints, redaction stars, pure numbers, and the word "your"
		* or "example" used as a prefix/suffix.
		*/
		function isPlaceholderSecret(value) {
			if (value.length === 0) return false;
			if (/\$\{|^<|\*{3,}|^x{4,}$/i.test(value)) return true;
			if (/^\d+$/.test(value)) return true;
			if (/^(?:null|none|undefined|true|false)$/i.test(value)) return true;
			return /(?:^|[-_])your(?:[-_]|$)|(?:^|[-_])placeholder(?:[-_]|$)|(?:^|[-_])example(?:[-_]|$)/i.test(value);
		}
		/** Shannon entropy in bits per character. */
		function shannonEntropy$1(value) {
			if (value.length === 0) return 0;
			const counts = /* @__PURE__ */ new Map();
			for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
			let bits = 0;
			for (const count of counts.values()) {
				const p = count / value.length;
				bits -= p * Math.log2(p);
			}
			return bits;
		}
		/**
		* A credential body has to look like one: gitleaks gates its key patterns on
		* entropy for exactly this reason. `sk-aaaaaaaa…` and `ghp_0000…` match the
		* shape but carry no information, so they are padding in a test fixture or a
		* redacted log line, not a secret. 2.5 bits/char is well below a real random
		* key (~4–5) and well above a repeated or sequential run (~0–1).
		*/
		function looksLikeCredentialBody(value) {
			const body = value.replace(/^(?:sk|pk|rk|gh[pousr]|github_pat|xox[abprs]|AIza|AKIA|LTAI|AKID|npm|dop_v1|glpat)[-_]?/i, "");
			if (body.length < 8) return true;
			if (/^(.)\1+$/.test(body)) return false;
			if (/^(.{1,4})\1+$/.test(body)) return false;
			if (isSteppingSequence(body)) return false;
			return shannonEntropy$1(body) >= 2.5;
		}
		/**
		* Whether the body is a simple progression: one that steps by a constant
		* delta, or one that cycles through a short run (`0123456789012…`). A real
		* key is not a counter and not a repeated cycle.
		*/
		function isSteppingSequence(body) {
			if (body.length < 6) return false;
			const deltas = /* @__PURE__ */ new Set();
			for (let i = 1; i < body.length; i += 1) deltas.add(((body.charCodeAt(i) - body.charCodeAt(i - 1)) % 256 + 256) % 256);
			if (deltas.size <= 2) return true;
			for (let period = 1; period <= Math.min(8, body.length / 2); period += 1) if (body.slice(0, period).repeat(Math.ceil(body.length / period)).slice(0, body.length) === body) return true;
			return false;
		}
		// src/client/detector/rules/credentials.ts
		const CREDENTIAL_RULES = [
			{
				id: "key.openai",
				reason: "prefix",
				label: "OpenAI 密钥",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])sk-[A-Za-z0-9_-]{20,}/g,
				exclude: (value) => /^sk-(?:x{4,}|test|your|example|ant-|or-|proj-|svcacct-|admin-)/i.test(value) || !looksLikeCredentialBody(value)
			},
			{
				id: "key.github",
				reason: "prefix",
				label: "GitHub 令牌",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{40,})/g,
				exclude: (value) => !looksLikeCredentialBody(value)
			},
			{
				id: "key.aws",
				reason: "prefix",
				label: "AWS 密钥",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])(?:AKIA[0-9A-Z]{16}|aws_secret_access_key[ \t]*[:=][ \t]*['"]?([A-Za-z0-9/+=]{16,}))/g,
				group: 1,
				exclude: isPlaceholderSecret
			},
			{
				id: "key.slackgoogle",
				reason: "prefix",
				label: "Slack/Google 密钥",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])(?:xox[abprs]-[A-Za-z0-9-]{10,}|AIza[0-9A-Za-z_-]{35})/g
			},
			{
				id: "key.aliyun",
				reason: "prefix",
				label: "阿里云 AccessKey",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])LTAI[A-Za-z0-9]{12,20}(?![0-9A-Za-z])/g
			},
			{
				id: "key.tencent",
				reason: "prefix",
				label: "腾讯云 SecretId",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])AKID[A-Za-z0-9]{13,32}(?![0-9A-Za-z])/g
			},
			{
				id: "key.huawei",
				reason: "prefix",
				label: "华为云密钥",
				category: "apikey",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])[A-Z0-9]{20}(?![0-9A-Za-z])(?=.*(?:huawei|hwclouds|华为云))/gi
			},
			{
				id: "key.azure-storage",
				reason: "prefix",
				label: "Azure 存储密钥",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /AccountKey=([A-Za-z0-9+/]{40,}={0,2})/g,
				group: 1
			},
			{
				id: "key.digitalocean",
				reason: "prefix",
				label: "DigitalOcean 令牌",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])dop_v1_[a-f0-9]{64}(?![0-9A-Za-z])/g
			},
			{
				id: "key.npm",
				reason: "prefix",
				label: "npm 令牌",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])npm_[A-Za-z0-9]{36}(?![0-9A-Za-z])/g
			},
			{
				id: "jwt",
				reason: "prefix",
				label: "JWT 令牌",
				category: "apikey",
				confidence: "high",
				defaultChecked: true,
				pattern: /eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}/g
			},
			{
				id: "bearer",
				label: "Bearer 令牌",
				category: "apikey",
				confidence: "medium",
				defaultChecked: true,
				pattern: /bearer\s+[A-Za-z0-9._~+/-]{20,}={0,2}/gi
			},
			{
				id: "pem",
				reason: "shape",
				label: "私钥文件",
				category: "pem",
				confidence: "high",
				defaultChecked: true,
				pattern: /-----BEGIN [A-Z0-9 ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z0-9 ]*PRIVATE KEY-----/g
			},
			{
				id: "assign",
				label: "密钥赋值",
				category: "secret",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?:api[_-]?key|apikey|secret|token|password|passwd|pwd|access[_-]?key|client[_-]?secret|private[_-]?key|auth[_-]?token|session[_-]?key)\s*[:=]\s*['"]?([^\s'"`]{6,})/gi,
				group: 1,
				exclude: isPlaceholderSecret
			},
			{
				id: "assign.cn",
				label: "中文密钥赋值",
				category: "secret",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?:密码|口令|密钥|秘钥|令牌|私钥|访问密钥|账号|帐号|卡号|验证码|身份证号?)\s*[:：=]\s*['"]?([^\s'"`，。；,;]{4,})/g,
				group: 1,
				exclude: (value) => /^[*x]{3,}$|^<|^\$\{/.test(value)
			}
		];
		// src/client/detector/checksum.ts
		const CN_ID_WEIGHTS = [
			7,
			9,
			10,
			5,
			8,
			4,
			2,
			1,
			6,
			3,
			7,
			9,
			10,
			5,
			8,
			4,
			2
		];
		const CN_ID_CHECK = "10X98765432";
		function luhnValid(digits) {
			if (!/^\d+$/.test(digits)) return false;
			let sum = 0;
			let doubled = false;
			for (let i = digits.length - 1; i >= 0; i--) {
				let d = digits.charCodeAt(i) - 48;
				if (doubled) {
					d *= 2;
					if (d > 9) d -= 9;
				}
				sum += d;
				doubled = !doubled;
			}
			return sum % 10 === 0;
		}
		function cnIdChecksumChar(digits17) {
			let sum = 0;
			for (const [i, w] of CN_ID_WEIGHTS.entries()) sum += Number(digits17.charAt(i)) * w;
			return CN_ID_CHECK.charAt(sum % 11);
		}
		function cnIdChecksumOk(value) {
			if (!/^\d{17}[\dXx]$/.test(value)) return false;
			return cnIdChecksumChar(value.slice(0, 17)) === value.charAt(17).toUpperCase();
		}
		function cnIdBirthDateOk(value, now = /* @__PURE__ */ new Date()) {
			const s = value.slice(6, 14);
			if (!/^\d{8}$/.test(s)) return false;
			const year = Number(s.slice(0, 4));
			const month = Number(s.slice(4, 6));
			const day = Number(s.slice(6, 8));
			if (year < 1900) return false;
			if (month < 1 || month > 12) return false;
			const date = new Date(year, month - 1, day);
			if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) return false;
			return date.getTime() <= now.getTime();
		}
		const CN_ID_AREA_CODES = CN_PROVINCE_CODES;
		function cnIdAreaOk(value) {
			return CN_ID_AREA_CODES.has(value.slice(0, 2));
		}
		/**
		* 15-digit legacy ID cards carry a two-digit year (`YYMMDD` in positions 6–11).
		* The century is inferred the way the standard does: 19xx for cards issued
		* before the 18-digit switch, so a `YY` of 00–30 reads as 20xx only when that
		* date is not in the future.
		* @param value - the 15-digit candidate.
		* @param now - reference date for the future check.
		* @returns whether the embedded birth date is real and not in the future.
		*/
		function cnOldIdBirthDateOk(value, now = /* @__PURE__ */ new Date()) {
			if (!/^\d{15}$/.test(value)) return false;
			const yy = Number(value.slice(6, 8));
			const month = Number(value.slice(8, 10));
			const day = Number(value.slice(10, 12));
			if (month < 1 || month > 12) return false;
			const candidates = [1900 + yy, 2e3 + yy];
			for (const year of candidates) {
				const date = new Date(year, month - 1, day);
				if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) continue;
				if (date.getTime() <= now.getTime()) return true;
			}
			return false;
		}
		/**
		* Hong Kong ID: one or two letters, six digits, and a check digit that may be
		* wrapped in parentheses. Weights 9..2 over the letter values and digits.
		* @param value - candidate such as `A123456(3)` or `AB987654(1)`.
		* @returns whether the check digit matches.
		*/
		function hkIdChecksumOk(value) {
			const match = /^([A-Z]{1,2})(\d{6})\(?(\d|A)\)?$/i.exec(value.trim());
			if (match === null) return false;
			const letters = match[1].toUpperCase();
			const digits = match[2];
			const check = match[3].toUpperCase();
			let sum = 0;
			let weight = 9;
			for (const ch of letters) {
				sum += (ch.charCodeAt(0) - 55) * weight;
				weight -= 1;
			}
			for (const ch of digits) {
				sum += Number(ch) * weight;
				weight -= 1;
			}
			const remainder = sum % 11;
			return check === (remainder === 0 ? "0" : remainder === 1 ? "A" : String(11 - remainder));
		}
		/**
		* Taiwan ID: one letter, a sex digit (1 or 2), eight digits. The letter maps to
		* a two-digit code and the whole thing is checked modulo 10.
		* @param value - candidate such as `A123456789`.
		* @returns whether the check digit matches.
		*/
		function twIdChecksumOk(value) {
			const match = /^([A-Z])([12])(\d{8})$/i.exec(value.trim());
			if (match === null) return false;
			const index = "ABCDEFGHJKLMNPQRSTUVXYWZIO".indexOf(match[1].toUpperCase());
			if (index < 0) return false;
			const code = index + 10;
			let sum = Math.floor(code / 10) + code % 10 * 9;
			const rest = match[2] + match[3];
			for (let i = 0; i < 9; i += 1) sum += Number(rest.charAt(i)) * (8 - i);
			return (sum + Number(rest.charAt(8))) % 10 === 0;
		}
		/** GB 32100-2015 charset (no I, O, Z, S, V). */
		const USCC_CHARSET = "0123456789ABCDEFGHJKLMNPQRTUWXY";
		const USCC_WEIGHTS = [
			1,
			3,
			9,
			27,
			19,
			26,
			16,
			17,
			20,
			29,
			25,
			13,
			8,
			24,
			10,
			30,
			28
		];
		/**
		* Unified social credit code (统一社会信用代码): 18 chars, GB 32100-2015
		* checksum. Department codes are not verified — the checksum alone already
		* makes a random 18-char token a 1-in-31 coincidence.
		* @param value - candidate such as `91350100M000100Y43`.
		* @returns whether the check character matches.
		*/
		function usccChecksumOk(value) {
			if (!/^[0-9A-HJ-NP-RT-Y]{18}$/i.test(value)) return false;
			const chars = value.toUpperCase();
			let sum = 0;
			for (let i = 0; i < 17; i += 1) {
				const index = USCC_CHARSET.indexOf(chars.charAt(i));
				if (index < 0) return false;
				sum += index * USCC_WEIGHTS[i];
			}
			const expected = USCC_CHARSET.charAt((31 - sum % 31) % 31);
			return chars.charAt(17) === expected;
		}
		// src/client/detector/rules/financial.ts
		/**
		* 金融标识：银行卡、IBAN、加密货币地址。
		*
		* 银行卡靠 Luhn 自证；IBAN 靠 mod-97；加密货币地址靠固定前缀与长度。
		* 三类都是"要么完全匹配、要么完全不匹配"，不需要额外的上下文判断。
		*/
		const FINANCIAL_RULES = [
			{
				id: "bank.cn",
				label: "银行卡",
				category: "bankcard",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])[2-6]\d{12,18}(?![0-9A-Za-z])/g,
				validate: luhnValid
			},
			{
				id: "bank.iban",
				label: "IBAN",
				category: "bankcard",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])[A-Z]{2}\d{2}(?:[ ]?[A-Z0-9]{4}){2,7}(?:[ ]?[A-Z0-9]{1,4})?(?![0-9A-Za-z])/g,
				validate: ibanChecksumOk
			},
			{
				id: "crypto.btc",
				reason: "shape",
				label: "比特币地址",
				category: "crypto",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])(?:bc1[a-z0-9]{25,62}|[13][a-km-zA-HJ-NP-Z1-9]{25,34})(?![0-9A-Za-z])/g,
				validate: (value) => !/^\d+$/.test(value)
			},
			{
				id: "crypto.eth",
				reason: "shape",
				label: "以太坊地址",
				category: "crypto",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])0x[0-9a-fA-F]{40}(?![0-9A-Za-z])/g
			},
			{
				id: "crypto.mnemonic",
				reason: "shape",
				label: "助记词",
				category: "secret",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?:助记词|助记短语|mnemonic|seed phrase|recovery phrase)\s*[:：=]?\s*((?:[a-z]{3,8}[ \t]+){11,23}[a-z]{3,8})/gi,
				group: 1
			}
		];
		/**
		* IBAN mod-97 check (ISO 13616): move the first four characters to the end,
		* map letters to 10–35, and the whole number must be ≡ 1 (mod 97).
		* @param value - candidate with optional spaces.
		* @returns whether the check digits are valid.
		*/
		function ibanChecksumOk(value) {
			const compact = value.replace(/\s/g, "").toUpperCase();
			if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(compact)) return false;
			const rearranged = compact.slice(4) + compact.slice(0, 4);
			let remainder = 0;
			for (const ch of rearranged) {
				const chunk = /[A-Z]/.test(ch) ? String(ch.charCodeAt(0) - 55) : ch;
				for (const digit of chunk) remainder = (remainder * 10 + Number(digit)) % 97;
			}
			return remainder === 1;
		}
		// src/client/detector/rules/international.ts
		const INTERNATIONAL_RULES = [
			{
				id: "phone.e164",
				reason: "shape",
				label: "国际号码",
				category: "phone",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z+])\+(?!86\b)(\d{1,3}(?:[-\s]?\(?\d{1,4}\)?){2,5})(?![0-9A-Za-z])/g,
				validate: (value) => {
					const digits = value.replace(/[^\d]/g, "");
					return digits.length >= 7 && digits.length <= 15;
				}
			},
			{
				id: "phone.us",
				reason: "shape",
				label: "北美号码",
				category: "phone",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])\(?([2-9]\d{2})\)?[-\s]?([2-9]\d{2})[-\s]?(\d{4})(?![0-9A-Za-z])/g,
				exclude: (value) => /^\(?(?:400|800|888|999)/.test(value)
			},
			{
				id: "phone.uk",
				reason: "shape",
				label: "英国号码",
				category: "phone",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])0(?:1\d{3}|2\d|3\d{2}|7\d{3}|8\d{3})[-\s]?\d{3,4}[-\s]?\d{4}(?![0-9A-Za-z])/g
			}
		];
		// src/client/detector/rules/network.ts
		const NETWORK_RULES = [
			{
				id: "net.ipv4",
				label: "IPv4 地址",
				reason: "shape",
				category: "network",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z.])(?:\d{1,3}\.){3}\d{1,3}(?![0-9A-Za-z.])/g,
				validate: (value) => value.split(".").every((part) => Number(part) <= 255 && !/^0\d/.test(part)),
				exclude: (value) => /^(?:0\.0\.0\.0|127\.|255\.255\.255\.255|169\.254\.)/.test(value),
				confidenceFor: (value) => isPrivateIPv4(value) ? "low" : "medium"
			},
			{
				id: "net.mac",
				label: "MAC 地址",
				reason: "shape",
				category: "network",
				confidence: "low",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])(?:[0-9A-Fa-f]{2}[:-]){5}[0-9A-Fa-f]{2}(?![0-9A-Za-z])/g
			},
			{
				id: "net.ipv6",
				label: "IPv6 地址",
				reason: "shape",
				category: "network",
				confidence: "low",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z:])(?:[0-9A-Fa-f]{1,4}:){2,7}[0-9A-Fa-f]{0,4}(?![0-9A-Za-z:])/g,
				validate: (value) => {
					if (value.replace(/[^:]/g, "").length < 2) return false;
					if (/^(?:\d{1,2}:){2,3}\d{2}$/.test(value) && !/[A-Fa-f]/.test(value)) return false;
					return true;
				},
				exclude: (value) => /^(?:::1|::|fe80:)/i.test(value)
			},
			{
				id: "dsn",
				label: "数据库连接串",
				reason: "context",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?:mongodb(?:\+srv)?|postgres(?:ql)?|mysql|redis|rediss|amqp|amqps|mssql|clickhouse|kafka|cassandra|elasticsearch|memcached|neo4j|influxdb):\/\/[^\s:@/]+(?::[^\s@/]*)?@/gi
			},
			{
				id: "web.url.credentials",
				label: "URL 内嵌密码",
				reason: "context",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?:https?|ftp|ftps|sftp|smtp|smtps|ldap|ldaps|git|svn):\/\/[^\s:@/]+:[^\s@/]+@[^\s]+/gi
			},
			{
				id: "web.url.query-secret",
				label: "URL 查询参数密钥",
				reason: "context",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /[?&](?:access[_-]?token|token|api[_-]?key|apikey|key|secret|signature|sig|password|passwd|pwd|auth|code)=([^&\s#]{8,})/gi,
				group: 1
			},
			{
				id: "webhook.wecom",
				reason: "prefix",
				label: "企业微信 webhook",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /https:\/\/qyapi\.weixin\.qq\.com\/cgi-bin\/webhook\/send\?key=[0-9A-Za-z-]{10,}/gi
			},
			{
				id: "webhook.dingtalk",
				reason: "prefix",
				label: "钉钉 webhook",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /https:\/\/oapi\.dingtalk\.com\/robot\/send\?access_token=[0-9A-Za-z]{20,}(?:&[^\s]*)?/gi
			},
			{
				id: "webhook.feishu",
				reason: "prefix",
				label: "飞书 webhook",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /https:\/\/open\.(?:feishu\.cn|larksuite\.com)\/open-apis\/bot\/v2\/hook\/[0-9A-Za-z-]{10,}/gi
			},
			{
				id: "webhook.slack",
				reason: "prefix",
				label: "Slack webhook",
				category: "dsn",
				confidence: "high",
				defaultChecked: true,
				pattern: /https:\/\/hooks\.slack\.com\/services\/[A-Z0-9]{8,}\/[A-Z0-9]{8,}\/[A-Za-z0-9]{20,}/g
			}
		];
		// src/client/detector/rules/personal.ts
		/**
		* 个人身份与联系方式：手机、固话、身份证、其它证件、邮箱。
		*
		* 这一族的共同点：命中的是**人的标识**，所以边界规则比模式本身更重要——
		* 前后不能紧邻字母数字，否则订单号、哈希、长编号都会误报；能用校验位的
		* 一律用校验位（身份证 MOD 11-2、港澳台、统一社会信用代码）。
		*/
		const PERSONAL_RULES = [
			{
				id: "phone.cn",
				reason: "shape",
				label: "大陆手机号",
				category: "phone",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])(?:\+?86[-\s]?)?1[3-9]\d(?:[-\s]?\d{4}){2}(?![0-9A-Za-z])/g
			},
			{
				id: "phone.landline",
				reason: "shape",
				label: "大陆固话",
				category: "phone",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])0\d{2,3}[-\s]?\d{7,8}(?![0-9A-Za-z])/g,
				validate: (value) => {
					const digits = value.replace(/[-\s]/g, "");
					return CN_AREA_CODES.has(digits.slice(0, 3)) || CN_AREA_CODES.has(digits.slice(0, 4));
				}
			},
			{
				id: "id.cn18",
				label: "18 位身份证",
				category: "idcard",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])\d{17}[0-9Xx](?![0-9A-Za-z])/g,
				validate: (value) => cnIdChecksumOk(value) && cnIdBirthDateOk(value),
				confidenceFor: (value) => cnIdAreaOk(value) ? "high" : "medium"
			},
			{
				id: "id.cn15",
				label: "15 位旧身份证",
				category: "idcard",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])\d{15}(?![0-9A-Za-z])/g,
				validate: (value) => cnOldIdBirthDateOk(value)
			},
			{
				id: "id.hk",
				label: "香港身份证",
				category: "identity",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])[A-Z]{1,2}\d{6}\(?[\dA]\)?(?![0-9A-Za-z])/g,
				validate: hkIdChecksumOk
			},
			{
				id: "id.tw",
				label: "台湾身份证",
				category: "identity",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])[A-Z][12]\d{8}(?![0-9A-Za-z])/g,
				validate: twIdChecksumOk
			},
			{
				id: "id.uscc",
				label: "统一社会信用代码",
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])[0-9A-HJ-NP-RT-Y]{18}(?![0-9A-Za-z])/gi,
				validate: usccChecksumOk
			},
			{
				id: "id.passport.cn",
				reason: "shape",
				label: "中国护照",
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])[EGDSP]\d{8}(?![0-9A-Za-z])/g
			},
			{
				id: "id.permits",
				reason: "shape",
				label: "港澳台通行证",
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])C\d{8}(?![0-9A-Za-z])/g
			},
			{
				id: "id.driver.cn",
				label: "驾驶证",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:驾驶证|驾照|档案编号)\s*[:：]?\s*(\d{12})(?!\d)/g,
				group: 1
			},
			{
				id: "id.military.cn",
				label: "军官证",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:军官证|士兵证|军人证|警官证)\s*[:：]?\s*([A-Za-z0-9-]{6,20})(?![A-Za-z0-9-])/g,
				group: 1
			},
			{
				id: "id.foreign-permanent",
				reason: "shape",
				label: "外国人永居证",
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])[A-Z]{3}\d{12}(?![0-9A-Za-z])/g
			},
			{
				id: "plate.cn",
				reason: "shape",
				label: "车牌",
				category: "identity",
				confidence: "low",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z一-龥])[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼][A-HJ-NP-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]?(?![0-9A-Za-z])/g
			},
			{
				id: "email",
				reason: "shape",
				label: "邮箱",
				category: "email",
				confidence: "high",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z._%+-])[A-Za-z0-9._%+-]{2,}@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}(?![0-9A-Za-z-])/g,
				exclude: (value) => {
					const at = value.lastIndexOf("@");
					const local = value.slice(0, at);
					const domain = value.slice(at + 1);
					if (isPlaceholderEmailDomain(domain)) return true;
					if (isPlaceholderEmailLocal(local)) return true;
					if (isScmAddress(local, domain)) return true;
					return /\.(?:tld|domain|email|host|site|corp)$/i.test(domain);
				}
			}
		];
		// src/client/detector/rules/pii.ts
		/**
		* 带标签的中文 PII 与海外个人标识。
		*
		* 规则方案的边界在这里最清楚：无标签的"张三今天来公司"认不出来，但
		* `姓名：张三` 这类写法几乎没有歧义。所以这一族全部要求标签，宁可漏报
		* 也不误报——误报会让用户关掉整个插件。
		*/
		/** 中文标签 → 值。标签与值之间允许冒号、等号、空格。 */
		function labelled(labels, valuePattern, flags = "") {
			return new RegExp(`(?:${labels})\\s*[:：=]?\\s*(${valuePattern})`, flags);
		}
		const PII_RULES = [
			{
				id: "pii.name.cn",
				label: "中文姓名",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: true,
				pattern: labelled("姓名|名字|真实姓名|联系人|收件人|客户名|用户名|开户名|持卡人", "[\\u4e00-\\u9fa5]{2,4}(?![\\u4e00-\\u9fa5])", "g"),
				group: 1
			},
			{
				id: "pii.address.cn",
				label: "中文地址",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: true,
				pattern: labelled("地址|住址|收货地址|家庭住址|寄件地址|办公地址", "[\\u4e00-\\u9fa5A-Za-z0-9#\\-号栋室楼层单元路街道镇乡村区县市省]{6,60}", "g"),
				group: 1
			},
			{
				id: "pii.wechat",
				label: "微信号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?<![0-9A-Za-z])(?:wxid_[A-Za-z0-9_-]{10,}|(?:微信号|微信)\s*[:：]\s*[A-Za-z][A-Za-z0-9_-]{5,19})(?![0-9A-Za-z])/gi
			},
			{
				id: "pii.qq",
				label: "QQ 号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: true,
				pattern: /(?:QQ号?|企鹅号)\s*[:：]?\s*(\d{5,11})(?!\d)/gi,
				group: 1
			},
			{
				id: "pii.student-no",
				label: "学号/工号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:学号|工号|员工号|工牌号|员工编号|员工工号)\s*[:：]?\s*([A-Za-z0-9-]{4,20})(?![A-Za-z0-9-])/g,
				group: 1
			},
			{
				id: "pii.medical",
				label: "病历/医保号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:病历号|医保卡号?|社保卡号?|就诊卡号?|住院号)\s*[:：]?\s*([A-Za-z0-9-]{6,24})(?![A-Za-z0-9-])/g,
				group: 1
			},
			{
				id: "pii.insurance",
				label: "保单号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:保单号|保险单号|投保单号)\s*[:：]?\s*([A-Za-z0-9-]{8,24})(?![A-Za-z0-9-])/g,
				group: 1
			},
			{
				id: "pii.securities",
				label: "证券账户",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:证券账户|资金账号|股东代码|证券账号)\s*[:：]?\s*([A-Za-z0-9]{8,20})(?![A-Za-z0-9])/g,
				group: 1
			},
			{
				id: "id.us.ssn",
				label: "美国 SSN",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])(\d{3})-(?!00)\d{2}-(?!0000)\d{4}(?![0-9A-Za-z])/g,
				validate: (value) => {
					const area = value.slice(0, 3);
					return area !== "000" && area !== "666" && !area.startsWith("9");
				}
			},
			{
				id: "id.uk.nino",
				label: "英国 NINO",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])[A-CEGHJ-PR-TW-Z]{2}\s?\d{2}\s?\d{2}\s?\d{2}\s?[A-D](?![0-9A-Za-z])/gi
			},
			{
				id: "id.jp.mynumber",
				label: "日本个人编号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:マイナンバー|個人番号|个人编号|My Number)\s*[:：]?\s*(\d{4}\s?\d{4}\s?\d{4})(?!\d)/gi,
				group: 1
			},
			{
				id: "id.kr.rrn",
				label: "韩国居民号",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])\d{6}-?[1-4]\d{6}(?![0-9A-Za-z])/g,
				validate: (value) => {
					const digits = value.replace("-", "");
					const month = Number(digits.slice(2, 4));
					const day = Number(digits.slice(4, 6));
					return month >= 1 && month <= 12 && day >= 1 && day <= 31;
				}
			},
			{
				id: "id.eu.vat",
				label: "欧盟 VAT",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?<![0-9A-Za-z])(?:AT|BE|BG|CY|CZ|DE|DK|EE|EL|ES|FI|FR|HR|HU|IE|IT|LT|LU|LV|MT|NL|PL|PT|RO|SE|SI|SK)[0-9A-Z]{8,12}(?![0-9A-Za-z])/g
			},
			{
				id: "id.ca.sin",
				label: "加拿大 SIN",
				anchored: true,
				category: "identity",
				confidence: "medium",
				defaultChecked: false,
				pattern: /(?:SIN|Social Insurance Number)\s*[:：]?\s*(\d{3}[ -]?\d{3}[ -]?\d{3})(?!\d)/gi,
				group: 1,
				validate: (value) => luhnValid(value.replace(/[ -]/g, ""))
			}
		];
		// src/client/detector/engine.ts
		/** Every rule the detector runs: hand-written local rules plus gitleaks. */
		const RULES = [...[
			...PERSONAL_RULES,
			...INTERNATIONAL_RULES,
			...FINANCIAL_RULES,
			...NETWORK_RULES,
			...CREDENTIAL_RULES,
			...PII_RULES
		], ...GITLEAKS_AS_RULES];
		/**
		* The reason a rule fires, when the rule does not state one. A rule that
		* validates is explaining a checksum; a labelled rule is explaining its label;
		* everything else is a fixed shape or a vendor prefix, which the id's domain
		* already says.
		*/
		function inferReason(rule) {
			if (rule.reason !== void 0) return rule.reason;
			if (rule.anchored === true) return "label";
			if (rule.validate !== void 0) return "checksum";
			const domain = rule.id.split(".")[0];
			if (domain === "key") return "prefix";
			if (domain === "assign" || domain === "bearer") return "context";
			return "shape";
		}
		const CONFIDENCE_RANK = {
			high: 3,
			medium: 2,
			low: 1
		};
		/** Runs one table rule against the text and returns its validated hits. */
		function runRule(text, rule) {
			const hits = [];
			rule.pattern.lastIndex = 0;
			let match;
			while ((match = rule.pattern.exec(text)) !== null) {
				if (match[0].length === 0) {
					rule.pattern.lastIndex += 1;
					continue;
				}
				let value = (rule.group != null ? match[rule.group] : void 0) ?? match[0];
				let start = match.index + match[0].indexOf(value);
				if (rule.trim === true) {
					const lead = value.length - value.trimStart().length;
					value = value.trim();
					start += lead;
				}
				const end = start + value.length;
				if (value.length === 0) continue;
				if (rule.validate && !rule.validate(value)) continue;
				if (rule.exclude && rule.exclude(value)) continue;
				const confidence = rule.confidenceFor ? rule.confidenceFor(value) : rule.confidence;
				hits.push({
					category: rule.category,
					ruleId: rule.id,
					start,
					end,
					value,
					confidence,
					defaultChecked: rule.defaultChecked && confidence !== "low",
					...rule.anchored === true ? { anchored: true } : {},
					...rule.label !== void 0 ? { label: rule.label } : {},
					reason: inferReason(rule),
					...rule.dictionaryNote !== void 0 ? { dictionaryNote: rule.dictionaryNote } : {},
					...rule.fromDictionary === true ? { fromDictionary: true } : {},
					...rule.dictionaryReplacement !== void 0 ? { dictionaryReplacement: rule.dictionaryReplacement } : {},
					...rule.dictionaryText !== void 0 ? { dictionaryText: rule.dictionaryText } : {}
				});
				if (hits.length >= 50) break;
			}
			return hits;
		}
		const ENTROPY_TOKEN = /[A-Za-z0-9_\-+/=]{32,128}/g;
		/** Contexts that make a long token a hash / digest / asset, not a secret. */
		const ENTROPY_EXCLUDE_CONTEXTS = [
			"sha256:",
			"md5:",
			"integrity=",
			"data:image/"
		];
		/** How far before the token the context keywords may sit. */
		const ENTROPY_CONTEXT_WINDOW = 32;
		/**
		* A token can swallow a keyword when `=` belongs to its charset (e.g.
		* `integrity=<blob>`); such a token is an attribute value, not a secret.
		*/
		const ENTROPY_EXCLUDE_TOKEN_PREFIX = /^(?:sha(?:1|224|256|384|512)|md5|integrity)[=:]/i;
		const ENTROPY_MIN_BITS_PER_CHAR = 3.5;
		const ENTROPY_MIN_CHAR_CLASSES = 3;
		const ENTROPY_MAX_HITS = 5;
		/** Shannon entropy in bits per character. */
		function shannonEntropy(value) {
			const counts = /* @__PURE__ */ new Map();
			for (const ch of value) counts.set(ch, (counts.get(ch) ?? 0) + 1);
			let bits = 0;
			for (const count of counts.values()) {
				const p = count / value.length;
				bits -= p * Math.log2(p);
			}
			return bits;
		}
		/**
		* Character classes counted for the entropy gate: ONLY uppercase, lowercase
		* and digits — separators/symbols don't count, so UUIDs (hex + `-`) and
		* 40-char git hashes (hex only) stay at ≤ 2 classes and are never flagged.
		*/
		function alphaDigitClasses(value) {
			let upper = false;
			let lower = false;
			let digit = false;
			for (const ch of value) if (ch >= "A" && ch <= "Z") upper = true;
			else if (ch >= "a" && ch <= "z") lower = true;
			else if (ch >= "0" && ch <= "9") digit = true;
			return Number(upper) + Number(lower) + Number(digit);
		}
		function precedingContextExcluded(text, start, value) {
			const before = text.slice(Math.max(0, start - ENTROPY_CONTEXT_WINDOW), start).toLowerCase();
			if (ENTROPY_EXCLUDE_CONTEXTS.some((keyword) => before.includes(keyword))) return true;
			return ENTROPY_EXCLUDE_TOKEN_PREFIX.test(value);
		}
		function scanEntropy(text, mode) {
			const hits = [];
			ENTROPY_TOKEN.lastIndex = 0;
			let match;
			while ((match = ENTROPY_TOKEN.exec(text)) !== null) {
				if (hits.length >= ENTROPY_MAX_HITS) break;
				const value = match[0];
				if (alphaDigitClasses(value) < ENTROPY_MIN_CHAR_CLASSES) continue;
				if (shannonEntropy(value) < ENTROPY_MIN_BITS_PER_CHAR) continue;
				if (precedingContextExcluded(text, match.index, value)) continue;
				hits.push({
					category: "suspicious",
					ruleId: "entropy",
					start: match.index,
					end: match.index + value.length,
					value,
					confidence: "low",
					defaultChecked: mode === "check",
					reason: "entropy"
				});
			}
			return hits;
		}
		/**
		* For overlapping hits keep the winner: higher confidence first, then the
		* longer match; the loser is dropped.
		*/
		function resolveOverlaps(hits) {
			const ranked = [...hits].sort((a, b) => Number(b.anchored === true) - Number(a.anchored === true) || CONFIDENCE_RANK[b.confidence] - CONFIDENCE_RANK[a.confidence] || b.end - b.start - (a.end - a.start) || a.start - b.start);
			const kept = [];
			for (const hit of ranked) if (!kept.some((k) => hit.start < k.end && k.start < hit.end)) kept.push(hit);
			return kept;
		}
		/**
		* Keyword gate: a rule with keywords only runs when the lowercased draft
		* contains at least one of them. Computed lazily so drafts that match nothing
		* still pay for a single lowercase pass, not one per keyword rule.
		*/
		function keywordGate(text) {
			let lower = null;
			return (rule) => {
				if (rule.keywords === void 0 || rule.keywords.length === 0) return true;
				if (lower === null) lower = text.toLowerCase();
				return rule.keywords.some((keyword) => lower.includes(keyword));
			};
		}
		/**
		* Longest unbroken non-whitespace run a rule is allowed to look at. Real
		* credentials are far shorter; a longer run is a pasted blob (minified code,
		* a base64 body, a wall of `x`). Several gitleaks patterns backtrack
		* quadratically across such a run — a 512KB blob took nine seconds — so the
		* scan view blanks them to spaces.
		*
		* Blanking keeps the length identical, so every offset a rule reports still
		* indexes the real draft; nothing downstream needs to remap.
		*/
		const MAX_TOKEN_RUN = 2048;
		/** The draft as rules see it: over-long runs replaced by equal-length spaces. */
		function scanView(text) {
			if (text.length < MAX_TOKEN_RUN) return text;
			let out = null;
			let runStart = -1;
			const blank = (from, to) => {
				if (to - from <= MAX_TOKEN_RUN) return;
				if (out === null) out = text;
				out = out.slice(0, from) + " ".repeat(to - from) + out.slice(to);
			};
			for (let i = 0; i < text.length; i += 1) {
				const code = text.charCodeAt(i);
				if (code === 32 || code === 9 || code === 10 || code === 13 || code === 12288) {
					if (runStart >= 0) {
						blank(runStart, i);
						runStart = -1;
					}
				} else if (runStart < 0) runStart = i;
			}
			if (runStart >= 0) blank(runStart, text.length);
			return out ?? text;
		}
		/** Scans a draft for sensitive data. Purely local and deterministic. */
		function scanDraft(text, options) {
			const hits = [];
			const view = scanView(text);
			const gate = keywordGate(view);
			const dictionaryRules$1 = options.dictionary !== void 0 && options.dictionary.length > 0 ? dictionaryRules(options.dictionary) : [];
			for (const rule of [...RULES, ...dictionaryRules$1]) {
				if (!options.categories[rule.category]) continue;
				if (!gate(rule)) continue;
				hits.push(...runRule(view, rule));
			}
			if (options.categories.suspicious && options.highEntropy !== "off") hits.push(...scanEntropy(view, options.highEntropy));
			const resolved = resolveOverlaps(hits);
			resolved.sort((a, b) => a.start - b.start || a.end - b.end);
			const perCategory = /* @__PURE__ */ new Map();
			const capped = [];
			for (const hit of resolved) {
				const count = perCategory.get(hit.category) ?? 0;
				if (count >= 50) continue;
				perCategory.set(hit.category, count + 1);
				capped.push(hit);
			}
			return capped;
		}
		// src/client/detector/mask.ts
		function starMask(value, head, tail) {
			const len = value.length;
			if (head + tail >= len) {
				const keep = Math.min(head, len);
				return value.slice(0, keep) + "*".repeat(len - keep);
			}
			return value.slice(0, head) + "*".repeat(len - head - tail) + value.slice(len - tail);
		}
		function headEllipsisTail(value, head, tail) {
			if (value.length <= head + tail) return value.slice(0, head) + "…";
			return value.slice(0, head) + "…" + value.slice(-tail);
		}
		function maskValue(category, value) {
			switch (category) {
				case "phone":
				case "idcard":
				case "identity": return starMask(value, 3, 4);
				case "bankcard": return starMask(value, 4, 4);
				case "crypto": return headEllipsisTail(value, 4, 4);
				case "email": return emailMask(value);
				case "network": return headEllipsisTail(value, 4, 2);
				case "apikey": return value.slice(0, 4) + "…";
				case "secret":
				case "pem":
				case "dsn":
				case "suspicious":
				case "dictionary": return headEllipsisTail(value, 2, 2);
			}
		}
		/** Keeps the first two local chars and the domain's TLD shape, hides the rest. */
		function emailMask(value) {
			const at = value.lastIndexOf("@");
			if (at <= 0) return headEllipsisTail(value, 2, 2);
			const local = value.slice(0, at);
			const domain = value.slice(at);
			return local.slice(0, 2) + "***" + domain;
		}
		// src/client/detector/replace.ts
		/**
		* Placeholder label per category (Global Constraints). The brackets are part
		* of the label: `【手机号】` is what the model sees, so a term can never be
		* confused with the surrounding prose.
		*/
		const PLACEHOLDER_LABEL = {
			phone: "【手机号】",
			idcard: "【身份证号】",
			bankcard: "【银行卡号】",
			crypto: "【加密地址】",
			email: "【邮箱】",
			network: "【网络地址】",
			identity: "【证件号】",
			apikey: "【API Key】",
			secret: "【密钥】",
			pem: "【私钥】",
			dsn: "【连接串】",
			suspicious: "【疑似密钥】",
			dictionary: "【自定义】"
		};
		/**
		* Builds the redacted draft: every hit span is replaced by its preview text
		* (the placeholder, or the masked value in mask style). Numbering applies
		* only to placeholder style, only to categories with more than one hit, and
		* counts in ascending text order within the category. Pure: the input hits
		* and text are never mutated.
		*/
		function buildReplacement(text, hits, options) {
			const labelOf = (hit) => {
				if (hit.fromDictionary === true) return hit.dictionaryNote !== void 0 ? `【自定义：${hit.dictionaryNote}】` : "【自定义】";
				return PLACEHOLDER_LABEL[hit.category];
			};
			const byStart = [...hits].sort((a, b) => a.start - b.start || a.end - b.end);
			/**
			* What one hit is replaced with: a dictionary entry's own choice wins over
			* the global style. `custom` with no usable text falls back to the style.
			*/
			const styleOf = (hit) => {
				if (hit.fromDictionary === true) {
					if (hit.dictionaryReplacement === "mask") return "mask";
					if (hit.dictionaryReplacement === "placeholder") return "placeholder";
					if (hit.dictionaryReplacement === "custom" && hit.dictionaryText !== void 0 && hit.dictionaryText !== "") return "custom";
				}
				return options.style;
			};
			const counts = /* @__PURE__ */ new Map();
			for (const hit of byStart) {
				if (styleOf(hit) !== "placeholder") continue;
				counts.set(hit.category, (counts.get(hit.category) ?? 0) + 1);
			}
			const numbers = /* @__PURE__ */ new Map();
			if (options.numberPlaceholders) {
				const next = /* @__PURE__ */ new Map();
				for (const hit of byStart) {
					if (styleOf(hit) !== "placeholder") continue;
					if ((counts.get(hit.category) ?? 0) > 1) {
						const n = (next.get(hit.category) ?? 0) + 1;
						next.set(hit.category, n);
						numbers.set(hit, n);
					}
				}
			}
			const placeholderOf = (hit) => {
				const label = labelOf(hit);
				const n = numbers.get(hit);
				return n === void 0 ? label : label.slice(0, -1) + `${n}】`;
			};
			const replacements = [];
			const byHit = /* @__PURE__ */ new Map();
			for (const hit of byStart) {
				const style = styleOf(hit);
				const replacement = {
					hit,
					placeholder: placeholderOf(hit),
					preview: style === "mask" ? maskValue(hit.category, hit.value) : style === "custom" ? hit.dictionaryText : placeholderOf(hit)
				};
				replacements.push(replacement);
				byHit.set(hit, replacement);
			}
			let redacted = text;
			for (const hit of [...byStart].sort((a, b) => b.end - a.end)) {
				const replacement = byHit.get(hit);
				if (!replacement) continue;
				redacted = redacted.slice(0, hit.start) + replacement.preview + redacted.slice(hit.end);
			}
			return {
				text: redacted,
				replacements
			};
		}
		// src/gateway/egress/host.ts
		/** The one host `raw` names, or `undefined` where it names none. */
		function canonicalHost(raw) {
			let text = raw.trim().toLowerCase();
			if (text === "") return void 0;
			if (!text.includes("://")) text = `http://${text}`;
			let url;
			try {
				url = new URL(text);
			} catch {
				return;
			}
			const hostname = url.hostname.replace(/\.+$/, "");
			if (hostname === "") return void 0;
			const port = url.port === "80" || url.port === "443" ? "" : url.port;
			return {
				host: port === "" ? hostname : `${hostname}:${port}`,
				hostname
			};
		}
		/**
		* One `egressHosts` entry as the dispatcher compares it, `''` where nothing is
		* left of it. A pasted URL keeps only its host: scheme, credentials, path,
		* query and a default port name nothing a request goes to.
		*/
		function normalizeEgressHost(raw) {
			return canonicalHost(raw)?.host ?? "";
		}
		/**
		* The entries `raw` holds: a paste of several lines or a comma-separated list
		* is several targets, not one that nothing ever matches.
		*/
		function splitEgressHosts(raw) {
			return raw.split(/[,\s]+/).map((part) => part.trim()).filter((part) => part !== "");
		}
		// src/shared/categories.ts
		/**
		* The one set of detection categories the two halves of the plugin share.
		*
		* The composer's (glassbox) 13 categories were the full set; the gateway's two
		* coarse switches (`secrets`, `personal`) are the same ground cut in half. With
		* the settings merged there is one grid, and the gateway decides whether a
		* finder runs by asking which category owns its kind, instead of reading the
		* two old booleans. This module is the pure mapping both sides import.
		*/
		const PRIVACY_CATEGORIES = [
			"phone",
			"idcard",
			"bankcard",
			"crypto",
			"dictionary",
			"email",
			"network",
			"identity",
			"apikey",
			"secret",
			"pem",
			"dsn",
			"suspicious"
		];
		/** A default for each of the 13 categories, the value of `enabled` for every one. */
		function categoriesWith(enabled) {
			const out = {};
			for (const c of PRIVACY_CATEGORIES) out[c] = enabled;
			return out;
		}
		/** Every category on: the unified default (was: gateway personal data off). */
		const DEFAULT_CATEGORIES = categoriesWith(true);
		/** Reads the `composer.categories` map: missing or non-boolean reads as the default (on). */
		function readCategories(raw) {
			const out = { ...DEFAULT_CATEGORIES };
			if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return out;
			for (const c of PRIVACY_CATEGORIES) {
				const v = raw[c];
				if (typeof v === "boolean") out[c] = v;
			}
			return out;
		}
		/** Categories that used to sit behind the gateway's `secrets` switch. */
		const SECRET_CATEGORIES = [
			"secret",
			"apikey",
			"pem",
			"crypto",
			"network",
			"dsn",
			"suspicious"
		];
		/** Categories that used to sit behind the gateway's `personal` switch. */
		const PERSONAL_CATEGORIES = [
			"phone",
			"idcard",
			"bankcard",
			"email",
			"identity"
		];
		new Set(SECRET_CATEGORIES);
		new Set(PERSONAL_CATEGORIES);
		// src/gateway/client/fields.ts
		const GROUPS = [
			"mask",
			"record",
			"view"
		];
		const FIELDS = [
			{
				key: "enabled",
				group: "mask",
				kind: "switch",
				default: true,
				risk: "send"
			},
			{
				key: "intercept",
				group: "mask",
				kind: "choice",
				choices: ["dispatcher", "stream"],
				default: "dispatcher"
			},
			{
				key: "shape",
				group: "mask",
				kind: "switch",
				default: false,
				half: true
			},
			{
				key: "toolGuard",
				group: "mask",
				kind: "choice",
				choices: [
					"off",
					"warn",
					"block"
				],
				default: "off",
				half: true
			},
			{
				key: "restoreLog",
				group: "mask",
				kind: "switch",
				default: false,
				risk: "log",
				riskWhen: "on"
			},
			{
				key: "maskKeys",
				group: "mask",
				kind: "switch",
				default: true,
				risk: "send"
			},
			{
				key: "record",
				group: "record",
				kind: "switch",
				default: true,
				half: true,
				risk: "delete"
			},
			{
				key: "keepDays",
				group: "record",
				kind: "count",
				min: 1,
				default: 30,
				half: true,
				risk: "delete"
			},
			{
				key: "recordContext",
				group: "record",
				kind: "switch",
				default: true
			},
			{
				key: "vendorView",
				group: "record",
				kind: "switch",
				default: false,
				risk: "delete"
			},
			{
				key: "showPanel",
				group: "view",
				kind: "switch",
				default: false
			},
			{
				key: "excludeProviders",
				group: "view",
				kind: "providers",
				default: [],
				risk: "send"
			},
			{
				key: "egressHosts",
				group: "view",
				kind: "list",
				default: [],
				anyCase: true,
				risk: "send",
				risky: "remove"
			},
			{
				key: "egressPersonal",
				group: "view",
				kind: "switch",
				default: true,
				risk: "send"
			},
			{
				key: "egressNonJson",
				group: "view",
				kind: "choice",
				choices: ["block", "pass"],
				default: "block",
				risk: "send",
				risky: "pass"
			},
			{
				key: "images",
				group: "mask",
				kind: "choice",
				choices: ["allow", "block"],
				default: "allow",
				risk: "send",
				risky: "allow"
			}
		];
		/**
		* Whether changing `f` from `before` to `after` needs confirming: a switch
		* turned off, a provider choice that gains an entry, a list that gains or
		* loses one (as its `risky` says), a count made smaller. Both values are the form's, read with the field's default.
		*/
		function riskOf(f, before, after) {
			if (!f.risk) return void 0;
			switch (f.kind) {
				case "switch": {
					const was = switchValue(before, f.default);
					const now = switchValue(after, f.default);
					return (f.riskWhen === "on" ? !was && now : was && !now) ? { risk: f.risk } : void 0;
				}
				case "list":
				case "providers": {
					const anyCase = f.kind === "providers" || f.anyCase;
					const norm = (x) => anyCase ? x.trim().toLowerCase() : x.trim();
					const diff = (from, to) => {
						const had = new Set(from.map(norm));
						return to.filter((x) => !had.has(norm(x)));
					};
					const old = listValue(before, f.default);
					const now = listValue(after, f.default);
					if (f.kind === "list" && f.risky === "remove") {
						const removed = diff(now, old);
						return removed.length > 0 ? {
							risk: f.risk,
							removed
						} : void 0;
					}
					const added = diff(old, now);
					return added.length > 0 ? {
						risk: f.risk,
						added
					} : void 0;
				}
				case "count": {
					const from = countValue(before, f.min, f.default);
					const to = countValue(after, f.min, f.default);
					return to < from ? {
						risk: f.risk,
						from,
						to
					} : void 0;
				}
				case "choice":
					if (f.risky === void 0) return void 0;
					return String(after) === f.risky && String(before) !== f.risky ? { risk: f.risk } : void 0;
			}
		}
		/** Whether a field's control sits beside its words (a switch, a choice, a count) or below them (a list, the provider picker). */
		function inline(f) {
			return f.kind === "switch" || f.kind === "choice" || f.kind === "count";
		}
		/** The field with this key and kind; every pair named here is in FIELDS. */
		function spec(k, kind) {
			const f = FIELDS.find((x) => x.key === k && x.kind === kind);
			if (!f) throw new Error(`no ${kind} field ${k}`);
			return f;
		}
		/** What a group's header says while it is folded, so the page can stay short without hiding the state. */
		function groupSummary(g, value) {
			const on = (k) => switchValue(value[k], spec(k, "switch").default);
			const stream = value.intercept === "stream";
			switch (g) {
				case "mask": {
					if (!on("enabled")) return [{
						key: "cfg.s.maskOff",
						off: true
					}];
					const layer = spec("intercept", "choice");
					const parts = [{ key: `cfg.s.intercept.${choiceValue(value.intercept, layer.choices, layer.default)}` }];
					const categories = readCategories(value.categories);
					const n = PRIVACY_CATEGORIES.filter((c) => categories[c] === true).length;
					parts.push(n === 0 ? {
						key: on("maskKeys") && !stream ? "cfg.s.maskKeysOnly" : "cfg.s.maskNothing",
						off: true
					} : {
						key: "cfg.s.categories",
						params: { n }
					});
					if (on("shape")) parts.push({ key: "cfg.s.shape" });
					const guard = spec("toolGuard", "choice");
					parts.push({ key: `cfg.s.toolGuard.${choiceValue(value.toolGuard, guard.choices, guard.default)}` });
					if (value.images === "block") parts.push({ key: "cfg.s.imagesBlock" });
					if (on("restoreLog")) parts.push({ key: "cfg.s.restoreLog" });
					return parts;
				}
				case "record": {
					const days = spec("keepDays", "count");
					const parts = on("record") ? [{
						key: "cfg.s.record",
						params: { n: countValue(value.keepDays, days.min, days.default) }
					}] : [{
						key: "cfg.s.recordOff",
						off: true
					}];
					if (on("vendorView")) parts.push(stream ? {
						key: "cfg.s.vendorViewInert",
						off: true
					} : { key: "cfg.s.vendorView" });
					return parts;
				}
				case "view": {
					const n = listValue(value.excludeProviders, spec("excludeProviders", "providers").default).length;
					const egress = egressCount(value.egressHosts);
					const egressPart = !on("enabled") ? {
						key: "cfg.s.egressInert",
						off: true
					} : egress === 0 ? {
						key: "cfg.s.egressOff",
						off: true
					} : {
						key: "cfg.s.egress",
						params: { n: egress }
					};
					return [
						on("showPanel") ? { key: "cfg.s.panel" } : {
							key: "cfg.s.panelOff",
							off: true
						},
						n === 0 ? { key: "cfg.s.providersAll" } : {
							key: "cfg.s.providersSome",
							params: { n }
						},
						egressPart
					];
				}
			}
		}
		/** A switch's value in the form, its default when unset or not a boolean. */
		function switchValue(v, fallback) {
			return typeof v === "boolean" ? v : fallback;
		}
		/** A choice's value in the form, its default when unset or not one of the choices. */
		function choiceValue(v, choices, fallback) {
			return typeof v === "string" && choices.includes(v) ? v : fallback;
		}
		/** A list's entries in the form, its default when unset. */
		function listValue(v, fallback) {
			return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [...fallback];
		}
		/** How many distinct targets the egress list holds, once each entry is read as a host. */
		function egressCount(v) {
			const entries = listValue(v, spec("egressHosts", "list").default);
			return new Set(entries.flatMap(splitEgressHosts).map(normalizeEgressHost).filter((h) => h !== "")).size;
		}
		/** A count's value in the form, its default when unset or below the minimum. */
		function countValue(v, min, fallback) {
			return typeof v === "number" && Number.isFinite(v) && v >= min ? Math.floor(v) : fallback;
		}
		/** `list` with `raw` added, trimmed; undefined when it is empty or already there. */
		function addEntry(list, raw, anyCase) {
			const entry = raw.trim();
			if (entry === "") return void 0;
			const same = anyCase ? (x) => x.trim().toLowerCase() === entry.toLowerCase() : (x) => x.trim() === entry;
			return list.some(same) ? void 0 : [...list, entry];
		}
		/** `list` without `entry`. */
		function removeEntry(list, entry) {
			return list.filter((x) => x !== entry);
		}
		/** A typed count: a whole number at least `min`, else undefined. */
		function parseCount(raw, min) {
			const s = raw.trim();
			if (!/^\d+$/.test(s)) return void 0;
			const n = Number(s);
			return Number.isSafeInteger(n) && n >= min ? n : void 0;
		}
		/** What the provider picker's button says: none, up to two names, or two names and the count. */
		function pickedSummary(names, sep) {
			if (names.length === 0) return { kind: "none" };
			if (names.length <= 2) return {
				kind: "some",
				names: names.join(sep)
			};
			return {
				kind: "many",
				names: names.slice(0, 2).join(sep),
				n: names.length
			};
		}
		// src/gateway/client/providerChoice.ts
		/** Every provider with an adapter, then every excluded id that has none; ids match in any case. */
		function excludeChoices(providers, excluded) {
			const has = (id) => excluded.some((e) => e.toLowerCase() === id.toLowerCase());
			const rows = providers.map((p) => ({
				id: p.id,
				name: p.name,
				excluded: has(p.id),
				registered: true
			}));
			for (const e of excluded) if (!rows.some((r) => r.id.toLowerCase() === e.toLowerCase())) rows.push({
				id: e,
				name: e,
				excluded: true,
				registered: false
			});
			return rows;
		}
		/** `excluded` with `id` taken off when it is there (in any case), else added. */
		function toggleExcluded(excluded, id) {
			const k = id.toLowerCase();
			return excluded.some((e) => e.toLowerCase() === k) ? excluded.filter((e) => e.toLowerCase() !== k) : [...excluded, id];
		}
		// src/client/ui/GatewayField.tsx
		/**
		* The gateway's configuration fields, drawn with the DSHG page's own controls.
		*
		* The gateway's plugins page keeps its DSH-primitive controls. On the merged
		* page the same fields use the glassbox control language (the switch, the
		* dshgb Select, the dshgb inputs and chips), so the page reads as one design
		* and the light/dark tokens come from one place. Behaviour (risky writes,
		* confirmations, the inert layer) stays in the shared `useGatewayConfig` hook.
		*/
		/** A switch-styled checkbox that keeps the native input for accessibility. */
		function SwitchRow({ label, hint, checked, onChange, disabled = false }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				className: "dshgb-set-switchrow",
				"data-disabled": disabled ? "true" : void 0,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "checkbox",
						className: "dshgb-set-input",
						"aria-label": label,
						checked,
						disabled,
						onChange: (event) => onChange(event.target.checked)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-set-switch",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dshgb-set-switch-knob" })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshgb-set-switchtext",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-set-switchlabel",
							children: label
						}), hint !== void 0 && hint !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-set-switchhint",
							children: hint
						})]
					})
				]
			});
		}
		/**
		* One gateway field in the page's own style.
		*
		* The field's words (name and hint) still come from the gateway's locale;
		* only the frame around them is glassbox's. A field made inert by the chosen
		* intercept layer says so instead of its normal hint, the same reading the
		* gateway's own page gives.
		*/
		function GatewayField({ gwT, gw, field }) {
			const key = field.key;
			const title = gwT(`cfg.f.${key}`);
			const hint = gw.inert(field) ? gwT(`cfg.inert.${key}`) : gwT(`cfg.f.${key}.hint`);
			const note = gw.note(field);
			if (field.kind === "switch") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-gwfield",
				"data-kind": "switch",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
					label: title,
					hint,
					checked: switchValue(gw.value(key), field.default),
					disabled: gw.disabled || gw.inert(field),
					onChange: (next) => {
						gw.write(field, next);
					}
				}), note !== void 0 && note !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-gwfield-note",
					children: note
				})]
			});
			let control;
			switch (field.kind) {
				case "choice":
					control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Select$1, {
						label: title,
						value: choiceValue(gw.value(key), field.choices, field.default),
						options: field.choices.map((c) => ({
							value: c,
							label: gwT(`cfg.f.${key}.${c}`)
						})),
						disabled: gw.disabled,
						onChange: (next) => {
							gw.write(field, next);
						}
					});
					break;
				case "count":
					control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GatewayCount, {
						gw,
						gwT,
						field
					});
					break;
				case "list":
					control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GatewayList, {
						gw,
						gwT,
						field
					});
					break;
				case "providers": control = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GatewayProviders, {
					gw,
					gwT,
					field
				});
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-gwfield",
				"data-kind": field.kind,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-gwfield-row",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-gwfield-title",
							children: title
						}), control]
					}),
					hint !== "" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-gwfield-hint",
						children: hint
					}),
					note !== void 0 && note !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshgb-gwfield-note",
						children: note
					})
				]
			});
		}
		/** A whole number saved on blur or Enter, only when valid and changed. */
		function GatewayCount({ gw, gwT, field }) {
			const value = countValue(gw.value(field.key), field.min, field.default);
			const [draft, setDraft] = (0, react.useState)(String(value));
			const sending = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => setDraft(String(value)), [value]);
			const parsed = parseCount(draft, field.min);
			const commit = () => {
				if (parsed === void 0 || parsed === value || parsed === sending.current) return;
				sending.current = parsed;
				gw.write(field, parsed).then(() => {
					sending.current = void 0;
				});
			};
			const title = gwT(`cfg.f.${field.key}`);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-gwfield-count",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					type: "number",
					inputMode: "numeric",
					min: field.min,
					step: 1,
					className: "dshgb-gwfield-num",
					"aria-label": title,
					"aria-invalid": parsed === void 0,
					value: draft,
					disabled: gw.disabled,
					onChange: (event) => setDraft(event.target.value),
					onBlur: commit,
					onKeyDown: (event) => {
						if (event.key === "Enter") commit();
					}
				}), parsed === void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dshgb-gwfield-error",
					role: "alert",
					children: gwT("cfg.countInvalid", { min: field.min })
				})]
			});
		}
		/** A list of strings: an input that adds one on Enter or Add, and a tag for each. */
		function GatewayList({ gw, gwT, field }) {
			const list = listValue(gw.value(field.key), field.default);
			const [draft, setDraft] = (0, react.useState)("");
			const [saving, setSaving] = (0, react.useState)(false);
			const title = gwT(`cfg.f.${field.key}`);
			const next = addEntry(list, draft, field.anyCase);
			const add = () => {
				if (!next || gw.disabled || saving) return;
				const sent = draft;
				setSaving(true);
				gw.write(field, next).then((ok) => {
					setSaving(false);
					if (ok) setDraft((now) => now === sent ? "" : now);
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-gwfield-list",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-gwfield-add",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "text",
						className: "dshgb-gwfield-text",
						value: draft,
						placeholder: gwT(`cfg.f.${field.key}.placeholder`),
						"aria-label": title,
						disabled: gw.disabled,
						onChange: (event) => setDraft(event.target.value),
						onKeyDown: (event) => {
							if (event.key === "Enter") {
								event.preventDefault();
								add();
							}
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshgb-settings-btn dshgb-gwfield-addbtn",
						disabled: gw.disabled || saving || !next,
						onClick: add,
						children: gwT("cfg.add")
					})]
				}), list.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dshgb-gwfield-hint",
					children: gwT("cfg.listEmpty")
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-gwfield-tags",
					children: list.map((entry) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshgb-gwfield-tag",
						title: entry,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-gwfield-tagtext",
							children: entry
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-gwfield-tagx",
							"aria-label": gwT("cfg.remove", { name: entry }),
							disabled: gw.disabled,
							onClick: () => {
								gw.write(field, removeEntry(list, entry));
							},
							children: "×"
						})]
					}, entry))
				})]
			});
		}
		/** The provider checkboxes: tick the ones that should be left alone. */
		function GatewayProviders({ gw, gwT, field }) {
			const excluded = listValue(gw.value(field.key), []);
			const rows = excludeChoices(gw.providers ?? [], excluded);
			const listed = new Set(rows.map((row) => row.id));
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-gwfield-providers",
				children: [
					rows.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-gwfield-hint",
						children: gwT("cfg.listEmpty")
					}),
					rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "dshgb-set-cat",
						"data-on": row.excluded ? "true" : "false",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "checkbox",
								className: "dshgb-set-input",
								"aria-label": row.name,
								checked: row.excluded,
								disabled: gw.disabled,
								onChange: () => {
									gw.write(field, toggleExcluded(listValue(gw.value(field.key), []), row.id));
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-set-cat-tick",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 12 12",
									width: "10",
									height: "10",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
										d: "M2 6.2 4.8 9 10 3.4",
										fill: "none",
										stroke: "currentColor",
										strokeWidth: "1.8",
										strokeLinecap: "round",
										strokeLinejoin: "round"
									})
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-set-cat-label",
								children: row.registered ? row.name : gwT("cfg.providerAbsent", { name: row.name })
							})
						]
					}, row.id)),
					excluded.length > 0 && listed.size === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-gwfield-hint",
						children: gwT("cfg.excludedNone")
					})
				]
			});
		}
		// src/gateway/client/configControls.ts
		/**
		* The configuration page's controls, built from the Web shell's own pieces:
		* the Switch, the Menu with the settings page's selector button (the one the
		* permission row opens), the themed Input, Button and Tag. A row puts a
		* switch, a choice or a count beside its words, as the settings page does, and
		* a list below them. Rows sit in folding sections, one per group, whose header
		* says the group's state while it is folded.
		*/
		/**
		* A setting's row: its title, its description and an optional note, with the
		* control beside them (`inline`) or below. `titleId` names the title, for a
		* control that takes its accessible name from it.
		*/
		function Row(props) {
			const cls = [
				"pgw-cfg__row",
				props.inline ? "pgw-cfg__row--inline" : "",
				props.half ? "pgw-cfg__row--half" : ""
			].filter(Boolean).join(" ");
			return (0, react.createElement)("div", { className: cls }, (0, react.createElement)("div", { className: "pgw-cfg__text" }, (0, react.createElement)("div", {
				className: "pgw-cfg__name",
				id: props.titleId
			}, props.title), (0, react.createElement)("div", { className: "pgw-cfg__desc" }, props.hint), props.note ?? null), (0, react.createElement)("div", { className: "pgw-cfg__control" }, props.children));
		}
		/**
		* One group's folding section: a header button with the group's name, a
		* one-line summary of its state (shown folded) and a chevron; the rows below
		* only while open.
		*/
		function Fold(props) {
			const id = (0, react.useId)();
			return (0, react.createElement)("section", {
				className: "pgw-fold",
				"data-open": props.open || void 0
			}, (0, react.createElement)("h4", { className: "pgw-fold__heading" }, (0, react.createElement)("button", {
				type: "button",
				id: `${id}-h`,
				className: "pgw-fold__head",
				"aria-expanded": props.open,
				"aria-controls": props.open ? `${id}-b` : void 0,
				title: props.toggleLabel,
				onClick: props.onToggle
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { className: "pgw-fold__chevron" }), (0, react.createElement)("span", { className: "pgw-fold__title" }, props.title), props.open ? null : (0, react.createElement)("span", { className: "pgw-fold__summary" }, props.summary))), props.open ? (0, react.createElement)("div", {
				id: `${id}-b`,
				role: "region",
				"aria-labelledby": `${id}-h`,
				className: "pgw-fold__body"
			}, (0, react.createElement)("div", { className: "pgw-fold__grid" }, props.children)) : null);
		}
		function SwitchControl(props) {
			return (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
				checked: props.checked,
				label: props.label,
				disabled: props.disabled,
				onChange: props.onChange
			});
		}
		/**
		* The settings page's selector: a filled button with the current choice and a
		* chevron, opening the Menu below it. `multi` keeps the menu open and checks
		* every chosen row; otherwise a pick closes it. The button is named by the
		* row's title (`labelledBy`) followed by the current choice.
		*/
		function Select(props) {
			const [open, setOpen] = (0, react.useState)(false);
			const valueId = (0, react.useId)();
			(0, react.useEffect)(() => {
				if (props.disabled) setOpen(false);
			}, [props.disabled]);
			return (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
				open,
				onClose: () => setOpen(false),
				items: props.items,
				...props.multi ? {
					selectedIds: props.selectedIds ?? [],
					selection: "check"
				} : { selectedId: props.selectedId },
				onSelect: (id) => {
					if (!props.multi) setOpen(false);
					props.onSelect(id);
				},
				align: "start",
				portal: true,
				anchor: (0, react.createElement)("button", {
					type: "button",
					className: "pgw-select",
					"aria-haspopup": "menu",
					"aria-expanded": open,
					"aria-labelledby": props.labelledBy ? `${props.labelledBy} ${valueId}` : void 0,
					disabled: props.disabled || props.items.length === 0,
					onClick: () => setOpen((was) => !was)
				}, (0, react.createElement)("span", {
					className: "pgw-select__label",
					id: valueId
				}, props.label), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, { className: "pgw-select__chevron" }))
			});
		}
		/**
		* A list of strings: an input that adds one on Enter or Add, and a tag with a
		* remove button for each. `onChange` resolves with whether the change was
		* saved; the typed entry is cleared only then, so a refused or cancelled one
		* can be tried again.
		*/
		function ListEditor(props) {
			const { t } = props;
			const [draft, setDraft] = (0, react.useState)("");
			const [saving, setSaving] = (0, react.useState)(false);
			const next = addEntry(props.list, draft, props.anyCase);
			const add = () => {
				if (!next || props.disabled || saving) return;
				const sent = draft;
				setSaving(true);
				props.onChange(next).then((ok) => {
					setSaving(false);
					if (ok) setDraft((now) => now === sent ? "" : now);
				});
			};
			return (0, react.createElement)("div", { className: "pgw-cfg__list" }, (0, react.createElement)("div", { className: "pgw-cfg__add" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Input, {
				className: "pgw-cfg__input",
				type: "text",
				value: draft,
				placeholder: props.placeholder,
				"aria-label": props.label,
				disabled: props.disabled,
				onChange: (e) => setDraft(e.target.value),
				onKeyDown: (e) => {
					if (e.key === "Enter") {
						e.preventDefault();
						add();
					}
				}
			}), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "outline",
				size: "sm",
				disabled: props.disabled || saving || !next,
				onClick: add
			}, t("cfg.add"))), props.list.length === 0 ? (0, react.createElement)("div", { className: "pgw-cfg__desc" }, t("cfg.listEmpty")) : (0, react.createElement)("div", { className: "pgw-cfg__tags" }, props.list.map((entry) => (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
				key: entry,
				tone: "neutral",
				className: "pgw-cfg__tag",
				title: entry
			}, (0, react.createElement)("span", { className: "pgw-cfg__tagText" }, entry), (0, react.createElement)("button", {
				type: "button",
				className: "pgw-cfg__tagX",
				"aria-label": t("cfg.remove", { name: entry }),
				disabled: props.disabled,
				onClick: () => void props.onChange(removeEntry(props.list, entry))
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconCloseOutlineRegular, { size: 12 }))))));
		}
		/**
		* A whole number, saved when the field loses focus or on Enter, and only when
		* valid and changed. A change that is not saved (refused, or not confirmed)
		* stays in the field, as ADR-0021 says, so it can be tried again.
		*/
		function CountField(props) {
			const [draft, setDraft] = (0, react.useState)(String(props.value));
			const sending = (0, react.useRef)(void 0);
			(0, react.useEffect)(() => setDraft(String(props.value)), [props.value]);
			const parsed = parseCount(draft, props.min);
			const commit = () => {
				if (parsed === void 0 || parsed === props.value || parsed === sending.current) return;
				sending.current = parsed;
				props.onChange(parsed).then(() => {
					sending.current = void 0;
				});
			};
			return (0, react.createElement)("div", { className: "pgw-cfg__list" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Input, {
				className: "pgw-cfg__input pgw-cfg__input--count",
				type: "number",
				inputMode: "numeric",
				min: props.min,
				step: 1,
				value: draft,
				"aria-label": props.label,
				"aria-invalid": parsed === void 0,
				disabled: props.disabled,
				onChange: (e) => setDraft(e.target.value),
				onBlur: commit,
				onKeyDown: (e) => {
					if (e.key === "Enter") commit();
				}
			}), parsed === void 0 ? (0, react.createElement)("div", {
				className: "pgw-cfg__desc pgw-cfg__desc--error",
				role: "alert"
			}, props.t("cfg.countInvalid", { min: props.min })) : null);
		}
		// src/gateway/client/live.ts
		/** The live request of one component, aborted when it unmounts. */
		function useLive() {
			const ref = (0, react.useRef)(null);
			const live = (0, react.useMemo)(() => ({
				next() {
					ref.current?.abort();
					const ac = new AbortController();
					ref.current = ac;
					return ac.signal;
				},
				abort() {
					ref.current?.abort();
				}
			}), []);
			(0, react.useEffect)(() => () => ref.current?.abort(), []);
			return live;
		}
		// src/gateway/client/view.ts
		/** The entries of `m`, largest first, at most `max` of them, the rest summed as `others`. */
		function bars(m, max = 6, others = "…") {
			const all = Object.entries(m).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
			const shown = all.slice(0, max);
			const rest = all.slice(max).reduce((s, [, v]) => s + v, 0);
			if (rest > 0) shown.push([others, rest]);
			const top = shown.reduce((m2, [, v]) => Math.max(m2, v), 0);
			return shown.map(([label, value]) => ({
				label,
				value,
				pct: top > 0 ? Math.max(2, Math.round(value / top * 100)) : 0
			}));
		}
		const KIND_HINT_KEYS = {
			SECRET: "hint.kind.SECRET",
			PASSWORD: "hint.kind.PASSWORD",
			API_KEY: "hint.kind.API_KEY",
			TOKEN: "hint.kind.TOKEN",
			PRIVATE_KEY: "hint.kind.PRIVATE_KEY",
			COOKIE: "hint.kind.COOKIE",
			EMAIL: "hint.kind.EMAIL",
			PHONE: "hint.kind.PHONE",
			ID_CARD: "hint.kind.ID_CARD",
			BANK_CARD: "hint.kind.BANK_CARD",
			TERM: "hint.kind.TERM"
		};
		const FINDER_HINT_KEYS = {
			rule: "hint.finder.rule",
			word: "hint.finder.word",
			known: "hint.finder.known",
			cookie: "hint.finder.cookie"
		};
		/** What a kind means, for the hover card, when this version knows it; a record of another version may say one it does not. */
		function kindHintKey(kind) {
			return KIND_HINT_KEYS[kind];
		}
		/** What a finder means, for the hover card, when this version knows it. */
		function finderHintKey(finder) {
			return FINDER_HINT_KEYS[finder];
		}
		/** The values `f` keeps, in the record's order. */
		function filterValues(values, f) {
			return values.filter((v) => (f.kind === void 0 || v.kind === f.kind) && (f.finder === void 0 || v.finder === f.finder));
		}
		/** The names one column offers as filters: each once, the empty one dropped, in code-unit order so the menu holds still. */
		function namesOf(values, field) {
			return [...new Set(values.map((v) => v[field]).filter((n) => n !== ""))].sort();
		}
		/** The signals worth a line of their own (design §7.3), for the range shown. */
		function warnings(o, t) {
			const out = [];
			if (o.stats.failStreak > 0) out.push({
				key: "warn.streak",
				n: o.stats.failStreak,
				tone: "error"
			});
			if (t.unmapped > 0) out.push({
				key: "warn.unmapped",
				n: t.unmapped,
				tone: "warn"
			});
			if ((t.exfil ?? 0) > 0) out.push({
				key: "warn.exfil",
				n: t.exfil,
				tone: "error"
			});
			else if (t.restoredInTools > 0) out.push({
				key: "warn.inTools",
				n: t.restoredInTools,
				tone: "warn"
			});
			return out;
		}
		/** Mean and max masking time, in ms with two decimals at most. */
		function took(t) {
			const r = (n) => Math.round(n * 100) / 100;
			return {
				avg: t.requests > 0 ? r(t.tookMs.sum / t.requests) : 0,
				max: r(t.tookMs.max)
			};
		}
		/** A record's time as the list shows it: HH:MM:SS today, MM-DD HH:MM before. */
		function timeLabel(iso, now = /* @__PURE__ */ new Date()) {
			const d = new Date(iso);
			if (Number.isNaN(d.getTime())) return "";
			const p = (n) => String(n).padStart(2, "0");
			return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate() ? `${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}` : `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
		}
		/** Declared bytes in a unit a reader can scan; a request that declared none stays 0 B. */
		function bytesText(n) {
			if (!Number.isFinite(n) || n <= 0) return "0 B";
			const units = [
				"B",
				"KB",
				"MB",
				"GB",
				"TB"
			];
			const round = (v) => v >= 100 ? Math.round(v) : Math.round(v * 10) / 10;
			let value = n;
			let unit = 0;
			while (unit < units.length - 1 && round(value) >= 1024) {
				value /= 1024;
				unit++;
			}
			return `${round(value)} ${units[unit] ?? "B"}`;
		}
		const isObject = (v) => typeof v === "object" && v !== null && !Array.isArray(v);
		const count = (v) => typeof v === "number" && Number.isFinite(v) ? v : 0;
		/** A count per name, the entries that are not counts dropped. */
		function counts(v) {
			const out = {};
			if (isObject(v)) {
				for (const [k, n] of Object.entries(v)) if (typeof n === "number" && Number.isFinite(n)) out[k] = n;
			}
			return out;
		}
		/** One range's sums with every field the card reads, a missing or odd one as zero; undefined when it is not an object at all. */
		function readTotals(v) {
			if (!isObject(v)) return void 0;
			const took = isObject(v.tookMs) ? v.tookMs : {};
			return {
				requests: count(v.requests),
				masked: count(v.masked),
				n: count(v.n),
				restored: count(v.restored),
				restoredInTools: count(v.restoredInTools),
				unmapped: count(v.unmapped),
				failed: count(v.failed),
				warned: count(v.warned),
				blocked: count(v.blocked),
				exfil: count(v.exfil),
				exfilBlocked: count(v.exfilBlocked),
				tookMs: {
					sum: count(took.sum),
					max: count(took.max)
				},
				kinds: counts(v.kinds),
				finders: counts(v.finders),
				hosts: counts(v.hosts),
				models: counts(v.models)
			};
		}
		/** A count the card can draw: a whole one, never below zero. */
		const tally = (v) => typeof v === "number" && Number.isSafeInteger(v) && v >= 0 ? v : void 0;
		/** One request outcome, when it is one the card draws; a word from another version is left out. */
		function isOutboundVerdict(v) {
			return v === "masked" || v === "egress" || v === "stream" || v === "passed" || v === "refused";
		}
		/** The methods of a destination, the entries that are not counts dropped. */
		function readMethods(v) {
			if (!isObject(v)) return void 0;
			const out = {};
			for (const [method, n] of Object.entries(v)) {
				const counted = tally(n);
				if (counted !== void 0) out[method] = counted;
			}
			return out;
		}
		/** The outcomes of a destination, each a whole count; a missing or odd one leaves the row out. */
		function readVerdicts(v, n) {
			if (!isObject(v)) return void 0;
			const masked = tally(v.masked);
			const stream = tally(v.stream);
			const egress = tally(v.egress);
			const passed = tally(v.passed);
			const refused = tally(v.refused);
			if (masked === void 0 || stream === void 0 || egress === void 0 || passed === void 0 || refused === void 0) return void 0;
			if (masked + stream + egress + passed + refused !== n) return void 0;
			return {
				masked,
				egress,
				stream,
				passed,
				refused
			};
		}
		/** One hottest path, when it names a method, a path and a whole count. */
		function readOutboundPath(v) {
			if (!isObject(v)) return void 0;
			if (typeof v.method !== "string" || v.method === "") return void 0;
			if (typeof v.path !== "string" || v.path === "") return void 0;
			const n = tally(v.n);
			return n === void 0 ? void 0 : {
				method: v.method,
				path: v.path,
				n
			};
		}
		/**
		* One destination the card can draw: every field it names is checked, so an
		* answer from another host version cannot put an object where a name or a
		* count goes. A row that fails a check is left out rather than drawn with a
		* made-up field.
		*/
		function readOutboundHost(v) {
			if (!isObject(v)) return void 0;
			if (typeof v.host !== "string" || v.host === "") return void 0;
			const n = tally(v.n);
			const bytes = tally(v.bytes);
			const methodsOther = tally(v.methodsOther);
			if (typeof v.firstAt !== "string" || v.firstAt === "") return void 0;
			if (typeof v.lastAt !== "string" || v.lastAt === "") return void 0;
			if (n === void 0 || bytes === void 0 || methodsOther === void 0) return void 0;
			const methods = readMethods(v.methods);
			const verdicts = readVerdicts(v.verdicts, n);
			if (methods === void 0 || verdicts === void 0 || !Array.isArray(v.paths)) return void 0;
			const paths = v.paths.map(readOutboundPath).filter((p) => p !== void 0);
			return {
				host: v.host,
				n,
				bytes,
				firstAt: v.firstAt,
				lastAt: v.lastAt,
				methods,
				methodsOther,
				verdicts,
				paths
			};
		}
		/** One request the card can draw: its time, destination, method, path and outcome are all there. */
		function readOutboundRecent(v) {
			if (!isObject(v)) return void 0;
			if (typeof v.at !== "string" || v.at === "") return void 0;
			if (typeof v.host !== "string" || v.host === "") return void 0;
			if (typeof v.method !== "string" || v.method === "") return void 0;
			if (typeof v.path !== "string" || v.path === "") return void 0;
			if (!isOutboundVerdict(v.verdict)) return void 0;
			return {
				at: v.at,
				host: v.host,
				method: v.method,
				path: v.path,
				verdict: v.verdict
			};
		}
		/**
		* The outbound list an overview carries, with each field checked before it
		* reaches the card. The list is optional: a host of another version does not
		* send one, and a malformed one is treated as absent rather than drawn half
		* known.
		*/
		function readOutbound(v) {
			if (!isObject(v)) return void 0;
			if (typeof v.since !== "string" || v.since === "" || Number.isNaN(Date.parse(v.since))) return void 0;
			const requests = tally(v.requests);
			const rawHosts = v.hosts;
			const rawRecent = v.recent;
			const dropped = v.dropped;
			if (requests === void 0 || !Array.isArray(rawHosts) || !Array.isArray(rawRecent) || !isObject(dropped)) return void 0;
			const droppedHosts = tally(dropped.hosts);
			const droppedRequests = tally(dropped.requests);
			const droppedBytes = tally(dropped.bytes);
			if (droppedHosts === void 0 || droppedRequests === void 0 || droppedBytes === void 0) return void 0;
			if (typeof dropped.capped !== "boolean") return void 0;
			const hosts = rawHosts.map(readOutboundHost).filter((row) => row !== void 0);
			const recent = rawRecent.map(readOutboundRecent).filter((row) => row !== void 0);
			return {
				since: v.since,
				requests,
				hosts,
				recent,
				dropped: {
					hosts: droppedHosts,
					requests: droppedRequests,
					bytes: droppedBytes,
					capped: dropped.capped
				}
			};
		}
		/** A record the list can draw: it has a key, a time and its values; the rest is optional or counted. */
		function isRecord(v) {
			return isObject(v) && typeof v.key === "number" && typeof v.time === "string" && Array.isArray(v.values) && v.values.every(isObject);
		}
		/** A place the card can name, when it has the path it names it by. */
		function readPlace(v) {
			if (!isObject(v) || typeof v.path !== "string" || v.path === "") return void 0;
			return {
				path: v.path,
				...typeof v.role === "string" ? { role: v.role } : {},
				...typeof v.type === "string" ? { type: v.type } : {}
			};
		}
		/** The places in `v`: each one a place with a path, each path once, in the order given (docs/adr/0028). */
		function readPlaces(v) {
			if (!Array.isArray(v)) return [];
			const out = [];
			const seen = /* @__PURE__ */ new Set();
			for (const raw of v) {
				const p = readPlace(raw);
				if (p === void 0 || seen.has(p.path)) continue;
				seen.add(p.path);
				out.push(p);
			}
			return out;
		}
		/**
		* The most other places the card names for one value; a record of another
		* version may keep more, and those go into its count instead, so the line
		* cannot grow without bound. The host keeps at most MAX_RECORD_PLACES - 1.
		*/
		const PLACES_SHOWN = 7;
		/** A count the card shows: a whole one, never below zero, an odd one as zero. */
		const whole = (v) => Math.max(0, Math.floor(count(v)));
		/**
		* A record's value with its own fields checked and its places kept as places,
		* so a record written by another version cannot break the table: an object
		* where a name or a count belongs would be drawn as one, and React refuses
		* that. A value without a placeholder is one the table cannot name at all.
		*/
		function readValue(v) {
			if (typeof v.placeholder !== "string" || v.placeholder === "") return void 0;
			const text = (x) => typeof x === "string" ? x : void 0;
			const tail = text(v.tail);
			const before = text(v.before);
			const after = text(v.after);
			const at = readPlace(v.at);
			const first = stepOf(v.first ?? {});
			const places = readPlaces(v.elsewhere);
			const elsewhere = places.slice(0, PLACES_SHOWN);
			const dropped = whole(v.elsewhereOmitted) + places.length - elsewhere.length;
			return {
				placeholder: v.placeholder,
				kind: text(v.kind) ?? "",
				finder: text(v.finder) ?? "",
				head: text(v.head) ?? "",
				...tail !== void 0 ? { tail } : {},
				len: whole(v.len),
				n: whole(v.n),
				...v.action === "warn" || v.action === "block" ? { action: v.action } : {},
				...before !== void 0 ? { before } : {},
				...after !== void 0 ? { after } : {},
				...at ? { at } : {},
				...first ? { first } : {},
				...elsewhere.length > 0 ? { elsewhere } : {},
				...dropped > 0 ? { elsewhereOmitted: dropped } : {}
			};
		}
		/**
		* The turn and step a record names, when it names both: a record written
		* before the gateway read them, and one from a call outside a step, name
		* none. Both are counted from 1, as the trajectory counts them.
		*/
		function stepOf(r) {
			const turn = r.turn;
			const step = r.step;
			if (typeof turn !== "number" || typeof step !== "number") return void 0;
			if (!Number.isSafeInteger(turn) || !Number.isSafeInteger(step) || turn < 1 || step < 1) return void 0;
			return {
				turn,
				step
			};
		}
		/** A record's step as the list shows it: turn and step, short, the words in its title (docs/adr/0030). */
		function stepLabel(at) {
			return `${at.turn}·${at.step}`;
		}
		/**
		* A record as the list draws it: its counts as counts, its places as places
		* and its step, when it names one, as a step, so a record written by another
		* version cannot break the card.
		*/
		function readRecord(r) {
			const { valuesOmitted, turn, step, model: rawModel, host: rawHost, what: rawWhat, tookMs: rawTook, title: rawTitle, workspace: rawWorkspace, session: rawSession, layer: rawLayer, exfil: rawExfil, exfilHosts: rawExfilHosts, restoredInTools: rawInTools, warned: rawWarned, failed: rawFailed, blocked: rawBlocked, relay: rawRelay, ...rest } = r;
			const text = (x) => typeof x === "string" ? x : void 0;
			const omitted = count(valuesOmitted);
			const at = stepOf({
				turn,
				step
			});
			const model = text(rawModel);
			const title = text(rawTitle);
			const workspace = text(rawWorkspace);
			const session = text(rawSession);
			const exfil = count(rawExfil);
			const inTools = count(rawInTools);
			const warned = count(rawWarned);
			const hosts = Array.isArray(rawExfilHosts) ? rawExfilHosts.filter((x) => typeof x === "string") : void 0;
			return {
				...rest,
				host: text(rawHost) ?? "",
				what: rawWhat === "chat" || rawWhat === "embeddings" || rawWhat === "count" || rawWhat === "search" || rawWhat === "egress" ? rawWhat : "chat",
				tookMs: count(rawTook),
				n: count(r.n),
				restored: count(r.restored),
				unmapped: count(r.unmapped),
				values: r.values.map(readValue).filter((v) => v !== void 0),
				...model !== void 0 ? { model } : {},
				...title !== void 0 ? { title } : {},
				...workspace !== void 0 ? { workspace } : {},
				...session !== void 0 ? { session } : {},
				...rawLayer === "dispatcher" || rawLayer === "stream" ? { layer: rawLayer } : {},
				...exfil > 0 ? { exfil } : {},
				...hosts !== void 0 && hosts.length > 0 ? { exfilHosts: hosts } : {},
				...inTools > 0 ? { restoredInTools: inTools } : {},
				...warned > 0 ? { warned } : {},
				...rawFailed === true ? { failed: true } : {},
				...rawBlocked === true ? { blocked: true } : {},
				...rawRelay === true ? { relay: true } : {},
				...omitted > 0 ? { valuesOmitted: omitted } : {},
				...at ?? {}
			};
		}
		/**
		* The overview the host half answered, with each range's sums filled in and
		* the records the list cannot draw left out, so a host of another version
		* cannot break the card; undefined when it is not an overview at all.
		*/
		function readOverview(o) {
			if (!isObject(o) || typeof o.active !== "boolean" || !isObject(o.stats) || !Array.isArray(o.recent)) return void 0;
			const today = readTotals(o.stats.today);
			const week = readTotals(o.stats.week);
			const month = readTotals(o.stats.month);
			if (!today || !week || !month) return void 0;
			const { restoreLog: rawRestoreLog, intercept: rawIntercept, outbound: rawOutbound, ...rest } = o;
			const outbound = readOutbound(rawOutbound);
			return {
				...rest,
				...typeof rawRestoreLog === "boolean" ? { restoreLog: rawRestoreLog } : {},
				...rawIntercept === "stream" || rawIntercept === "dispatcher" ? { intercept: rawIntercept } : {},
				...outbound !== void 0 ? { outbound } : {},
				values: count(o.values),
				stats: {
					today,
					week,
					month,
					failStreak: count(o.stats.failStreak)
				},
				recent: o.recent.filter(isRecord).map(readRecord),
				...Array.isArray(o.views) ? { views: o.views.filter((k) => typeof k === "number") } : {}
			};
		}
		/**
		* The card's state after a refresh: a new overview replaces the old one; a
		* failed refresh keeps what was shown but marks it stale, so the card says
		* the numbers are old instead of passing them off as current.
		*/
		function afterRefresh(prev, next) {
			if (next.ok) return {
				status: "ready",
				data: next.value
			};
			return prev.status === "ready" ? {
				status: "ready",
				data: prev.data,
				stale: next.failure
			} : {
				status: "error",
				failure: next.failure
			};
		}
		/**
		* A record with nothing to say on its row: no place replaced, no unknown
		* placeholder in the reply and no failure. Such a row is dimmed; one that is
		* only there for its unknown placeholders is not, or it would read as if
		* nothing had happened.
		*/
		function quiet(r) {
			return r.n === 0 && r.failed !== true && (r.unmapped ?? 0) === 0;
		}
		const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		/** A body's lines as the side-by-side view shows them (docs/adr/0016): JSON pretty-printed, anything else as it is. */
		function bodyLines(body) {
			let text = body;
			try {
				text = JSON.stringify(JSON.parse(body), null, 2);
			} catch {}
			return text.split("\n");
		}
		/** What tells one record's values apart from another's: their placeholders, in order. */
		function valuesKey(values) {
			return values.map((v) => v.placeholder).join("\0");
		}
		/**
		* The lines of a body (`bodyLines`) with each placeholder or made-up key in
		* `ids` a piece of its own; with `onlyChanged`, the lines that have one. At
		* most `max` lines.
		*/
		function viewLines(all, ids, onlyChanged, max = 400) {
			const wanted = [...new Set(ids.filter((id) => id !== ""))].sort((a, b) => b.length - a.length);
			const re = wanted.length > 0 ? new RegExp(wanted.map(escapeRe).join("|"), "g") : void 0;
			const lines = [];
			let truncated = false;
			for (let i = 0; i < all.length; i++) {
				const line = all[i];
				const parts = [];
				let last = 0;
				if (re) for (const m of line.matchAll(re)) {
					if (m.index > last) parts.push({ text: line.slice(last, m.index) });
					parts.push({
						text: m[0],
						id: m[0]
					});
					last = m.index + m[0].length;
				}
				if (onlyChanged && last === 0) continue;
				if (last < line.length || parts.length === 0) parts.push({ text: line.slice(last) });
				if (lines.length >= max) {
					truncated = true;
					break;
				}
				lines.push({
					n: i + 1,
					parts
				});
			}
			return {
				lines,
				truncated
			};
		}
		/** What part of the conversation a value was in, read from its place in the request body (docs/adr/0024). */
		function placeKey(at) {
			const { path, role, type } = at;
			const root = path.split(".")[0] ?? "";
			if (role === "system" || role === "developer" || root === "system" || root === "instructions" || root === "systemInstruction") return "place.system";
			if (role === "tool" || type === "tool_result" || type === "function_call_output" || type === "functionResponse") return "place.toolResult";
			if (type === "tool_use" || type === "function_call" || /(^|\.)(tool_calls|function_call)(\.|$)/.test(path) || path.endsWith(".arguments")) return "place.toolCall";
			if (role === "user") return "place.user";
			if (role === "assistant" || role === "model") return "place.assistant";
			return "place.other";
		}
		/**
		* A place as the card names it short: the path's first key and, when the
		* index comes right after it, that index, so `messages.3.content.0.text`
		* reads `messages.3` and a value is found by the message it went in rather
		* than by the whole path (docs/adr/0028). A path whose first key is not a
		* list reads whole, as its key: `systemInstruction.parts.0.text` has no
		* message index, and naming it `systemInstruction.0` would invent one.
		*/
		function placeLabel(path) {
			const segs = path.split(".");
			const head = segs[0] ?? "";
			const index = segs[1] ?? "";
			return head !== "" && /^\d+$/.test(index) ? `${head}.${index}` : head;
		}
		/**
		* The line naming the other places a value went, `at` aside, each message
		* once; empty when it went nowhere else. The places past `elsewhereOmitted`
		* are only counted (docs/adr/0028).
		*/
		function elsewhereText(v, t) {
			const paths = [...new Set((v.elsewhere ?? []).map((p) => placeLabel(p.path)))].filter((p) => p !== "").join(t("recent.placeSep"));
			const n = v.elsewhereOmitted ?? 0;
			if (paths === "") return n > 0 ? t("recent.elsewhereOmitted", { n }) : "";
			return n > 0 ? t("recent.elsewhereMore", {
				paths,
				n
			}) : t("recent.elsewhere", { paths });
		}
		/** A value's hint as the records keep it: its head, then its tail where the record spared one (docs/adr/0019). */
		function hintOf(v) {
			if (!v.head) return "";
			return v.tail ? `${v.head}…${v.tail}` : `${v.head}…`;
		}
		/** How many pages a row count makes at `size` rows a page; at least one, so an empty range still reads 1 / 1. */
		function pageCount(rows, size) {
			if (!Number.isFinite(rows) || rows <= 0 || !Number.isFinite(size) || size <= 0) return 1;
			return Math.max(1, Math.ceil(rows / size));
		}
		/** The page a row sits on, 0-based, as the list numbers the pages it holds. */
		function pageOfRow(row, size) {
			if (!Number.isFinite(row) || row <= 0 || !Number.isFinite(size) || size <= 0) return 0;
			return Math.floor(row / size);
		}
		/**
		* A page asked for by the row it starts at (docs/adr/0039): the snapshot it
		* belongs to, that row and how many rows this reader wants. A step, a size
		* change and a jump all ask this way, so none of them has to walk the pages
		* between.
		*/
		function pageQuery(snapshotId, page, size) {
			return {
				mode: "page",
				snapshotId,
				index: page * size,
				limit: size
			};
		}
		/**
		* Whether the first page a scan published was cut at another size, so it has
		* to be asked for again at the size in hand (docs/adr/0039): a fresh one is
		* either a full page at the size in hand, or every row there is.
		*/
		function firstPageStale(shown, matched, size) {
			return shown !== Math.min(size, matched);
		}
		/**
		* Whether a page starts inside the rows a snapshot matched: a range with no
		* match has no page to read, and asking for one would leave the list saying it
		* is reading a page that does not exist (docs/adr/0039).
		*/
		function pageHasRows(page, size, matched) {
			return page >= 0 && size > 0 && page * size < matched;
		}
		/**
		* The page a typed number names, counted from 0 as the list counts: `empty`
		* when nothing was typed, which is not the same as a number out of range, and
		* `out-of-range` when it is not one of the pages the list knows.
		*/
		function jumpTarget(raw, totalPages) {
			const text = raw.trim();
			if (text === "") return "empty";
			const n = /^\d+$/.test(text) ? Number(text) : NaN;
			if (totalPages === void 0 || !Number.isSafeInteger(n) || n < 1 || n > totalPages) return "out-of-range";
			return { page: n - 1 };
		}
		function obj(v) {
			return typeof v === "object" && v !== null && !Array.isArray(v) ? v : void 0;
		}
		/** A count from a row, as a number; anything else is zero. */
		function num(v) {
			return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : 0;
		}
		function querySummaryOf(v) {
			const s = obj(v);
			if (!s || typeof s.ref !== "string" || typeof s.time !== "string" || typeof s.host !== "string" || num(s.n) < 1) return void 0;
			const turn = num(s.turn);
			const step = num(s.step);
			const key = num(s.key);
			return {
				ref: s.ref,
				...key > 0 ? { key } : {},
				time: s.time,
				...turn > 0 && step > 0 ? {
					turn,
					step
				} : {},
				...typeof s.model === "string" ? { model: s.model } : {},
				host: s.host,
				from: typeof s.from === "string" ? s.from : "",
				...s.layer === "dispatcher" || s.layer === "stream" ? { layer: s.layer } : {},
				n: num(s.n),
				restored: num(s.restored),
				unmapped: num(s.unmapped),
				exfil: num(s.exfil),
				failed: s.failed === true,
				evidence: s.evidence === "kept" || s.evidence === "unknown" ? s.evidence : "none"
			};
		}
		/** The coverage an answer names; anything else reads as a partial disk scan. */
		function coverageOf(v) {
			const c = obj(v);
			const reasons = Array.isArray(c?.reasons) ? (c?.reasons).filter((r) => typeof r === "string") : [];
			const scan = c?.scan === "ready" || c?.scan === "paused" || c?.scan === "building" ? c.scan : "partial";
			return {
				storage: c?.storage === "mixed" || c?.storage === "memory-only" ? c.storage : "disk",
				scan,
				reasons,
				detection: c?.detection === "on" || c?.detection === "off" ? c.detection : "unknown"
			};
		}
		/** A query answer, or undefined when it is not of the shape this page knows. */
		function readQuery(v) {
			const q = obj(v);
			const status = q?.status;
			if (status === "building" || status === "paused") {
				if (typeof q?.queryId !== "string") return void 0;
				const retry = num(q.retryMs);
				return {
					status,
					queryId: q.queryId,
					items: [],
					matched: 0,
					unmapped: 0,
					risk: 0,
					coverage: coverageOf(q.coverage),
					...retry > 0 ? { retryMs: retry } : {},
					...q.canResume === true ? { canResume: true } : {},
					...typeof q.reason === "string" ? { reason: q.reason } : {}
				};
			}
			if (status !== "ready" && status !== "partial") return void 0;
			const page = obj(q?.page);
			if (!page || typeof page.snapshotId !== "string" || !Array.isArray(page.items)) return void 0;
			const items = page.items.map(querySummaryOf).filter((row) => row !== void 0);
			return {
				status,
				items,
				...typeof page.snapshotId === "string" ? { snapshotId: page.snapshotId } : {},
				...typeof page.nextCursor === "string" ? { nextCursor: page.nextCursor } : {},
				matched: num(page.matchedRequests) || items.length,
				unmapped: num(page.unmappedOccurrences),
				risk: num(page.riskMatches),
				coverage: coverageOf(page.coverage)
			};
		}
		/** One stored row as the card shows it, or undefined when it is not one. */
		function readRecordDetail(v) {
			const r = obj(v);
			const record = obj(r?.record);
			if (!record || !isRecord(record)) return void 0;
			const navigation = typeof r?.navigation === "string" ? r.navigation : void 0;
			return {
				...record,
				...navigation !== void 0 ? { navigation } : {}
			};
		}
		// src/gateway/client/rpc.ts
		/** A failure in the reader's language. */
		function failureText(f, t) {
			return t({
				noConnection: "err.noConnection",
				malformed: "err.malformed",
				remote: "err.remote",
				thrown: "err.thrown"
			}[f.code], "message" in f ? { message: f.message } : void 0);
		}
		/**
		* One `privacyGateway/<method>` call: the reply's value read by `read`
		* (undefined meaning it is not of the shape this page knows); never throws.
		*/
		async function call(ctx, method, request, read, signal) {
			let rpc;
			try {
				rpc = ctx.get("connection")?.rpc;
			} catch {
				rpc = void 0;
			}
			if (!rpc || typeof rpc.call !== "function") return {
				ok: false,
				failure: { code: "noConnection" }
			};
			try {
				const args = request === void 0 ? {} : { request };
				const r = await rpc.call("/api", `privacyGateway/${method}`, { args }, signal);
				if (r?.ok !== true) {
					const message = r?.error?.message;
					return {
						ok: false,
						failure: typeof message === "string" && message !== "" ? {
							code: "remote",
							message
						} : { code: "malformed" }
					};
				}
				const value = read(r.value);
				return value === void 0 ? {
					ok: false,
					failure: { code: "malformed" }
				} : {
					ok: true,
					value
				};
			} catch (err) {
				return {
					ok: false,
					failure: {
						code: "thrown",
						message: err instanceof Error ? err.message : String(err)
					}
				};
			}
		}
		/** The overview, or why there is none. */
		function fetchOverview(ctx, limit, signal, session) {
			return call(ctx, "overview", session ? {
				limit,
				session
			} : { limit }, readOverview, signal);
		}
		/** The body kept for record `key` (docs/adr/0016): null when it is no longer kept. */
		function fetchVendorView(ctx, key, signal) {
			return call(ctx, "vendorView", { key }, (v) => {
				if (v === null) return null;
				const body = v?.body;
				return typeof body === "string" ? body : void 0;
			}, signal);
		}
		/** Clears the history on the host (docs/adr/0022): the number of day files deleted. */
		function resetData(ctx) {
			return call(ctx, "reset", void 0, (v) => {
				const files = v?.files;
				return typeof files === "number" ? files : 0;
			});
		}
		/** Turns masking on or off for one session (docs/adr/0023): the state after. */
		function setSessionMasking(ctx, session, on) {
			return call(ctx, "sessionMasking", {
				session,
				on
			}, (v) => {
				const now = v?.on;
				return typeof now === "boolean" ? now : void 0;
			});
		}
		/** The providers with an adapter, from this plugin's own host half. */
		function fetchProviders(ctx, signal) {
			return call(ctx, "providers", void 0, (v) => Array.isArray(v) ? v.flatMap(providerEntry) : void 0, signal);
		}
		function providerEntry(p) {
			const e = p;
			return e !== null && typeof e === "object" && typeof e.id === "string" && e.id !== "" ? [{
				id: e.id,
				name: typeof e.name === "string" && e.name !== "" ? e.name : e.id
			}] : [];
		}
		/** One history query, by its mode (docs/adr/0039); never throws. */
		function fetchRecords(ctx, mode, signal) {
			return call(ctx, "records", mode, readQuery, signal);
		}
		/** One stored row by its ref: null when the host no longer holds it (docs/adr/0039). */
		function fetchRecord(ctx, ref, signal) {
			return call(ctx, "record", { ref }, (v) => v === null ? null : readRecordDetail(v), signal);
		}
		// src/gateway/client/store.ts
		function createStore(initial) {
			let value = initial;
			const listeners = /* @__PURE__ */ new Set();
			return {
				get: () => value,
				set(next) {
					if (Object.is(next, value)) return;
					value = next;
					for (const l of [...listeners]) try {
						l();
					} catch {}
				},
				subscribe(listener) {
					listeners.add(listener);
					return () => {
						listeners.delete(listener);
					};
				}
			};
		}
		/**
		* The fields a serialized settings schema declares. schemastery's toJSON()
		* writes a reference table (`{uid, refs}`), not a nested one: the root node is
		* `refs[uid]` and its `dict` holds the field names. A nested `dict` is read
		* too, so a schema that arrives the plain way still works.
		*/
		function schemaFields(schema) {
			const s = schema;
			const refs = s?.refs;
			const dict = (refs !== null && typeof refs === "object" && typeof s?.uid !== "undefined" ? refs[String(s.uid)] : void 0)?.dict ?? s?.dict;
			return dict !== null && typeof dict === "object" ? Object.keys(dict) : [];
		}
		/**
		* The namespace that is this plugin's: it declares showPanel, and its entry id,
		* its other field or showPanel's description says it is ours.
		*/
		function findNamespace(namespaces) {
			for (const row of namespaces) {
				const fields = schemaFields(row.schema);
				if (!fields.includes("showPanel")) continue;
				if (row.ns.includes("privacy-gateway") || fields.includes("excludeProviders")) return row.ns;
				if (JSON.stringify(row.schema ?? null).includes("Show the Privacy tab at the top of the session")) return row.ns;
			}
		}
		function asForms(v) {
			const f = v;
			return f !== void 0 && f !== null && typeof f.describe === "function" && typeof f.get === "function" ? f : void 0;
		}
		/** The settings service, while dsh-client-ui-settings provides it; undefined before it arrives and after it goes. */
		const configForms = createStore(void 0);
		/**
		* Follows the `configForms` service into the store above for as long as `ctx`
		* lives. It is asked for through cordis' deferred injection, so the plugin
		* loads without it (the card and the tab need no settings service) and picks
		* it up whenever it arrives or is replaced.
		*/
		function followConfigForms(ctx) {
			const hold = (scope) => scope.effect(() => {
				let forms;
				try {
					forms = asForms(scope.get("configForms"));
				} catch {
					forms = void 0;
				}
				configForms.set(forms);
				return () => {
					if (configForms.get() === forms) configForms.set(void 0);
				};
			}, "dsh-glassgate: settings service");
			if (typeof ctx.inject === "function") ctx.inject(["configForms"], hold);
			else hold(ctx);
		}
		// src/gateway/client/locales/zh.ts
		/** The zh dictionary: every key is first written here, so the key set comes from it. */
		const zh = {
			"card.title": "脱敏统计",
			"card.on": "脱敏开启",
			"card.off": "脱敏已关闭",
			"card.refresh": "刷新",
			"card.loading": "正在读取…",
			"card.unavailable": "读不到统计：插件的 host 端没有运行，或需要重启 dsh。",
			"card.memoryOnly": "记录只在内存（record 已关闭）",
			"card.layer": "拦截层：{layer}",
			"card.layerStreamHint": "当前层是 llm/stream：在 adapter 序列化前处理经过 DSH llm/stream 的模型调用中的支持字段，不受后续传输方式影响；看不到最终请求体，也看不到 adapter 序列化后新增的内容。被改写过的请求会重走一遍水瀑，提供商仍只收到一次。",
			"card.layerDispatcherHint": "当前层是 dispatcher（默认）：处理经过全局 undici dispatcher 的 JSON 模型请求，在最终请求体上脱敏；能处理 adapter 写入最终 body 的内容，但看不到 WebSocket、独立 HTTP 客户端和非 JSON body。",
			"card.values": "内存里可还原的值 {n} 个",
			"card.range": "范围",
			"card.reset": "清空数据",
			"card.resetTitle": "清空隐私保护的历史数据？",
			"card.resetBody": "会删除所有会话的脱敏记录和统计，包括磁盘上本实例状态目录里 masking/ 下的记录文件，以及内存里保留的发出内容副本。清空后无法恢复。脱敏规则、配置和正在进行的请求不受影响；出站清单只属于本进程，不受影响（重启后清空）。",
			"card.resetAck": "我知道清空后无法恢复",
			"card.resetConfirm": "清空",
			"card.cancel": "取消",
			"card.close": "关闭",
			"card.resetDone": "已清空，删除了 {n} 个记录文件。",
			"card.resetFailed": "没能清空：{message}",
			"outbound.title": "出站请求",
			"outbound.note": "仅本进程，目前只记录不拦截，重启清零",
			"outbound.titleSession": "本会话的出站请求",
			"outbound.noteSession": "仅本会话，目前只记录不拦截，重启清零",
			"outbound.summary": "目标 {hosts} 个 · 请求 {requests} 次 · 自 {since}",
			"outbound.summaryAtLeast": "目标 ≥{hosts} 个 · 请求 {requests} 次 · 自 {since}",
			"outbound.empty": "本进程还没有经全局 dispatcher 的出站请求。",
			"outbound.emptySession": "本会话暂无经全局 dispatcher 的出站请求；重启或超出会话上限会清零。",
			"outbound.kpi.requests": "请求数量",
			"outbound.kpi.traffic": "声明流量",
			"outbound.kpi.hosts": "请求目标",
			"outbound.col.host": "目标",
			"outbound.col.target": "目标",
			"outbound.col.method": "方法",
			"outbound.col.requests": "请求",
			"outbound.col.bytes": "声明流量",
			"outbound.col.verdict": "处理方式",
			"outbound.verdictHint": "经脱敏＝请求走过了网关的脱敏流程，不代表其中一定有敏感内容，有命中时记在「脱敏记录」标签页的「有命中的请求」里；交由流式层＝当前拦截层是 llm/stream，这一层不处理它，脱敏归那半边负责；出口脱敏＝走过了出口单向脱敏流程，同样不代表一定有命中",
			"outbound.col.last": "最近",
			"outbound.col.time": "时间",
			"outbound.col.path": "路径",
			"outbound.verdict.masked": "经脱敏",
			"outbound.verdict.stream": "交由流式层",
			"outbound.verdict.egress": "出口脱敏",
			"outbound.verdict.passed": "原样放行",
			"outbound.verdict.refused": "未发出",
			"outbound.paths": "最热路径",
			"outbound.pathsMore": "另 {n} 条（每目标最多保留 8 条）",
			"outbound.methodsMore": "另 {n} 种",
			"outbound.methodsOther": "其它方法 {n} 次",
			"outbound.bytesHint": "请求体声明的字节数（content-length）；流式或压缩的请求按声明值记，没有声明就记 0；含「未发出」请求声明的字节",
			"outbound.requestsHint": "经过全局 dispatcher 的请求数，含没有发出去的（处理方式为「未发出」的那些）",
			"outbound.hostsHint": "本进程经全局 dispatcher 到过的目标数，含超出列表上限的那些",
			"outbound.hostsHintCapped": "同上，但未列出目标的名字已到上限，这是最低值",
			"outbound.recent": "最近请求",
			"outbound.recentEmpty": "还没有请求。",
			"outbound.droppedHosts": "还有 {n} 个目标因上限未列出，共 {requests} 次请求、{bytes}。",
			"outbound.droppedHostsAtLeast": "还有至少 {n} 个目标因上限未列出，共 {requests} 次请求、{bytes}。",
			"stat.took": "平均耗时",
			"stat.tookMax": "最长 {max} ms",
			"stat.ms": "{n} ms",
			"recent.count": "最近 {n} 条",
			"recent.col.time": "时间",
			"recent.col.step": "轮·步",
			"recent.stepHint": "这次请求在第几轮第几步发出，编号与「轨迹」标签页一致。注意记的是「发出」的那一步：某一步的输出要到下一步的请求里才发出去，所以按值在轨迹里搜到的往往是更早一步",
			"recent.stepAt": "第 {turn} 轮 · 第 {step} 步发出",
			"recent.stepSent": "这次请求在第 {turn} 轮 · 第 {step} 步发出；值本身可能来自更早的某一步（看它下面的位置）",
			"recent.valueFirst": "值首次被发出：第 {turn} 轮 · 第 {step} 步",
			"recent.valueFirstHere": "本次运行内首次被发出",
			"tab.records": "脱敏记录",
			"tab.outbound": "出站请求",
			"tab.label": "日志视图",
			"recent.col.where": "模型 / host",
			"recent.col.layer": "拦截层",
			"recent.col.from": "来源",
			"recent.col.places": "替换",
			"recent.col.restored": "还原",
			"range.today": "今日",
			"range.week": "7 天",
			"range.month": "30 天",
			"stat.requests": "记录的请求",
			"stat.masked": "有命中的请求",
			"stat.n": "替换处",
			"stat.restored": "还原处",
			"stat.restoreOff": "已关闭",
			"stat.inTools": "其中工具参数 {n}",
			"stat.unmapped": "未知占位符",
			"stat.failed": "脱敏失败",
			"dist.kind": "按 kind",
			"dist.finder": "按 finder",
			"dist.host": "按 host",
			"dist.empty": "暂无",
			"dist.others.kind": "其余 kind",
			"dist.others.finder": "其余 finder",
			"dist.others.host": "其余 host",
			"layer.dispatcher": "dispatcher",
			"layer.stream": "llm/stream",
			"hint.kind.title": "kind：值的类别",
			"hint.kind.body": "规则或词表认出值后定的类别；占位符按它命名，动作也按 kind 配置。",
			"hint.finder.title": "finder：谁找到的",
			"hint.finder.body": "这条值由谁找到：内置规则、自定义词、之前脱敏过的值或 cookie。",
			"hint.count": "数字是替换处数，不是请求数；warn / block 不计入。",
			"hint.kind.SECRET": "其它凭据字段、中英文明确赋值，以及带提示词和词表校验的英语助记词",
			"hint.kind.PASSWORD": "密码：URL 里的凭据、password=… 字段、中文「密码为…」",
			"hint.kind.API_KEY": "各平台的密钥：OpenAI / Anthropic sk-…、GitHub 令牌、AWS AKIA…、Google AIza… 等",
			"hint.kind.TOKEN": "JWT、Authorization 中的令牌，以及支持格式的 Cloudflare tunnel token",
			"hint.kind.PRIVATE_KEY": "PEM 私钥和经过格式/校验检查的钱包私钥导出",
			"hint.kind.COOKIE": "Cookie 头、curl -b、cookies.txt 里的会话值（BDUSS、JSESSIONID 等）",
			"hint.kind.EMAIL": "邮箱地址",
			"hint.kind.PHONE": "大陆手机及有国家码或电话语境的支持号码格式",
			"hint.kind.ID_CARD": "身份证号（校验位有效）",
			"hint.kind.BANK_CARD": "银行卡号（Luhn 校验）",
			"hint.kind.TERM": "配置 words 里列出的自定义敏感词",
			"hint.finder.rule": "内置确定性规则与校验认出的值：各类密钥、密码、个人信息",
			"hint.finder.word": "配置 words 里列出的词",
			"hint.finder.known": "本次运行里已经脱敏过的值又在请求别处出现（重发的历史多走这条）",
			"hint.finder.cookie": "按 Cookie 头、curl -b、cookies.txt 或 cookie 名认出的会话值",
			"filter.kind": "按 kind 筛选",
			"filter.finder": "按 finder 筛选",
			"filter.all": "全部",
			"filter.none": "没有符合筛选的值。",
			"filter.aria": "{name}：{value}",
			"warn.streak": "连续 {n} 次脱敏失败，请求未发出。用 /privacy off 止血。",
			"warn.unmapped": "回复里有 {n} 个值表里没有的占位符，可能被模型改坏了。",
			"warn.inTools": "有 {n} 处还原落在工具调用参数里，工具执行时真值会被用到；如果不是你预期的，检查最近的工具调用。",
			"recent.failed": "失败",
			"recent.what.chat": "对话",
			"recent.what.embeddings": "向量",
			"recent.what.count": "计数",
			"recent.what.search": "检索",
			"recent.what.egress": "出口",
			"col.placeholder": "占位符",
			"col.kind": "kind",
			"col.finder": "finder",
			"col.head": "开头",
			"recent.placesHint": "请求里被换成占位符的处数（不是发出去的值的数量）",
			"recent.restoredHint": "回复里出现占位符、被换回真值的处数；模型不必复述每个值，所以两者通常不相等",
			"col.len": "长度",
			"col.n": "次数",
			"recent.noValues": "这次请求没有脱敏。",
			"recent.unmapped": "回复里有 {n} 个值表里没有的占位符：可能是模型把占位符改坏了，也可能它在复述示例或重启前的值。",
			"recent.omitted": "另有 {n} 个值超出单条记录的上限，没有列出。",
			"stat.warned": "warn 照发",
			"stat.blocked": "block 拦下",
			"stat.exfil": "外带工具调用",
			"stat.exfilBlocked": "其中 {n} 处未还原",
			"warn.exfil": "有 {n} 次工具调用把还原出的值写进了指向本机以外 host 的参数，展开最近记录查看 host。",
			"recent.blocked": "已拦下",
			"recent.images": "含图片 {n} 张 · 未扫描",
			"recent.imagesTag": "图片 ×{n} · 未扫描",
			"recent.exfil": "外带：{hosts}",
			"col.action": "动作",
			"action.warn": "warn 照发",
			"action.block": "block 拦下",
			"view.open": "查看发出内容",
			"view.title": "这次请求实际发出的内容",
			"view.agent": "替换处标注（kind · 开头 · 长度）",
			"view.vendor": "模型服务收到的内容（占位符已替换）",
			"view.onlyChanged": "只看有替换的行",
			"view.loading": "正在读取…",
			"view.gone": "这份副本已不在内存里：超出了保留上限，或 dsh 已重启。",
			"view.failed": "读不到这份副本：{reason}",
			"view.truncated": "只显示前 {n} 行。",
			"view.none": "没有有替换的行。",
			"view.close": "收起",
			"panel.tab": "隐私保护",
			"panel.session": "本会话",
			"panel.empty": "本会话还没有记录。只有发生脱敏或还原的模型请求才会留下记录。",
			"panel.diagramAgent": "agent / adapter",
			"panel.diagramGateway": "出网脱敏",
			"panel.diagramGatewaySub": "脱敏 · 还原",
			"panel.diagramVendor": "模型服务",
			"panel.diagramRequest": "① 请求",
			"panel.diagramReply": "② 回复",
			"panel.diagramPlaceholder": "占位符",
			"panel.diagramNote": "密钥、凭据在离开本机前换成占位符（个人信息要单独打开）；回复默认不还原，占位符原样进会话日志。",
			"cfg.title": "配置",
			"cfg.f.showPanel": "在会话顶部显示「隐私保护」标签页",
			"cfg.f.showPanel.hint": "打开后，对话 / 轨迹 旁边多一个「隐私保护」，内容是本会话的脱敏记录、统计与出站请求。",
			"cfg.unavailable": "读不到设置：宿主没有提供设置服务，或插件的 host 端还没加载新版本。",
			"cfg.loading": "正在读取当前配置…",
			"cfg.retry": "重试",
			"cfg.failed": "没能保存，请重试。",
			"cfg.sidebarFailed": "标签页注册失败：{reason}",
			"cfg.f.excludeProviders": "不脱敏的 provider",
			"cfg.excludedNone": "不选：全部脱敏",
			"cfg.sep": "、",
			"cfg.excludedMany": "{names} 等 {n} 个",
			"cfg.providerListUnavailable": "读不到 provider 列表：宿主没有注册任何 provider，或这次调用失败。",
			"cfg.remove": "移除 {name}",
			"cfg.f.excludeProviders.hint": "勾选的 provider 发出的请求原样送出，回复也不还原，不留记录；有请求发出时，日志里每个 provider 提示一次。改动从下一次模型调用起生效。",
			"cfg.f.egressHosts": "单向脱敏的目标主机",
			"cfg.f.egressHosts.hint": "发给这些主机（记忆、存储服务）的 JSON 请求体在离开本机前脱敏，换成出口专用的占位符，且永远不还原。填 host 或 host:port，不区分大小写；不要填模型服务的地址。留空关闭。移除一个主机会让它的内容恢复原样发送。脱敏哪些值由「检测类别」和「词典」决定：密钥、凭据、个人信息按选中的类别脱敏，词典条目始终脱敏。",
			"cfg.f.egressHosts.placeholder": "db.example.com:8008",
			"cfg.f.egressPersonal": "出口也脱敏个人信息",
			"cfg.f.egressPersonal.hint": "打开后，邮箱、手机号、身份证号、银行卡号与其它证件在发往目标主机时也换成占位符；默认只脱敏密钥、令牌、口令、私钥、cookie、连接串等类别和词典条目。",
			"cfg.f.egressNonJson": "目标主机的非 JSON 请求",
			"cfg.f.egressNonJson.hint": "不是单个 JSON 值的请求体：不发送（默认），或原样发送并在日志里为每个主机提示一次。",
			"cfg.f.egressNonJson.block": "不发送",
			"cfg.f.egressNonJson.pass": "原样发送",
			"cfg.providerAbsent": "{name}（当前未注册）",
			"cfg.add": "添加",
			"cfg.listEmpty": "还没有",
			"cfg.countInvalid": "要填不小于 {min} 的整数。",
			"cfg.applies": "改动即时保存，不用重启：脱敏规则与出口主机从下一次请求起生效，记录保留天数在下次写盘时生效。",
			"cfg.others": "其余配置项（actions、cookieNames、excludeHosts、maxValues 等）在 cordis.patch.yml 里修改，说明见 ADR 索引；excludeHosts 仅用于 dispatcher。",
			"cfg.inert.maskKeys": "llm/stream 不接触最终请求体，这个键名功能不适用，不影响支持的文本字段脱敏。消息里写成文本的 JSON 照常按内容脱敏，不区分其中的键和值。需要改最终 JSON 键名时选回 dispatcher。",
			"cfg.inert.vendorView": "llm/stream 看不到最终请求体，保留发出内容功能不适用，也没有可对照的副本。需要它时选回 dispatcher。",
			"cfg.g.mask": "脱敏",
			"cfg.g.lists": "放行名单",
			"cfg.g.record": "记录",
			"cfg.g.view": "标签页与 provider",
			"cfg.f.enabled": "启用出网脱敏",
			"cfg.f.enabled.hint": "出网脱敏总开关。关掉后出网请求不再改写，统计与记录也停下。",
			"cfg.f.intercept": "拦截层",
			"cfg.f.intercept.dispatcher": "dispatcher（默认）",
			"cfg.f.intercept.stream": "llm/stream",
			"cfg.f.intercept.hint": "两层使用相同的脱敏规则，场景范围不同。\n\ndispatcher（默认）\n处理经过全局 undici dispatcher 的 JSON 模型请求，在最终请求体上脱敏。因此能覆盖绕过 llm/stream、但仍使用全局 fetch() 的请求，也能处理 adapter 写入最终 JSON body 的内容。WebSocket、独立 HTTP 客户端和非 JSON body 不在范围内。\n\nllm/stream\n处理经过 DSH llm/stream 的模型调用，在 adapter 序列化前对支持的结构化文本字段脱敏。因此，即使后续使用 WebSocket、node:http、multipart 或表单等传输方式，也能完成这一阶段的脱敏。绕过 llm/stream 的调用不由这一层处理，adapter 序列化后新增的内容也不在范围内。\n\n功能差异\ndispatcher 还能处理最终 JSON 键名并保留发出内容供对照；llm/stream 不接触最终请求体，这两项功能不可用。两层都支持回复还原，但还原位置不同：dispatcher 处理响应 body，llm/stream 处理结构化回复块。llm/stream 改写请求后会重走一遍水瀑，提供商仍只收到一次。\n\n切换从下一次模型调用起生效，不用重启。",
			"cfg.f.secrets": "脱敏密钥与凭据",
			"cfg.f.secrets.hint": "API key、令牌、密码、私钥、cookie。",
			"cfg.f.personal": "脱敏个人信息",
			"cfg.f.personal.hint": "邮箱、大陆手机号、身份证号、银行卡号。",
			"cfg.f.shape": "密钥换成同形假 key",
			"cfg.f.shape.hint": "有厂商前缀的密钥保留前缀，长度、分隔符与字符类别不变，代替 ⟦DSH_REDACTED:…⟧ 占位符；不足 8 字符、含特殊字符或可换的位不足 6 个时仍用占位符。restoreLog 打开时，回复里的假 key 照样换回真值。",
			"cfg.f.maskKeys": "JSON 键也脱敏",
			"cfg.f.maskKeys.hint": "仅 dispatcher：最终 JSON body 里读起来像密钥或个人信息的键名（例如 {\"sk-…\": …}）也换成占位符；restoreLog 打开时，回复里再换回来。协议键、工具定义与工具参数名按保护规则保留。这个开关不控制 llm/stream 的文本脱敏，消息里的 JSON 文本仍按内容脱敏。",
			"cfg.f.toolGuard": "工具调用外发保护",
			"cfg.f.toolGuard.hint": "工具调用的参数里还原出了值、又指向本机以外的 host 时怎么处理。只有 restoreLog 打开时才可能有还原值，关闭时它不会生效。",
			"cfg.f.toolGuard.off": "只计数",
			"cfg.f.toolGuard.warn": "告警并记录",
			"cfg.f.toolGuard.block": "不还原",
			"cfg.f.images": "带图片的请求",
			"cfg.f.images.hint": "出网层只扫描文本，看不到图片里的内容：放行时请求照发，记录里标「含图片 · 未扫描」；拦截时不发送带图请求。改了下一次请求生效。",
			"cfg.f.images.allow": "放行（标记未扫描）",
			"cfg.f.images.block": "拦截",
			"cfg.f.restoreLog": "会话日志写入真值",
			"cfg.f.restoreLog.hint": "关闭（默认）时，回复里的占位符原样写进会话日志，不将它们还原成真值，agent 拿到的也是占位符；用户输入和工具输出仍可能含原文。打开后占位符在落盘前换回真值，agent 与日志都拿到真值——回复方向只有这一个还原点，两边必然一致。打开后会话同步、备份、分享、导出会带走真值，所以打开前要确认。",
			"cfg.f.words": "旧版自定义敏感词（已并入词典）",
			"cfg.f.words.hint": "词典已迁到「玻璃网关 → 词典」页，发送前与出网共用同一份。这里只保留旧值兼容，新词请加到词典。",
			"cfg.f.words.placeholder": "输入一个词",
			"cfg.f.allow": "放行名单",
			"cfg.f.allow.hint": "整值匹配，不分大小写：出网脱敏不换这些值；出口脱敏与发送前的草稿扫描不读这份名单。",
			"cfg.f.allow.placeholder": "输入一个值",
			"cfg.f.record": "记录写盘",
			"cfg.f.record.hint": "写到本实例状态目录的 masking/ 下（每个实例一个目录），记元信息与替换处上下文，不记被替换的值；关掉不写盘，最近的记录只留在内存里。",
			"cfg.f.keepDays": "记录保留天数",
			"cfg.f.keepDays.hint": "超过保留天数的按天删除，至少 1 天；磁盘总量超过上限时从最旧的一天继续删。",
			"cfg.f.vendorView": "保留发出内容，供对照查看",
			"cfg.f.vendorView.hint": "开启后，之后的记录多一个「查看发出内容」按钮，可以核对模型服务实际收到了什么、有没有漏脱敏。命中且未豁免的值和 warn 值会换成占位符；受保护区域、词典与未命中内容仍可能含敏感原文。副本只在内存里，最多 100 份、共 64 MiB，重启即清空；含完整提示词和对话，与会话日志同等敏感，平时不必开。",
			"cfg.expand": "展开「{name}」",
			"cfg.collapse": "收起「{name}」",
			"cfg.s.maskOff": "已关闭，请求原样发出",
			"cfg.s.intercept.dispatcher": "拦截层：dispatcher",
			"cfg.s.intercept.stream": "拦截层：llm/stream",
			"cfg.s.maskNothing": "没有选脱敏类型",
			"cfg.s.maskKeysOnly": "只脱敏键名",
			"cfg.s.categories": "检测 {n} 类",
			"cfg.s.secrets": "密钥与凭据",
			"cfg.s.personal": "个人信息",
			"cfg.s.shape": "同形假 key",
			"cfg.s.toolGuard.off": "外发保护：只计数",
			"cfg.s.toolGuard.warn": "外发保护：告警",
			"cfg.s.toolGuard.block": "外发保护：不还原",
			"cfg.s.imagesBlock": "带图请求：拦截",
			"cfg.s.restoreLog": "日志写真值",
			"cfg.s.words": "敏感词 {n} 个",
			"cfg.s.allow": "放行 {n} 个",
			"cfg.s.record": "写盘，保留 {n} 天",
			"cfg.s.recordOff": "只在内存",
			"cfg.s.vendorView": "保留发出内容",
			"cfg.s.vendorViewInert": "保留发出内容（仅 dispatcher）",
			"cfg.s.panel": "显示标签页",
			"cfg.s.panelOff": "不显示标签页",
			"cfg.s.providersAll": "未排除 provider",
			"cfg.s.providersSome": "{n} 个 provider 不脱敏",
			"cfg.s.egress": "出口脱敏 {n} 个主机",
			"cfg.s.egressOff": "无出口主机",
			"cfg.s.egressInert": "出口脱敏随总开关关闭",
			"cfg.s.problem": "有提示，展开查看",
			"card.valuesHint": "被换下来的原值只存在内存里，restoreLog 打开时用来把模型回复里的占位符换回原值。所有会话共用，重启 dsh 后清空。",
			"session.mask": "本会话脱敏",
			"session.offTitle": "关闭本会话的脱敏？",
			"session.offBody": "关闭后，本会话之后的模型请求原样发给模型服务：密钥、凭据、个人信息和自定义敏感词都不再替换，回复不再还原，也不留记录。其他会话不受影响，随时可以在这里重新打开。",
			"session.offAck": "我知道本会话的内容会原样发给模型服务",
			"session.offConfirm": "关闭脱敏",
			"session.offNotice": "本会话已关闭脱敏：请求原样发给模型服务，不留记录。",
			"session.failed": "没能切换：{message}",
			"cfg.f.recordContext": "记录替换处的上下文",
			"cfg.f.recordContext.hint": "每个替换处前后各约 80 个字符和它所在的位置（用户消息、工具结果等）一起记下，方便确认是在什么场合替换的。这段文字单独清洗：warn 值变成占位符，受保护片段省略，避免把发送豁免带入记录。没开个人信息脱敏时，未识别为敏感值的邮箱、手机号等仍可能出现在上下文里。",
			"recent.contextHint": "替换处前后独立清洗的文字，warn 值换成占位符，受保护片段省略",
			"recent.elsewhere": "还出现在 {paths}",
			"recent.elsewhereMore": "还出现在 {paths}（另有 {n} 处没列出）",
			"recent.elsewhereOmitted": "另有 {n} 处没列出",
			"recent.placeSep": "、",
			"place.system": "系统提示",
			"place.toolResult": "工具结果",
			"place.toolCall": "工具调用",
			"place.user": "用户消息",
			"place.assistant": "模型回复",
			"place.other": "其他",
			"err.noConnection": "还没有连上 dsh",
			"err.malformed": "插件 host 端的回答格式不对，host 端和页面可能不是同一版本",
			"err.remote": "{message}",
			"err.thrown": "{message}",
			"err.noDisposer": "会话视图条没有交回撤销注册的函数",
			"card.stale": "刷新失败（{reason}）。下面是上次读到的数据，可能已过期。",
			"card.reason": "原因：{reason}",
			"recent.cell": "{name}：{value}",
			"recent.cellSep": "，",
			"view.unknown": "‹未知占位符›",
			"view.line": "行",
			"cfg.risk.send.title": "这项改动会让内容原样发给模型服务",
			"cfg.risk.delete.title": "这项改动会删除已有数据",
			"cfg.risk.log.title": "这项改动会让真值写进会话日志",
			"cfg.risk.send.ack": "我知道相关内容会原样发给模型服务",
			"cfg.risk.delete.ack": "我知道删除的数据无法恢复",
			"cfg.risk.log.ack": "我知道真值会写进会话日志，并随同步、备份、分享、导出带走",
			"cfg.risk.confirm": "确认修改",
			"cfg.r.enabled": "关闭后，所有会话的模型请求原样发给模型服务：密钥、凭据、个人信息和自定义敏感词都不再替换，回复不再还原，也不留记录；出口脱敏也随总开关关闭，发给目标主机的请求体恢复原样。",
			"cfg.r.secrets": "关闭后，API key、令牌、密码、私钥和 cookie 不再替换，原样发给模型服务。",
			"cfg.r.personal": "关闭后，邮箱、手机号、身份证号和银行卡号不再替换，原样发给模型服务。",
			"cfg.r.maskKeys": "关闭后，请求里读起来像密钥或个人信息的键名不再替换，原样发给模型服务；工具定义和工具参数名本来就不动。",
			"cfg.r.words": "去掉的敏感词（{names}）以后不再脱敏，出现在请求里时原样发给模型服务；发往出口主机时也不再替换。",
			"cfg.r.allow": "新加的值（{names}）以后不再脱敏，出现在请求里时原样发给模型服务。",
			"cfg.r.egressHosts": "移除的主机（{names}）以后不再单向脱敏：发给它的请求体恢复原样，密钥、凭据等会直接进入那个存储或记忆服务。",
			"cfg.r.egressPersonal": "关闭后，邮箱、手机号、身份证号和银行卡号在发往目标主机时不再替换，原样进入那个存储或记忆服务。",
			"cfg.r.egressNonJson": "改成「原样发送」后，不是 JSON 或不是有效 UTF-8 的请求体会未经脱敏直接进入那个存储或记忆服务。",
			"cfg.r.images": "改成「放行」后，带图片的请求会原样发出：图片里的手机号、证件、密钥等内容不会被扫描。",
			"cfg.r.excludeProviders": "新勾选的 provider（{names}）发出的请求原样送出，回复不还原，也不留记录。",
			"cfg.r.record": "关闭后，排队等待写盘的记录不再写入，之后的记录只在内存里统计，重启 dsh 后丢失。",
			"cfg.r.keepDays": "保留天数从 {from} 天改为 {to} 天，下次写盘时超出的记录文件会被删除，无法恢复。",
			"cfg.r.restoreLog": "打开后，回复里的占位符在写入会话日志前换回真值：真值会写进会话日志，并随它的同步、备份、分享、导出带走。",
			"cfg.r.vendorView": "关闭后，内存里已保留的发出内容副本立即清空，之前的记录不能再查看发出内容。",
			"query.title": "记录",
			"query.event": "只看",
			"query.event.all": "全部",
			"query.event.anomalies": "异常",
			"query.event.unmapped": "未知占位符",
			"query.event.exfil": "外带风险",
			"query.event.failed": "脱敏失败",
			"query.loading": "正在读取记录…",
			"query.failed": "读不到记录：{message}",
			"query.building": "正在扫描…",
			"query.paused": "扫描暂停：{reason}",
			"query.matched": "匹配 {n} 条请求",
			"query.unmapped": "未知占位符 {n} 个",
			"query.risk": "外带风险 {n} 次",
			"query.partial": "只覆盖已扫描的部分",
			"query.resume": "继续扫描",
			"query.detectionOff": "当前没有开启回复检测，下面只是历史结果；没有记录不等于没有风险。",
			"query.empty": "这个范围内没有记录。",
			"page.first": "首页",
			"page.prev": "上一页",
			"page.next": "下一页",
			"page.at": "{page} / {pages}",
			"page.no": "第 {page} 页",
			"page.sizeAria": "每页条数",
			"page.sizeRows": "每页 {n} 条",
			"page.jumpAria": "跳到第几页",
			"page.jumpDisabled": "总页数未知，扫描完成后才能跳页",
			"page.jump": "跳转",
			"page.jumpInvalid": "页码超出范围（共 {pages} 页）",
			"page.jumpEmpty": "先输入页码",
			"page.retry": "重新查询",
			"query.tooMany": "这个范围里匹配的记录太多，超过一次扫描能保留的上限，扫描停在半路，所以没有可显示的行；缩小范围（今日 / 7 天）或换一个类型再看。",
			"query.pausedHint": "扫描暂停在时间片边界，点「继续扫描」接着读。",
			"query.recordGone": "这条记录已经不在了。",
			"query.reason.unreadable": "文件读不了",
			"query.reason.key-space": "记录太多，无法继续去重",
			"query.reason.too-many-matches": "匹配的记录太多",
			"query.reason.partial": "只扫描了一部分",
			"query.reason.slice": "时间片用尽"
		};
		// src/gateway/client/locales/en.ts
		/** The en dictionary: the same keys zh has, in English. */
		const en = {
			"card.title": "Masking statistics",
			"card.on": "Masking on",
			"card.off": "Masking off",
			"card.refresh": "Refresh",
			"card.loading": "Loading…",
			"card.unavailable": "No statistics: the plugin’s host half is not running, or dsh needs a restart.",
			"card.memoryOnly": "Records in memory only (record is off)",
			"card.layer": "Layer: {layer}",
			"card.layerStreamHint": "This layer is llm/stream: supported text fields in DSH llm/stream model calls are masked before adapter serialization, independently of later transport. The final request body and content added after adapter serialization are not visible. A rewritten request runs the waterfall again, while the provider still receives one request.",
			"card.layerDispatcherHint": "This layer is dispatcher (the default): it masks final JSON model request bodies through the undici global dispatcher, including adapter-added content. WebSocket, independent HTTP clients and non-JSON bodies are outside this layer.",
			"card.values": "{n} values kept for restoring",
			"card.range": "Range",
			"card.reset": "Clear data",
			"card.resetTitle": "Clear the Privacy history?",
			"card.resetBody": "This deletes the masking records and counts of every session, including the record files under this instance's masking/ and the copies of what was sent kept in memory. It cannot be undone. The rules, the settings and requests under way are not affected. The outbound list belongs to this process and is not affected; a restart clears it.",
			"card.resetAck": "I understand this cannot be undone",
			"card.resetConfirm": "Clear",
			"card.cancel": "Cancel",
			"card.close": "Close",
			"card.resetDone": "Cleared; {n} record files deleted.",
			"card.resetFailed": "Could not clear: {message}",
			"outbound.title": "Outbound requests",
			"outbound.note": "This process only; records, does not block; cleared on restart",
			"outbound.titleSession": "Outbound requests of this session",
			"outbound.noteSession": "This session only; records, does not block; cleared on restart",
			"outbound.summary": "{hosts} destinations · {requests} requests · since {since}",
			"outbound.summaryAtLeast": "at least {hosts} destinations · {requests} requests · since {since}",
			"outbound.empty": "No outbound request through the global dispatcher yet.",
			"outbound.emptySession": "No outbound request from this session through the global dispatcher; a restart or the session limit clears it.",
			"outbound.kpi.requests": "Requests",
			"outbound.kpi.traffic": "Declared traffic",
			"outbound.kpi.hosts": "Destinations",
			"outbound.col.host": "Destination",
			"outbound.col.target": "Destination",
			"outbound.col.method": "Method",
			"outbound.col.requests": "Requests",
			"outbound.col.bytes": "Declared",
			"outbound.col.verdict": "Handling",
			"outbound.verdictHint": "Masked path: the request went through the gateway’s masking, which does not mean it held anything sensitive; hits are counted as “Requests with hits” on the masking-records tab. Handed to stream: the intercept layer is llm/stream, so this layer passes the request by and masking is that half’s job. Egress masked: it went through the one-way egress path, which likewise does not mean it held anything sensitive",
			"outbound.col.last": "Last",
			"outbound.col.time": "Time",
			"outbound.col.path": "Path",
			"outbound.verdict.masked": "Masked path",
			"outbound.verdict.stream": "Handed to stream",
			"outbound.verdict.egress": "Egress masked",
			"outbound.verdict.passed": "Passed through",
			"outbound.verdict.refused": "Not sent",
			"outbound.paths": "Hottest paths",
			"outbound.pathsMore": "{n} more (up to 8 kept per destination)",
			"outbound.methodsMore": "{n} more",
			"outbound.methodsOther": "{n} other method requests",
			"outbound.bytesHint": "Body bytes the request declared (content-length); a streamed or compressed body is counted as declared, 0 when it declared none; includes bytes declared by requests that were never sent",
			"outbound.requestsHint": "Requests that went through the global dispatcher, including the ones that were never sent (handling “Not sent”)",
			"outbound.hostsHint": "Destinations this process reached through the global dispatcher, including those past the list’s limit",
			"outbound.hostsHintCapped": "As above, but the unlisted destination names hit their cap: this is a floor",
			"outbound.recent": "Latest requests",
			"outbound.recentEmpty": "No request yet.",
			"outbound.droppedHosts": "{n} more destinations are past the limit and not listed: {requests} requests, {bytes}.",
			"outbound.droppedHostsAtLeast": "at least {n} more destinations are past the limit and not listed: {requests} requests, {bytes}.",
			"stat.took": "Mean time",
			"stat.tookMax": "longest {max} ms",
			"stat.ms": "{n} ms",
			"recent.count": "Latest {n}",
			"recent.col.time": "Time",
			"recent.col.step": "Turn·Step",
			"recent.stepHint": "The turn and step this request went out in, numbered as the Trajectory tab numbers them. It is the step that SENT it: a step’s output only reaches the next step’s request, so searching the trajectory for a value usually finds it one step earlier",
			"recent.stepAt": "sent in turn {turn}, step {step}",
			"recent.stepSent": "This request went out in turn {turn}, step {step}; a value in it may come from an earlier step (see the place under it)",
			"recent.valueFirst": "first sent in turn {turn}, step {step}",
			"recent.valueFirstHere": "first sent by this request, in this run",
			"tab.records": "Masking records",
			"tab.outbound": "Outbound requests",
			"tab.label": "Log view",
			"recent.col.where": "Model / host",
			"recent.col.layer": "Layer",
			"recent.col.from": "From",
			"recent.col.places": "Replaced",
			"recent.col.restored": "Restored",
			"range.today": "Today",
			"range.week": "7 days",
			"range.month": "30 days",
			"stat.requests": "Recorded requests",
			"stat.masked": "Requests with hits",
			"stat.n": "Replaced",
			"stat.restored": "Restored",
			"stat.restoreOff": "Off",
			"stat.inTools": "{n} in tool arguments",
			"stat.unmapped": "Unknown placeholders",
			"stat.failed": "Failures",
			"dist.kind": "By kind",
			"dist.finder": "By finder",
			"dist.host": "By host",
			"dist.empty": "None yet",
			"dist.others.kind": "Other kinds",
			"dist.others.finder": "Other finders",
			"dist.others.host": "Other hosts",
			"layer.dispatcher": "dispatcher",
			"layer.stream": "llm/stream",
			"hint.kind.title": "kind: the value’s kind",
			"hint.kind.body": "The kind given to a value a rule or your words find; placeholders are named by it and actions are set per kind.",
			"hint.finder.title": "finder: what found it",
			"hint.finder.body": "What found the value: a built-in rule, your words, a value masked earlier, or a cookie.",
			"hint.count": "Places replaced, not requests; warn / block values are not counted.",
			"hint.kind.SECRET": "Other credential fields, explicit Chinese/English assignments and labelled English wordlist-checked mnemonics",
			"hint.kind.PASSWORD": "A password: credentials in a URL, password=… fields, the Chinese “密码为…”",
			"hint.kind.API_KEY": "Keys of the platforms: OpenAI / Anthropic sk-…, GitHub tokens, AWS AKIA…, Google AIza… and so on",
			"hint.kind.TOKEN": "JWTs, Authorization tokens and supported Cloudflare tunnel token formats",
			"hint.kind.PRIVATE_KEY": "PEM keys and wallet private exports checked by format or checksum",
			"hint.kind.COOKIE": "Session values in Cookie headers, curl -b and cookies.txt (BDUSS, JSESSIONID …)",
			"hint.kind.EMAIL": "An email address",
			"hint.kind.PHONE": "Mainland mobiles and supported numbers with a country code or telephone context",
			"hint.kind.ID_CARD": "A Chinese ID number with a valid checksum",
			"hint.kind.BANK_CARD": "A bank card number that passes the Luhn check",
			"hint.kind.TERM": "A word from the configured words",
			"hint.finder.rule": "Values recognized by deterministic rules and checks: keys, passwords, personal data",
			"hint.finder.word": "A word from the configured words",
			"hint.finder.known": "A value masked earlier in this run, met again elsewhere in a request (resent history mostly goes this way)",
			"hint.finder.cookie": "A session value recognized by Cookie headers, curl -b, cookies.txt or a cookie name",
			"filter.kind": "Filter by kind",
			"filter.finder": "Filter by finder",
			"filter.all": "All",
			"filter.none": "No values match the filter.",
			"filter.aria": "{name}: {value}",
			"warn.streak": "Masking failed {n} times in a row; those requests were not sent. /privacy off stops it.",
			"warn.unmapped": "Replies had {n} placeholders the table has no value for; a model may have changed them.",
			"warn.inTools": "{n} restored places were in tool call arguments, so the tool ran with the real value. If you did not expect that, check the latest tool calls.",
			"recent.failed": "failed",
			"recent.what.chat": "chat",
			"recent.what.embeddings": "embeddings",
			"recent.what.count": "count",
			"recent.what.search": "search",
			"recent.what.egress": "egress",
			"col.placeholder": "Placeholder",
			"col.kind": "Kind",
			"col.finder": "Finder",
			"col.head": "Head",
			"recent.placesHint": "Places in the request that a placeholder replaced (not how many values were sent)",
			"recent.restoredHint": "Places where the reply had a placeholder put back; the model need not repeat every value, so the two counts usually differ",
			"col.len": "Length",
			"col.n": "Times",
			"recent.noValues": "Nothing was masked in this request.",
			"recent.unmapped": "The reply has {n} placeholders the value table has no value for: a model may have changed them, or be repeating an example or a value from before the restart.",
			"recent.omitted": "{n} more values are past the limit of one record and not listed.",
			"stat.warned": "Warned",
			"stat.blocked": "Blocked",
			"stat.exfil": "Tool calls sending values away",
			"stat.exfilBlocked": "{n} places left unrestored",
			"warn.exfil": "{n} tool calls had a restored value in arguments that name a host off this machine; open the latest records to see the hosts.",
			"recent.blocked": "blocked",
			"recent.images": "{n} image(s) · not scanned",
			"recent.imagesTag": "img ×{n} · unscanned",
			"recent.exfil": "sent to: {hosts}",
			"col.action": "Action",
			"action.warn": "warn, sent",
			"action.block": "block",
			"view.open": "What was sent",
			"view.title": "What this request actually sent",
			"view.agent": "Replaced places marked (kind · head · length)",
			"view.vendor": "What the model service received (placeholders replaced)",
			"view.onlyChanged": "Only lines with replacements",
			"view.loading": "Loading…",
			"view.gone": "This copy is no longer in memory: past the limits, or dsh restarted.",
			"view.failed": "This copy could not be read: {reason}",
			"view.truncated": "First {n} lines only.",
			"view.none": "No line has a replacement.",
			"view.close": "Close",
			"panel.tab": "Privacy",
			"panel.session": "This session",
			"panel.empty": "No records in this session yet. Only a model request that had something masked or restored leaves one.",
			"panel.diagramAgent": "agent / adapter",
			"panel.diagramGateway": "outbound redaction",
			"panel.diagramGatewaySub": "mask · restore",
			"panel.diagramVendor": "model service",
			"panel.diagramRequest": "① request",
			"panel.diagramReply": "② reply",
			"panel.diagramPlaceholder": "placeholder",
			"panel.diagramNote": "Secrets and credentials leave this machine as placeholders (personal data is a separate switch); by default a reply is not restored, so the session log keeps the placeholders.",
			"cfg.title": "Configure",
			"cfg.f.showPanel": "Show a Privacy tab at the top of the session",
			"cfg.f.showPanel.hint": "When on, a Privacy tab sits beside Chat and Trajectory with this session’s masking records, counts and outbound requests.",
			"cfg.unavailable": "Settings cannot be read: the host offers no settings service, or the plugin’s host half has not loaded the new version yet.",
			"cfg.loading": "Reading the current configuration…",
			"cfg.retry": "Retry",
			"cfg.failed": "Could not save; try again.",
			"cfg.sidebarFailed": "The tab could not be registered: {reason}",
			"cfg.f.excludeProviders": "Providers not masked",
			"cfg.excludedNone": "None: everything is masked",
			"cfg.sep": ", ",
			"cfg.excludedMany": "{names} and {n} in all",
			"cfg.providerListUnavailable": "The provider list could not be read: the host has registered none, or the call failed.",
			"cfg.remove": "Remove {name}",
			"cfg.f.excludeProviders.hint": "Requests from a checked provider go out as they are, its replies are not restored, and nothing is recorded; the log says so once for each provider. A change applies from the next model call.",
			"cfg.f.egressHosts": "One-way masking targets",
			"cfg.f.egressHosts.hint": "JSON request bodies bound for these hosts (memory or storage services) are masked before they leave this machine, with egress-only markers that are never restored. A host or host:port, in any case; never a model endpoint. Empty turns it off. Removing a host sends its content as it is from then on. Which values are masked follows the shared “Detection categories” and your dictionary: secrets, credentials and personal data follow the switches, dictionary entries are always masked.",
			"cfg.f.egressHosts.placeholder": "db.example.com:8008",
			"cfg.f.egressPersonal": "Mask personal data on egress too",
			"cfg.f.egressPersonal.hint": "On, emails, phone numbers, ID and bank card numbers are replaced for those hosts too; by default only secrets (keys, tokens, passwords, private keys, cookies), connection strings and your dictionary entries are.",
			"cfg.f.egressNonJson": "Non-JSON request to a target",
			"cfg.f.egressNonJson.hint": "A body that is not one JSON value: not sent (the default), or sent as it is with one log line per host.",
			"cfg.f.egressNonJson.block": "Do not send",
			"cfg.f.egressNonJson.pass": "Send as it is",
			"cfg.providerAbsent": "{name} (not registered now)",
			"cfg.add": "Add",
			"cfg.listEmpty": "None yet",
			"cfg.countInvalid": "Enter a whole number of at least {min}.",
			"cfg.applies": "Changes are saved at once, no restart needed: masking rules and egress targets apply from the next request, and the days kept apply at the next write.",
			"cfg.others": "Other settings (actions, cookieNames, excludeHosts, maxValues and so on) are changed in cordis.patch.yml; see the ADR index. excludeHosts applies only to dispatcher.",
			"cfg.inert.maskKeys": "llm/stream never sees the final body, so this key-name feature is inapplicable; supported text fields are still masked. JSON text in messages is masked by content, without distinguishing keys from values. Pick dispatcher to rewrite final JSON keys.",
			"cfg.inert.vendorView": "llm/stream never sees the final body, so keeping sent content is inapplicable and no comparison copy is available. Pick dispatcher to use this feature.",
			"cfg.g.mask": "Masking",
			"cfg.g.lists": "Allowlist",
			"cfg.g.record": "Records",
			"cfg.g.view": "Tab and providers",
			"cfg.f.enabled": "Mask outbound requests",
			"cfg.f.enabled.hint": "The outbound master switch. Off, outbound requests are no longer rewritten, and counting and recording stop too.",
			"cfg.f.intercept": "Layer",
			"cfg.f.intercept.dispatcher": "dispatcher (default)",
			"cfg.f.intercept.stream": "llm/stream",
			"cfg.f.intercept.hint": "The two layers use the same masking rules, but cover different scenarios.\n\ndispatcher (default)\nMasks JSON model requests that pass through the global undici dispatcher, at the final request body. It therefore covers requests that bypass llm/stream but still use the global fetch(), and can process content the adapter writes into the final JSON body. WebSocket, independent HTTP clients and non-JSON bodies are outside this layer.\n\nllm/stream\nMasks supported structured text fields in model calls through DSH llm/stream, before the adapter serializes them. Later use of WebSocket, node:http, multipart, form data or another transport does not affect masking already completed at this stage. Calls that bypass llm/stream are outside this layer, as is content added after adapter serialization.\n\nFunctional differences\ndispatcher can also mask final JSON keys and keep the sent content for comparison; llm/stream never sees the final request body, so those two features do not apply. Both layers restore replies, but at different points: dispatcher handles the response body, while llm/stream handles structured reply chunks. A rewritten llm/stream request walks the waterfall again, while the provider still receives one request.\n\nTakes effect on the next model call, with no restart.",
			"cfg.f.secrets": "Mask secrets",
			"cfg.f.secrets.hint": "API keys, tokens, passwords, private keys, cookies.",
			"cfg.f.personal": "Mask personal data",
			"cfg.f.personal.hint": "Emails, mainland phone numbers, ID card and bank card numbers.",
			"cfg.f.shape": "Same-shape fake keys",
			"cfg.f.shape.hint": "A secret with a vendor prefix keeps that prefix while length, separators and character classes stay the same, instead of a ⟦DSH_REDACTED:…⟧ placeholder; a value under 8 characters, with unusual characters, or with fewer than 6 replaceable positions keeps the placeholder. With restoreLog on, replies put the made-up key back the same way.",
			"cfg.f.maskKeys": "Mask JSON keys too",
			"cfg.f.maskKeys.hint": "Dispatcher only: matching keys in the final JSON body ({\"sk-…\": …}) become placeholders and are restored in replies with restoreLog on. Protocol keys, tool definitions and argument names follow protection rules. This switch does not control llm/stream text masking; JSON text in messages is still masked by content.",
			"cfg.f.toolGuard": "Tool call guard",
			"cfg.f.toolGuard.hint": "What happens when a tool call’s arguments would have a value put back and name a host off this machine. A reply holds a real value only with restoreLog on; with it off this guard never runs.",
			"cfg.f.toolGuard.off": "Count only",
			"cfg.f.toolGuard.warn": "Warn and record",
			"cfg.f.toolGuard.block": "Do not restore",
			"cfg.f.images": "Requests with images",
			"cfg.f.images.hint": "The outbound layer scans text only and cannot see what is inside a picture: allowing sends the request and marks the record “image · not scanned”; blocking does not send a request that carries images. Applies from the next request.",
			"cfg.f.images.allow": "Allow (mark as not scanned)",
			"cfg.f.images.block": "Block",
			"cfg.f.restoreLog": "Real values in the session log",
			"cfg.f.restoreLog.hint": "Off (the default), a reply’s placeholders go into the session log as they are, without restoring real values; the agent sees placeholders too. User input and tool output can still contain originals. On, they are put back before the log is written, so the agent and the log both hold the real values — the reply has this one restore point, so the two cannot differ. With it on, session sync, backups, shares and exports carry the real values, so turning it on asks first.",
			"cfg.f.words": "Legacy custom words (now in the dictionary)",
			"cfg.f.words.hint": "The dictionary moved to the Glassgate → Dictionary page and is shared by pre-send and outbound redaction. This keeps old values for compatibility; add new ones there.",
			"cfg.f.words.placeholder": "A word",
			"cfg.f.allow": "Allowlist",
			"cfg.f.allow.hint": "Whole values, in any case: outbound redaction leaves them alone. The egress path and the pre-send draft scan do not read this list.",
			"cfg.f.allow.placeholder": "A value",
			"cfg.f.record": "Write records to disk",
			"cfg.f.record.hint": "Into this instance's own masking/ (one directory per instance): metadata and the context around each replacement, never the replaced value; off writes nothing to disk and keeps the latest records in memory only.",
			"cfg.f.keepDays": "Days of records kept",
			"cfg.f.keepDays.hint": "Older days are deleted, at least 1; when the total on disk passes its cap, the oldest day goes first.",
			"cfg.f.vendorView": "Keep what was sent, to compare",
			"cfg.f.vendorView.hint": "When on, records from then on have a “What was sent” button to check what the model service actually got and whether anything slipped through. Matched, non-exempt values and warn values become placeholders; protected regions, dictionary entries and unmatched content may still contain sensitive originals. The copy lives in memory only, at most 100 copies and 64 MiB in all, gone on restart. It holds the whole prompt and conversation and is as sensitive as the session log, so leave it off unless you need it.",
			"cfg.expand": "Expand {name}",
			"cfg.collapse": "Collapse {name}",
			"cfg.s.maskOff": "Off: requests go out as they are",
			"cfg.s.intercept.dispatcher": "Layer: dispatcher",
			"cfg.s.intercept.stream": "Layer: llm/stream",
			"cfg.s.maskNothing": "No kind chosen",
			"cfg.s.maskKeysOnly": "Keys only",
			"cfg.s.categories": "{n} categories",
			"cfg.s.secrets": "Secrets",
			"cfg.s.personal": "Personal data",
			"cfg.s.shape": "Same-shape keys",
			"cfg.s.toolGuard.off": "Tool guard: count",
			"cfg.s.toolGuard.warn": "Tool guard: warn",
			"cfg.s.toolGuard.block": "Tool guard: no restore",
			"cfg.s.imagesBlock": "Images: block",
			"cfg.s.restoreLog": "Real values in log",
			"cfg.s.words": "{n} words",
			"cfg.s.allow": "{n} allowed",
			"cfg.s.record": "On disk, {n} days",
			"cfg.s.recordOff": "Memory only",
			"cfg.s.vendorView": "Keeping what was sent",
			"cfg.s.vendorViewInert": "Keeping what was sent (dispatcher only)",
			"cfg.s.panel": "Tab shown",
			"cfg.s.panelOff": "Tab hidden",
			"cfg.s.providersAll": "No providers excluded",
			"cfg.s.providersSome": "{n} providers not masked",
			"cfg.s.egress": "{n} egress hosts masked",
			"cfg.s.egressOff": "No egress hosts",
			"cfg.s.egressInert": "Egress off with the master switch",
			"cfg.s.problem": "Needs a look; expand",
			"card.valuesHint": "The values swapped out are kept in memory only; with restoreLog on they are put back in place of the placeholders in replies. Shared by every session; cleared when dsh restarts.",
			"session.mask": "Mask this session",
			"session.offTitle": "Turn masking off for this session?",
			"session.offBody": "From then on this session’s model requests go to the model service as they are: secrets, credentials, personal data and your own words are no longer replaced, replies are not restored, and nothing is recorded. Other sessions are not affected; you can turn it back on here at any time.",
			"session.offAck": "I understand this session’s content goes out as it is",
			"session.offConfirm": "Turn off",
			"session.offNotice": "Masking is off for this session: requests go out as they are and nothing is recorded.",
			"session.failed": "Could not switch: {message}",
			"cfg.f.recordContext": "Record the text around each value",
			"cfg.f.recordContext.hint": "About 80 characters each side of every replaced place, and where it was (a user message, a tool result and so on), are kept with the record, so you can tell what it was replaced in. The text is cleaned independently: warn values become placeholders and protected passages are omitted, so a send-time exemption does not leak into the record. With personal-data masking off, emails, phone numbers and other content not recognized as sensitive can still appear in it.",
			"recent.contextHint": "Independently cleaned context: warn values become placeholders and protected passages are omitted",
			"recent.elsewhere": "Also at {paths}",
			"recent.elsewhereMore": "Also at {paths} ({n} more places not listed)",
			"recent.elsewhereOmitted": "{n} more places not listed",
			"recent.placeSep": ", ",
			"place.system": "System prompt",
			"place.toolResult": "Tool result",
			"place.toolCall": "Tool call",
			"place.user": "User message",
			"place.assistant": "Model reply",
			"place.other": "Other",
			"err.noConnection": "Not connected to dsh yet",
			"err.malformed": "The plugin’s host half answered in a form this page does not know; the host half and the page may be different versions",
			"err.remote": "{message}",
			"err.thrown": "{message}",
			"err.noDisposer": "The view strip gave back no way to remove the registration",
			"card.stale": "Refresh failed ({reason}). The figures below are the last ones read and may be out of date.",
			"card.reason": "Reason: {reason}",
			"recent.cell": "{name}: {value}",
			"recent.cellSep": ", ",
			"view.unknown": "‹unknown placeholder›",
			"view.line": "Line",
			"cfg.risk.send.title": "This change sends content to the model service as it is",
			"cfg.risk.delete.title": "This change deletes data already kept",
			"cfg.risk.log.title": "This change writes real values into the session log",
			"cfg.risk.send.ack": "I understand this content goes to the model service as it is",
			"cfg.risk.delete.ack": "I understand the deleted data cannot be recovered",
			"cfg.risk.log.ack": "I understand the real values go into the session log and travel with its sync, backups, shares and exports",
			"cfg.risk.confirm": "Change it",
			"cfg.r.enabled": "Off, every session’s model requests go to the model service as they are: secrets, credentials, personal data and your own words are no longer replaced, replies are not restored, and nothing is recorded. Egress masking stops with the master switch too, so bodies bound for the target hosts go as they are.",
			"cfg.r.secrets": "Off, API keys, tokens, passwords, private keys and cookies are no longer replaced and go to the model service as they are.",
			"cfg.r.personal": "Off, emails, phone numbers, ID card and bank card numbers are no longer replaced and go to the model service as they are.",
			"cfg.r.maskKeys": "Off, a key that reads like a secret or personal data is no longer replaced and goes to the model service as it is; the tool definitions and a tool call’s argument names were never touched.",
			"cfg.r.words": "The words taken out ({names}) are no longer masked: where a request has them, they go to the model service as they are, and they are no longer replaced for the egress hosts either.",
			"cfg.r.allow": "The values added ({names}) are never masked from now on: where a request has them, they go to the model service as they are.",
			"cfg.r.egressHosts": "The hosts removed ({names}) are no longer masked one-way: bodies bound for them go as they are, so secrets and credentials reach that store or memory service directly.",
			"cfg.r.egressPersonal": "Off, emails, phone numbers, ID card and bank card numbers are no longer replaced for those hosts and reach that store or memory service as they are.",
			"cfg.r.egressNonJson": "With “Send as it is”, a body that is not JSON or not valid UTF-8 reaches that store or memory service unmasked.",
			"cfg.r.images": "With “Allow”, a request carrying images goes out as it is: phone numbers, ID documents, keys and other content inside the pictures are not scanned.",
			"cfg.r.excludeProviders": "Requests from the providers newly checked ({names}) go out as they are, their replies are not restored, and nothing is recorded.",
			"cfg.r.record": "Off, the records still waiting to be written are not written, and records from then on are counted in memory only and lost when dsh restarts.",
			"cfg.r.keepDays": "Records are kept {to} days instead of {from}: the record files past that are deleted at the next write and cannot be recovered.",
			"cfg.r.restoreLog": "On, a reply’s placeholders become the real values before the session log is written: those values go into the log and travel with its sync, backups, shares and exports.",
			"cfg.r.vendorView": "Off, the copies of what was sent kept in memory are cleared at once, and earlier records can no longer show what was sent.",
			"query.title": "Records",
			"query.event": "Show",
			"query.event.all": "All",
			"query.event.anomalies": "Anomalies",
			"query.event.unmapped": "Unknown placeholders",
			"query.event.exfil": "Exfiltration risk",
			"query.event.failed": "Masking failures",
			"query.loading": "Reading records…",
			"query.failed": "Records could not be read: {message}",
			"query.building": "Scanning…",
			"query.paused": "Scan paused: {reason}",
			"query.matched": "{n} matching requests",
			"query.unmapped": "{n} unknown placeholders",
			"query.risk": "{n} exfiltration risks",
			"query.partial": "covering the scanned part only",
			"query.resume": "Continue scanning",
			"query.detectionOff": "Reply detection is off for this run: these are historical results, and no record does not mean no risk.",
			"query.empty": "No record in this range.",
			"page.first": "First",
			"page.prev": "Previous",
			"page.next": "Next",
			"page.at": "{page} / {pages}",
			"page.no": "Page {page}",
			"page.sizeAria": "Rows per page",
			"page.sizeRows": "{n} rows a page",
			"page.jumpAria": "Page to jump to",
			"page.jumpDisabled": "The page count is unknown until the scan finishes",
			"page.jump": "Go",
			"page.jumpInvalid": "Out of range: this list has {pages} pages",
			"page.jumpEmpty": "Type the page number first",
			"page.retry": "Run the query again",
			"query.tooMany": "Too many records match this range: it exceeds what one scan holds, so the scan stopped halfway and has no rows to show. Narrow the range (today / 7 days) or pick another kind.",
			"query.pausedHint": "The scan paused at a time-slice boundary; press “Continue scan” to read on.",
			"query.recordGone": "This record is no longer held.",
			"query.reason.unreadable": "the file could not be read",
			"query.reason.key-space": "too many records to tell which row won",
			"query.reason.too-many-matches": "too many matching records",
			"query.reason.partial": "only part was scanned",
			"query.reason.slice": "the time slice ran out"
		};
		// src/gateway/client/locales.ts
		/** `privacyGateway` namespace dictionaries; zh is the key set's source. The dictionaries live one file per language under `locales/`. */
		const NS = "privacyGateway";
		const DICTIONARIES = {
			zh,
			en
		};
		// src/gateway/client/VendorView.ts
		/** The side-by-side view of one recorded request (docs/adr/0016): the agent's side has a marker where the vendor's has the stand-in. */
		/** A value's marker on the agent's side: its kind, its hint and its length, never the value. */
		function marker(v, t) {
			if (!v) return t("view.unknown");
			const action = v.action ? ` · ${t(v.action === "warn" ? "action.warn" : "action.block")}` : "";
			const hint = hintOf(v);
			return `‹${v.kind} · ${hint ? `${hint} · ` : ""}${v.len}${action}›`;
		}
		function side(line, by, agent, t) {
			return line.parts.map((p, i) => p.id === void 0 ? p.text : (0, react.createElement)("mark", {
				key: i,
				className: `pgw-view__mark${agent ? " pgw-view__mark--agent" : ""}`,
				title: p.id
			}, agent ? marker(by.get(p.id), t) : p.text));
		}
		function VendorView(props) {
			const { ctx, t, record } = props;
			const [state, setState] = (0, react.useState)({ status: "loading" });
			const [onlyChanged, setOnlyChanged] = (0, react.useState)(true);
			const live = useLive();
			(0, react.useEffect)(() => {
				const signal = live.next();
				setState({ status: "loading" });
				fetchVendorView(ctx, record.key, signal).then((r) => {
					if (signal.aborted) return;
					setState(!r.ok ? {
						status: "error",
						failure: r.failure
					} : r.value === null ? { status: "gone" } : {
						status: "ready",
						body: r.value
					});
				});
			}, [
				ctx,
				record.key,
				live
			]);
			const values = valuesKey(record.values);
			const by = (0, react.useMemo)(() => new Map(record.values.map((v) => [v.placeholder, v])), [record.key, values]);
			const body = state.status === "ready" ? state.body : void 0;
			const lines = (0, react.useMemo)(() => body !== void 0 ? bodyLines(body) : void 0, [body]);
			const view = (0, react.useMemo)(() => lines ? viewLines(lines, [...by.keys()], onlyChanged) : void 0, [
				lines,
				by,
				onlyChanged
			]);
			const head = (0, react.createElement)("div", { className: "pgw-head" }, (0, react.createElement)("span", { className: "pgw-dist__title" }, t("view.title")), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Checkbox, {
				checked: onlyChanged,
				label: t("view.onlyChanged"),
				className: "pgw-meta",
				onChange: setOnlyChanged
			}), (0, react.createElement)("span", { className: "pgw-spacer" }), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "outline",
				size: "sm",
				onClick: props.onClose
			}, t("view.close")));
			if (!view) {
				const msg = state.status === "loading" ? t("view.loading") : state.status === "gone" ? t("view.gone") : state.status === "error" ? t("view.failed", { reason: failureText(state.failure, t) }) : t("card.unavailable");
				return (0, react.createElement)("div", { className: "pgw-view" }, head, (0, react.createElement)("div", { className: "pgw-empty" }, msg));
			}
			return (0, react.createElement)("div", { className: "pgw-view" }, head, view.lines.length === 0 ? (0, react.createElement)("div", { className: "pgw-empty" }, t("view.none")) : (0, react.createElement)("div", { className: "pgw-view__scroll" }, (0, react.createElement)("table", { className: "pgw-view__table" }, (0, react.createElement)("thead", null, (0, react.createElement)("tr", null, (0, react.createElement)("th", null, t("view.line")), (0, react.createElement)("th", null, t("view.agent")), (0, react.createElement)("th", null, t("view.vendor")))), (0, react.createElement)("tbody", null, view.lines.map((line) => (0, react.createElement)("tr", { key: line.n }, (0, react.createElement)("td", { className: "pgw-view__n" }, line.n), (0, react.createElement)("td", { className: "pgw-view__code" }, ...side(line, by, true, t)), (0, react.createElement)("td", { className: "pgw-view__code" }, ...side(line, by, false, t))))))), view.truncated ? (0, react.createElement)("div", { className: "pgw-meta" }, t("view.truncated", { n: view.lines.length })) : null);
		}
		// src/gateway/client/StatsParts.ts
		/** The pieces of the statistics card (StatsCard.ts), drawn with the Web shell's own controls. */
		/** The signals worth a line of their own, one tinted line each with a warning icon. */
		function Notices(props) {
			if (props.items.length === 0) return null;
			return (0, react.createElement)("div", {
				className: "pgw-notices",
				role: "status"
			}, props.items.map((w) => (0, react.createElement)("div", {
				key: w.key,
				className: `pgw-notice pgw-notice--${w.tone}`
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
				size: 14,
				className: "pgw-notice__icon"
			}), (0, react.createElement)("span", null, props.t(w.key, { n: w.n })))));
		}
		/**
		* The counts of the range, one tile each in a single hairline-divided strip.
		* `restoreLog` off (the default) makes the restored count a constant 0: the
		* tile says the feature is off instead of passing the 0 off as a fact
		* (docs/adr/0003). An absent value (a host too old to say) keeps the count.
		*/
		function Kpis(props) {
			const { totals: s, t } = props;
			const n = (v) => (v ?? 0).toLocaleString();
			const time = took(s);
			const restoreOff = props.restoreLog === false;
			const tiles = [
				{
					label: t("stat.requests"),
					value: n(s.requests)
				},
				{
					label: t("stat.masked"),
					value: n(s.masked)
				},
				{
					label: t("stat.n"),
					value: n(s.n)
				},
				{
					label: t("stat.restored"),
					value: restoreOff ? t("stat.restoreOff") : n(s.restored),
					...!restoreOff && s.restoredInTools > 0 ? { sub: t("stat.inTools", { n: s.restoredInTools }) } : {}
				},
				{
					label: t("stat.unmapped"),
					value: restoreOff ? t("stat.restoreOff") : n(s.unmapped),
					...!restoreOff && s.unmapped > 0 ? { tone: "warn" } : {}
				},
				{
					label: t("stat.failed"),
					value: n(s.failed),
					...s.failed > 0 ? { tone: "error" } : {}
				}
			];
			if ((s.warned ?? 0) > 0) tiles.push({
				label: t("stat.warned"),
				value: n(s.warned),
				tone: "warn"
			});
			if ((s.blocked ?? 0) > 0) tiles.push({
				label: t("stat.blocked"),
				value: n(s.blocked),
				tone: "warn"
			});
			if ((s.exfil ?? 0) > 0) tiles.push({
				label: t("stat.exfil"),
				value: n(s.exfil),
				tone: "error",
				...(s.exfilBlocked ?? 0) > 0 ? { sub: t("stat.exfilBlocked", { n: s.exfilBlocked }) } : {}
			});
			if (s.requests > 0) tiles.push({
				label: t("stat.took"),
				value: t("stat.ms", { n: time.avg }),
				sub: t("stat.tookMax", { max: time.max })
			});
			return (0, react.createElement)("div", { className: "pgw-kpis" }, tiles.map((k) => (0, react.createElement)("div", {
				key: k.label,
				className: `pgw-kpi${k.tone ? ` pgw-kpi--${k.tone}` : ""}`
			}, (0, react.createElement)("span", { className: "pgw-kpi__label" }, k.label), (0, react.createElement)("span", { className: "pgw-kpi__value" }, k.value), k.sub ? (0, react.createElement)("span", { className: "pgw-kpi__sub" }, k.sub) : null)));
		}
		/**
		* What left this process, as three numbers under the masking sums
		* (docs/adr/0043): how many requests came through, how many bytes they declared, and
		* how many destinations they reached, those past the list's limit included.
		* Numbers only — the list itself is one tab further down, and this row has to
		* stay readable in a card that is usually in the background.
		*/
		function OutboundKpis(props) {
			const { t, snapshot } = props;
			const n = (v) => v.toLocaleString();
			const bytes = snapshot.hosts.reduce((sum, row) => sum + (Number.isFinite(row.bytes) ? row.bytes : 0), 0) + snapshot.dropped.bytes;
			const tiles = [
				{
					label: t("outbound.kpi.requests"),
					value: n(snapshot.requests),
					hint: t("outbound.requestsHint")
				},
				{
					label: t("outbound.kpi.traffic"),
					value: bytesText(bytes),
					hint: t("outbound.bytesHint")
				},
				{
					label: t("outbound.kpi.hosts"),
					value: n(snapshot.hosts.length + snapshot.dropped.hosts),
					hint: snapshot.dropped.capped ? t("outbound.hostsHintCapped") : t("outbound.hostsHint")
				}
			];
			return (0, react.createElement)("div", { className: "pgw-kpis pgw-kpis--outbound" }, tiles.map((k) => (0, react.createElement)("div", {
				key: k.label,
				className: "pgw-kpi",
				title: k.hint
			}, (0, react.createElement)("span", { className: "pgw-kpi__label" }, k.label), (0, react.createElement)("span", { className: "pgw-kpi__value" }, k.value))));
		}
		/**
		* What kind and finder mean, for the shell's hover card (docs/adr/0035).
		* The shell's card is a fixed 244px wide, so this says only the definition:
		* a table of the names would be squeezed into a tall column.
		*/
		function HintCard(props) {
			const { t, field } = props;
			return (0, react.createElement)("div", { className: "pgw-hint" }, (0, react.createElement)("div", { className: "pgw-hint__title" }, t(field === "kind" ? "hint.kind.title" : "hint.finder.title")), (0, react.createElement)("div", { className: "pgw-hint__body" }, t(field === "kind" ? "hint.kind.body" : "hint.finder.body")), props.note === true ? (0, react.createElement)("div", { className: "pgw-hint__note" }, t("hint.count")) : null);
		}
		/** One name and what it stands for, for the hover card on that name. */
		function NameHint(props) {
			return (0, react.createElement)("div", { className: "pgw-hint" }, (0, react.createElement)("div", { className: "pgw-hint__title pgw-mono" }, props.name), (0, react.createElement)("div", { className: "pgw-hint__body" }, props.t(props.meaning)));
		}
		/**
		* One distribution: the title explains the dimension, each name explains
		* itself, then a row per entry with a thin bar and the count. The entries past
		* the sixth are summed into one row (`others`) rather than dropped. The
		* hover cards are only for kind and finder; a host explains nothing.
		*/
		function Dist(props) {
			const { t, field } = props;
			const list = bars(props.data, 6, props.others);
			const head = field === void 0 ? props.title : (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.HoverCard, {
				anchor: (0, react.createElement)("span", { className: "pgw-dist__anchor" }, props.title, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconInfoOutlineRegular, {
					size: 12,
					className: "pgw-dist__info"
				})),
				content: (0, react.createElement)(HintCard, {
					t,
					field,
					note: true
				})
			});
			return (0, react.createElement)("div", { className: "pgw-dist" }, (0, react.createElement)("div", { className: "pgw-section__title" }, head), list.length === 0 ? (0, react.createElement)("div", { className: "pgw-empty" }, props.empty) : list.map((b) => {
				const key = field === void 0 ? void 0 : (field === "kind" ? kindHintKey : finderHintKey)(b.label);
				const label = (0, react.createElement)("span", key === void 0 ? {
					className: "pgw-bar__label",
					title: b.label
				} : { className: "pgw-bar__label pgw-bar__label--hint" }, b.label);
				const labelNode = key === void 0 || field === void 0 ? label : (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.HoverCard, {
					anchor: label,
					content: (0, react.createElement)(NameHint, {
						t,
						name: b.label,
						meaning: key
					})
				});
				return (0, react.createElement)("div", {
					className: "pgw-bar",
					key: b.label
				}, (0, react.createElement)("div", { className: "pgw-bar__head" }, labelNode, (0, react.createElement)("span", { className: "pgw-bar__value" }, b.value.toLocaleString())), (0, react.createElement)("div", { className: "pgw-bar__track" }, (0, react.createElement)("div", {
					className: "pgw-bar__fill",
					style: { width: `${b.pct}%` }
				})));
			}));
		}
		/** The records' column heads, the same grid as each row; for the eye only, since each row names its columns itself. */
		function RecordHead(props) {
			const { t } = props;
			return (0, react.createElement)("div", {
				className: "pgw-rec pgw-rec--head",
				"aria-hidden": true
			}, (0, react.createElement)("span", null), (0, react.createElement)("span", null, t("recent.col.time")), (0, react.createElement)("span", { title: t("recent.stepHint") }, t("recent.col.step")), (0, react.createElement)("span", null, t("recent.col.where")), (0, react.createElement)("span", null, t("recent.col.from")), (0, react.createElement)("span", {
				className: "pgw-rec__num",
				title: t("recent.placesHint")
			}, t("recent.col.places")), (0, react.createElement)("span", {
				className: "pgw-rec__num",
				title: t("recent.restoredHint")
			}, t("recent.col.restored")));
		}
		/** The menu's id for the row that takes a filter off. */
		const ANY = "*";
		/**
		* A kind or finder column head: the shell's menu narrows the rows below to one
		* name, and the hover card says what the dimension and each name mean
		* (docs/adr/0035). The two columns narrow together.
		*/
		function FilterHead(props) {
			const { t, field } = props;
			const [open, setOpen] = (0, react.useState)(false);
			const label = t(field === "kind" ? "col.kind" : "col.finder");
			const items = [{
				id: ANY,
				label: t("filter.all")
			}, ...props.names.map((name) => ({
				id: name,
				label: name
			}))];
			const button = (0, react.createElement)("button", {
				type: "button",
				className: `pgw-filter${props.value === void 0 ? "" : " pgw-filter--on"}`,
				"aria-haspopup": "menu",
				"aria-expanded": open,
				"aria-label": t("filter.aria", {
					name: t(field === "kind" ? "filter.kind" : "filter.finder"),
					value: props.value ?? t("filter.all")
				}),
				onClick: () => setOpen((was) => !was)
			}, props.value === void 0 ? label : `${label} · ${props.value}`, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, {
				size: 10,
				className: "pgw-filter__chevron"
			}));
			return (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
				open,
				onClose: () => setOpen(false),
				items,
				selectedId: props.value ?? ANY,
				onSelect: (id) => {
					setOpen(false);
					props.onChange(id === ANY ? void 0 : id);
				},
				align: "start",
				portal: true,
				anchor: (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.HoverCard, {
					anchor: button,
					content: props.hint,
					disabled: open
				})
			});
		}
		/** The line a record already in hand draws. */
		function lineOfRecord(r) {
			return {
				id: String(r.key),
				time: r.time,
				...r.turn === void 0 ? {} : { turn: r.turn },
				...r.step === void 0 ? {} : { step: r.step },
				...r.model === void 0 ? {} : { model: r.model },
				what: r.what,
				host: r.host,
				from: [r.workspace, r.title ?? r.session].filter((x) => typeof x === "string" && x !== "").join(" · "),
				...r.layer !== void 0 ? { layer: r.layer } : {},
				n: r.n,
				restored: r.restored,
				unmapped: r.unmapped,
				...(r.exfil ?? 0) > 0 ? { exfil: true } : {},
				...r.failed ? { failed: true } : {},
				...r.blocked ? { blocked: true } : {},
				...r.images !== void 0 ? { images: r.images } : {}
			};
		}
		/** The line a query summary draws, before its record is read back. */
		function lineOfSummary(s) {
			return {
				id: s.ref,
				time: s.time,
				...s.turn === void 0 ? {} : { turn: s.turn },
				...s.step === void 0 ? {} : { step: s.step },
				...s.model === void 0 ? {} : { model: s.model },
				host: s.host,
				from: s.from,
				...s.layer !== void 0 ? { layer: s.layer } : {},
				n: s.n,
				restored: s.restored,
				unmapped: s.unmapped,
				...s.exfil > 0 ? { exfil: true } : {},
				...s.failed ? { failed: true } : {},
				...s.images !== void 0 ? { images: s.images } : {}
			};
		}
		/** What a request was, in the page's words; a value it does not know goes as it came. */
		function whatWords(t, what) {
			switch (what) {
				case "chat": return t("recent.what.chat");
				case "embeddings": return t("recent.what.embeddings");
				case "count": return t("recent.what.count");
				case "search": return t("recent.what.search");
				case "egress": return t("recent.what.egress");
				case void 0: return "";
				default: return what;
			}
		}
		/** The layer a line was masked by, in the card's words. */
		function layerWords(layer, t) {
			return layer === "stream" ? t("layer.stream") : t("layer.dispatcher");
		}
		/** The row's name, read column by column with its head, as the visual heads above it say them. */
		function rowName(line, t) {
			const at = stepOf(line);
			const placesWords = line.failed ? t("recent.failed") : line.blocked ? t("recent.blocked") : line.n.toLocaleString();
			const imagesWords = line.images === void 0 ? "" : t("recent.images", { n: line.images });
			return [
				[t("recent.col.time"), timeLabel(line.time)],
				[t("recent.col.step"), at ? t("recent.stepAt", at) : ""],
				[t("recent.col.where"), [line.model ?? whatWords(t, line.what), line.host].filter(Boolean).join(" · ")],
				[t("recent.col.layer"), line.layer !== void 0 ? layerWords(line.layer, t) : ""],
				[t("recent.col.from"), line.from],
				[t("recent.col.places"), [placesWords, imagesWords].filter((x) => x !== "").join(" ")],
				[t("recent.col.restored"), line.unmapped > 0 ? `${line.restored.toLocaleString()} (+${line.unmapped})` : line.restored.toLocaleString()]
			].filter(([, v]) => v !== "").map(([k, v]) => t("recent.cell", {
				name: k,
				value: v
			})).join(t("recent.cellSep"));
		}
		/** The seven cells of a line, the same grid the heads above them use. */
		function rowCells(line, t) {
			const at = stepOf(line);
			const stepWords = at ? t("recent.stepAt", at) : "";
			const places = line.failed ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, { tone: "danger" }, t("recent.failed")) : line.blocked ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, { tone: "danger" }, t("recent.blocked")) : (0, react.createElement)("span", { className: line.exfil ? "pgw-rec__bad" : void 0 }, line.n.toLocaleString());
			const imageTag = line.images === void 0 ? null : (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, { tone: "warning" }, t("recent.imagesTag", { n: line.images }));
			return [
				(0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineRegular, {
					key: "chevron",
					size: 12,
					className: "pgw-rec__chevron"
				}),
				(0, react.createElement)("span", {
					key: "time",
					className: "pgw-rec__time"
				}, timeLabel(line.time)),
				(0, react.createElement)("span", {
					key: "step",
					className: "pgw-rec__step",
					title: stepWords || void 0
				}, at ? stepLabel(at) : ""),
				(0, react.createElement)("span", {
					key: "where",
					className: "pgw-rec__where",
					title: [line.model, line.host].filter(Boolean).join(" · ")
				}, (0, react.createElement)("span", { className: "pgw-rec__model" }, line.model ?? whatWords(t, line.what), line.layer === void 0 ? null : (0, react.createElement)("span", { className: "pgw-rec__layer" }, ` · ${layerWords(line.layer, t)}`)), (0, react.createElement)("span", { className: "pgw-rec__host" }, line.host)),
				(0, react.createElement)("span", {
					key: "from",
					className: "pgw-rec__from",
					title: line.from
				}, line.from),
				(0, react.createElement)("span", {
					key: "places",
					className: "pgw-rec__num"
				}, places, imageTag),
				(0, react.createElement)("span", {
					key: "restored",
					className: "pgw-rec__num pgw-rec__dim"
				}, line.restored.toLocaleString(), line.unmapped > 0 ? (0, react.createElement)("span", {
					key: "unknown",
					className: "pgw-rec__unknown",
					title: t("recent.unmapped", { n: line.unmapped })
				}, ` ?${line.unmapped}`) : null)
			];
		}
		/** The details behind a line: what was replaced, where it went and, when kept, the vendor view. */
		function RecordDetail(props) {
			const { r, t } = props;
			const [viewing, setViewing] = (0, react.useState)(false);
			const [kind, setKind] = (0, react.useState)(void 0);
			const [finder, setFinder] = (0, react.useState)(void 0);
			const shown = filterValues(r.values, {
				...kind === void 0 ? {} : { kind },
				...finder === void 0 ? {} : { finder }
			});
			const kindNames = namesOf(r.values, "kind");
			const finderNames = namesOf(r.values, "finder");
			const at = stepOf(r);
			const stepLine = at ? t("recent.stepSent", at) : "";
			return (0, react.createElement)(react.Fragment, null, r.exfil ? (0, react.createElement)("div", { className: "pgw-notice pgw-notice--error" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
				size: 14,
				className: "pgw-notice__icon"
			}), t("recent.exfil", { hosts: (r.exfilHosts ?? []).join(", ") })) : null, r.unmapped > 0 ? (0, react.createElement)("div", { className: "pgw-notice pgw-notice--warn" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
				size: 14,
				className: "pgw-notice__icon"
			}), (0, react.createElement)("span", null, t("recent.unmapped", { n: r.unmapped }))) : null, r.images !== void 0 ? (0, react.createElement)("div", { className: "pgw-notice pgw-notice--warn" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
				size: 14,
				className: "pgw-notice__icon"
			}), (0, react.createElement)("span", null, t("recent.images", { n: r.images }))) : null, at ? (0, react.createElement)("div", { className: "pgw-meta" }, stepLine) : null, r.values.length === 0 ? (0, react.createElement)("div", { className: "pgw-empty" }, t("recent.noValues")) : (0, react.createElement)("table", { className: "pgw-values" }, (0, react.createElement)("thead", null, (0, react.createElement)("tr", null, (0, react.createElement)("th", { key: "col.placeholder" }, t("col.placeholder")), (0, react.createElement)("th", { key: "col.kind" }, (0, react.createElement)(FilterHead, {
				t,
				field: "kind",
				names: kindNames,
				value: kind,
				hint: (0, react.createElement)(HintCard, {
					t,
					field: "kind"
				}),
				onChange: setKind
			})), (0, react.createElement)("th", { key: "col.finder" }, (0, react.createElement)(FilterHead, {
				t,
				field: "finder",
				names: finderNames,
				value: finder,
				hint: (0, react.createElement)(HintCard, {
					t,
					field: "finder"
				}),
				onChange: setFinder
			})), (0, react.createElement)("th", { key: "col.head" }, t("col.head")), (0, react.createElement)("th", { key: "col.len" }, t("col.len")), (0, react.createElement)("th", { key: "col.n" }, t("col.n")), (0, react.createElement)("th", { key: "col.action" }, t("col.action")))), (0, react.createElement)("tbody", null, shown.length === 0 ? (0, react.createElement)("tr", {
				key: "none",
				className: "pgw-values__empty"
			}, (0, react.createElement)("td", { colSpan: 7 }, t("filter.none"))) : shown.flatMap((v) => {
				const elsewhere = elsewhereText(v, t);
				const firstText = v.first ? t("recent.valueFirst", {
					turn: v.first.turn,
					step: v.first.step
				}) : at ? t("recent.valueFirstHere") : "";
				const placed = v.at !== void 0 || v.before !== void 0 || v.after !== void 0 || elsewhere !== "" || firstText !== "";
				return [(0, react.createElement)("tr", {
					key: v.placeholder,
					className: v.before !== void 0 || v.after !== void 0 ? "pgw-values__has" : void 0
				}, (0, react.createElement)("td", { className: "pgw-mono" }, v.placeholder), (0, react.createElement)("td", null, v.kind), (0, react.createElement)("td", null, v.finder), (0, react.createElement)("td", { className: "pgw-mono" }, hintOf(v)), (0, react.createElement)("td", null, v.len), (0, react.createElement)("td", null, v.n), (0, react.createElement)("td", null, v.action ? t(v.action === "warn" ? "action.warn" : "action.block") : "")), placed ? (0, react.createElement)("tr", {
					key: `${v.placeholder}:ctx`,
					className: "pgw-values__ctx"
				}, (0, react.createElement)("td", { colSpan: 7 }, (0, react.createElement)("div", { className: "pgw-ctx" }, (0, react.createElement)("div", { className: "pgw-ctx__line" }, v.at ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
					tone: "neutral",
					className: "pgw-ctx__place",
					title: v.at.path
				}, t(placeKey(v.at)), (0, react.createElement)("span", { className: "pgw-ctx__path pgw-mono" }, `· ${placeLabel(v.at.path)}`)) : null, v.before !== void 0 || v.after !== void 0 ? (0, react.createElement)("span", {
					className: "pgw-ctx__text",
					title: t("recent.contextHint")
				}, v.before ?? "", (0, react.createElement)("mark", { className: "pgw-ctx__mark pgw-mono" }, v.placeholder), v.after ?? "") : null), elsewhere !== "" ? (0, react.createElement)("div", { className: "pgw-ctx__more" }, elsewhere) : null, firstText !== "" ? (0, react.createElement)("div", { className: "pgw-ctx__more" }, firstText) : null))) : null];
			}))), r.valuesOmitted ? (0, react.createElement)("div", { className: "pgw-meta" }, t("recent.omitted", { n: r.valuesOmitted.toLocaleString() })) : null, props.viewable && !viewing ? (0, react.createElement)("div", null, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "outline",
				size: "sm",
				onClick: () => setViewing(true)
			}, t("view.open"))) : null, props.viewable && viewing ? (0, react.createElement)(VendorView, {
				ctx: props.ctx,
				t,
				record: r,
				onClose: () => setViewing(false)
			}) : null);
		}
		/** One record: a row that opens onto its details. Its line and its details say the same thing. */
		function RecordRow(props) {
			const { t } = props;
			const line = lineOfRecord(props.r);
			const detailId = (0, react.useId)();
			return (0, react.createElement)("li", { className: "pgw-recs__item" }, (0, react.createElement)("button", {
				type: "button",
				className: `pgw-rec${quiet(line) ? " pgw-rec--zero" : ""}${props.open ? " pgw-rec--open" : ""}`,
				"aria-expanded": props.open,
				"aria-controls": props.open ? detailId : void 0,
				"aria-label": rowName(line, t),
				onClick: props.toggle
			}, rowCells(line, t)), props.open ? (0, react.createElement)("div", {
				className: "pgw-detail",
				id: detailId
			}, (0, react.createElement)(RecordDetail, {
				ctx: props.ctx,
				t,
				r: props.r,
				viewable: props.viewable
			})) : null);
		}
		/**
		* A row the disk query handed out: the page carries only the line, so the
		* record behind it is read when the row opens, and a file rewritten since the
		* scan shows as gone rather than as another row (docs/adr/0039).
		*/
		function SummaryRow(props) {
			const { t, s } = props;
			const line = lineOfSummary(s);
			const detailId = (0, react.useId)();
			const [detail, setDetail] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				if (!props.open || detail !== void 0) return;
				let live = true;
				fetchRecord(props.ctx, s.ref).then((r) => {
					if (live) setDetail(r.ok && r.value ? r.value : null);
				});
				return () => {
					live = false;
				};
			}, [
				props.open,
				detail,
				props.ctx,
				s.ref
			]);
			return (0, react.createElement)("li", { className: "pgw-recs__item" }, (0, react.createElement)("button", {
				type: "button",
				className: `pgw-rec${quiet(line) ? " pgw-rec--zero" : ""}${props.open ? " pgw-rec--open" : ""}`,
				"aria-expanded": props.open,
				"aria-controls": props.open ? detailId : void 0,
				"aria-label": rowName(line, t),
				onClick: props.toggle
			}, rowCells(line, t)), props.open ? (0, react.createElement)("div", {
				className: "pgw-detail",
				id: detailId
			}, detail === void 0 ? (0, react.createElement)("div", { className: "pgw-empty" }, t("query.loading")) : detail === null ? (0, react.createElement)("div", { className: "pgw-empty" }, t("query.recordGone")) : (0, react.createElement)(RecordDetail, {
				ctx: props.ctx,
				t,
				r: detail,
				viewable: s.key !== void 0 && props.viewable.has(s.key)
			})) : null);
		}
		/** The reset button and its confirmation: the box must be checked before Clear is offered. */
		function ResetButton(props) {
			const { t } = props;
			const [open, setOpen] = (0, react.useState)(false);
			const [ack, setAck] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			const close = () => {
				setOpen(false);
				setAck(false);
			};
			const run = () => {
				setBusy(true);
				resetData(props.ctx).then((r) => {
					setBusy(false);
					close();
					props.onDone(r.ok ? t("card.resetDone", { n: r.value }) : t("card.resetFailed", { message: failureText(r.failure, t) }), r.ok);
				});
			};
			return (0, react.createElement)(react.Fragment, null, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				className: "pgw-reset",
				disabled: busy,
				onClick: () => setOpen(true)
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconTrashOutlineRegular, { size: 14 }), (0, react.createElement)("span", null, t("card.reset"))), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.RiskConfirmation, {
				open,
				title: t("card.resetTitle"),
				description: t("card.resetBody"),
				acknowledgeLabel: t("card.resetAck"),
				cancelLabel: t("card.cancel"),
				closeLabel: t("card.close"),
				confirmLabel: t("card.resetConfirm"),
				acknowledged: ack,
				disabled: busy,
				onAcknowledgedChange: setAck,
				onCancel: close,
				onConfirm: run
			}));
		}
		/**
		* The session tab's masking switch (docs/adr/0023). Turning it off asks
		* first, since this session's requests then go out as they are; turning it
		* back on takes effect at once.
		*/
		function SessionSwitch(props) {
			const { t } = props;
			const [on, setOn] = (0, react.useState)(props.on);
			const [asking, setAsking] = (0, react.useState)(false);
			const [ack, setAck] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			(0, react.useEffect)(() => setOn(props.on), [props.on]);
			const close = () => {
				setAsking(false);
				setAck(false);
			};
			const apply = (next) => {
				setBusy(true);
				setSessionMasking(props.ctx, props.session, next).then((r) => {
					setBusy(false);
					close();
					if (r.ok) setOn(r.value);
					props.onDone(r.ok ? null : t("session.failed", { message: failureText(r.failure, t) }));
				});
			};
			return (0, react.createElement)(react.Fragment, null, (0, react.createElement)("label", { className: "pgw-session" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Switch, {
				checked: on,
				label: t("session.mask"),
				disabled: busy,
				onChange: (next) => next ? apply(true) : setAsking(true)
			}), (0, react.createElement)("span", { className: "pgw-session__label" }, t("session.mask"))), props.version === void 0 ? null : (0, react.createElement)("span", { className: "pgw-version" }, `v${props.version}`), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.RiskConfirmation, {
				open: asking,
				title: t("session.offTitle"),
				description: t("session.offBody"),
				acknowledgeLabel: t("session.offAck"),
				cancelLabel: t("card.cancel"),
				closeLabel: t("card.close"),
				confirmLabel: t("session.offConfirm"),
				acknowledged: ack,
				disabled: busy,
				onAcknowledgedChange: setAck,
				onCancel: close,
				onConfirm: () => apply(false)
			}));
		}
		// src/gateway/client/RecordsSection.ts
		/**
		* The card's records table — the only one (docs/adr/0039): the latest records
		* and the day files behind them are drawn the same way, so a reader learns one
		* table and one way to open a row. What is read follows the card's range: a day
		* range goes to the disk query, which reaches records the memory no longer
		* holds; with recording off only the memory's latest records are left. The
		* event filter narrows either source.
		*
		* A page is a page: a published snapshot answers the same rows a page at a
		* time. The client asks for a page by the row it starts at, so stepping back
		* and jumping to a page both cost one answer, and a page already read is kept
		* rather than asked for again.
		*/
		/** The events the filter narrows by. */
		const EVENTS = [
			{
				value: "all",
				label: "query.event.all"
			},
			{
				value: "anomalies",
				label: "query.event.anomalies"
			},
			{
				value: "unmapped",
				label: "query.event.unmapped"
			},
			{
				value: "exfil",
				label: "query.event.exfil"
			},
			{
				value: "failed",
				label: "query.event.failed"
			}
		];
		/** The page sizes the list offers, and the one it starts at (docs/adr/0039). */
		const SIZES = [
			10,
			20,
			50
		];
		/** Rows a page shows until the reader picks another size: the smallest offered, so the table fits one screen. */
		const SIZE = 10;
		/** The first day of the range, as the day files are named. */
		function firstDay(range) {
			const days = range === "today" ? 1 : range === "week" ? 7 : 30;
			const d = /* @__PURE__ */ new Date();
			d.setDate(d.getDate() - (days - 1));
			const p = (n) => String(n).padStart(2, "0");
			return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
		}
		/** The day after today, so the range ends where the files do. */
		function dayAfterToday() {
			const d = /* @__PURE__ */ new Date();
			d.setDate(d.getDate() + 1);
			const p = (n) => String(n).padStart(2, "0");
			return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
		}
		/** Whether a memory record matches the filter, by the same rules the query reads day files by. */
		function matches(r, event) {
			if (event === "all") return true;
			if (event === "anomalies") return r.unmapped > 0 || (r.exfil ?? 0) > 0 || r.failed === true;
			if (event === "unmapped") return r.unmapped > 0;
			if (event === "exfil") return (r.exfil ?? 0) > 0;
			return r.failed === true;
		}
		function RecordsSection(props) {
			const { ctx, t, range, recent, recordOn } = props;
			const [event, setEvent] = (0, react.useState)("all");
			const [state, setState] = (0, react.useState)(null);
			const [pages, setPages] = (0, react.useState)([]);
			const [page, setPage] = (0, react.useState)(0);
			const [size, setSize] = (0, react.useState)(SIZE);
			const [sizeOpen, setSizeOpen] = (0, react.useState)(false);
			const [jump, setJump] = (0, react.useState)("1");
			const [jumpError, setJumpError] = (0, react.useState)(null);
			/**
			* The size a new query asks for. It is held apart from the state above so a
			* change of size does not restart a scan that is already running (docs/adr/0039).
			*/
			const sizeRef = (0, react.useRef)(SIZE);
			const [open, setOpen] = (0, react.useState)(null);
			const live = useLive();
			const timer = (0, react.useRef)(void 0);
			/** The newest record a query that matched nothing has already asked again for. */
			const askedFor = (0, react.useRef)(void 0);
			const failed = (0, react.useCallback)((message) => {
				setState({
					status: "error",
					items: [],
					matched: 0,
					unmapped: 0,
					risk: 0,
					coverage: {
						storage: "disk",
						scan: "partial",
						reasons: [],
						detection: "unknown"
					},
					message
				});
				setPages([]);
				setSizeOpen(false);
			}, []);
			/** One page of a snapshot: ask for it, and keep it where the pager looks. */
			const load = (0, react.useCallback)((snapshotId, page, pageSize, signal) => {
				fetchRecords(ctx, pageQuery(snapshotId, page, pageSize), signal).then((r) => {
					if (signal.aborted) return;
					if (!r.ok) {
						failed(failureText(r.failure, t));
						return;
					}
					const v = r.value;
					setState(v);
					setPages((was) => {
						const next = [...was];
						next[page] = {
							items: v.items,
							...v.nextCursor ? { nextCursor: v.nextCursor } : {}
						};
						return next;
					});
					setPage(page);
				});
			}, [
				ctx,
				t,
				failed
			]);
			/**
			* The first page a scan publishes. When the reader changed the page size
			* while the scan was running, that page was cut at the older size: ask for
			* it again at the size in hand rather than show a page of another length.
			*/
			const adopt = (0, react.useCallback)((v, signal) => {
				setState(v);
				const snapshotId = v.snapshotId;
				if (snapshotId !== void 0 && firstPageStale(v.items.length, v.matched, sizeRef.current)) {
					load(snapshotId, 0, sizeRef.current, signal);
					return;
				}
				setPages(v.items.length > 0 ? [{
					items: v.items,
					...v.nextCursor ? { nextCursor: v.nextCursor } : {}
				}] : []);
				setPage(0);
			}, [load]);
			/** A build that is still going asks again on its own; a paused one waits for the reader. */
			const poll = (0, react.useCallback)((queryId, signal) => {
				timer.current = setTimeout(() => {
					fetchRecords(ctx, {
						mode: "poll",
						queryId
					}, signal).then((again) => {
						if (signal.aborted) return;
						if (!again.ok) return;
						adopt(again.value, signal);
						const v = again.value;
						if (v.status === "building" && v.retryMs !== void 0) poll(queryId, signal);
					});
				}, 200);
			}, [ctx, adopt]);
			const start = (0, react.useCallback)((signal) => {
				fetchRecords(ctx, {
					mode: "start",
					from: firstDay(range),
					to: dayAfterToday(),
					event,
					limit: sizeRef.current,
					...props.sessionId ? { session: props.sessionId } : {}
				}, signal).then((r) => {
					if (signal.aborted) return;
					if (!r.ok) {
						failed(failureText(r.failure, t));
						return;
					}
					adopt(r.value, signal);
					if (r.value.status === "building" && r.value.queryId !== void 0) poll(r.value.queryId, signal);
				});
			}, [
				ctx,
				t,
				range,
				event,
				props.sessionId,
				failed,
				adopt,
				poll
			]);
			(0, react.useEffect)(() => {
				live.abort();
				if (timer.current) clearTimeout(timer.current);
				askedFor.current = void 0;
				setOpen(null);
				setPage(0);
				setJump("1");
				setJumpError(null);
				setSizeOpen(false);
				setState(null);
				setPages([]);
				if (!recordOn) return;
				const signal = live.next();
				start(signal);
				return () => {
					live.abort();
					if (timer.current) clearTimeout(timer.current);
				};
			}, [
				recordOn,
				range,
				event,
				props.sessionId,
				props.reloadKey,
				start,
				live
			]);
			/**
			* A range that matched nothing is the one case where a new record can be
			* picked up without sending the reader elsewhere: the card refreshes its own
			* numbers every so often, and the table asks again instead of sitting on
			* 「正在读取记录…」 until someone happens to press refresh (docs/adr/0039).
			*/
			(0, react.useEffect)(() => {
				if (!recordOn || state === null || state.status !== "ready" || state.matched !== 0) return;
				const top = recent[0]?.key;
				if (top === void 0 || top === askedFor.current) return;
				askedFor.current = top;
				const signal = live.next();
				start(signal);
			}, [
				recordOn,
				state,
				recent,
				start,
				live
			]);
			/** A scan that ran out of its slice goes on; the page shows what it has once it answers. */
			const resume = (queryId) => {
				live.abort();
				if (timer.current) clearTimeout(timer.current);
				const signal = live.next();
				fetchRecords(ctx, {
					mode: "resume",
					queryId
				}, signal).then((r) => {
					if (signal.aborted) return;
					if (!r.ok) {
						failed(failureText(r.failure, t));
						return;
					}
					adopt(r.value, signal);
					if (r.value.status === "building" && r.value.queryId !== void 0) poll(r.value.queryId, signal);
				});
			};
			/**
			* The box follows the page in hand, so its stepper walks from where the
			* reader is rather than from the first page (docs/adr/0039).
			*/
			(0, react.useEffect)(() => {
				setJump(String(page + 1));
			}, [page]);
			/** Asks again from the start: the answer to a snapshot that expired, or a read that failed. */
			const restart = () => {
				live.abort();
				if (timer.current) clearTimeout(timer.current);
				const signal = live.next();
				start(signal);
			};
			const memory = recent.filter((r) => matches(r, event));
			const memoryPages = pageCount(memory.length, size);
			const diskRows = pages[page]?.items ?? [];
			const memoryRows = memory.slice(page * size, page * size + size);
			const rows = recordOn ? diskRows.length : memoryRows.length;
			const totalPages = recordOn ? state?.status === "ready" ? pageCount(state.matched, size) : void 0 : memoryPages;
			const hasNext = recordOn ? state?.snapshotId !== void 0 && (page + 1) * size < state.matched : page + 1 < memoryPages;
			const pageMissing = recordOn && state?.snapshotId !== void 0 && pageHasRows(page, size, state.matched) && pages[page] === void 0;
			/**
			* A size is a way of reading the same rows, not a new query: keep the first
			* row of the page in hand and take the page it falls on at the new size, so
			* the reader is not sent elsewhere by a change of size (docs/adr/0039).
			*/
			const changeSize = (next) => {
				if (next === size) return;
				const first = pageOfRow(page * size, next);
				sizeRef.current = next;
				setSize(next);
				setPages([]);
				setPage(first);
				setOpen(null);
				setJumpError(null);
				if (!recordOn) return;
				const snapshotId = state?.snapshotId;
				if (snapshotId === void 0) return;
				const signal = live.next();
				load(snapshotId, first, next, signal);
			};
			/** One page of the snapshot the list holds: a jump asks for it, it is not walked to. */
			const go = (to) => {
				if (to < 0) return;
				setOpen(null);
				setJumpError(null);
				if (!recordOn) {
					setPage(to);
					return;
				}
				live.abort();
				if (pages[to] !== void 0) {
					setPage(to);
					return;
				}
				const snapshotId = state?.snapshotId;
				if (snapshotId === void 0) return;
				const signal = live.next();
				load(snapshotId, to, size, signal);
			};
			/** The page the reader typed, if it is one this list has; otherwise say why not. */
			const jumpTo = () => {
				const target = jumpTarget(jump, totalPages);
				if (target === "empty") {
					setJumpError(t("page.jumpEmpty"));
					return;
				}
				if (target === "out-of-range") {
					setJumpError(t("page.jumpInvalid", { pages: totalPages ?? 1 }));
					return;
				}
				setJumpError(null);
				go(target.page);
			};
			const toggle = (id) => setOpen((was) => was === id ? null : id);
			const sizeItems = SIZES.map((n) => ({
				id: String(n),
				label: t("page.sizeRows", { n })
			}));
			const coverage = state?.coverage;
			const status = () => {
				if (!recordOn) return t("recent.count", { n: memory.length });
				if (state === null) return t("query.loading");
				if (state.status === "error") return t("query.failed", { message: state.message ?? "" });
				if (state.status === "building") return t("query.building", { n: state.matched });
				if (state.status === "paused") return t("query.paused", { reason: t(`query.reason.${state.reason}`) });
				const parts = [t("query.matched", { n: state.matched })];
				if (state.unmapped > 0) parts.push(t("query.unmapped", { n: state.unmapped }));
				if (state.risk > 0) parts.push(t("query.risk", { n: state.risk }));
				if (coverage?.scan === "partial") parts.push(t("query.partial"));
				return parts.join(" · ");
			};
			const emptyNode = props.empty ?? (0, react.createElement)("div", { className: "pgw-empty pgw-empty--block" }, t("query.empty"));
			const stopped = recordOn && state?.status === "paused" ? state : void 0;
			const nothing = pageMissing ? (0, react.createElement)("div", { className: "pgw-empty pgw-empty--block" }, t("query.loading")) : stopped !== void 0 ? (0, react.createElement)("div", { className: "pgw-empty pgw-empty--block" }, t(stopped.canResume ? "query.pausedHint" : "query.tooMany")) : recordOn && state !== null && state.status === "error" ? null : !recordOn || state !== null && state.status !== "building" ? emptyNode : null;
			return (0, react.createElement)("div", { className: "pgw-recs-block" }, (0, react.createElement)("div", { className: "pgw-recs__head" }, (0, react.createElement)("span", { className: "pgw-section__title" }, t("query.title")), (0, react.createElement)("div", { className: "pgw-recs__controls" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.SegmentedControl, {
				id: `pgw-records-event-${props.sessionId ?? "all"}`,
				label: t("query.event"),
				value: event,
				options: EVENTS.map((e) => ({
					value: e.value,
					label: t(e.label)
				})),
				onChange: setEvent
			}))), (0, react.createElement)("div", {
				className: "pgw-meta",
				role: "status"
			}, status()), state?.status === "error" ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				onClick: restart
			}, t("page.retry")) : null, stopped?.canResume && stopped.queryId !== void 0 ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				onClick: () => resume(stopped.queryId)
			}, t("query.resume")) : null, coverage?.detection === "off" ? (0, react.createElement)("div", { className: "pgw-meta" }, t("query.detectionOff")) : null, rows === 0 ? nothing : (0, react.createElement)("div", { className: "pgw-recs" }, (0, react.createElement)(RecordHead, { t }), (0, react.createElement)("ul", {
				className: "pgw-recs__list",
				"aria-label": t("query.title")
			}, recordOn ? diskRows.map((s) => (0, react.createElement)(SummaryRow, {
				key: s.ref,
				ctx,
				t,
				s,
				open: open === s.ref,
				toggle: () => toggle(s.ref),
				viewable: props.viewable
			})) : memoryRows.map((r) => (0, react.createElement)(RecordRow, {
				key: r.key,
				ctx,
				t,
				r,
				open: open === String(r.key),
				toggle: () => toggle(String(r.key)),
				viewable: props.viewable.has(r.key)
			})))), rows > 0 ? (0, react.createElement)("div", { className: "pgw-pager" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Menu, {
				open: sizeOpen,
				onClose: () => setSizeOpen(false),
				items: sizeItems,
				selectedId: String(size),
				onSelect: (id) => {
					setSizeOpen(false);
					changeSize(Number(id));
				},
				align: "end",
				portal: true,
				anchor: (0, react.createElement)("button", {
					type: "button",
					className: "pgw-pager__size",
					"aria-haspopup": "menu",
					"aria-expanded": sizeOpen,
					"aria-label": t("page.sizeAria"),
					title: t("page.sizeAria"),
					onClick: () => setSizeOpen((was) => !was)
				}, t("page.sizeRows", { n: size }), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronDownOutlineRegular, {
					size: 10,
					className: "pgw-pager__chevron"
				}))
			}), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				disabled: page === 0,
				onClick: () => go(0)
			}, t("page.first")), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				disabled: page === 0,
				"aria-label": t("page.prev"),
				title: t("page.prev"),
				onClick: () => go(page - 1)
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronLeftOutlineRegular, { size: 14 })), (0, react.createElement)("span", { className: "pgw-meta pgw-pager__at" }, totalPages !== void 0 ? t("page.at", {
				page: page + 1,
				pages: totalPages
			}) : t("page.no", { page: page + 1 })), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				disabled: !hasNext,
				"aria-label": t("page.next"),
				title: t("page.next"),
				onClick: () => go(page + 1)
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconChevronRightOutlineRegular, { size: 14 })), (0, react.createElement)("span", { className: "pgw-pager__jump" }, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Input, {
				value: jump,
				type: "number",
				inputMode: "numeric",
				autoComplete: "off",
				min: 1,
				step: 1,
				className: "pgw-pager__jump-input",
				"aria-label": t("page.jumpAria"),
				title: totalPages === void 0 ? t("page.jumpDisabled") : t("page.jumpAria"),
				placeholder: String(page + 1),
				disabled: totalPages === void 0,
				onChange: (e) => {
					setJump(e.target.value.replace(/\D/g, "").slice(0, 6));
					setJumpError(null);
				},
				onKeyDown: (e) => {
					if (e.key !== "Enter") return;
					e.preventDefault();
					jumpTo();
				}
			}), (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				disabled: totalPages === void 0,
				onClick: jumpTo
			}, t("page.jump"))), jumpError !== null ? (0, react.createElement)("span", {
				className: "pgw-pager__error",
				role: "status"
			}, jumpError) : null) : null);
		}
		// src/gateway/client/OutboundSection.ts
		/**
		* The outbound list on the statistics card (docs/adr/0043): what this process
		* opened through the global dispatcher, per destination. It is a record, not a
		* gate: nothing here can block a request, and the list belongs to this process,
		* so a restart starts it over.
		*/
		/** What a verdict means, on hover where the word alone could be read as "held secrets" (path, not hits). */
		function verdictHint(t, verdict) {
			return verdict === "masked" || verdict === "stream" ? t("outbound.verdictHint") : void 0;
		}
		/** The verdicts in a fixed order, so a row does not move when one count changes. */
		const VERDICTS = [
			"masked",
			"stream",
			"egress",
			"passed",
			"refused"
		];
		const VERDICT_KEYS = {
			masked: "outbound.verdict.masked",
			stream: "outbound.verdict.stream",
			egress: "outbound.verdict.egress",
			passed: "outbound.verdict.passed",
			refused: "outbound.verdict.refused"
		};
		/** What the card names: the host keeps more, but this list stays one screen. */
		const PATHS_SHOWN = 3;
		const RECENT_SHOWN = 10;
		/**
		* The identity of one row of the latest requests. Two requests to the same
		* path in the same millisecond are the same four fields, so the second one
		* takes a suffix: unique keys, and a row that only moved down keeps the key it
		* had.
		*/
		function rowKey(row, seen) {
			const base = `${row.at}:${row.host}:${row.method}:${row.path}`;
			const nth = seen.get(base) ?? 0;
			seen.set(base, nth + 1);
			return nth === 0 ? base : `${base}#${nth}`;
		}
		/** A time as the list shows it: HH:MM today, MM-DD HH:MM before, in this page's own zone. */
		function clockOf(iso, now = /* @__PURE__ */ new Date()) {
			const d = new Date(iso);
			if (Number.isNaN(d.getTime())) return "";
			const p = (n) => String(n).padStart(2, "0");
			return d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate() ? `${p(d.getHours())}:${p(d.getMinutes())}` : `${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
		}
		/** The methods of a destination, most used first, at most three, the rest counted. */
		function methodsOf(row) {
			const all = Object.entries(row.methods).filter(([, n]) => n > 0).sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
			const shown = all.slice(0, 3);
			return {
				shown,
				rest: all.length - shown.length
			};
		}
		/** The heads of the destination table, the same grid as each row; for the eye only. */
		function OutboundHead(props) {
			const { t } = props;
			return (0, react.createElement)("div", {
				className: "pgw-outbound__row pgw-outbound__row--head",
				"aria-hidden": true
			}, (0, react.createElement)("span", null, t("outbound.col.host")), (0, react.createElement)("span", { className: "pgw-outbound__methods" }, t("outbound.col.method")), (0, react.createElement)("span", { className: "pgw-outbound__num" }, t("outbound.col.requests")), (0, react.createElement)("span", {
				className: "pgw-outbound__num pgw-outbound__bytes",
				title: t("outbound.bytesHint")
			}, t("outbound.col.bytes")), (0, react.createElement)("span", { title: t("outbound.verdictHint") }, t("outbound.col.verdict")), (0, react.createElement)("span", { className: "pgw-outbound__num" }, t("outbound.col.last")));
		}
		/** The heads of the latest-request table. */
		function RecentHead(props) {
			const { t } = props;
			return (0, react.createElement)("div", {
				className: "pgw-outbound__row pgw-outbound__row--recent pgw-outbound__row--head",
				"aria-hidden": true
			}, (0, react.createElement)("span", null, t("outbound.col.time")), (0, react.createElement)("span", { className: "pgw-outbound__method" }, t("outbound.col.method")), (0, react.createElement)("span", null, t("outbound.col.target")), (0, react.createElement)("span", null, t("outbound.col.path")), (0, react.createElement)("span", { title: t("outbound.verdictHint") }, t("outbound.col.verdict")));
		}
		/** One destination: the totals, the ways it was handled and its hottest paths. */
		function OutboundHostItem(props) {
			const { t, row } = props;
			const { shown, rest } = methodsOf(row);
			const methods = shown.map(([method, n]) => `${method} ${n.toLocaleString()}`);
			if (rest > 0) methods.push(t("outbound.methodsMore", { n: rest }));
			if (row.methodsOther > 0) methods.push(t("outbound.methodsOther", { n: row.methodsOther.toLocaleString() }));
			const verdicts = VERDICTS.map((verdict) => ({
				verdict,
				n: row.verdicts[verdict]
			})).filter(({ n }) => n > 0);
			return (0, react.createElement)("li", { className: "pgw-outbound__item" }, (0, react.createElement)("div", { className: "pgw-outbound__row" }, (0, react.createElement)("span", {
				className: "pgw-outbound__host pgw-mono",
				title: row.host
			}, row.host), (0, react.createElement)("span", {
				className: "pgw-outbound__methods",
				title: methods.join(" · ")
			}, methods.join(" · ")), (0, react.createElement)("span", {
				className: "pgw-outbound__num",
				title: t("outbound.col.requests")
			}, row.n.toLocaleString()), (0, react.createElement)("span", {
				className: "pgw-outbound__num pgw-outbound__bytes",
				title: t("outbound.bytesHint")
			}, bytesText(row.bytes)), (0, react.createElement)("span", { className: "pgw-outbound__verdicts" }, verdicts.map(({ verdict, n }) => (0, react.createElement)("span", {
				key: verdict,
				className: `pgw-outbound__verdict pgw-outbound__verdict--${verdict}`,
				title: verdictHint(t, verdict)
			}, `${t(VERDICT_KEYS[verdict])} ${n.toLocaleString()}`))), (0, react.createElement)("span", {
				className: "pgw-outbound__num pgw-outbound__time",
				title: row.lastAt
			}, clockOf(row.lastAt))), row.paths.length === 0 ? null : (0, react.createElement)("div", { className: "pgw-outbound__paths" }, (0, react.createElement)("span", { className: "pgw-outbound__paths-label" }, t("outbound.paths")), row.paths.slice(0, PATHS_SHOWN).map((p) => (0, react.createElement)("span", {
				key: `${p.method} ${p.path}`,
				className: "pgw-outbound__path pgw-mono",
				title: `${p.method} ${p.path}`
			}, `${p.method} ${p.path} ${p.n.toLocaleString()}`)), row.paths.length > PATHS_SHOWN ? (0, react.createElement)("span", { className: "pgw-outbound__paths-more" }, t("outbound.pathsMore", { n: row.paths.length - PATHS_SHOWN })) : null));
		}
		/** One request from the recent list. */
		function OutboundRecentItem(props) {
			const { t, row } = props;
			return (0, react.createElement)("li", { className: "pgw-outbound__item" }, (0, react.createElement)("div", { className: "pgw-outbound__row pgw-outbound__row--recent" }, (0, react.createElement)("span", {
				className: "pgw-outbound__time",
				title: row.at
			}, clockOf(row.at)), (0, react.createElement)("span", { className: "pgw-outbound__method pgw-mono" }, row.method), (0, react.createElement)("span", {
				className: "pgw-outbound__host pgw-mono",
				title: row.host
			}, row.host), (0, react.createElement)("span", {
				className: "pgw-outbound__path pgw-mono",
				title: row.path
			}, row.path), (0, react.createElement)("span", { className: "pgw-outbound__verdicts" }, (0, react.createElement)("span", {
				className: `pgw-outbound__verdict pgw-outbound__verdict--${row.verdict}`,
				title: verdictHint(t, row.verdict)
			}, t(VERDICT_KEYS[row.verdict])))));
		}
		/**
		* The outbound list: what left this process, where it went and how it was
		* handled. On a session's tab the same list holds that session's own share, so
		* the heading and the note name which of the two is being read.
		*/
		function OutboundSection(props) {
			const { t, snapshot, scoped = false, heading = true } = props;
			const recent = snapshot.recent.slice(0, RECENT_SHOWN);
			const seen = /* @__PURE__ */ new Map();
			return (0, react.createElement)("div", { className: "pgw-outbound" }, (0, react.createElement)("div", { className: "pgw-outbound__head" }, heading ? (0, react.createElement)("span", { className: "pgw-section__title" }, t(scoped ? "outbound.titleSession" : "outbound.title")) : null, (0, react.createElement)("span", { className: "pgw-meta" }, t(scoped ? "outbound.noteSession" : "outbound.note")), (0, react.createElement)("span", { className: "pgw-meta pgw-outbound__summary" }, t(snapshot.dropped.capped ? "outbound.summaryAtLeast" : "outbound.summary", {
				hosts: (snapshot.hosts.length + snapshot.dropped.hosts).toLocaleString(),
				requests: snapshot.requests.toLocaleString(),
				since: clockOf(snapshot.since)
			}))), snapshot.hosts.length === 0 ? (0, react.createElement)("div", { className: "pgw-empty pgw-empty--block" }, t(scoped ? "outbound.emptySession" : "outbound.empty")) : (0, react.createElement)("div", { className: "pgw-outbound__table" }, (0, react.createElement)(OutboundHead, { t }), (0, react.createElement)("ul", {
				className: "pgw-outbound__list",
				"aria-label": t(scoped ? "outbound.titleSession" : "outbound.title")
			}, snapshot.hosts.map((row) => (0, react.createElement)(OutboundHostItem, {
				key: row.host,
				t,
				row
			})))), snapshot.dropped.hosts > 0 ? (0, react.createElement)("div", { className: "pgw-meta" }, t(snapshot.dropped.capped ? "outbound.droppedHostsAtLeast" : "outbound.droppedHosts", {
				n: snapshot.dropped.hosts.toLocaleString(),
				requests: snapshot.dropped.requests.toLocaleString(),
				bytes: bytesText(snapshot.dropped.bytes)
			})) : null, (0, react.createElement)("div", { className: "pgw-outbound__recent" }, (0, react.createElement)("div", { className: "pgw-section__title" }, t("outbound.recent")), recent.length === 0 ? (0, react.createElement)("div", { className: "pgw-empty" }, t("outbound.recentEmpty")) : (0, react.createElement)("div", { className: "pgw-outbound__table" }, (0, react.createElement)(RecentHead, { t }), (0, react.createElement)("ul", {
				className: "pgw-outbound__list",
				"aria-label": t("outbound.recent")
			}, recent.map((row) => (0, react.createElement)(OutboundRecentItem, {
				key: rowKey(row, seen),
				t,
				row
			}))))));
		}
		// src/gateway/client/PrincipleDiagram.ts
		/**
		* The empty state's diagram: what the gateway does to a request and its reply
		* (docs/adr/0001, docs/adr/0003). Drawn as inline SVG so it follows the theme's
		* colours through `--dsw-*`, needs no image asset, and scales with the panel.
		* The accent is the plugin's brand violet; the vendor box is green because the
		* model only ever sees placeholders, and the placeholder tags are amber because
		* a reply is not restored by default.
		*/
		/** One line of text in the drawing, centred on `x`. */
		function label(x, y, cls, text) {
			return (0, react.createElement)("text", {
				x,
				y,
				textAnchor: "middle",
				className: cls
			}, text);
		}
		/** A small arrow marker in one of the two strokes; the id must be unique per page. */
		function arrowHead(id, cls) {
			return (0, react.createElement)("marker", {
				id,
				viewBox: "0 0 10 10",
				refX: 9,
				refY: 5,
				markerWidth: 6,
				markerHeight: 6,
				orient: "auto-start-reverse"
			}, (0, react.createElement)("path", {
				d: "M 0 0 L 10 5 L 0 10 z",
				className: cls
			}));
		}
		function PrincipleDiagram(props) {
			const { t } = props;
			const id = (0, react.useId)().replace(/[^a-zA-Z0-9_-]/g, "");
			const out = `pgw-diagram-out-${id}`;
			const back = `pgw-diagram-back-${id}`;
			return (0, react.createElement)("div", { className: "pgw-diagram" }, (0, react.createElement)("svg", {
				className: "pgw-diagram__svg",
				viewBox: "0 0 640 200",
				role: "img",
				"aria-label": t("panel.diagramNote")
			}, (0, react.createElement)("defs", null, arrowHead(out, "pgw-diagram__head-out"), arrowHead(back, "pgw-diagram__head-in")), (0, react.createElement)("rect", {
				x: 8,
				y: 68,
				width: 140,
				height: 64,
				rx: 10,
				className: "pgw-diagram__box"
			}), (0, react.createElement)("rect", {
				x: 228,
				y: 52,
				width: 184,
				height: 96,
				rx: 10,
				className: "pgw-diagram__gateway"
			}), (0, react.createElement)("rect", {
				x: 492,
				y: 68,
				width: 140,
				height: 64,
				rx: 10,
				className: "pgw-diagram__vendor"
			}), label(78, 104, "pgw-diagram__title", t("panel.diagramAgent")), label(320, 94, "pgw-diagram__title", t("panel.diagramGateway")), label(320, 112, "pgw-diagram__sub", t("panel.diagramGatewaySub")), label(562, 104, "pgw-diagram__title", t("panel.diagramVendor")), (0, react.createElement)("path", {
				d: "M 148 84 L 228 84",
				className: "pgw-diagram__out",
				markerEnd: `url(#${out})`
			}), (0, react.createElement)("path", {
				d: "M 412 84 L 492 84",
				className: "pgw-diagram__out",
				markerEnd: `url(#${out})`
			}), (0, react.createElement)("path", {
				d: "M 492 116 L 412 116",
				className: "pgw-diagram__in",
				markerEnd: `url(#${back})`
			}), (0, react.createElement)("path", {
				d: "M 228 116 L 148 116",
				className: "pgw-diagram__in",
				markerEnd: `url(#${back})`
			}), label(188, 75, "pgw-diagram__label", t("panel.diagramRequest")), label(452, 75, "pgw-diagram__chip", t("panel.diagramPlaceholder")), label(452, 129, "pgw-diagram__chip", t("panel.diagramPlaceholder")), label(188, 129, "pgw-diagram__label", t("panel.diagramReply"))), (0, react.createElement)("p", { className: "pgw-diagram__note" }, t("panel.diagramNote")), (0, react.createElement)("p", { className: "pgw-diagram__hint" }, t("panel.empty")));
		}
		// src/gateway/client/StatsCard.ts
		/**
		* The statistics card under the bundle's detail page (design §7.4) and, scoped
		* to one session, the Privacy view tab (docs/adr/0017). Drawn with the Web
		* shell's own controls; the pieces are in StatsParts.ts.
		*/
		const REFRESH_MS = 15e3;
		/** Records asked for: the fallback list the memory answers with when nothing is kept on disk. */
		const LIMIT = 50;
		const RANGES = [
			"today",
			"week",
			"month"
		];
		function useOverview(ctx, session) {
			const [state, setState] = (0, react.useState)({ status: "loading" });
			const [busy, setBusy] = (0, react.useState)(false);
			const live = useLive();
			const load = (0, react.useCallback)(() => {
				const signal = live.next();
				setBusy(true);
				fetchOverview(ctx, LIMIT, signal, session).then((r) => {
					if (signal.aborted) return;
					setBusy(false);
					setState((prev) => afterRefresh(prev, r));
				});
			}, [
				ctx,
				session,
				live
			]);
			(0, react.useEffect)(() => {
				load();
				const timer = setInterval(() => {
					if (typeof document === "undefined" || document.visibilityState === "visible") load();
				}, REFRESH_MS);
				return () => {
					clearInterval(timer);
					live.abort();
				};
			}, [load, live]);
			return [
				state,
				load,
				busy
			];
		}
		/**
		* The card, drawn afresh for each session: what it read, its page, the open
		* record and its notice belong to the session they were for, so a tab that
		* moves to another session never shows (or switches) with the last one's state.
		*/
		function StatsCard(props) {
			return (0, react.createElement)(Card, {
				key: props.sessionId ?? "",
				...props
			});
		}
		function Card(props) {
			const { t } = props;
			const [state, reload, busy] = useOverview(props.ctx, props.sessionId);
			const [range, setRange] = (0, react.useState)("today");
			const [logTab, setLogTab] = (0, react.useState)("records");
			const [reloadKey, setReloadKey] = (0, react.useState)(0);
			const refresh = (0, react.useCallback)(() => {
				reload();
				setReloadKey((n) => n + 1);
			}, [reload]);
			const [notice, setNotice] = (0, react.useState)(null);
			const cardClass = `pgw-card${props.panel ? " pgw-card--panel" : ""}`;
			const ready = state.status === "ready" ? state.data : void 0;
			const layer = ready?.intercept === "stream" ? "stream" : "dispatcher";
			const resettable = !props.panel && ready !== void 0;
			const head = (0, react.createElement)("div", { className: "pgw-head" }, (0, react.createElement)("div", { className: "pgw-head__main" }, props.panel ? null : (0, react.createElement)("h3", { className: "pgw-title" }, t("card.title")), props.sessionId && ready && typeof ready.sessionMasking === "boolean" ? (0, react.createElement)(SessionSwitch, {
				ctx: props.ctx,
				t,
				session: props.sessionId,
				on: ready.sessionMasking,
				...ready.version !== void 0 ? { version: ready.version } : {},
				onDone: (message) => {
					setNotice(message === null ? null : {
						text: message,
						ok: false
					});
					reload();
				}
			}) : null, ready && (!props.sessionId || !ready.active) ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, { tone: ready.active ? "success" : "warning" }, t(ready.active ? "card.on" : "card.off")) : null, props.sessionId && ready && ready.sessionMasking === void 0 ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, { tone: "outline" }, t("panel.session")) : null, ready ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Tag, {
				tone: layer === "stream" ? "warning" : "outline",
				title: t(layer === "stream" ? "card.layerStreamHint" : "card.layerDispatcherHint")
			}, t("card.layer", { layer: t(layer === "stream" ? "layer.stream" : "layer.dispatcher") })) : null, ready && !props.panel ? (0, react.createElement)("span", {
				className: "pgw-meta",
				title: t("card.valuesHint")
			}, t("card.values", { n: ready.values })) : null, ready && !ready.record ? (0, react.createElement)("span", { className: "pgw-meta" }, t("card.memoryOnly")) : null), (0, react.createElement)("div", { className: "pgw-head__actions" }, ready ? (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.SegmentedControl, {
				id: `pgw-range-${props.sessionId ?? "all"}`,
				label: t("card.range"),
				value: range,
				options: RANGES.map((r) => ({
					value: r,
					label: t(`range.${r}`)
				})),
				onChange: setRange
			}) : null, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
				variant: "ghost",
				size: "sm",
				disabled: busy,
				title: t("card.refresh"),
				"aria-label": t("card.refresh"),
				onClick: refresh
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconRefreshOutlineRegular, { size: 14 })), resettable ? (0, react.createElement)(ResetButton, {
				ctx: props.ctx,
				t,
				onDone: (text, ok) => {
					setNotice({
						text,
						ok
					});
					refresh();
				}
			}) : null));
			const flash = notice ? (0, react.createElement)("div", {
				className: `pgw-flash${notice.ok ? "" : " pgw-flash--error"}`,
				role: "status"
			}, notice.text) : null;
			const stale = state.status === "ready" && state.stale ? (0, react.createElement)("div", {
				className: "pgw-notice pgw-notice--error",
				role: "status"
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
				size: 14,
				className: "pgw-notice__icon"
			}), (0, react.createElement)("span", null, t("card.stale", { reason: failureText(state.stale, t) }))) : null;
			const sessionOff = props.sessionId && ready?.sessionMasking === false ? (0, react.createElement)("div", {
				className: "pgw-notice",
				role: "status"
			}, (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.IconWarningOutlineRegular, {
				size: 14,
				className: "pgw-notice__icon"
			}), (0, react.createElement)("span", null, t("session.offNotice"))) : null;
			if (!ready) {
				const words = state.status === "error" ? `${t("card.unavailable")} ${t("card.reason", { reason: failureText(state.failure, t) })}` : t("card.loading");
				return (0, react.createElement)("section", { className: cardClass }, head, (0, react.createElement)("div", { className: "pgw-empty pgw-empty--block" }, words));
			}
			const o = ready;
			const totals = o.stats[range];
			const viewable = new Set(o.vendorView ? o.views ?? [] : []);
			const scope = props.sessionId ?? "all";
			const tabId = (tab) => `pgw-log-tab-${tab}-${scope}`;
			const panelId = (tab) => `pgw-log-panel-${tab}-${scope}`;
			const tabbed = o.outbound !== void 0;
			const panel = (tab, node) => (0, react.createElement)("div", {
				id: panelId(tab),
				...tabbed ? {
					role: "tabpanel",
					"aria-labelledby": tabId(tab)
				} : {},
				hidden: tabbed && logTab !== tab,
				className: "pgw-log__panel"
			}, node);
			const recordsPanel = panel("records", (0, react.createElement)(RecordsSection, {
				ctx: props.ctx,
				t,
				range,
				recent: o.recent,
				recordOn: o.record !== false,
				reloadKey,
				viewable,
				empty: props.sessionId ? (0, react.createElement)("div", { className: "pgw-empty pgw-empty--block pgw-empty--diagram" }, (0, react.createElement)(PrincipleDiagram, { t })) : void 0,
				...props.sessionId !== void 0 ? { sessionId: props.sessionId } : {}
			}));
			const outboundPanel = o.outbound === void 0 ? null : panel("outbound", (0, react.createElement)(OutboundSection, {
				t,
				snapshot: o.outbound,
				scoped: props.sessionId !== void 0,
				heading: false
			}));
			return (0, react.createElement)("section", { className: cardClass }, head, stale, flash, sessionOff, (0, react.createElement)(Notices, {
				t,
				items: warnings(o, totals)
			}), (0, react.createElement)(Kpis, {
				totals,
				t,
				...typeof o.restoreLog === "boolean" ? { restoreLog: o.restoreLog } : {}
			}), o.outbound !== void 0 ? (0, react.createElement)(OutboundKpis, {
				t,
				snapshot: o.outbound
			}) : null, (0, react.createElement)("div", { className: "pgw-dists" }, (0, react.createElement)(Dist, {
				t,
				title: t("dist.kind"),
				data: totals.kinds,
				others: t("dist.others.kind"),
				empty: t("dist.empty"),
				field: "kind"
			}), (0, react.createElement)(Dist, {
				t,
				title: t("dist.finder"),
				data: totals.finders,
				others: t("dist.others.finder"),
				empty: t("dist.empty"),
				field: "finder"
			}), (0, react.createElement)(Dist, {
				t,
				title: t("dist.host"),
				data: totals.hosts,
				others: t("dist.others.host"),
				empty: t("dist.empty")
			})), o.outbound === void 0 ? null : (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.SegmentedTabs, {
				items: [{
					value: "records",
					label: t("tab.records"),
					id: tabId("records"),
					panelId: panelId("records")
				}, {
					value: "outbound",
					label: t("tab.outbound"),
					id: tabId("outbound"),
					panelId: panelId("outbound")
				}],
				value: logTab,
				onChange: setLogTab,
				label: t("tab.label"),
				size: "sm",
				className: "pgw-log__tabs"
			}), recordsPanel, o.outbound !== void 0 ? outboundPanel : null);
		}
		// src/gateway/client/sidebar.ts
		/**
		* The Privacy tab of the conversation's view strip — the 「隐私保护」 tab beside
		* Chat, Trajectory, Git and the rest (docs/adr/0017). It is the same card as
		* the plugin's detail page, narrowed to the session the tab belongs to, and it
		* exists only while the config's showPanel is on.
		*
		* A view registers through `conversation.view`, the same seat the Git panel
		* takes; the strip renders one view at a time and passes the session it is
		* showing.
		*/
		/** The last registration failure, for the configuration page to show and follow. */
		const panelFailure = createStore(void 0);
		/** A registration failure in the reader's language. */
		function panelFailureText(f, t) {
			return f.code === "noDisposer" ? t("err.noDisposer") : t("err.thrown", { message: f.message });
		}
		// src/gateway/client/writeQueue.ts
		var WriteQueue = class {
			waiting = [];
			current;
			failed = false;
			send;
			onState;
			constructor(send, onState = () => {}) {
				this.send = send;
				this.onState = onState;
			}
			get state() {
				return {
					busy: this.current !== void 0 || this.waiting.length > 0,
					failed: this.failed
				};
			}
			/** The value `path` will have once the queued writes land, or `fallback` when none is queued for it. */
			latest(path, fallback) {
				for (let i = this.waiting.length - 1; i >= 0; i--) if (this.waiting[i]?.path === path) return this.waiting[i]?.value;
				return this.current?.path === path ? this.current.value : fallback;
			}
			/** Queues `value` for `path`; resolves with whether it landed (false when it failed or was dropped behind a failure). */
			write(path, value) {
				return new Promise((resolve) => {
					const same = this.waiting.find((e) => e.path === path);
					if (same) {
						same.value = value;
						same.done.push(resolve);
					} else this.waiting.push({
						path,
						value,
						done: [resolve]
					});
					this.failed = false;
					this.notify();
					if (!this.current) this.drain();
				});
			}
			async drain() {
				let followOn = false;
				while (this.waiting.length > 0) {
					const entry = this.waiting.shift();
					this.current = entry;
					let ok;
					try {
						ok = await this.send(entry.path, entry.value, followOn);
					} catch {
						ok = false;
					}
					this.current = void 0;
					followOn = true;
					for (const d of entry.done) d(ok);
					if (!ok) {
						this.failed = true;
						for (const rest of this.waiting.splice(0)) for (const d of rest.done) d(false);
					}
					this.notify();
				}
			}
			notify() {
				this.onState(this.state);
			}
		};
		// src/gateway/client/useGatewayConfig.ts
		/**
		* The state behind the gateway's configuration controls: the entry's form
		* (from the settings mirror, or handed over by the row page), the ordered
		* writes, the confirmation a risky change asks for, and the provider list the
		* picker needs. One hook, so the plugins page's own section and the merged
		* DSHG settings page draw the same controls with the same rules.
		*/
		/** The entry's form found in the settings mirror, for the copy of this page that gets no `form` prop. */
		function useMirrorForm() {
			const [, bump] = (0, react.useState)(0);
			const forms = (0, react.useSyncExternalStore)(configForms.subscribe, configForms.get);
			const mirror = (0, react.useMemo)(() => {
				try {
					return forms?.describe();
				} catch {
					return;
				}
			}, [forms]);
			(0, react.useEffect)(() => {
				if (!mirror) return;
				Promise.resolve(mirror.ensure()).catch(() => {});
				return mirror.subscribe(() => bump((n) => n + 1));
			}, [mirror]);
			const view = mirror?.getSnapshot().view;
			const ns = (0, react.useMemo)(() => view ? findNamespace(view.namespaces) : void 0, [view]);
			const form = (0, react.useMemo)(() => {
				try {
					return forms && ns !== void 0 ? forms.get(ns) : void 0;
				} catch {
					return;
				}
			}, [forms, ns]);
			(0, react.useEffect)(() => form ? form.subscribe(() => bump((n) => n + 1)) : void 0, [form]);
			const snap = form?.getSnapshot();
			return (0, react.useMemo)(() => {
				if (!form || !snap) return void 0;
				const mutate = form.mutate;
				const write = mutate ? (ops, revision) => mutate.call(form, ops, revision) : async (ops) => {
					for (const op of ops) if (!await form.set(op.path.join("."), op.value)) return false;
					return true;
				};
				return {
					state: {
						status: snap.status,
						value: snap.value,
						revision: snap.revision,
						writable: snap.writable !== false
					},
					mutate: write
				};
			}, [form, snap]);
		}
		/** Locale keys built from a field's name (they all exist: test/fields.test.ts checks them). */
		const key$1 = (s) => s;
		function useGatewayConfig(ctx, t, handed) {
			const mirrored = useMirrorForm();
			const form = handed ?? mirrored;
			const formRef = (0, react.useRef)(form);
			formRef.current = form;
			const [queueState, setQueueState] = (0, react.useState)({
				busy: false,
				failed: false
			});
			const [queue] = (0, react.useState)(() => new WriteQueue((path, value, followOn) => {
				const f = formRef.current;
				if (!f) return Promise.resolve(false);
				return f.mutate([{
					op: "set",
					path: [path],
					value
				}], followOn ? void 0 : f.state.revision);
			}, setQueueState));
			const [asking, setAsking] = (0, react.useState)(null);
			const [ack, setAck] = (0, react.useState)(false);
			const failure = (0, react.useSyncExternalStore)(panelFailure.subscribe, panelFailure.get);
			const ids = (0, react.useId)();
			const [providers, setProviders] = (0, react.useState)(null);
			const [unavailable, setUnavailable] = (0, react.useState)(false);
			const [tries, setTries] = (0, react.useState)(0);
			const live = useLive();
			(0, react.useEffect)(() => {
				const signal = live.next();
				fetchProviders(ctx, signal).then((r) => {
					if (signal.aborted) return;
					setUnavailable(!r.ok);
					setProviders(r.ok ? r.value : []);
				});
			}, [
				ctx,
				tries,
				live
			]);
			const state = form?.state;
			const ready = state?.status === "ready";
			const writable = state?.writable !== false;
			const saved = state?.value ?? {};
			const value = (k) => queue.latest(k, saved[k]);
			const disabled = !ready || !writable;
			const layer = value("intercept") === "stream" ? "stream" : "dispatcher";
			/** A switch the stream half cannot honour: it stays where it is, and says so. */
			const inert = (f) => layer === "stream" && (f.key === "maskKeys" || f.key === "vendorView");
			const providerName = (id) => providers?.find((p) => p.id.toLowerCase() === id.toLowerCase())?.name ?? id;
			/** Writes `next` to `f`, asking first when the change is a risky one; resolves with whether it was written. */
			const write = (f, next) => {
				if (disabled) return Promise.resolve(false);
				const change = riskOf(f, value(f.key), next);
				if (!change) return queue.write(f.key, next);
				return new Promise((resolve) => {
					setAck(false);
					setAsking((was) => {
						was?.resolve(false);
						return {
							f,
							next,
							change,
							resolve
						};
					});
				});
			};
			const closeAsking = (ok) => {
				const a = asking;
				setAsking(null);
				setAck(false);
				if (!a) return;
				if (ok) queue.write(a.f.key, a.next).then(a.resolve);
				else a.resolve(false);
			};
			const control = (f) => {
				const title = t(key$1(`cfg.f.${f.key}`));
				switch (f.kind) {
					case "switch": return (0, react.createElement)(SwitchControl, {
						label: title,
						checked: switchValue(value(f.key), f.default),
						disabled: disabled || inert(f),
						onChange: (next) => void write(f, next)
					});
					case "choice": {
						const now = choiceValue(value(f.key), f.choices, f.default);
						return (0, react.createElement)(Select, {
							label: t(key$1(`cfg.f.${f.key}.${now}`)),
							labelledBy: `${ids}${f.key}`,
							items: f.choices.map((c) => ({
								id: c,
								label: t(key$1(`cfg.f.${f.key}.${c}`))
							})),
							selectedId: now,
							disabled,
							onSelect: (id) => {
								if (id !== now) write(f, id);
							}
						});
					}
					case "list": return (0, react.createElement)(ListEditor, {
						t,
						label: title,
						list: listValue(value(f.key), f.default),
						anyCase: f.anyCase,
						placeholder: t(key$1(`cfg.f.${f.key}.placeholder`)),
						disabled,
						onChange: (next) => write(f, next)
					});
					case "count": return (0, react.createElement)(CountField, {
						t,
						value: countValue(value(f.key), f.min, f.default),
						min: f.min,
						label: title,
						disabled,
						onChange: (next) => write(f, next)
					});
					case "providers": return providerSelect(f);
				}
			};
			const providerSelect = (f) => {
				const excluded = listValue(value(f.key), []);
				const rows = excludeChoices(providers ?? [], excluded);
				const summary = pickedSummary(rows.filter((r) => r.excluded).map((r) => r.name), t("cfg.sep"));
				const label = summary.kind === "none" ? t("cfg.excludedNone") : summary.kind === "some" ? summary.names : t("cfg.excludedMany", {
					names: summary.names,
					n: summary.n
				});
				return (0, react.createElement)(Select, {
					label,
					labelledBy: `${ids}${f.key}`,
					multi: true,
					items: rows.map((r) => ({
						id: r.id,
						label: r.registered ? r.name : t("cfg.providerAbsent", { name: r.name })
					})),
					selectedIds: rows.filter((r) => r.excluded).map((r) => r.id),
					disabled,
					onSelect: (id) => void write(f, toggleExcluded(listValue(value(f.key), []), id))
				});
			};
			const note = (f) => {
				if (f.key === "showPanel" && failure) return (0, react.createElement)("div", { className: "pgw-cfg__desc pgw-cfg__desc--error" }, t("cfg.sidebarFailed", { reason: panelFailureText(failure, t) }));
				if (f.key === "excludeProviders" && unavailable) return (0, react.createElement)("div", { className: "pgw-cfg__desc pgw-cfg__desc--error" }, t("cfg.providerListUnavailable"), " ", (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.Button, {
					variant: "outline",
					size: "sm",
					onClick: () => setTries((n) => n + 1)
				}, t("cfg.retry")));
			};
			/** What replaces a field's hint where the current layer makes the field inert. */
			const showHint = (f) => inert(f) ? (0, react.createElement)("div", { className: "pgw-cfg__desc" }, t(key$1(`cfg.inert.${f.key}`))) : note(f);
			const confirm = asking ? riskWords(asking, t, asking.f.key === "excludeProviders" ? providerName : (x) => x) : null;
			const confirmation = (0, react.createElement)(_deepseek_ai_dsh_client_ui_primitives.RiskConfirmation, {
				open: asking !== null,
				title: confirm?.title ?? "",
				description: confirm?.body ?? "",
				acknowledgeLabel: confirm?.ack ?? "",
				cancelLabel: t("card.cancel"),
				closeLabel: t("card.close"),
				confirmLabel: t("cfg.risk.confirm"),
				acknowledged: ack,
				onAcknowledgedChange: setAck,
				onCancel: () => closeAsking(false),
				onConfirm: () => closeAsking(true)
			});
			return {
				ids,
				form,
				ready,
				writable,
				disabled,
				layer,
				busy: queueState.busy,
				failed: queueState.failed,
				providers,
				unavailable,
				retry: () => setTries((n) => n + 1),
				value,
				inert,
				write,
				control,
				note,
				showHint,
				providerName,
				confirmation
			};
		}
		/** The confirmation's words for a risky change: what it costs, in general and for this field. */
		function riskWords(a, t, name) {
			const { change } = a;
			const params = {};
			const names = change.added ?? change.removed;
			if (names) params.names = names.map(name).join(t("cfg.sep"));
			if (change.from !== void 0) params.from = change.from;
			if (change.to !== void 0) params.to = change.to;
			return {
				title: t(change.risk === "send" ? "cfg.risk.send.title" : change.risk === "delete" ? "cfg.risk.delete.title" : "cfg.risk.log.title"),
				body: t(key$1(`cfg.r.${a.f.key}`), params),
				ack: t(change.risk === "send" ? "cfg.risk.send.ack" : change.risk === "delete" ? "cfg.risk.delete.ack" : "cfg.risk.log.ack")
			};
		}
		// src/client/ui/SettingsSection.tsx
		/** Detection categories in the fixed order the settings page lists them. */
		const CATEGORIES = CATEGORY_ORDER;
		/** The sample draft the replacement-style preview runs on. */
		const PREVIEW_SAMPLE = "电话 13800138000，邮箱 zhang.san@qq.com";
		/** One card in the settings grid. */
		function SettingsCard({ title, hint, children, wide = false, index = 0 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "dshgb-set-card",
				"data-wide": wide ? "true" : void 0,
				style: { ["--i"]: index },
				children: [title !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
					className: "dshgb-set-cardhead",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: title }), hint !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: hint })]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-set-cardbody",
					children
				})]
			});
		}
		/** The gateway field with this key (they all exist: fields.test.ts). */
		function fieldFor(key) {
			return FIELDS.find((f) => f.key === key);
		}
		/** How much a composer record mode keeps: nothing, this session, or on disk. */
		function recordLevel(mode) {
			return mode === "off" ? 0 : mode === "session" ? 1 : 2;
		}
		/**
		* The record mode the page shows for both layers. The composer's three-way
		* mode and the gateway's persist switch are read together: whichever keeps
		* less wins, so a hand-edited mismatch never shows as more than is saved.
		*/
		function mergedRecordMode(composer, gatewayRecord) {
			const level = Math.min(recordLevel(composer), gatewayRecord ? 2 : 1);
			return level === 0 ? "off" : level === 1 ? "session" : "persist";
		}
		/**
		* The settings page: a grid of cards mirroring the DSHQ/DSHC card language.
		*
		* The glassbox controls mirror the shared `SettingsStore`; the gateway's rows
		* come from the one `useGatewayConfig` hook the plugin-page form uses as well,
		* so a field behaves the same in both and the merged page needs no embedded
		* second form. Everything is written through the same live config: changes
		* apply from the next request.
		*
		* Clearing records takes two clicks: the first flips the button into its
		* confirm state, the second clears and reports how many records were removed.
		*/
		function SettingsSection(props) {
			if (props.gateway === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsView, {
				...props,
				gw: void 0,
				gwT: void 0
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GatewayBoundSettings, {
				...props,
				gateway: props.gateway
			});
		}
		/** Keeps the gateway hook out of the branch without a gateway (hooks run unconditionally). */
		function GatewayBoundSettings(props) {
			const gw = useGatewayConfig(props.gateway.ctx, props.gateway.t, props.gateway.form);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsView, {
				...props,
				gw,
				gwT: props.gateway.t
			});
		}
		function SettingsView({ t, store, records, dictionary, update, gateway, clearGatewayRecords, gw, gwT, part = "general" }) {
			const [settings, setSettings] = (0, react.useState)(() => store.get());
			const [confirming, setConfirming] = (0, react.useState)(false);
			const [cleared, setCleared] = (0, react.useState)(null);
			const [gatewayClearFailed, setGatewayClearFailed] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				setSettings(store.get());
				return store.subscribe((next) => {
					setSettings(next);
					setConfirming(false);
				});
			}, [store]);
			const patch = (next) => {
				store.set(next);
			};
			const clearRecords = () => {
				if (records === void 0) return;
				if (!confirming) {
					setConfirming(true);
					setCleared(null);
					setGatewayClearFailed(false);
					return;
				}
				const count = records.count?.();
				records.clear();
				setCleared({ count: count ?? null });
				setConfirming(false);
				if (clearGatewayRecords !== void 0) {
					setGatewayClearFailed(false);
					clearGatewayRecords().then((ok) => {
						if (!ok) setGatewayClearFailed(true);
					}, () => setGatewayClearFailed(true));
				}
			};
			const preview = (0, react.useMemo)(() => {
				const hits = scanDraft(PREVIEW_SAMPLE, {
					categories: settings.categories,
					highEntropy: settings.highEntropy
				});
				return buildReplacement(PREVIEW_SAMPLE, hits, {
					style: settings.style,
					numberPlaceholders: settings.numberPlaceholders
				}).text;
			}, [
				settings.categories,
				settings.highEntropy,
				settings.style,
				settings.numberPlaceholders
			]);
			const enabledCount = CATEGORIES.filter((category) => settings.categories[category]).length;
			const gatewayOn = gw !== void 0 && gwT !== void 0;
			/** One gateway field drawn with the page's own controls (GatewayField). */
			const gatewayRow = (key) => {
				if (gw === void 0 || gwT === void 0) return null;
				return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GatewayField, {
					gwT,
					gw,
					field: fieldFor(key)
				}, key);
			};
			const gatewayRecord = gw === void 0 ? false : switchValue(gw.value("record"), true);
			const recordMode = gw === void 0 ? settings.records : mergedRecordMode(settings.records, gatewayRecord);
			const recordMismatch = gw !== void 0 && gatewayRecord !== (settings.records === "persist");
			const setRecordMode = (next) => {
				if (gw === void 0) {
					patch({ records: next });
					return;
				}
				const want = next === "persist";
				if (switchValue(gw.value("record"), true) === want) {
					patch({ records: next });
					return;
				}
				gw.write(fieldFor("record"), want).then((ok) => {
					if (ok) patch({ records: next });
				});
			};
			const general = part === "general";
			const recordsPart = part === "records";
			const flowPart = part === "flow";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-set dshgb-scope",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-set-grid",
					children: [
						general && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingsCard, {
								index: 0,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-set-master",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-mastertext",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("settings.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "dshgb-set-masterhint",
											children: t("settings.masterHint")
										})]
									})
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-set-masterswitches",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
										label: t("settings.enabled"),
										hint: t("settings.enabledHint"),
										checked: settings.enabled,
										onChange: (next) => patch({ enabled: next })
									}), gatewayOn && gatewayRow("enabled")]
								})]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
								index: 1,
								title: t("settings.categories"),
								hint: t("settings.categoriesHint").replace("{on}", String(enabledCount)).replace("{total}", String(CATEGORIES.length)),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-set-categories",
									children: CATEGORIES.map((category) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "dshgb-set-cat",
										"data-on": settings.categories[category] ? "true" : "false",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												type: "checkbox",
												className: "dshgb-set-input",
												"aria-label": t(`category.${category}`),
												checked: settings.categories[category],
												onChange: (event) => patch({ categories: {
													...settings.categories,
													[category]: event.target.checked
												} })
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-set-cat-tick",
												"aria-hidden": "true",
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
													viewBox: "0 0 12 12",
													width: "10",
													height: "10",
													children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
														d: "M2 6.2 4.8 9 10 3.4",
														fill: "none",
														stroke: "currentColor",
														strokeWidth: "1.8",
														strokeLinecap: "round",
														strokeLinejoin: "round"
													})
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-set-cat-label",
												children: t(`category.${category}`)
											})
										]
									}, category))
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)(SettingsCard, {
								index: 2,
								title: t("settings.style"),
								hint: t("settings.styleHint"),
								wide: true,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-styles",
										role: "radiogroup",
										"aria-label": t("settings.style"),
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												className: "dshgb-set-style",
												"data-on": settings.style === "mask" ? "true" : "false",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "radio",
														className: "dshgb-set-input",
														name: "dshgb-style",
														"aria-label": t("settings.styleMask"),
														checked: settings.style === "mask",
														onChange: () => patch({ style: "mask" })
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-set-style-dot",
														"aria-hidden": "true"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "dshgb-set-style-text",
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "dshgb-set-style-title",
															children: t("settings.styleMask")
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "dshgb-set-style-desc",
															children: t("settings.styleMaskHint")
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												className: "dshgb-set-style",
												"data-on": settings.style === "placeholder" ? "true" : "false",
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "radio",
														className: "dshgb-set-input",
														name: "dshgb-style",
														"aria-label": t("settings.styleTag"),
														checked: settings.style === "placeholder",
														onChange: () => patch({ style: "placeholder" })
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-set-style-dot",
														"aria-hidden": "true"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
														className: "dshgb-set-style-text",
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "dshgb-set-style-title",
															children: t("settings.styleTag")
														}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															className: "dshgb-set-style-desc",
															children: t("settings.styleTagHint")
														})]
													})
												]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
												label: t("settings.numberPlaceholders"),
												checked: settings.numberPlaceholders,
												onChange: (next) => patch({ numberPlaceholders: next })
											})
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-preview",
										"aria-live": "polite",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-set-preview-label",
											children: t("settings.previewLabel")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "dshgb-set-preview-rows",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "dshgb-set-preview-row",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-set-preview-tag",
													children: t("settings.previewBefore")
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: PREVIEW_SAMPLE })]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												className: "dshgb-set-preview-row dshgb-set-preview-after",
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													className: "dshgb-set-preview-tag",
													children: t("settings.previewAfter")
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: preview })]
											})]
										})]
									}),
									gatewayOn && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-gwrows",
										children: [
											gatewayRow("shape"),
											gatewayRow("maskKeys"),
											gatewayRow("restoreLog"),
											gatewayRow("toolGuard"),
											gatewayRow("images")
										]
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
								index: 3,
								title: t("settings.advanced"),
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-set-fields",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-set-field-label",
											children: t("settings.highEntropy")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Select$1, {
											label: t("settings.highEntropy"),
											value: settings.highEntropy,
											options: [
												{
													value: "off",
													label: t("settings.highEntropyOff")
												},
												{
													value: "hint",
													label: t("settings.highEntropyHint")
												},
												{
													value: "check",
													label: t("settings.highEntropyCheck")
												}
											],
											onChange: (next) => patch({ highEntropy: next })
										})]
									}), gatewayOn && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-gwrows",
										children: [
											gatewayRow("intercept"),
											gatewayRow("excludeProviders"),
											gatewayRow("showPanel")
										]
									})]
								})
							}),
							update !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
								index: 4,
								title: t("about.title"),
								wide: true,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AboutSection, {
									t,
									update
								})
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
								index: 5,
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-set-language",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("settings.language") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-set-language-value",
										children: t("settings.languageHost")
									})]
								})
							}),
							gatewayOn && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "dshgb-set-foot pgw-cfg__foot",
								children: [
									gwT("cfg.applies"),
									" ",
									gwT("cfg.others")
								]
							})
						] }),
						recordsPart && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
							index: 0,
							title: t("settings.recordTitle"),
							hint: t("settings.recordHint"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-set-fields",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-field",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-set-field-label",
											children: t("settings.records")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Select$1, {
											label: t("settings.records"),
											value: recordMode,
											options: [
												{
													value: "off",
													label: t("settings.recordsOff")
												},
												{
													value: "session",
													label: t("settings.recordsSession")
												},
												{
													value: "persist",
													label: t("settings.recordsPersist")
												}
											],
											onChange: (next) => setRecordMode(next)
										})]
									}),
									recordMismatch && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dshgb-set-note",
										role: "status",
										children: t("settings.recordsMismatch")
									}),
									gatewayOn && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-gwrows",
										children: [
											gatewayRow("keepDays"),
											gatewayRow("recordContext"),
											gatewayRow("vendorView")
										]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-set-clear",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												className: "dshgb-settings-btn dshgb-set-clearbtn",
												"aria-label": t(confirming ? "settings.clearConfirm" : "settings.clearRecords"),
												disabled: records === void 0,
												onClick: clearRecords,
												children: t(confirming ? "settings.clearConfirm" : "settings.clearRecords")
											}),
											cleared !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
												className: "dshgb-settings-status",
												role: "status",
												"aria-live": "polite",
												children: [t("settings.cleared"), cleared.count !== null ? ` (${cleared.count})` : ""]
											}),
											gatewayClearFailed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-settings-status",
												role: "alert",
												children: t("settings.clearGatewayFailed")
											})
										]
									})
								]
							})
						}),
						flowPart && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
							index: 0,
							title: t("page.tab.flow"),
							hint: t("settings.flowHint"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SwitchRow, {
								label: t("settings.hostObserve"),
								hint: t("settings.hostObserveHint"),
								checked: settings.hostObserve,
								onChange: (next) => patch({ hostObserve: next })
							})
						}), gatewayOn && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsCard, {
							index: 1,
							title: t("settings.egress"),
							hint: t("settings.egressHint"),
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-set-gwrows",
								children: [
									gatewayRow("egressHosts"),
									gatewayRow("egressPersonal"),
									gatewayRow("egressNonJson")
								]
							})
						})] })
					]
				}), gatewayOn && gw !== void 0 ? gw.confirmation : null]
			});
		}
		/**
		* The About block: version, install kind, a manual check, and the update run
		* with its live percentage. It reads the same controller as the page header, so
		* starting an update in one place is reflected in the other.
		*/
		function AboutSection({ t, update }) {
			const busy = update.checking || update.updating;
			const progress = update.progress;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-about",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
						className: "dshgb-about-rows",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("about.version") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
								className: "dshgb-about-version",
								children: [update.current ?? t("about.unknown"), progress?.running === true && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									className: "dshgb-about-percent",
									"aria-live": "polite",
									children: [Math.round(progress.percent), "%"]
								})]
							})] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("about.install") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: update.installKind === "local" ? t("about.local") : t("about.npm") })] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", { children: t("about.package") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", { children: "dsh-glassgate" }) })] })
						]
					}),
					progress?.running === true && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-about-progress",
						role: "status",
						"aria-live": "polite",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-about-progress-fill",
							style: { width: `${Math.max(2, Math.min(100, progress.percent))}%` },
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-about-progress-text",
							children: progress.message
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-about-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-settings-btn",
							disabled: busy,
							"aria-label": t("about.check"),
							onClick: () => {
								update.check();
							},
							children: update.checking ? t("about.checking") : t("about.check")
						}), update.info !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-settings-btn dshgb-about-update",
							disabled: busy,
							"aria-label": t("about.update").replace("{latest}", update.info.latest),
							onClick: () => {
								update.run();
							},
							children: update.updating ? t("about.updating").replace("{percent}", String(Math.round(progress?.percent ?? 0))) : t("about.update").replace("{latest}", update.info.latest)
						})]
					}),
					update.message !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-about-message",
						role: "status",
						"aria-live": "polite",
						children: update.message
					})
				]
			});
		}
		// src/client/store/update.ts
		const BASE = "/dsh-glassbox/api/update";
		/**
		* Ask the host whether a newer version exists.
		*
		* The host answers JSON. A non-JSON 200 means the plugin on disk predates these
		* routes and the page was served by a stale bundle — say so instead of showing
		* an empty panel.
		*/
		async function checkUpdate(force = false) {
			let response;
			try {
				response = await fetch(`${BASE}${force ? "?force=1" : ""}`, { cache: "no-store" });
			} catch (error) {
				return {
					info: null,
					failure: {
						kind: "offline",
						message: error instanceof Error ? error.message : String(error)
					}
				};
			}
			if (!response.ok) return {
				info: null,
				failure: {
					kind: "http",
					message: `HTTP ${response.status}`
				}
			};
			if (!(response.headers.get("content-type") ?? "").includes("application/json")) return {
				info: null,
				failure: {
					kind: "stale-host",
					message: "当前运行的还是旧版插件，重启 DSH 后再试。"
				}
			};
			try {
				return { info: await response.json() };
			} catch (error) {
				return {
					info: null,
					failure: {
						kind: "http",
						message: error instanceof Error ? error.message : String(error)
					}
				};
			}
		}
		async function fetchUpdateProgress() {
			try {
				const response = await fetch(`${BASE}/progress`, { cache: "no-store" });
				if (!response.ok) return null;
				return await response.json();
			} catch {
				return null;
			}
		}
		/** Starts the install; the host answers 202 and reports through `progress`. */
		async function applyUpdate() {
			try {
				const response = await fetch(`${BASE}/apply`, { method: "POST" });
				if (!response.ok) return {
					ok: false,
					message: `更新失败：HTTP ${response.status}`
				};
				return {
					ok: true,
					message: "已开始更新…"
				};
			} catch (error) {
				return {
					ok: false,
					message: error instanceof Error ? error.message : String(error)
				};
			}
		}
		/**
		* Start an update and report progress until it ends.
		*
		* The host runs the install in the background; this polls once a second. A
		* single missing poll is not a restart: `dsh plugin add` rewrites the profile's
		* node_modules while the host serves from it, so the route can blink. Only a
		* run of consecutive misses counts as the host having gone away, and the last
		* progress seen is still reported so the pill never jumps back.
		*/
		async function runUpdateWithProgress(onProgress) {
			const started = await applyUpdate();
			if (!started.ok) return started;
			let last = null;
			let misses = 0;
			for (let index = 0; index < 1200; index += 1) {
				await new Promise((resolve) => setTimeout(resolve, 1e3));
				const progress = await fetchUpdateProgress();
				if (progress === null) {
					misses += 1;
					if (misses >= 8) {
						const message = "已更新，正在重启…";
						onProgress({
							running: true,
							stage: "restart",
							percent: 100,
							message
						});
						return {
							ok: true,
							message,
							restart: true
						};
					}
					continue;
				}
				misses = 0;
				last = progress;
				onProgress(progress);
				if (!progress.running) return progress.result ?? {
					ok: false,
					message: progress.message || "更新失败"
				};
			}
			return last?.result ?? {
				ok: false,
				message: "更新超时"
			};
		}
		/** How often the page asks for a new version while it is visible. */
		const UPDATE_POLL_MS = 18e5;
		// src/client/ui/useUpdateController.ts
		/**
		* The update affordance, shared by the page header and the About tab.
		*
		* One hook owns the whole lifecycle — the periodic check, the manual check,
		* the install run and its live progress — so the header button and the About
		* panel can never disagree about whether an update is available or running.
		*
		* ## Details that matter (learned from DSHQ's rough edges)
		*
		* 1. **The progress must not flash.** Once an install starts the pill stays in
		*    its progress form until the page reloads; it never drops back to "更新"
		*    between the install finishing and the reload starting.
		* 2. **Progress survives the plugin being replaced.** `dsh plugin add` rewrites
		*    this plugin's own files, which remounts the client half; in-memory state
		*    would vanish mid-run and the pill would blink away. The run state is
		*    mirrored into localStorage and restored on mount.
		* 3. **The pill must not come back after an update.** The running bundle is
		*    still the old version until the reload, so the periodic check would keep
		*    answering `hasUpdate: true`. `updatedTo` (also persisted) suppresses
		*    exactly that version until a newer one appears.
		* 4. **The button only exists when there is something to install.** It is
		*    derived from `info`, which is cleared the moment an install succeeds.
		*/
		/** How long the "restarting" pill stays up before the page reloads. */
		const RESTART_MS = 4e3;
		/** A run older than this is stale (the user closed the page mid-install). */
		const RUN_TTL_MS = 6e5;
		const UPDATED_KEY = "dshgb.updatedTo.v1";
		const RUN_KEY = "dshgb.updateRun.v1";
		function readStorage(key) {
			try {
				return localStorage.getItem(key);
			} catch {
				return null;
			}
		}
		function writeStorage(key, value) {
			try {
				if (value === null) localStorage.removeItem(key);
				else localStorage.setItem(key, value);
			} catch {}
		}
		function readRun() {
			const raw = readStorage(RUN_KEY);
			if (raw === null) return null;
			try {
				const parsed = JSON.parse(raw);
				if (typeof parsed.latest !== "string" || typeof parsed.percent !== "number") return null;
				if (typeof parsed.at !== "number" || Date.now() - parsed.at > RUN_TTL_MS) return null;
				if (parsed.phase !== "running" && parsed.phase !== "restarting") return null;
				return {
					latest: parsed.latest,
					phase: parsed.phase,
					stage: typeof parsed.stage === "string" ? parsed.stage : "install",
					percent: parsed.percent,
					message: typeof parsed.message === "string" ? parsed.message : "",
					...typeof parsed.bytesPerSecond === "number" ? { bytesPerSecond: parsed.bytesPerSecond } : {},
					at: parsed.at
				};
			} catch {
				return null;
			}
		}
		function writeRun(run) {
			writeStorage(RUN_KEY, run === null ? null : JSON.stringify(run));
		}
		function useUpdateController(t) {
			const [info, setInfo] = (0, react.useState)(null);
			const [progress, setProgress] = (0, react.useState)(() => {
				const run = readRun();
				if (run === null) return null;
				return {
					running: true,
					stage: run.stage,
					percent: run.percent,
					message: run.message,
					...run.bytesPerSecond !== void 0 ? { bytesPerSecond: run.bytesPerSecond } : {}
				};
			});
			const [phase, setPhase] = (0, react.useState)(() => {
				const run = readRun();
				return run === null ? "idle" : run.phase;
			});
			const [message, setMessage] = (0, react.useState)(() => {
				const run = readRun();
				if (run !== null && run.phase === "restarting" && readStorage(UPDATED_KEY) === run.latest) return t("update.done").replace("{latest}", run.latest);
				return null;
			});
			const [current, setCurrent] = (0, react.useState)(null);
			const [installKind, setInstallKind] = (0, react.useState)(null);
			const updatedTo = (0, react.useRef)(readStorage(UPDATED_KEY));
			const running = (0, react.useRef)(false);
			(0, react.useEffect)(() => {
				const run = readRun();
				if (run !== null && run.phase === "restarting" && updatedTo.current === run.latest) writeRun(null);
			}, []);
			(0, react.useEffect)(() => {
				let cancelled = false;
				let retry;
				const check = async () => {
					if (document.visibilityState === "hidden") return;
					const result = await checkUpdate();
					if (cancelled) return;
					if (result.info !== null) {
						setCurrent(result.info.current);
						setInstallKind(result.info.installKind);
						const suppressed = updatedTo.current !== null && result.info.latest === updatedTo.current;
						setInfo(result.info.hasUpdate && !suppressed ? result.info : null);
					}
					if (result.info?.pending === true) retry = window.setTimeout(() => void check(), 3e3);
				};
				check();
				const timer = window.setInterval(() => void check(), UPDATE_POLL_MS);
				const onVisible = () => {
					if (document.visibilityState === "visible") check();
				};
				document.addEventListener("visibilitychange", onVisible);
				return () => {
					cancelled = true;
					if (retry !== void 0) window.clearTimeout(retry);
					window.clearInterval(timer);
					document.removeEventListener("visibilitychange", onVisible);
				};
			}, []);
			const check = (0, react.useCallback)(async () => {
				setPhase("checking");
				setMessage(null);
				const result = await checkUpdate(true);
				setPhase("idle");
				if (result.info !== null) {
					setCurrent(result.info.current);
					setInstallKind(result.info.installKind);
					const suppressed = updatedTo.current !== null && result.info.latest === updatedTo.current;
					setInfo(result.info.hasUpdate && !suppressed ? result.info : null);
				}
				if (result.info === null) {
					setMessage(`${t("update.failed")}${result.failure?.message ?? ""}`);
					return;
				}
				if (result.info.reason !== void 0) {
					setMessage(`${t("update.failed")}${result.info.reason}`);
					return;
				}
				if (result.info.hasUpdate && updatedTo.current !== result.info.latest) {
					setMessage(t("update.available").replace("{latest}", result.info.latest).replace("{current}", result.info.current));
					return;
				}
				const shown = updatedTo.current ?? result.info.current;
				setMessage(t("update.current").replace("{current}", shown));
			}, [t]);
			const run = (0, react.useCallback)(async () => {
				if (running.current) return;
				running.current = true;
				setPhase("running");
				setMessage(null);
				const latest = info?.latest ?? "";
				const start = {
					running: true,
					stage: "prepare",
					percent: 2,
					message: t("update.preparing")
				};
				setProgress(start);
				writeRun({
					latest,
					phase: "running",
					stage: start.stage,
					percent: start.percent,
					message: start.message,
					at: Date.now()
				});
				const result = await runUpdateWithProgress((next) => {
					setProgress(next);
					writeRun({
						latest,
						phase: next.stage === "restart" ? "restarting" : "running",
						stage: next.stage,
						percent: next.percent,
						message: next.message,
						...next.bytesPerSecond !== void 0 ? { bytesPerSecond: next.bytesPerSecond } : {},
						at: Date.now()
					});
				});
				if (result.ok) {
					if (latest !== "") {
						updatedTo.current = latest;
						writeStorage(UPDATED_KEY, latest);
					}
					setInfo(null);
					setCurrent(updatedTo.current ?? current);
					setPhase("restarting");
					const done = {
						running: true,
						stage: "restart",
						percent: 100,
						message: t("update.restarting")
					};
					setProgress(done);
					writeRun({
						latest,
						phase: "restarting",
						stage: "restart",
						percent: 100,
						message: done.message,
						at: Date.now()
					});
					setMessage(t("update.done").replace("{latest}", latest));
					window.setTimeout(() => window.location.reload(), RESTART_MS);
					return;
				}
				writeRun(null);
				setMessage(result.message);
				setPhase("idle");
				setProgress(null);
				running.current = false;
			}, [
				current,
				info,
				t
			]);
			return {
				info,
				progress,
				phase,
				checking: phase === "checking",
				updating: phase === "running" || phase === "restarting",
				message,
				check,
				run,
				current,
				installKind
			};
		}
		// src/client/ui/GlassboxPage.tsx
		/**
		* The DSHG page: the plugin's first-class sidebar surface.
		*
		* Five tabs, one data set. The page reads the same stores the composer bar
		* uses (settings, masked records, dictionary, seam observations) so there is
		* no second copy of anything. Nothing here can hold a raw value: the record
		* store keeps masked previews only and seam observations carry counts.
		*
		* Records live in localStorage and seam observations are persisted by the host
		* next to its state, so both pages show history after a restart without the
		* user first opening that session.
		*/
		const TABS = [
			"overview",
			"records",
			"flow",
			"dictionary",
			"settings",
			"feedback"
		];
		/** Tab caption keys. */
		const TAB_LABEL = {
			overview: "page.tab.overview",
			records: "page.tab.records",
			flow: "page.tab.flow",
			dictionary: "page.tab.dictionary",
			settings: "page.tab.settings",
			feedback: "page.tab.feedback"
		};
		/** How often the flow tab polls the host seam log while it is open. */
		const FLOW_POLL_MS = 4e3;
		const noSubscribe = () => () => {};
		const noSession = () => void 0;
		/** Follow the settings store so the overview ring and toggles stay live. */
		function useSettings(store) {
			const [settings, setSettings] = (0, react.useState)(() => store.get());
			(0, react.useEffect)(() => {
				setSettings(store.get());
				return store.subscribe(setSettings);
			}, [store]);
			return settings;
		}
		/** Records that were not undone, newest first as the store returns them. */
		function activeRecords(records) {
			return records.filter((record) => record.undone !== true);
		}
		/** The session's records when there is a session, otherwise every kept record. */
		function scopedRecords(records, sessionId) {
			return sessionId === void 0 ? activeRecords(records.listAll()) : activeRecords(records.list(hashSessionId(sessionId)));
		}
		/** Distinct categories across a record list, in the fixed category order. */
		function coveredCategories(records) {
			const seen = /* @__PURE__ */ new Set();
			for (const record of records) for (const item of record.items) seen.add(item.category);
			return CATEGORY_ORDER.filter((category) => seen.has(category));
		}
		/** Total item count across records. */
		function itemCount(records) {
			return records.reduce((sum, record) => sum + record.items.reduce((inner, item) => inner + item.count, 0), 0);
		}
		function TabIcon({ id }) {
			const common = {
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.6,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			};
			switch (id) {
				case "overview": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 18 18",
					width: "15",
					height: "15",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "2.5",
							y: "2.5",
							width: "5.2",
							height: "5.2",
							rx: "1.4",
							...common
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "10.3",
							y: "2.5",
							width: "5.2",
							height: "5.2",
							rx: "1.4",
							...common
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "2.5",
							y: "10.3",
							width: "5.2",
							height: "5.2",
							rx: "1.4",
							...common
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "10.3",
							y: "10.3",
							width: "5.2",
							height: "5.2",
							rx: "1.4",
							...common
						})
					]
				});
				case "records": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 18 18",
					width: "15",
					height: "15",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M3 5h12M3 9h12M3 13h8",
						...common
					})
				});
				case "flow": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 18 18",
					width: "15",
					height: "15",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
							cx: "4",
							cy: "4",
							r: "1.7",
							...common
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
							cx: "14",
							cy: "7.5",
							r: "1.7",
							...common
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
							cx: "5",
							cy: "14",
							r: "1.7",
							...common
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							d: "M5.4 5.1 12.4 7M5.1 5.6l-.1 6.7",
							...common
						})
					]
				});
				case "dictionary": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 18 18",
					width: "15",
					height: "15",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M4 3.2h8.2A1.8 1.8 0 0 1 14 5v9.8H5.2A1.2 1.2 0 0 1 4 13.6Z",
						...common
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M3.9 13.6a1.2 1.2 0 0 1 1.2-1.2H14M7 6.4h4",
						...common
					})]
				});
				case "settings": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 18 18",
					width: "15",
					height: "15",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "9",
						cy: "9",
						r: "2.2",
						...common
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M7.6 2.5h2.8l.4 1.6c.5.2 1 .5 1.3.8l1.5-.5 1.4 2.4-1.2 1.1c.1.6.1 1.1 0 1.7l1.2 1.1-1.4 2.4-1.5-.5c-.4.3-.8.6-1.3.8l-.4 1.6H7.6l-.4-1.6c-.5-.2-1-.5-1.3-.8l-1.5.5-1.4-2.4 1.2-1.1a5.5 5.5 0 0 1 0-1.7L3 6.8l1.4-2.4 1.5.5c.4-.3.8-.6 1.3-.8Z",
						...common
					})]
				});
				case "feedback": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 18 18",
					width: "15",
					height: "15",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M3 3.6h12v8.2H8.2L5 14.4v-2.6H3Z",
						...common
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M6.4 6.4h5.2M6.4 9h3.4",
						...common
					})]
				});
			}
		}
		/** Stat-card icons (20px tile glyphs), matching the DSHQ stat-card rhythm. */
		function StatIcon({ kind }) {
			const c = {
				fill: "none",
				stroke: "currentColor",
				strokeWidth: 1.7,
				strokeLinecap: "round",
				strokeLinejoin: "round"
			};
			switch (kind) {
				case "session": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 20 20",
					width: "18",
					height: "18",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M10 2.6 16 5v4.6c0 4-2.5 6.7-6 7.8-3.5-1.1-6-3.8-6-7.8V5Z",
						...c
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "m7.4 10 1.9 1.9 3.4-3.6",
						...c
					})]
				});
				case "categories": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 20 20",
					width: "18",
					height: "18",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "3",
							y: "3",
							width: "5.6",
							height: "5.6",
							rx: "1.4",
							...c
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "11.4",
							y: "3",
							width: "5.6",
							height: "5.6",
							rx: "1.4",
							...c
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "3",
							y: "11.4",
							width: "5.6",
							height: "5.6",
							rx: "1.4",
							...c
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
							d: "M14.2 11.6v5.2M11.6 14.2h5.2",
							...c
						})
					]
				});
				case "records": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 20 20",
					width: "18",
					height: "18",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M5 3.5h7.5L16 7v9.5H5Z",
						...c
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M12.3 3.6V7H16M7.6 10.5h5.2M7.6 13.4h3.6",
						...c
					})]
				});
				case "seams": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 20 20",
					width: "18",
					height: "18",
					"aria-hidden": "true",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M3 15.5h14M4.6 12.2l3-3.4 2.8 2.2 4.6-5.2",
						...c
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "15",
						cy: "5.8",
						r: "1.2",
						...c
					})]
				});
			}
		}
		/** Protection ring: enabled categories over the full set. */
		function ProtectionRing({ t, enabled, total }) {
			const radius = 52;
			const circumference = 2 * Math.PI * radius;
			const filled = total === 0 ? 0 : enabled / total * circumference;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-page-ring",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
					viewBox: "0 0 132 132",
					role: "img",
					"aria-label": t("page.overview.ring").replace("{on}", String(enabled)).replace("{total}", String(total)),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						cx: "66",
						cy: "66",
						r: radius,
						fill: "none",
						stroke: "var(--dshgb-ring-track)",
						strokeWidth: "10"
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
						className: "dshgb-page-ring-arc",
						cx: "66",
						cy: "66",
						r: radius,
						fill: "none",
						stroke: "var(--dshgb-accent)",
						strokeWidth: "10",
						strokeLinecap: "round",
						strokeDasharray: `${filled} ${circumference}`,
						transform: "rotate(-90 66 66)"
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-ring-value",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "dshgb-page-ring-num",
						children: [
							enabled,
							"/",
							total
						]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-page-ring-label",
						children: t("page.overview.ringLabel")
					})]
				})]
			});
		}
		function OverviewTab({ t, store, records, seams, sessionId, onNavigate }) {
			const settings = useSettings(store);
			const [observations, setObservations] = (0, react.useState)([]);
			(0, react.useEffect)(() => {
				let alive = true;
				if (sessionId === void 0) {
					setObservations([]);
					return () => {
						alive = false;
					};
				}
				seams.get(sessionId).then((list) => {
					if (alive) setObservations(list);
				});
				return () => {
					alive = false;
				};
			}, [seams, sessionId]);
			const scoped = (0, react.useMemo)(() => scopedRecords(records, sessionId), [records, sessionId]);
			const all = (0, react.useMemo)(() => activeRecords(records.listAll()), [records]);
			const covered = (0, react.useMemo)(() => coveredCategories(scoped), [scoped]);
			const enabled = CATEGORY_ORDER.filter((category) => settings.categories[category]).length;
			const total = CATEGORY_ORDER.length;
			const recent = (scoped.length > 0 ? scoped : all).slice(0, 5);
			const stats = [
				{
					kind: "session",
					label: t("page.stat.session"),
					value: scoped.length,
					hint: t("page.stat.sessionHint"),
					tone: "violet"
				},
				{
					kind: "categories",
					label: t("page.stat.categories"),
					value: covered.length,
					hint: t("page.stat.categoriesHint"),
					tone: "blue"
				},
				{
					kind: "records",
					label: t("page.stat.records"),
					value: records.count(),
					hint: t("page.stat.recordsHint"),
					tone: "teal"
				},
				{
					kind: "seams",
					label: t("page.stat.seams"),
					value: observations.length,
					hint: t("page.stat.seamsHint"),
					tone: "amber"
				}
			];
			const quick = [
				{
					id: "records",
					title: t("page.tab.records"),
					desc: t("page.quick.records")
				},
				{
					id: "flow",
					title: t("page.tab.flow"),
					desc: t("page.quick.flow")
				},
				{
					id: "dictionary",
					title: t("page.tab.dictionary"),
					desc: t("page.quick.dictionary")
				},
				{
					id: "settings",
					title: t("page.tab.settings"),
					desc: t("page.quick.settings")
				}
			];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-hero dshgb-page-card",
					style: { ["--i"]: 0 },
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ProtectionRing, {
						t,
						enabled,
						total
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-hero-copy",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								className: "dshgb-page-eyebrow",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-eyebrow-dot",
									"aria-hidden": "true"
								}), t("page.overview.eyebrow")]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: t("page.overview.headline") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("page.overview.note") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-page-hero-meta",
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "dshgb-page-status",
										"data-on": settings.enabled ? "true" : "false",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-page-status-dot",
											"aria-hidden": "true"
										}), settings.enabled ? t("page.overview.on") : t("page.overview.off")]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-chip",
										children: t("page.overview.metaLocal")
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-chip",
										children: t("page.overview.metaMasked")
									})
								]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-page-stats",
					children: stats.map((stat) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-stat",
						"data-tone": stat.tone,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-page-stat-icon",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatIcon, { kind: stat.kind })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-stat-body",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-value",
									children: stat.value
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-label",
									children: stat.label
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-hint",
									children: stat.hint
								})
							]
						})]
					}, stat.label))
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-grid",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-card",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("page.recent") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-page-section-sub",
								children: t("page.recentHint")
							})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dshgb-page-link",
								onClick: () => {
									onNavigate("records");
								},
								children: [
									t("page.viewAll"),
									" ",
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": "true",
										children: "→"
									})
								]
							})]
						}), recent.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
							title: t("page.records.empty"),
							hint: t("page.records.emptyHint")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordList, {
							t,
							records: recent
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-card",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshgb-page-section-head",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("page.quick") }) })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshgb-page-quick",
							children: quick.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "dshgb-page-quick-card",
								onClick: () => {
									onNavigate(item.id);
								},
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-quick-icon",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(TabIcon, { id: item.id })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "dshgb-page-quick-text",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-page-quick-title",
											children: item.title
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-page-quick-desc",
											children: item.desc
										})]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-quick-arrow",
										"aria-hidden": "true",
										children: "→"
									})
								]
							}, item.id))
						})]
					})]
				})
			] });
		}
		/** An empty-state block shared by the tabs. */
		function EmptyState({ title, hint }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-page-empty",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-page-empty-mark",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 24 24",
							width: "22",
							height: "22",
							fill: "none",
							stroke: "currentColor",
							strokeWidth: "1.6",
							strokeLinecap: "round",
							strokeLinejoin: "round",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3.2 19 5.8v5.1c0 4.4-2.8 7.4-7 9.6-4.2-2.2-7-5.2-7-9.6V5.8Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 12h6" })]
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-page-empty-title",
						children: title
					}),
					hint !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-page-empty-hint",
						children: hint
					})
				]
			});
		}
		function RecordList({ t, records }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
				className: "dshgb-page-records",
				children: records.map((record, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
					className: "dshgb-page-record",
					style: { ["--i"]: index },
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-record-meta",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("time", {
							className: "dshgb-page-record-time",
							children: new Date(record.at).toLocaleString()
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-page-record-via",
							children: t(`privacy.via.${record.via}`)
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshgb-page-record-items",
						children: record.items.map((item, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshgb-page-record-item",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-record-cat",
									children: t(`category.${item.category}`)
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-preview",
									children: item.previews[0] ?? ""
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-arrow",
									"aria-hidden": "true",
									children: "→"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-placeholder",
									children: item.placeholder
								})
							]
						}, `${record.id}-${idx}`))
					})]
				}, record.id))
			});
		}
		/** How many records one page of the list shows before the "show more" button. */
		const RECORD_PAGE = 20;
		/**
		* The footer under a long record list: how many are visible, a "show more"
		* button, and a way back to the first page once the list was expanded.
		*/
		function RecordMore({ t, total, shown, onMore, onLess }) {
			if (total <= RECORD_PAGE) return null;
			const visible = Math.min(shown, total);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-page-more",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "dshgb-page-more-count",
						children: t("page.records.shown").replace("{shown}", String(visible)).replace("{total}", String(total))
					}),
					visible < total && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshgb-page-more-btn",
						onClick: onMore,
						children: t("page.records.showMore").replace("{n}", String(total - visible))
					}),
					visible > RECORD_PAGE && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "dshgb-page-more-btn",
						onClick: onLess,
						children: t("page.records.showLess")
					})
				]
			});
		}
		/** Gateway value kinds that have a glassbox category label; the rest keep their kind name. */
		const GATEWAY_KIND_CATEGORY = {
			PHONE: "phone",
			EMAIL: "email",
			ID_CARD: "idcard",
			BANK_CARD: "bankcard",
			API_KEY: "apikey",
			SECRET: "secret",
			PRIVATE_KEY: "pem"
		};
		function gatewayKindLabel(t, kind) {
			const category = GATEWAY_KIND_CATEGORY[kind];
			return category === void 0 ? kind : t(`category.${category}`);
		}
		function RecordsTab({ t, records, store, sessionId, gateway, gatewayFeed, gatewaySettings, clearGatewayRecords }) {
			const [source, setSource] = (0, react.useState)("all");
			const [filter, setFilter] = (0, react.useState)("all");
			const [scope, setScope] = (0, react.useState)("all");
			const sessionScoped = scope === "session" && sessionId !== void 0;
			const all = (0, react.useMemo)(() => sessionScoped ? activeRecords(records.list(hashSessionId(sessionId))) : activeRecords(records.listAll()), [
				records,
				sessionId,
				sessionScoped
			]);
			const covered = (0, react.useMemo)(() => coveredCategories(all), [all]);
			const list = filter === "all" ? all : all.filter((record) => record.items.some((item) => item.category === filter));
			const items = itemCount(all);
			const [gatewayRecent, setGatewayRecent] = (0, react.useState)(void 0);
			const [gatewayFailed, setGatewayFailed] = (0, react.useState)(false);
			const [shown, setShown] = (0, react.useState)(RECORD_PAGE);
			(0, react.useEffect)(() => {
				setShown(RECORD_PAGE);
			}, [
				source,
				filter,
				scope,
				sessionId
			]);
			(0, react.useEffect)(() => {
				if (gatewayFeed === void 0 || source !== "all") return;
				let alive = true;
				setGatewayFailed(false);
				gatewayFeed().then((rows) => {
					if (!alive) return;
					if (rows === void 0) setGatewayFailed(true);
					else setGatewayRecent(rows);
				}, () => {
					if (alive) setGatewayFailed(true);
				});
				return () => {
					alive = false;
				};
			}, [gatewayFeed, source]);
			const policy = store.retention();
			const merged = (0, react.useMemo)(() => {
				if (gateway === void 0 || source !== "all" || gatewayRecent === void 0) return [];
				const gatewayRecords = [];
				for (const row of gatewayRecent) {
					if (sessionScoped && row.session !== sessionId) continue;
					const record = fromGatewayRecord(row);
					if (record !== void 0) gatewayRecords.push(record);
				}
				return mergePrivacyRecords(all.map((record) => fromComposerRecord(record)), gatewayRecords, Date.now(), {
					keepDays: policy.keepDays,
					keepRecords: policy.keepRecords
				});
			}, [
				gateway,
				gatewayRecent,
				source,
				all,
				sessionScoped,
				sessionId,
				policy.keepDays,
				policy.keepRecords
			]);
			const sourceSwitch = gateway === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dshgb-page-source",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-seg",
					role: "group",
					"aria-label": t("page.records.source.aria"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-seg-btn",
							"aria-pressed": source === "all",
							"data-active": source === "all" ? "true" : void 0,
							onClick: () => {
								setSource("all");
							},
							children: t("page.records.source.all")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-seg-btn",
							"aria-pressed": source === "composer",
							"data-active": source === "composer" ? "true" : void 0,
							onClick: () => {
								setSource("composer");
							},
							children: t("page.records.source.composer")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-seg-btn",
							"aria-pressed": source === "gateway",
							"data-active": source === "gateway" ? "true" : void 0,
							onClick: () => {
								setSource("gateway");
							},
							children: t("page.records.source.gateway")
						})
					]
				})
			});
			const recordSettings = /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsSection, {
				part: "records",
				t,
				store,
				records,
				gateway: gatewaySettings,
				clearGatewayRecords
			});
			if (gateway !== void 0 && source === "gateway") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				sourceSwitch,
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-page-card dshgb-page-card-gateway",
					children: gateway
				}),
				recordSettings
			] });
			if (gateway !== void 0 && source === "all") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				sourceSwitch,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-card",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshgb-page-section-head",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("page.tab.records") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-page-section-sub",
								children: t("page.records.mergedNote")
							})] })
						}),
						gatewayFailed && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshgb-page-empty-hint",
							children: t("page.records.gatewayFeedFailed")
						}),
						merged.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
							title: t("page.records.empty"),
							hint: t("page.records.emptyHint")
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
							className: "dshgb-page-records",
							children: merged.slice(0, shown).map((record, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
								className: "dshgb-page-record",
								"data-layer": record.layer,
								style: { ["--i"]: index },
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-page-record-meta",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("time", {
										className: "dshgb-page-record-time",
										children: new Date(record.at).toLocaleString()
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-record-via",
										children: t(`page.records.layer.${record.layer}`)
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-page-record-items",
									children: [record.items.map((item, idx) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "dshgb-page-record-item",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-page-record-cat",
											children: record.layer === "composer" ? t(`category.${item.kind}`) : gatewayKindLabel(t, item.kind)
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshgb-page-preview",
											children: ["×", item.count]
										})]
									}, `${record.id}-${idx}`)), record.images !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-page-record-item",
										"data-tone": "warn",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-page-record-cat",
											children: t("page.records.images").replace("{n}", String(record.images))
										})
									})]
								})]
							}, record.id))
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordMore, {
							t,
							total: merged.length,
							shown,
							onMore: () => {
								setShown((n) => n + RECORD_PAGE);
							},
							onLess: () => {
								setShown(RECORD_PAGE);
							}
						})] })
					]
				}),
				recordSettings
			] });
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				sourceSwitch,
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-stats dshgb-page-stats-3",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-stat",
							"data-tone": "violet",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-page-stat-icon",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatIcon, { kind: "records" })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-page-stat-body",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-value",
									children: all.length
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-label",
									children: t("page.records.statRecords")
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-stat",
							"data-tone": "blue",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-page-stat-icon",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatIcon, { kind: "categories" })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-page-stat-body",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-value",
									children: covered.length
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-label",
									children: t("page.records.statCategories")
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-stat",
							"data-tone": "teal",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-page-stat-icon",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatIcon, { kind: "session" })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-page-stat-body",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-value",
									children: items
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-stat-label",
									children: t("page.records.statItems")
								})]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-page-card",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-section-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("page.tab.records") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-page-section-sub",
								children: t("page.records.note")
							})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-seg",
								role: "group",
								"aria-label": t("page.scope.aria"),
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshgb-seg-btn",
									"aria-pressed": scope === "all",
									"data-active": scope === "all" ? "true" : void 0,
									onClick: () => {
										setScope("all");
									},
									children: t("page.scope.all")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshgb-seg-btn",
									"aria-pressed": sessionScoped,
									"data-active": sessionScoped ? "true" : void 0,
									disabled: sessionId === void 0,
									onClick: () => {
										setScope("session");
									},
									children: t("page.scope.session")
								})]
							})]
						}),
						all.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-filters",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-page-filter",
								"data-active": filter === "all" ? "true" : void 0,
								"aria-pressed": filter === "all",
								onClick: () => {
									setFilter("all");
								},
								children: t("page.records.all")
							}), covered.map((category) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-page-filter",
								"data-active": filter === category ? "true" : void 0,
								"aria-pressed": filter === category,
								onClick: () => {
									setFilter(category);
								},
								children: t(`category.${category}`)
							}, category))]
						}),
						list.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
							title: all.length === 0 ? t("page.records.empty") : t("page.records.emptyFilter"),
							hint: all.length === 0 ? t("page.records.emptyHint") : void 0
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordList, {
							t,
							records: list.slice(0, shown)
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordMore, {
							t,
							total: list.length,
							shown,
							onMore: () => {
								setShown((n) => n + RECORD_PAGE);
							},
							onLess: () => {
								setShown(RECORD_PAGE);
							}
						})] })
					]
				}),
				recordSettings
			] });
		}
		/**
		* The label for a session row.
		*
		* The host summarises every conversation with a title, which is what a user
		* recognises in the sidebar; an opaque id is only the fallback for a session
		* the host has not titled yet (or an older host).
		*/
		function sessionLabel(item) {
			if (item.title !== void 0 && item.title !== "") return item.title;
			return item.session.length > 10 ? `…${item.session.slice(-8)}` : item.session;
		}
		function FlowTab({ t, store, seams, sessionId, gatewaySettings }) {
			const settings = useSettings(store);
			const [observations, setObservations] = (0, react.useState)([]);
			const [sessions, setSessions] = (0, react.useState)([]);
			const [picked, setPicked] = (0, react.useState)(void 0);
			const [autoRefresh, setAutoRefresh] = (0, react.useState)(true);
			const [tick, setTick] = (0, react.useState)(0);
			const effective = (0, react.useMemo)(() => {
				if (picked !== void 0) return picked;
				if (sessionId !== void 0 && sessions.some((item) => item.session === sessionId)) return sessionId;
				return sessions[0]?.session ?? sessionId;
			}, [
				picked,
				sessionId,
				sessions
			]);
			(0, react.useEffect)(() => {
				let alive = true;
				const load = async () => {
					if (!settings.hostObserve) {
						if (alive) {
							setObservations([]);
							setSessions([]);
						}
						return;
					}
					const list = await seams.sessions();
					if (alive) setSessions(list);
					const target = effective;
					if (target === void 0) {
						if (alive) setObservations([]);
						return;
					}
					const obs = await seams.get(target);
					if (alive) setObservations(obs);
				};
				load();
				if (!autoRefresh) return () => {
					alive = false;
				};
				const timer = setInterval(() => {
					load();
				}, FLOW_POLL_MS);
				return () => {
					alive = false;
					clearInterval(timer);
				};
			}, [
				seams,
				effective,
				settings.hostObserve,
				autoRefresh,
				tick
			]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-page-card",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-section-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("flow.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "dshgb-page-section-sub",
							children: t("flow.note")
						})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-flow-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "switch",
								"aria-checked": autoRefresh,
								"aria-label": t("privacy.autoRefresh"),
								className: "dshgb-switch",
								onClick: () => {
									setAutoRefresh((value) => !value);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-switch-track",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dshgb-switch-knob" })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-switch-label",
									children: t("privacy.autoRefresh")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "dshgb-btn dshgb-page-refresh",
								"aria-label": t("privacy.refresh"),
								onClick: () => {
									setTick((value) => value + 1);
								},
								children: t("privacy.refresh")
							})]
						})]
					}),
					settings.hostObserve && sessions.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-sessions",
						role: "group",
						"aria-label": t("page.flow.sessionPick"),
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-page-sessions-label",
							children: t("page.flow.sessionPick")
						}), sessions.slice(0, 12).map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "dshgb-page-filter dshgb-page-session",
							"data-active": item.session === effective ? "true" : void 0,
							"aria-pressed": item.session === effective,
							title: item.session,
							onClick: () => {
								setPicked(item.session);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-page-session-title",
								children: sessionLabel(item)
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-page-session-count",
								children: item.count
							})]
						}, item.session))]
					}),
					!settings.hostObserve ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
						title: t("page.flow.observeOff"),
						hint: t("page.flow.observeOffHint")
					}) : effective === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EmptyState, {
						title: t("page.flow.noSession"),
						hint: t("page.flow.noSessionHint")
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [observations.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-flow-alert",
						role: "alert",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("privacy.alert.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("privacy.alert.body").replace("{n}", String(observations.length)) })]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PrivacyFlow, {
						observations,
						t,
						showHead: false
					})] })
				]
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsSection, {
				part: "flow",
				t,
				store,
				gateway: gatewaySettings
			})] });
		}
		/**
		* The DSHG page.
		* @param props - translator, the four stores and the host session bridge.
		*/
		function GlassboxPage({ t, store, records, dictionary, seams, sessionSource, gatewaySettings, gatewayRecords, gatewayFeed, clearGatewayRecords }) {
			const [page, setPage] = (0, react.useState)("overview");
			const update = useUpdateController(t);
			const sessionId = (0, react.useSyncExternalStore)(sessionSource?.subscribe ?? noSubscribe, sessionSource?.get ?? noSession, sessionSource?.get ?? noSession);
			const navigate = (next) => {
				setPage(next);
			};
			const content = (() => {
				switch (page) {
					case "overview": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OverviewTab, {
						t,
						store,
						records,
						seams,
						sessionId,
						onNavigate: navigate
					});
					case "records": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(RecordsTab, {
						t,
						records,
						store,
						sessionId,
						gateway: gatewayRecords,
						gatewayFeed,
						gatewaySettings,
						clearGatewayRecords
					});
					case "flow": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FlowTab, {
						t,
						store,
						seams,
						sessionId,
						gatewaySettings
					});
					case "dictionary": return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-card dshgb-page-card-dictionary",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshgb-page-section-head",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("page.tab.dictionary") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "dshgb-page-section-sub",
								children: t("page.dictionary.note")
							})] })
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DictionarySection, {
							t,
							store: dictionary
						})]
					});
					case "settings": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SettingsSection, {
						part: "general",
						t,
						store,
						records,
						update,
						gateway: gatewaySettings,
						clearGatewayRecords
					});
					case "feedback": return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(FeedbackTab, {
						t,
						fromPage: page
					});
				}
			})();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-page dshgb-scope",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
					className: "dshgb-page-head",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-page-headtop",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-page-brand",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "dshgb-page-mark",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GlassboxLogo, { size: 26 })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-page-titlewrap",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h1", {
									className: "dshgb-page-title",
									children: t("page.title")
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-page-sub",
									children: t("page.subtitle")
								})]
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(UpdateButton, {
							t,
							update
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("nav", {
						className: "dshgb-page-tabs",
						role: "tablist",
						"aria-label": t("page.title"),
						children: TABS.map((id) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							className: "dshgb-page-tab",
							"data-active": id === page ? "true" : void 0,
							"aria-selected": id === page,
							onClick: () => {
								navigate(id);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TabIcon, { id }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(TAB_LABEL[id]) })]
						}, id))
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-page-body",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshgb-page-pane",
						role: "tabpanel",
						children: content
					}, page)
				})]
			});
		}
		/**
		* The header's update affordance.
		*
		* Three states, and never a fourth:
		* - nothing newer → nothing rendered, so an up-to-date install has a quiet header;
		* - a newer version exists → the "更新" pill;
		* - an install is running → a live pill that stays until the page reloads,
		*   carrying the stage's own copy, the measured percentage and the transfer rate.
		*/
		function UpdateButton({ t, update }) {
			const progress = update.progress;
			if (update.updating && progress !== null) {
				const percent = Math.max(4, Math.min(100, Math.round(progress.percent)));
				const stage = progress.stage;
				const label = stage === "restart" ? t("update.restarting") : stage === "install" ? `${t("update.installing")} ${percent}%` : stage === "verify" ? `${t("update.verifying")} ${percent}%` : `${t("update.downloading")} ${percent}%`;
				const rate = stage === "download" && progress.bytesPerSecond !== void 0 ? ` · ${formatRate(progress.bytesPerSecond)}` : "";
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-update dshgb-update-busy",
					role: "status",
					"aria-live": "polite",
					title: progress.message,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-update-fill",
							style: { width: `${percent}%` },
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-update-spin",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "dshgb-update-label",
							children: [label, rate]
						})
					]
				});
			}
			if (update.info === null) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
				type: "button",
				className: "dshgb-update",
				onClick: () => {
					update.run();
				},
				title: t("update.tip").replace("{latest}", update.info.latest),
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 16 16",
					width: "13",
					height: "13",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M8 12.5V4M8 4 4.6 7.4M8 4l3.4 3.4",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: "1.6",
						strokeLinecap: "round",
						strokeLinejoin: "round"
					})
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("update.button") })]
			});
		}
		/** Bytes per second as KB/s or MB/s. */
		function formatRate(bytes) {
			if (bytes >= 1048576) return `${(bytes / 1024 / 1024).toFixed(1)} MB/s`;
			return `${Math.max(1, Math.round(bytes / 1024))} KB/s`;
		}
		// src/client/detector/group.ts
		/**
		* Merges hits that share the same category + rule + value into one display
		* row (with `count` and a masked preview), preserving first-seen order.
		*/
		function groupHits(hits) {
			const groups = /* @__PURE__ */ new Map();
			for (const hit of hits) {
				const key = `${hit.category}\u0000${hit.ruleId}\u0000${hit.value}`;
				const existing = groups.get(key);
				if (existing) {
					existing.count += 1;
					existing.hits.push(hit);
					continue;
				}
				groups.set(key, {
					category: hit.category,
					ruleId: hit.ruleId,
					value: hit.value,
					preview: maskValue(hit.category, hit.value),
					count: 1,
					hits: [hit],
					confidence: hit.confidence,
					defaultChecked: hit.defaultChecked,
					...hit.label !== void 0 ? { label: hit.label } : {},
					...hit.reason !== void 0 ? { reason: hit.reason } : {},
					...hit.dictionaryNote !== void 0 ? { dictionaryNote: hit.dictionaryNote } : {},
					...hit.dictionaryReplacement !== void 0 ? { dictionaryReplacement: hit.dictionaryReplacement } : {},
					...hit.dictionaryText !== void 0 ? { dictionaryText: hit.dictionaryText } : {}
				});
			}
			return [...groups.values()];
		}
		// src/client/ui/ItemRow.tsx
		/** Locale key for each reason, so the tooltip is translated. */
		const REASON_KEY = {
			checksum: "reason.checksum",
			label: "reason.label",
			prefix: "reason.prefix",
			context: "reason.context",
			entropy: "reason.entropy",
			shape: "reason.shape",
			dictionary: "reason.dictionary"
		};
		/**
		* One row per hit group: checkbox, category, masked preview, and a rule name
		* whose tooltip explains *why* the rule fired — the checksum it verified, the
		* label it matched, the prefix it recognised. Only `group.preview` is ever
		* rendered; the raw hit value stays out of the DOM.
		*/
		function ItemRow({ group, t, defaultChecked, onToggle, onIgnore }) {
			const label = `${t(`category.${group.category}`)} ${group.preview}`;
			const ruleName = group.label ?? group.ruleId;
			const reason = group.reason === void 0 ? void 0 : t(REASON_KEY[group.reason]);
			const tooltip = reason === void 0 ? group.ruleId : `${group.ruleId} · ${reason}`;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-item",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
					className: "dshgb-item-main",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "checkbox",
							defaultChecked,
							"aria-label": label,
							onChange: (event) => onToggle?.(event.target.checked)
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-item-cat",
							children: t(`category.${group.category}`)
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-item-value",
							children: group.preview
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-item-rule",
							title: tooltip,
							children: ruleName
						})
					]
				}), onIgnore !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "dshgb-item-ignore",
					title: t("dock.ignoreItemHint"),
					"aria-label": `${t("dock.ignoreItem")} ${label}`,
					onClick: onIgnore,
					children: t("dock.ignoreItem")
				})]
			});
		}
		// src/client/ui/ReceiptCard.tsx
		/**
		* The floating card behind "已脱敏 n 项 · 查看": one table per receipt, each
		* row `masked → placeholder`. Every value on the card is masked or a
		* placeholder — the raw value never reaches this surface (it left the draft
		* the moment the replacement happened).
		*/
		function ReceiptCard({ receipts, t, onClose }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "dshgb-receipt",
				role: "dialog",
				"aria-label": t("receipt.title"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-receipt-head",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "dshgb-receipt-title",
							children: t("receipt.title")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							className: "dshgb-btn",
							onClick: onClose,
							"aria-label": t("dock.collapse"),
							children: t("dock.collapse")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-receipt-note",
						children: t("receipt.note")
					}),
					receipts.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "dshgb-receipt-empty",
						children: t("receipt.empty")
					}),
					receipts.map((receipt) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "dshgb-receipt-entry",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshgb-receipt-time",
							children: new Date(receipt.at).toLocaleTimeString()
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("table", {
							className: "dshgb-receipt-table",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: receipt.items.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									className: "dshgb-receipt-masked",
									children: item.masked
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									className: "dshgb-receipt-arrow",
									"aria-hidden": "true",
									children: "→"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									className: "dshgb-receipt-placeholder",
									children: item.placeholder
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
									className: "dshgb-receipt-cat",
									children: t(`category.${item.category}`)
								})
							] }, index)) })
						})]
					}, receipt.id))
				]
			});
		}
		// src/client/ui/styles.ts
		/**
		* Plugin stylesheet, injected once at load and removed on unload.
		*
		* The bar lives in the composer's input dock as a zero-height seat (like
		* dsh-cost's whale), so it never pushes the composer down and never detaches
		* dsh-cost's edge light from the card's top edge. Tokens fall back to the
		* plugin's own palette when dsh-cost's `--dc-*` tokens are absent, and follow
		* the host's dark-theme attribute.
		*/
		/** Style element marker; one per page. */
		const STYLE_ATTR = "data-dshgb-styles";
		/** The plugin's complete CSS. */
		const GLASSBOX_CSS = `
.dshgb-scope {
  --dshgb-gap: var(--dsh-composer-stack-gap, 6px);
  --dshgb-accent: var(--dc-accent, #4f46e5);
  --dshgb-surface: #ffffff;
  --dshgb-ink: #17181c;
  --dshgb-muted: #8b93a1;
  --dshgb-line: rgba(23, 24, 28, 0.10);
  --dshgb-hover: rgba(23, 24, 28, 0.055);
  --dshgb-shadow: 0 10px 30px rgba(15, 23, 42, 0.12), 0 1px 2px rgba(15, 23, 42, 0.06);
  --dshgb-accent-ink: color-mix(in oklch, var(--dshgb-accent) 78%, var(--dshgb-ink));
  --dshgb-tint: color-mix(in oklch, var(--dshgb-accent) 11%, transparent);
  --dshgb-warn: #b45309;
  --dshgb-warn-bg: color-mix(in oklch, var(--dshgb-warn) 10%, transparent);
  --dshgb-warn-line: color-mix(in oklch, var(--dshgb-warn) 36%, transparent);
  font-family: inherit;
}
body[data-ds-dark-theme] .dshgb-scope {
  --dshgb-surface: #1b1d24;
  --dshgb-ink: #e9ebf1;
  --dshgb-muted: #878e9c;
  --dshgb-line: rgba(233, 235, 241, 0.12);
  --dshgb-hover: rgba(233, 235, 241, 0.07);
  --dshgb-shadow: 0 10px 30px rgba(0, 0, 0, 0.45), 0 1px 2px rgba(0, 0, 0, 0.3);
  --dshgb-warn: #e0a33e;
}

/* ---- The composer seat ------------------------------------------------- */
.dshgb-seat {
  /* Out of flow: contributes no flex item, so dsh-cost's whale seat and edge
     light stay flush with the card. The bar itself is fixed and anchored by JS. */
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  pointer-events: none;
}

.dshgb-bar {
  /* Width comes from the measured composer card: keep padding inside it so the
     bar's edges land exactly on the card's edges. */
  box-sizing: border-box;
  position: fixed;
  /* Fallback before the first measurement; inline styles take over. */
  left: 16px;
  right: 16px;
  bottom: 96px;
  /* The bar is portalled to <body>, so this competes with the app's own
     overlay layers: the right sidebar (incl. the Timeline tab) and its
     fullscreen mode (20–40), dsh-better-sidebar's panel host (25), DockKit
     floating panes (60) and the raised zone (72–73) all sit above the
     document flow. Stay above all of them so the hint cannot be covered —
     but below DSH menus / popovers (100+), modals (1000) and toasts (1100). */
  z-index: 80;
  display: flex;
  flex-direction: column;
  padding: 7px 10px 7px 8px;
  border: 1px solid var(--dshgb-line);
  border-radius: 14px;
  background: var(--dshgb-surface);
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.10), 0 2px 6px rgba(15, 23, 42, 0.05);
  color: var(--dshgb-ink);
  font-size: 12.5px;
  line-height: 1.45;
  pointer-events: auto;
  overflow: hidden;
  backdrop-filter: saturate(1.2) blur(12px);
  animation: dshgb-rise 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}
body[data-ds-dark-theme] .dshgb-bar {
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.45), 0 2px 6px rgba(0, 0, 0, 0.3);
}
.dshgb-bar[data-whale="true"] { padding-right: 64px; }
@keyframes dshgb-rise {
  from { opacity: 0; transform: translateY(6px) scale(0.995); }
  to { opacity: 1; transform: none; }
}

/* ---- Gateway fields in the page's own control language ------------------- */
.dshgb-set-switchrow[data-disabled="true"] { opacity: 0.55; cursor: default; }
.dshgb-gwfield { display: flex; flex-direction: column; gap: 5px; padding: 10px 0; border-bottom: 1px solid var(--dshgb-line); }
.dshgb-gwfield:last-child { border-bottom: 0; padding-bottom: 0; }
.dshgb-gwfield-row { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.dshgb-gwfield-title { font-size: 12.5px; color: var(--dshgb-ink); }
.dshgb-gwfield-hint { margin: 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.5; white-space: pre-line; }
.dshgb-gwfield-note { font-size: 11px; color: var(--dshgb-muted); }
.dshgb-gwfield-note .pgw-cfg__desc { margin: 0; color: var(--dshgb-muted); font-size: 11px; }
.dshgb-gwfield-note .pgw-cfg__desc--error { color: var(--dshgb-tone-amber); }
.dshgb-gwfield-count { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dshgb-gwfield-num, .dshgb-gwfield-text {
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
}
.dshgb-gwfield-num { width: 96px; }
.dshgb-gwfield-text { flex: 1 1 160px; min-width: 0; }
.dshgb-gwfield-num:focus, .dshgb-gwfield-text:focus {
  outline: none;
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-gwfield-num[aria-invalid="true"] { border-color: var(--dshgb-tone-amber); }
.dshgb-gwfield-error { color: var(--dshgb-tone-amber); font-size: 11px; }
.dshgb-gwfield-list { display: flex; flex-direction: column; gap: 8px; width: 100%; }
.dshgb-gwfield-add { display: flex; align-items: center; gap: 6px; }
.dshgb-gwfield-addbtn { height: 30px; padding: 0 12px; border-radius: 8px; border: 1px solid var(--dshgb-line); font-size: 11.5px; }
.dshgb-gwfield-tags { display: flex; flex-wrap: wrap; gap: 6px; }
.dshgb-gwfield-tag { display: inline-flex; align-items: center; gap: 4px; padding: 2px 4px 2px 9px; border-radius: 999px; background: var(--dshgb-tint); color: var(--dshgb-accent-ink); font-size: 11px; }
.dshgb-gwfield-tagtext { max-width: 260px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-gwfield-tagx { width: 18px; height: 18px; border: 0; border-radius: 50%; background: transparent; color: inherit; font-size: 14px; line-height: 1; cursor: pointer; }
.dshgb-gwfield-tagx:hover { background: color-mix(in oklch, var(--dshgb-accent) 18%, transparent); }
.dshgb-gwfield-providers { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; width: 100%; }
.dshgb-gwfield-providers .dshgb-set-cat { min-width: 0; }
.dshgb-gwfield-providers .dshgb-set-cat-label { white-space: nowrap; }
.dshgb-select-trigger[disabled] { opacity: 0.55; cursor: default; }

@media (prefers-reduced-motion: reduce) {
  .dshgb-bar { animation: none; }
}

.dshgb-row {
  display: flex;
  align-items: center;
  gap: 10px;
  min-height: 24px;
}
.dshgb-shield {
  flex: none;
  width: 24px;
  height: 24px;
  display: grid;
  place-items: center;
  border-radius: 8px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent);
}
.dshgb-shield svg { width: 15px; height: 15px; display: block; }

.dshgb-head {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
}
.dshgb-title { font-weight: 600; white-space: nowrap; }
.dshgb-chips { display: inline-flex; flex-wrap: wrap; gap: 4px; }
.dshgb-chip {
  display: inline-flex;
  align-items: center;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 11px;
  white-space: nowrap;
}
.dshgb-muted { color: var(--dshgb-muted); }
.dshgb-body {
  margin: 8px 0 2px 34px;
  padding-top: 8px;
  border-top: 1px solid var(--dshgb-line);
}
.dshgb-hint { margin-top: 3px; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-hint.is-notice { color: var(--dshgb-accent-ink); }

.dshgb-actions { display: flex; align-items: center; gap: 4px; flex: none; }
.dshgb-btn {
  height: 24px;
  padding: 0 9px;
  border: 1px solid transparent;
  border-radius: 7px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  line-height: 1;
  cursor: pointer;
  white-space: nowrap;
}
.dshgb-btn:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-btn:focus-visible {
  outline: 2px solid var(--dshgb-accent);
  outline-offset: 1px;
}
.dshgb-btn[disabled] { opacity: 0.45; cursor: default; }
.dshgb-btn[disabled]:hover { background: transparent; color: var(--dshgb-muted); }
.dshgb-btn-primary {
  background: var(--dshgb-accent);
  color: #fff;
  font-weight: 600;
}
.dshgb-btn-primary:hover {
  background: color-mix(in oklch, var(--dshgb-accent) 88%, #000);
  color: #fff;
}

.dshgb-list {
  margin-top: 6px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  max-height: 176px;
  overflow-y: auto;
}
.dshgb-item {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 2px 4px 2px 6px;
  border-radius: 7px;
}
.dshgb-item:hover { background: var(--dshgb-hover); }
.dshgb-item-main {
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 0;
  cursor: pointer;
}
.dshgb-item input {
  flex: none;
  width: 13px;
  height: 13px;
  margin: 0;
  accent-color: var(--dshgb-accent);
  cursor: pointer;
}
.dshgb-item-cat { font-weight: 600; }
.dshgb-item-value {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  color: var(--dshgb-muted);
}
.dshgb-item-rule {
  margin-left: auto;
  font-size: 10.5px;
  color: color-mix(in oklch, var(--dshgb-muted) 70%, transparent);
  cursor: help;
  text-decoration: underline dotted transparent;
  text-underline-offset: 2px;
}
.dshgb-item-rule:hover {
  color: var(--dshgb-muted);
  text-decoration-color: color-mix(in oklch, var(--dshgb-muted) 50%, transparent);
}
/* Per-item ignore: quiet until the row is hovered, then a small ghost button. */
.dshgb-item-ignore {
  flex: none;
  height: 20px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: color-mix(in oklch, var(--dshgb-muted) 80%, transparent);
  font: inherit;
  font-size: 10.5px;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.dshgb-item:hover .dshgb-item-ignore,
.dshgb-item-ignore:focus-visible { opacity: 1; }
.dshgb-item-ignore:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-item-ignore:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }
.dshgb-apply-inline { margin-top: 6px; align-self: flex-start; }

/* ---- Composer badge (beside the send button) ---------------------------- */
.dshgb-badge {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 24px;
  padding: 0 5px;
  border-radius: 7px;
  color: color-mix(in oklch, var(--dshgb-muted) 85%, transparent);
  font-size: 11px;
  font-weight: 600;
  line-height: 1;
  cursor: default;
  user-select: none;
}
.dshgb-badge svg { width: 15px; height: 15px; display: block; }
.dshgb-badge[data-risky="true"] {
  color: var(--dshgb-accent-ink);
  background: var(--dshgb-tint);
}
.dshgb-badge-count {
  font-variant-numeric: tabular-nums;
  min-width: 9px;
  text-align: center;
}

/* ---- Privacy flow (summary + turn cards / by category) ------------------- */
.dshgb-flow {
  padding: 0 0 12px;
  /* clip still rounds off the corners, but unlike hidden it does not become
     the scroll container — the quick-collapse button below has to stick to
     the page scroller, not to the end of this card. */
  overflow: clip;
}
.dshgb-flow-bar {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 0;
}
.dshgb-flow-title { min-width: 0; }
.dshgb-flow-title h4, .dshgb-flow-head h4 { margin: 0; font-size: 13.5px; font-weight: 600; }
.dshgb-flow-head { padding: 14px 16px 0; }
.dshgb-flow-note { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-flow-empty { margin: 0; padding: 0 16px 4px; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-flow-tabs {
  display: inline-flex;
  flex: none;
  gap: 3px;
  margin-left: auto;
  padding: 3px;
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-muted) 14%, transparent);
}
.dshgb-flow-tab {
  padding: 4px 12px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}
.dshgb-flow-tab[data-active="true"] {
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font-weight: 650;
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);
}
.dshgb-flow-tab:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }

/* Summary: the answer first — how many items, in how many steps. */
.dshgb-flow-summary {
  margin: 12px 16px 0;
  padding: 12px 14px 11px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
}
.dshgb-flow-sumline { display: flex; align-items: center; gap: 14px; }
.dshgb-flow-bignum {
  flex: none;
  display: grid;
  place-items: center;
  min-width: 52px;
  height: 52px;
  padding: 0 8px;
  border-radius: 14px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 25px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.02em;
}
.dshgb-flow-sumtext { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshgb-flow-sumtitle { font-size: 13.5px; font-weight: 600; color: var(--dshgb-ink); }
.dshgb-flow-sumsub { font-size: 11px; color: var(--dshgb-muted); }
.dshgb-flow-filters {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px;
  margin-top: 11px;
  padding-top: 10px;
  border-top: 1px solid var(--dshgb-line);
}
.dshgb-flow-filterlabel { margin-right: 2px; font-size: 11px; color: var(--dshgb-muted); }
.dshgb-flow-filter {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 26px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 11.5px;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
}
.dshgb-flow-filter:hover { background: var(--dshgb-hover); }
.dshgb-flow-filter[data-active="true"] {
  border-color: color-mix(in oklch, var(--dshgb-accent) 50%, transparent);
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-weight: 650;
}
.dshgb-flow-filter:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }

.dshgb-flow-turnbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 13px 18px 7px;
  font-size: 11px;
  color: var(--dshgb-muted);
}
.dshgb-flow-linkbtn {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--dshgb-accent);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.dshgb-flow-linkbtn:hover { text-decoration: underline; }
.dshgb-flow-linkbtn:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-flow-turns { display: flex; flex-direction: column; gap: 7px; padding: 0 16px; }

/* Turn cards: one collapsible card per turn, newest first. */
.dshgb-flow-lane {
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  overflow: hidden;
}
.dshgb-flow-lane[data-open="true"] { box-shadow: 0 2px 10px rgba(15, 23, 42, 0.05); }
.dshgb-flow-lanehead {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 12px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dshgb-flow-lanehead:hover { background: var(--dshgb-hover); }
.dshgb-flow-lanehead:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-flow-lane[data-open="true"] > .dshgb-flow-lanehead {
  border-bottom: 1px solid var(--dshgb-line);
  background: color-mix(in oklch, var(--dshgb-accent) 4%, transparent);
}
.dshgb-flow-lanename { flex: none; font-size: 12.5px; font-weight: 650; }
.dshgb-flow-lanerange {
  flex: none;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-lanecats {
  display: flex;
  flex: 1 1 auto;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  min-width: 0;
}
.dshgb-flow-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 1px 7px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-ink);
  font-size: 10.5px;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-lanemeta {
  flex: none;
  margin-left: auto;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-chev { flex: none; width: 12px; text-align: center; color: var(--dshgb-muted); font-size: 10px; }

/* Step rows inside a turn: plain words, a time, and the hit count. */
.dshgb-flow-steps { list-style: none; margin: 0; padding: 3px 0 6px; }
.dshgb-flow-step[data-open="true"] { background: color-mix(in oklch, var(--dshgb-accent) 3%, transparent); }
.dshgb-flow-node {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 7px 14px 7px 22px;
  border: 0;
  border-radius: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dshgb-flow-node:hover { background: var(--dshgb-hover); }
.dshgb-flow-node:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-flow-glyph {
  display: grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 24px;
  border-radius: 7px;
}
.dshgb-flow-glyph svg { width: 13px; height: 13px; display: block; }
.dshgb-flow-time {
  flex: none;
  width: 52px;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
}
.dshgb-flow-what {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1 1 120px;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  color: var(--dshgb-ink);
}
.dshgb-flow-what b { font-weight: 600; }
.dshgb-flow-tool {
  padding: 1px 5px;
  border-radius: 5px;
  background: color-mix(in oklch, var(--dshgb-muted) 16%, transparent);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  overflow: hidden;
  text-overflow: ellipsis;
}
.dshgb-flow-badge {
  padding: 0 4px;
  border-radius: 4px;
  background: #ffe4e6;
  color: #be123c;
  font-size: 9px;
  font-weight: 600;
  white-space: nowrap;
}
.dshgb-flow-hits {
  flex: none;
  font-size: 11px;
  font-weight: 650;
  color: var(--dshgb-accent-ink);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}
.dshgb-flow-hits[data-zero="true"] { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-flow-dot { width: 6px; height: 6px; border-radius: 50%; flex: none; display: inline-block; }

/* The detail unfolds under its own row instead of floating over the graph. */
.dshgb-flow-detail {
  margin: 2px 14px 8px 46px;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-accent) 3%, transparent);
}
.dshgb-flow-props { margin: 0; display: flex; flex-wrap: wrap; gap: 4px 16px; font-size: 10.5px; }
.dshgb-flow-props > div { display: flex; align-items: baseline; gap: 6px; }
.dshgb-flow-props dt { color: var(--dshgb-muted); }
.dshgb-flow-props dd { margin: 0; font-variant-numeric: tabular-nums; }
.dshgb-flow-props dd[data-error="true"] { color: #be123c; font-weight: 600; }
.dshgb-flow-breakdown { margin-top: 9px; display: grid; gap: 5px; max-width: 380px; }
.dshgb-flow-meter {
  display: grid;
  grid-template-columns: minmax(70px, auto) 1fr 28px;
  align-items: center;
  gap: 8px;
  font-size: 11px;
}
.dshgb-flow-meterlabel { display: inline-flex; align-items: center; gap: 5px; white-space: nowrap; }
.dshgb-flow-metertrack {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 16%, transparent);
  overflow: hidden;
}
.dshgb-flow-meterfill { display: block; height: 100%; border-radius: 999px; }
.dshgb-flow-metervalue { text-align: right; color: var(--dshgb-muted); font-variant-numeric: tabular-nums; }
.dshgb-flow-detailnote { margin: 9px 0 0; color: var(--dshgb-muted); font-size: 10.5px; line-height: 1.5; }

/* By category: the report the other way round. */
.dshgb-flow-catlead { margin: 12px 18px 8px; font-size: 11.5px; color: var(--dshgb-muted); }
.dshgb-flow-catblock {
  margin: 0 16px 7px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  overflow: hidden;
}
.dshgb-flow-catblock:last-child { margin-bottom: 0; }
.dshgb-flow-cathead {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 11px 14px;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.dshgb-flow-cathead:hover { background: var(--dshgb-hover); }
.dshgb-flow-cathead:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-flow-catblock[data-open="true"] > .dshgb-flow-cathead {
  border-bottom: 1px solid var(--dshgb-line);
  background: color-mix(in oklch, var(--dshgb-accent) 4%, transparent);
}
.dshgb-flow-catdot { flex: none; width: 10px; height: 10px; border-radius: 50%; }
.dshgb-flow-catname { flex: none; font-size: 13px; font-weight: 650; }
.dshgb-flow-catcount { font-size: 11px; color: var(--dshgb-muted); font-variant-numeric: tabular-nums; }
.dshgb-flow-cathead .dshgb-flow-chev { margin-left: auto; }
.dshgb-flow-catlist { list-style: none; margin: 0; padding: 4px 0 6px; }
.dshgb-flow-catrow { display: flex; align-items: center; gap: 10px; padding: 7px 14px 7px 31px; font-size: 11.5px; }
.dshgb-flow-catrow .dshgb-flow-what { font-size: 11.5px; }
.dshgb-flow-catturn { flex: none; font-size: 10.5px; color: var(--dshgb-muted); white-space: nowrap; }
.dshgb-flow-catcount-cell {
  flex: none;
  width: 42px;
  text-align: right;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
}

/* Quick collapse: sticks to the bottom-right of the flow card itself whenever
   something is open. fixed anchored it to the window corner, which put it on
   top of the host's right sidebar; staying in the flow keeps it beside the
   report it folds and reachable without scrolling back up. */
.dshgb-flow-float {
  position: sticky;
  bottom: 14px;
  z-index: 2;
  display: flex;
  align-items: center;
  width: fit-content;
  margin: 10px 16px 4px auto;
  gap: 5px;
  height: 40px;
  padding: 0 16px 0 11px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 60%, transparent);
  border-radius: 999px;
  background: var(--dshgb-accent);
  color: #fff;
  font: inherit;
  font-size: 12.5px;
  font-weight: 650;
  line-height: 1;
  white-space: nowrap;
  box-shadow: 0 12px 28px -10px rgba(15, 23, 42, 0.45), 0 2px 6px rgba(15, 23, 42, 0.14);
  cursor: pointer;
  transition: transform 0.16s var(--dshgb-ease), box-shadow 0.16s var(--dshgb-ease);
}
.dshgb-flow-float:hover {
  transform: translateY(-1px);
  box-shadow: 0 16px 34px -10px rgba(15, 23, 42, 0.5), 0 2px 6px rgba(15, 23, 42, 0.16);
}
.dshgb-flow-float:active { transform: translateY(0); }
.dshgb-flow-float:focus-visible { outline: 2px solid var(--dshgb-accent-ink); outline-offset: 2px; }
.dshgb-flow-float svg { width: 15px; height: 15px; display: block; }
@media (prefers-reduced-motion: reduce) {
  .dshgb-flow-float { transition: none; }
  .dshgb-flow-float:hover { transform: none; }
}

/* ---- Privacy workflow (waterfall + detail pane) -------------------------- */
.dshgb-workflow {
  margin-top: 18px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  overflow: hidden;
}
.dshgb-workflow-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 16px 0;
}
.dshgb-workflow-head h4 { margin: 0; font-size: 13.5px; font-weight: 600; }
.dshgb-workflow-meta {
  flex: none;
  color: var(--dshgb-muted);
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  padding-top: 2px;
}
.dshgb-workflow-note { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }

.dshgb-workflow-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dshgb-line);
}
.dshgb-workflow-filter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.12s ease, color 0.12s ease, border-color 0.12s ease;
}
.dshgb-workflow-filter:hover { color: var(--dshgb-ink); border-color: var(--dshgb-muted); }
.dshgb-workflow-filter[data-active="true"] {
  background: var(--dshgb-accent);
  border-color: var(--dshgb-accent);
  color: #fff;
}
.dshgb-workflow-filter[data-active="true"] .dshgb-workflow-dot { background: #fff !important; }
.dshgb-workflow-dot { width: 7px; height: 7px; border-radius: 50%; flex: none; }

/* Two panes on a wide tab, stacked on a narrow one. The list keeps its own
   scroll so the detail pane stays put while you walk the timeline. */
.dshgb-workflow-body { display: flex; align-items: stretch; min-height: 0; }
.dshgb-workflow-list { flex: 1 1 auto; min-width: 0; padding: 8px 12px 12px; }
.dshgb-workflow-body[data-has-detail="true"] .dshgb-workflow-list {
  border-right: 1px solid var(--dshgb-line);
}
@media (max-width: 860px) {
  .dshgb-workflow-body { flex-direction: column; }
  .dshgb-workflow-body[data-has-detail="true"] .dshgb-workflow-list {
    border-right: 0;
    border-bottom: 1px solid var(--dshgb-line);
  }
}

.dshgb-workflow-turn { margin-top: 8px; }
.dshgb-workflow-turn:first-child { margin-top: 0; }
.dshgb-workflow-turnhead {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 2px 4px 4px;
  color: var(--dshgb-ink);
  font-size: 11px;
  font-weight: 600;
}
.dshgb-workflow-turnmeta { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-workflow-turnline {
  flex: 1 1 auto;
  height: 1px;
  background: var(--dshgb-line);
}

.dshgb-workflow-rows { list-style: none; margin: 0; padding: 0; }
.dshgb-workflow-row { border-radius: 8px; }
.dshgb-workflow-row[data-open="true"] {
  background: color-mix(in oklch, var(--dshgb-accent) 9%, transparent);
  box-shadow: inset 2px 0 0 var(--dshgb-accent);
}
.dshgb-workflow-line {
  display: grid;
  grid-template-columns: 62px auto minmax(0, 88px) minmax(60px, 1fr) 34px 58px;
  align-items: center;
  gap: 8px;
  width: 100%;
  padding: 5px 6px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 11.5px;
  text-align: left;
  cursor: pointer;
}
.dshgb-workflow-line:hover { background: var(--dshgb-hover); }
.dshgb-workflow-line:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: -2px; }
.dshgb-workflow-time {
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  font-size: 10.5px;
}
.dshgb-workflow-kind {
  justify-self: start;
  padding: 1px 7px;
  border-radius: 5px;
  font-size: 10.5px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--kind, #5b6275);
  background: color-mix(in oklch, var(--kind, #98a0b3) 14%, transparent);
}
.dshgb-workflow-kind[data-error="true"] {
  color: #a82445;
  background: #fde5ea;
}
.dshgb-workflow-tool {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  color: var(--dshgb-muted);
}
/* The time axis: a hairline with a marker at the step's real offset. */
.dshgb-workflow-axis {
  position: relative;
  height: 14px;
  min-width: 0;
}
.dshgb-workflow-axis::before {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: 1px;
  background: color-mix(in oklch, var(--dshgb-muted) 22%, transparent);
}
.dshgb-workflow-marker {
  position: absolute;
  top: 50%;
  width: 9px;
  height: 9px;
  margin-left: -4.5px;
  margin-top: -4.5px;
  border-radius: 50%;
  box-shadow: 0 0 0 2px var(--dshgb-surface);
}
.dshgb-workflow-count {
  text-align: right;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  font-size: 11px;
}
.dshgb-workflow-gap {
  text-align: right;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
  font-size: 10px;
}
.dshgb-workflow-empty { color: var(--dshgb-muted); font-size: 11.5px; padding: 8px 4px; }

/* Detail pane: the selected step, its properties, and the category breakdown. */
.dshgb-workflow-detail {
  flex: 0 0 clamp(240px, 38%, 380px);
  min-width: 0;
  padding: 12px 14px 16px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
  overflow-y: auto;
}
.dshgb-workflow-detailhead {
  display: flex;
  align-items: center;
  gap: 8px;
  padding-bottom: 8px;
  border-bottom: 1px solid var(--dshgb-line);
}
.dshgb-workflow-detailtitle {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  font-weight: 600;
}
.dshgb-workflow-detailclose {
  flex: none;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--dshgb-muted);
  font-size: 15px;
  line-height: 1;
  cursor: pointer;
}
.dshgb-workflow-detailclose:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-workflow-props {
  margin: 10px 0 0;
  display: grid;
  gap: 5px;
}
.dshgb-workflow-props > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  font-size: 11px;
}
.dshgb-workflow-props dt { color: var(--dshgb-muted); }
.dshgb-workflow-props dd {
  margin: 0;
  font-variant-numeric: tabular-nums;
  text-align: right;
}
.dshgb-workflow-props dd[data-error="true"] { color: #a82445; font-weight: 600; }

.dshgb-workflow-breakdown { margin-top: 14px; }
.dshgb-workflow-breakdownhead {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  font-size: 11px;
  font-weight: 600;
  padding-bottom: 6px;
  border-bottom: 1px solid var(--dshgb-line);
}
.dshgb-workflow-breakdownsum { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-workflow-bar {
  display: grid;
  grid-template-columns: minmax(52px, auto) 1fr 32px;
  align-items: center;
  gap: 8px;
  padding-top: 6px;
  font-size: 11px;
}
.dshgb-workflow-barlabel { color: var(--dshgb-ink); white-space: nowrap; }
.dshgb-workflow-bartrack {
  height: 6px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 14%, transparent);
  overflow: hidden;
}
.dshgb-workflow-barfill { display: block; height: 100%; border-radius: 999px; }
.dshgb-workflow-barvalue {
  text-align: right;
  color: var(--dshgb-muted);
  font-variant-numeric: tabular-nums;
}
.dshgb-workflow-detailnote {
  margin: 14px 0 0;
  padding-top: 10px;
  border-top: 1px solid var(--dshgb-line);
  color: var(--dshgb-muted);
  font-size: 10.5px;
  line-height: 1.5;
}

/* ---- Privacy view (session tab) ------------------------------------------ */
.dshgb-privacy-view {
  /* The host's view area is a flex column that fills the tab; the view has to
     take that height and own its scrolling, or short content floats at the top
     of a tall pane and long content overflows without a scrollbar. */
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
  /* Symmetric padding so a wide pane centres the column and a narrow one keeps
     breathing room; the host's views use the same 24px rhythm. */
  padding: 20px 24px 32px;
  box-sizing: border-box;
  color: var(--dshgb-ink);
  font-size: 13px;
  line-height: 1.55;
}
/* A reading column: full width on narrow panes, centred at the gateway's own
   chat-content width on wide ones, so cards and the flow never stretch across
   the whole tab. */
.dshgb-privacy-inner {
  width: 100%;
  max-width: var(--dsh-chat-content-width, 920px);
  margin: 0 auto;
}
/* One card style for every block on the Privacy tab: overview, flow and the gateway card. */
.dshgb-pcard {
  margin-top: 14px;
  padding: 14px 16px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  box-sizing: border-box;
}
.dshgb-pcard-head { display: flex; align-items: baseline; justify-content: space-between; gap: 12px; }
.dshgb-pcard-head h4 { margin: 0; font-size: 13.5px; font-weight: 600; }
.dshgb-gateway-section .dshgb-pcard-head { margin-bottom: 8px; }
.dshgb-gateway-section .pgw-card--panel { width: auto; margin: 0; padding: 0; }
.dshgb-privacy-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
}
.dshgb-privacy-heading { min-width: 0; }
.dshgb-privacy-head h3 { margin: 0; font-size: 15px; font-weight: 600; }
.dshgb-privacy-sub { margin: 3px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-privacy-empty { color: var(--dshgb-muted); }
.dshgb-privacy-kpis { display: flex; flex-wrap: wrap; gap: 14px 32px; }
.dshgb-privacy-kpi { display: flex; align-items: baseline; gap: 9px; min-width: 0; }
.dshgb-privacy-kpi-value { font-size: 22px; font-weight: 650; line-height: 1.1; font-variant-numeric: tabular-nums; }
.dshgb-privacy-kpi-text { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.dshgb-privacy-kpi-label { font-size: 12.5px; font-weight: 600; line-height: 1.35; }
.dshgb-privacy-kpi-sub { color: var(--dshgb-muted); font-size: 11px; line-height: 1.35; }
.dshgb-privacy-kpi[data-tone="warn"] .dshgb-privacy-kpi-value { color: var(--dshgb-warn); }
.dshgb-privacy-empty-box { margin-top: 12px; padding: 16px 14px; border: 1px dashed var(--dshgb-line); border-radius: 10px; }
.dshgb-privacy-empty-title { margin: 0; font-size: 12.5px; font-weight: 600; }
.dshgb-privacy-empty-hint { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; line-height: 1.55; }
.dshgb-privacy-summary { margin: 6px 0 0; color: var(--dshgb-muted); font-size: 12px; }
.dshgb-privacy-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 12px; }
.dshgb-privacy-timeline {
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.dshgb-privacy-entry {
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: var(--dshgb-surface);
}
.dshgb-privacy-time { color: var(--dshgb-muted); font-size: 11px; }
.dshgb-privacy-via {
  margin-left: 8px;
  color: var(--dshgb-muted);
  font-size: 11px;
}
.dshgb-privacy-items { list-style: none; margin: 6px 0 0; padding: 0; display: flex; flex-direction: column; gap: 3px; }
.dshgb-privacy-items li { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dshgb-privacy-cat { font-weight: 600; font-size: 12px; }
.dshgb-privacy-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11.5px;
  color: var(--dshgb-muted);
}
.dshgb-privacy-arrow { color: var(--dshgb-muted); }
.dshgb-privacy-placeholder { font-size: 12px; font-weight: 600; }

/* ---- Privacy view: alert, seam state, auto-refresh ---------------------- */
.dshgb-privacy-actions { display: flex; align-items: center; gap: 10px; }
/* A switch, not a checkbox: the native box reads as "form field" and its
   platform styling is the one thing that never matches the surrounding UI. */
.dshgb-switch {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 2px;
  border: 0;
  background: none;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
  user-select: none;
  border-radius: 6px;
}
.dshgb-switch:hover .dshgb-switch-label { color: var(--dshgb-ink); }
.dshgb-switch:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-switch-track {
  position: relative;
  flex: none;
  width: 26px;
  height: 15px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 32%, transparent);
  transition: background 0.16s ease;
}
.dshgb-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: var(--dshgb-surface);
  box-shadow: 0 1px 2px color-mix(in oklch, #000 22%, transparent);
  transition: transform 0.16s ease;
}
.dshgb-switch[aria-checked="true"] .dshgb-switch-track {
  background: var(--dshgb-accent);
}
.dshgb-switch[aria-checked="true"] .dshgb-switch-knob {
  transform: translateX(11px);
}
.dshgb-switch[aria-checked="true"] .dshgb-switch-label { color: var(--dshgb-ink); }
.dshgb-privacy-alert {
  margin-top: 12px;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-warn-line);
  border-radius: 10px;
  background: var(--dshgb-warn-bg);
}
.dshgb-privacy-alert strong { display: block; font-size: 12.5px; color: var(--dshgb-warn); }
.dshgb-privacy-alert p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-privacy-seam {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding: 4px 6px;
  border-radius: 7px;
}
.dshgb-privacy-seam[data-unhandled="true"] {
  background: color-mix(in oklch, var(--dshgb-accent) 7%, transparent);
}
.dshgb-privacy-seamcount { color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-privacy-seamstate {
  margin-left: auto;
  font-size: 10.5px;
  padding: 1px 6px;
  border-radius: 999px;
}
.dshgb-privacy-seamstate[data-bound="true"] {
  color: var(--dshgb-muted);
  background: color-mix(in oklch, var(--dshgb-muted) 12%, transparent);
}
.dshgb-privacy-seamstate[data-bound="false"] {
  color: var(--dshgb-accent-ink);
  background: var(--dshgb-tint);
  font-weight: 600;
}
.dshgb-privacy-bound {
  margin-left: 8px;
  font-size: 10.5px;
  color: var(--dshgb-muted);
  border-bottom: 1px dotted currentColor;
  cursor: help;
}

/* ---- Receipt card -------------------------------------------------------- */
.dshgb-receipt {
  margin-top: 8px;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-surface) 96%, var(--dshgb-ink));
}
.dshgb-receipt-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.dshgb-receipt-title { font-weight: 600; }
.dshgb-receipt-note {
  margin: 4px 0 0;
  color: var(--dshgb-muted);
  font-size: 11px;
}
.dshgb-receipt-empty { margin: 6px 0 0; color: var(--dshgb-muted); font-size: 12px; }
.dshgb-receipt-entry { margin-top: 8px; }
.dshgb-receipt-time { color: var(--dshgb-muted); font-size: 10.5px; margin-bottom: 3px; }
.dshgb-receipt-table { width: 100%; border-collapse: collapse; font-size: 11.5px; }
.dshgb-receipt-table td { padding: 2px 4px; }
.dshgb-receipt-masked {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  color: var(--dshgb-muted);
}
.dshgb-receipt-arrow { color: var(--dshgb-muted); width: 16px; text-align: center; }
.dshgb-receipt-placeholder { font-weight: 600; }
.dshgb-receipt-cat {
  text-align: right;
  color: color-mix(in oklch, var(--dshgb-muted) 75%, transparent);
  font-size: 10.5px;
}

/* ---- Dictionary manager ------------------------------------------------- */
.dshgb-dictionary { display: flex; flex-direction: column; gap: 10px; }
.dshgb-dictionary-list {
  list-style: none;
  margin: 0;
  padding: 0;
  max-height: 248px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
/* Editing opens an inline form rather than a clipped row: lift the scroller. */
.dshgb-dictionary-list[data-editing="true"] { max-height: none; overflow: visible; }
.dshgb-dictionary-value { font-weight: 600; overflow-wrap: anywhere; }
.dshgb-dictionary-empty { margin: 0; color: var(--dshgb-muted); font-size: 12px; }
.dshgb-dictionary-input {
  width: 100%;
  height: 32px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
  min-width: 0;
  box-sizing: border-box;
  transition: border-color 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease);
}
.dshgb-dictionary-input::placeholder { color: var(--dshgb-muted); opacity: 0.8; }
.dshgb-dictionary-input:focus {
  outline: none;
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-dictionary-input[aria-invalid="true"] { border-color: var(--dshgb-accent-ink); }
.dshgb-dictionary-error { margin: 0; color: var(--dshgb-accent-ink); font-size: 11.5px; }
.dshgb-dictionary-io { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
.dshgb-dictionary-count { margin-left: auto; color: var(--dshgb-muted); font-size: 11px; }

/* ---- Header update affordance ------------------------------------------- */
.dshgb-page-headtop {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  min-width: 0;
}
/* Nothing renders without a newer version, so the pill is only ever visible
   when it has something to say. */
.dshgb-update {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  height: 26px;
  padding: 0 11px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 30%, transparent);
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  overflow: hidden;
  transition: border-color 0.15s ease, background 0.15s ease;
}
.dshgb-update:hover { border-color: var(--dshgb-accent); }
.dshgb-update:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-update svg { display: block; flex: none; }
.dshgb-update-busy { cursor: default; }
.dshgb-update-busy:hover { border-color: color-mix(in oklch, var(--dshgb-accent) 30%, transparent); }
/* The fill sits behind the label so the percentage stays readable. */
.dshgb-update-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: var(--dshgb-accent);
  opacity: 0.18;
  transition: width 0.5s ease;
  pointer-events: none;
}
.dshgb-update-label { position: relative; font-variant-numeric: tabular-nums; }

/* ---- About block --------------------------------------------------------- */
.dshgb-about { position: relative; }
.dshgb-about-rows { margin: 0 0 10px; display: grid; gap: 6px; }
.dshgb-about-rows > div {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  font-size: 12.5px;
}
.dshgb-about-rows dt { color: var(--dshgb-muted); }
.dshgb-about-rows dd { margin: 0; text-align: right; }
.dshgb-about-version { display: inline-flex; align-items: baseline; gap: 8px; font-variant-numeric: tabular-nums; font-weight: 600; }
.dshgb-about-percent { color: var(--dshgb-accent-ink); font-size: 10.5px; font-weight: 700; }
.dshgb-about-progress {
  position: relative;
  margin-bottom: 10px;
  height: 22px;
  border-radius: 6px;
  background: color-mix(in oklch, var(--dshgb-muted) 12%, transparent);
  overflow: hidden;
}
.dshgb-about-progress-fill {
  position: absolute;
  inset: 0 auto 0 0;
  background: color-mix(in oklch, var(--dshgb-accent) 35%, transparent);
  transition: width 0.5s ease;
}
.dshgb-about-progress-text {
  position: relative;
  display: block;
  padding: 4px 8px;
  font-size: 11px;
  line-height: 14px;
  color: var(--dshgb-ink);
}
.dshgb-about-actions { display: flex; flex-wrap: wrap; gap: 8px; }
.dshgb-about-update {
  border-color: var(--dshgb-accent);
  background: var(--dshgb-accent);
  color: #fff;
  font-weight: 600;
}
.dshgb-about-update:hover { background: color-mix(in oklch, var(--dshgb-accent) 88%, #000); }
.dshgb-about-update[disabled] { opacity: 0.6; }
.dshgb-about-message { margin: 8px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }

/* ---- Settings section -------------------------------------------------- */
.dshgb-settings {
  display: flex;
  flex-direction: column;
  gap: 14px;
  max-width: 640px;
  color: var(--dshgb-ink);
  font-size: 13px;
  line-height: 1.5;
}
.dshgb-settings h2 {
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.dshgb-settings fieldset {
  margin: 0;
  padding: 10px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-surface) 96%, var(--dshgb-ink));
}
.dshgb-settings legend {
  padding: 0 4px;
  color: var(--dshgb-muted);
  font-size: 11.5px;
  font-weight: 600;
}
.dshgb-settings label {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 3px 0;
  cursor: pointer;
}
.dshgb-settings input[type="checkbox"],
.dshgb-settings input[type="radio"] {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: var(--dshgb-accent);
  cursor: pointer;
}
.dshgb-settings select {
  margin-left: auto;
  min-width: 160px;
  padding: 4px 8px;
  border: 1px solid var(--dshgb-line);
  border-radius: 7px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12.5px;
}
.dshgb-settings-btn {
  height: 28px;
  padding: 0 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12.5px;
  cursor: pointer;
}
.dshgb-settings-btn:hover { background: var(--dshgb-hover); }
.dshgb-settings-btn[disabled] { opacity: 0.45; cursor: default; }
.dshgb-settings-status { color: var(--dshgb-muted); font-size: 12px; }

/* ---- DSHG page --------------------------------------------------------- */
.dshgb-page {
  --dshgb-page-bg: #f5f6fa;
  --dshgb-ease: cubic-bezier(0.2, 0.9, 0.25, 1);
  --dshgb-ring-track: color-mix(in oklch, var(--dshgb-ink) 8%, transparent);
  --dshgb-shadow-card: 0 1px 2px rgba(16, 24, 40, 0.04), 0 10px 28px -12px rgba(16, 24, 40, 0.10);
  --dshgb-shadow-lift: 0 18px 40px -18px rgba(16, 24, 40, 0.28), 0 2px 6px rgba(16, 24, 40, 0.05);
  --dshgb-tone-violet: var(--dshgb-accent);
  --dshgb-tone-blue: #2f6bd8;
  --dshgb-tone-teal: #0e9384;
  --dshgb-tone-amber: #b54708;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  background-color: var(--dshgb-page-bg);
  background-image:
    linear-gradient(to right, rgba(23, 24, 28, 0.028) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(23, 24, 28, 0.028) 1px, transparent 1px);
  background-size: 22px 22px;
  color: var(--dshgb-ink);
  font-size: 13px;
  line-height: 1.5;
}
body[data-ds-dark-theme] .dshgb-page {
  --dshgb-page-bg: #101218;
  --dshgb-ring-track: rgba(233, 235, 241, 0.10);
  --dshgb-shadow-card: 0 1px 2px rgba(0, 0, 0, 0.35), 0 10px 28px -12px rgba(0, 0, 0, 0.35);
  --dshgb-shadow-lift: 0 18px 40px -18px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.3);
  --dshgb-tone-blue: #6f9bff;
  --dshgb-tone-teal: #3ccfb5;
  --dshgb-tone-amber: #f0a43c;
  background-image:
    linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
}

.dshgb-page-head { flex: none; padding: 22px clamp(18px, 2.4vw, 34px) 0; }
.dshgb-page-headtop { display: flex; align-items: center; justify-content: space-between; gap: 14px; min-width: 0; }
.dshgb-page-brand { display: flex; align-items: center; gap: 11px; min-width: 0; }
/* The header tile matches DSHC's lockup: a neutral card square with a hairline,
   holding the mark at 26px. The mark itself is transparent, so the tile reads
   as a slot, not a sticker. */
.dshgb-page-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 38px;
  height: 38px;
  border-radius: 12px;
  background: var(--dshgb-surface);
  box-shadow: inset 0 0 0 1px var(--dshgb-line), 0 1px 2px rgba(16, 24, 40, 0.06);
}
.dshgb-page-titlewrap { min-width: 0; }
.dshgb-page-title { margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.02em; }
.dshgb-page-sub {
  display: block;
  margin-top: 1px;
  color: var(--dshgb-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}
.dshgb-page-tabs {
  display: flex;
  align-items: center;
  gap: 4px;
  margin-top: 16px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--dshgb-line);
  overflow-x: auto;
  scrollbar-width: none;
}
.dshgb-page-tabs::-webkit-scrollbar { display: none; }
.dshgb-page-tab {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  height: 32px;
  padding: 0 12px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 12.5px;
  white-space: nowrap;
  cursor: pointer;
  transition: color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), border-color 0.2s var(--dshgb-ease);
}
.dshgb-page-tab:hover { color: var(--dshgb-ink); background: var(--dshgb-hover); }
.dshgb-page-tab:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 1px; }
.dshgb-page-tab[data-active="true"] {
  color: var(--dshgb-accent-ink);
  background: var(--dshgb-tint);
  border-color: color-mix(in oklch, var(--dshgb-accent) 24%, transparent);
  font-weight: 600;
}
.dshgb-page-tab svg { width: 15px; height: 15px; display: block; }

.dshgb-page-body {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 20px clamp(18px, 2.4vw, 34px) 40px;
}
.dshgb-page-pane {
  max-width: 1180px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* Cards: the DSHQ/DSHC material — hairline border, layered shadow, and a
   gentle hover lift with a light sheen sweeping across. The lift is skipped
   for users who prefer reduced motion. */
.dshgb-page-card {
  position: relative;
  padding: 20px 22px;
  border: 1px solid var(--dshgb-line);
  border-radius: 18px;
  background: var(--dshgb-surface);
  box-shadow: var(--dshgb-shadow-card);
  /* Like .dshgb-flow: keep the sheen clipped without turning the card into a
     scroll container, so sticky controls inside resolve against the page body. */
  overflow: clip;
  animation: dshgb-page-in 0.45s var(--dshgb-ease) both;
  animation-delay: calc(var(--i, 0) * 60ms);
  transition: transform 0.32s var(--dshgb-ease), box-shadow 0.32s var(--dshgb-ease), border-color 0.32s var(--dshgb-ease);
}
.dshgb-page-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.42) 45%, rgba(255, 255, 255, 0.55) 50%, rgba(255, 255, 255, 0.42) 55%, transparent 100%);
  transform: translateX(-120%);
  transition: transform 0.9s cubic-bezier(0.4, 0, 0.2, 1);
  pointer-events: none;
  opacity: 0;
}
body[data-ds-dark-theme] .dshgb-page-card::after {
  background: linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.05) 45%, rgba(255, 255, 255, 0.08) 50%, rgba(255, 255, 255, 0.05) 55%, transparent 100%);
}
.dshgb-page-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--dshgb-shadow-lift);
  border-color: color-mix(in oklch, var(--dshgb-ink) 14%, transparent);
}
.dshgb-page-card:hover::after {
  transform: translateX(120%);
  opacity: 1;
}
@keyframes dshgb-page-in {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: none; }
}

.dshgb-page-hero {
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: clamp(20px, 3vw, 38px);
  overflow: hidden;
}
.dshgb-page-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 55% 90% at 0% 0%, color-mix(in oklch, var(--dshgb-accent) 14%, transparent), transparent 70%),
    radial-gradient(ellipse 40% 60% at 100% 100%, color-mix(in oklch, var(--dshgb-accent) 8%, transparent), transparent 70%);
  pointer-events: none;
}
.dshgb-page-hero > * { position: relative; }
.dshgb-page-hero-copy { min-width: 0; }
.dshgb-page-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 10px;
  color: var(--dshgb-accent-ink);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.10em;
  text-transform: uppercase;
}
.dshgb-page-eyebrow-dot { width: 5px; height: 5px; border-radius: 50%; background: var(--dshgb-accent); box-shadow: 0 0 0 3px var(--dshgb-tint); }
.dshgb-page-hero h2 { margin: 0; font-size: 23px; font-weight: 650; letter-spacing: -0.025em; }
.dshgb-page-hero p { margin: 7px 0 0; max-width: 46em; color: var(--dshgb-muted); font-size: 12.5px; }
.dshgb-page-hero-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 14px; }
.dshgb-page-chip {
  display: inline-flex;
  align-items: center;
  padding: 3px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  color: var(--dshgb-muted);
  font-size: 11px;
  font-weight: 500;
}
.dshgb-page-ring { position: relative; flex: none; width: 132px; height: 132px; }
.dshgb-page-ring svg { display: block; width: 132px; height: 132px; }
.dshgb-page-ring-arc { transition: stroke-dasharray 1.2s var(--dshgb-ease); }
.dshgb-page-ring-value {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.dshgb-page-ring-num { font-size: 26px; font-weight: 650; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.dshgb-page-ring-label { margin-top: 2px; color: var(--dshgb-muted); font-size: 9.5px; letter-spacing: 0.06em; }
.dshgb-page-status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 4px 11px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 11px;
  font-weight: 600;
}
.dshgb-page-status[data-on="false"] {
  background: color-mix(in oklch, var(--dshgb-muted) 14%, transparent);
  color: var(--dshgb-muted);
}
.dshgb-page-status-dot { width: 6px; height: 6px; border-radius: 50%; background: currentColor; flex: none; }

.dshgb-page-stats { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.dshgb-page-stats-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.dshgb-page-stat {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 13px;
  padding: 16px 16px 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 16px;
  background: var(--dshgb-surface);
  box-shadow: var(--dshgb-shadow-card);
  animation: dshgb-page-in 0.45s var(--dshgb-ease) both;
  transition: transform 0.32s var(--dshgb-ease), box-shadow 0.32s var(--dshgb-ease), border-color 0.32s var(--dshgb-ease);
}
.dshgb-page-stat:hover {
  transform: translateY(-2px);
  box-shadow: var(--dshgb-shadow-lift);
  border-color: color-mix(in oklch, var(--dshgb-ink) 14%, transparent);
}
.dshgb-page-stat-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 34px;
  height: 34px;
  border-radius: 10px;
  color: var(--tone, var(--dshgb-tone-violet));
  background: color-mix(in oklch, var(--tone, var(--dshgb-tone-violet)) 12%, transparent);
}
.dshgb-page-stat[data-tone="violet"] { --tone: var(--dshgb-tone-violet); }
.dshgb-page-stat[data-tone="blue"] { --tone: var(--dshgb-tone-blue); }
.dshgb-page-stat[data-tone="teal"] { --tone: var(--dshgb-tone-teal); }
.dshgb-page-stat[data-tone="amber"] { --tone: var(--dshgb-tone-amber); }
.dshgb-page-stat-body { min-width: 0; display: flex; flex-direction: column; }
.dshgb-page-stat-value {
  font-size: 27px;
  font-weight: 650;
  line-height: 1.1;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
}
.dshgb-page-stat-label {
  margin-top: 5px;
  color: var(--dshgb-muted);
  font-size: 10.5px;
  font-weight: 600;
  letter-spacing: 0.07em;
  text-transform: uppercase;
}
.dshgb-page-stat-hint { margin-top: 3px; color: color-mix(in oklch, var(--dshgb-muted) 80%, transparent); font-size: 10.5px; }

.dshgb-page-grid { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 16px; align-items: start; }
.dshgb-page-section-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.dshgb-page-section-head h3 { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.dshgb-page-section-sub { margin: 3px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-page-link {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--dshgb-accent-ink);
  font: inherit;
  font-size: 11.5px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}
.dshgb-page-link span { transition: transform 0.25s var(--dshgb-ease); }
.dshgb-page-link:hover span { transform: translateX(3px); }
.dshgb-page-link:hover { text-decoration: underline; }
.dshgb-page-scope { color: var(--dshgb-muted); font-size: 11px; }
.dshgb-page-note { margin: 0 0 12px; color: var(--dshgb-muted); font-size: 11.5px; }

.dshgb-page-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 26px 12px;
  color: var(--dshgb-muted);
  font-size: 12.5px;
  text-align: center;
}
.dshgb-page-empty-mark {
  display: grid;
  place-items: center;
  width: 42px;
  height: 42px;
  margin-bottom: 4px;
  border-radius: 12px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent);
}
.dshgb-page-empty-title { color: var(--dshgb-ink); font-weight: 500; }
.dshgb-page-empty-hint { font-size: 11.5px; }

.dshgb-page-records { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px; }
.dshgb-page-record {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 10px 12px;
  border: 1px solid transparent;
  border-radius: 12px;
  animation: dshgb-page-in 0.4s var(--dshgb-ease) both;
  animation-delay: calc(var(--i, 0) * 40ms);
  transition: background 0.2s var(--dshgb-ease), border-color 0.2s var(--dshgb-ease);
}
.dshgb-page-record:hover { background: var(--dshgb-hover); border-color: var(--dshgb-line); }
.dshgb-page-more { display: flex; align-items: center; flex-wrap: wrap; gap: 8px 12px; padding: 12px 2px 0; }
.dshgb-page-more-count { color: var(--dshgb-muted); font-size: 11px; font-variant-numeric: tabular-nums; }
.dshgb-page-more-btn {
  height: 30px;
  padding: 0 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
}
.dshgb-page-more-btn:hover { background: var(--dshgb-hover); border-color: var(--dshgb-accent); }
.dshgb-page-more-btn:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-page-record-meta { display: flex; align-items: center; gap: 8px; }
.dshgb-page-record-time { color: var(--dshgb-muted); font-size: 10.5px; font-variant-numeric: tabular-nums; }
.dshgb-page-record-via { color: var(--dshgb-muted); font-size: 10.5px; padding: 1px 7px; border-radius: 999px; background: color-mix(in oklch, var(--dshgb-muted) 10%, transparent); }
.dshgb-page-record-items { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 11.5px; }
.dshgb-page-record-item { display: inline-flex; align-items: center; gap: 6px; }
.dshgb-page-record-cat { font-weight: 600; }
.dshgb-page-preview {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 11px;
  color: var(--dshgb-muted);
}
.dshgb-page-arrow { color: var(--dshgb-muted); }
.dshgb-page-placeholder { font-weight: 600; }

.dshgb-seg {
  display: inline-flex;
  padding: 3px;
  border: 1px solid var(--dshgb-line);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-muted) 7%, transparent);
}
.dshgb-seg-btn {
  height: 26px;
  padding: 0 11px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11.5px;
  cursor: pointer;
  transition: background 0.2s var(--dshgb-ease), color 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease);
}
.dshgb-seg-btn:hover:not([disabled]) { color: var(--dshgb-ink); }
.dshgb-seg-btn[data-active="true"] {
  color: var(--dshgb-ink);
  background: var(--dshgb-surface);
  font-weight: 600;
  box-shadow: 0 1px 2px rgba(16, 24, 40, 0.08);
}
.dshgb-seg-btn[disabled] { opacity: 0.45; cursor: default; }

.dshgb-page-source { display: flex; justify-content: flex-end; margin-bottom: 10px; }
.dshgb-page-card-gateway { padding: 0; }

.dshgb-page-filters { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
.dshgb-page-filter {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 3px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 999px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
  transition: background 0.15s var(--dshgb-ease), color 0.15s var(--dshgb-ease), border-color 0.15s var(--dshgb-ease);
}
.dshgb-page-filter:hover { color: var(--dshgb-ink); border-color: var(--dshgb-muted); }
.dshgb-page-filter[data-active="true"] {
  background: var(--dshgb-accent);
  border-color: var(--dshgb-accent);
  color: #fff;
}
.dshgb-page-sessions { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-bottom: 12px; }
.dshgb-page-sessions-label { color: var(--dshgb-muted); font-size: 11px; margin-right: 2px; }
.dshgb-page-session { max-width: min(340px, 100%); }
.dshgb-page-session-title { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-page-session-count {
  padding-left: 6px;
  border-left: 1px solid color-mix(in oklch, currentColor 25%, transparent);
  font-size: 10px;
  opacity: 0.75;
  font-variant-numeric: tabular-nums;
}
.dshgb-page-flow-actions { display: flex; align-items: center; gap: 10px; }
.dshgb-page-refresh { border: 1px solid var(--dshgb-line); }
.dshgb-flow-alert {
  margin-bottom: 12px;
  padding: 10px 12px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 35%, transparent);
  border-radius: 10px;
  background: color-mix(in oklch, var(--dshgb-accent) 8%, transparent);
}
.dshgb-flow-alert strong { display: block; font-size: 12.5px; }
.dshgb-flow-alert p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }

.dshgb-page-quick { display: grid; grid-template-columns: 1fr; gap: 8px; }
.dshgb-page-quick-card {
  display: flex;
  align-items: center;
  gap: 11px;
  width: 100%;
  padding: 11px 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.28s var(--dshgb-ease), box-shadow 0.28s var(--dshgb-ease), border-color 0.28s var(--dshgb-ease), background 0.28s var(--dshgb-ease);
}
.dshgb-page-quick-card:hover {
  transform: translateY(-2px);
  border-color: color-mix(in oklch, var(--dshgb-accent) 32%, transparent);
  box-shadow: var(--dshgb-shadow-lift);
  background: var(--dshgb-surface);
}
.dshgb-page-quick-card:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-page-quick-icon {
  display: grid;
  place-items: center;
  flex: none;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent);
}
.dshgb-page-quick-text { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.dshgb-page-quick-title { font-size: 12.5px; font-weight: 600; }
.dshgb-page-quick-desc { color: var(--dshgb-muted); font-size: 11px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-page-quick-arrow { flex: none; color: var(--dshgb-muted); transition: transform 0.28s var(--dshgb-ease), color 0.28s var(--dshgb-ease); }
.dshgb-page-quick-card:hover .dshgb-page-quick-arrow { transform: translateX(3px); color: var(--dshgb-accent-ink); }

.dshgb-page .dshgb-settings { max-width: none; }
.dshgb-page .dshgb-dictionary { padding: 0; border: 0; }

/* ---- Feedback ----------------------------------------------------------- */
.dshgb-fb { display: flex; flex-direction: column; gap: 16px; }
.dshgb-fb-hero { display: flex; align-items: flex-start; gap: 14px; }
.dshgb-fb-hero::before {
  content: '';
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse 55% 120% at 0% 0%, color-mix(in oklch, var(--dshgb-accent) 13%, transparent), transparent 70%),
    radial-gradient(ellipse 45% 90% at 100% 0%, color-mix(in oklch, var(--dshgb-tone-blue) 9%, transparent), transparent 70%);
  pointer-events: none;
}
.dshgb-fb-hero > * { position: relative; }
.dshgb-fb-hero-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background: var(--dshgb-accent);
  color: #fff;
  box-shadow: 0 10px 24px -12px color-mix(in oklch, var(--dshgb-accent) 70%, transparent);
}
.dshgb-fb-hero-copy { min-width: 0; }
.dshgb-fb-hero-copy h2 { margin: 0; font-size: 21px; font-weight: 650; letter-spacing: -0.025em; }
.dshgb-fb-hero-copy p { margin: 7px 0 0; max-width: 62em; color: var(--dshgb-muted); font-size: 12.5px; }
.dshgb-fb-hero-meta { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }

.dshgb-fb-grid { display: grid; grid-template-columns: minmax(0, 1fr) 400px; gap: 16px; align-items: start; }
.dshgb-fb-col { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.dshgb-fb-side { display: flex; flex-direction: column; gap: 16px; position: sticky; top: 0; align-self: start; }

.dshgb-fb-cats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.dshgb-fb-cat {
  display: flex;
  flex-direction: column;
  gap: 3px;
  padding: 12px;
  border: 1px solid var(--dshgb-line);
  border-radius: 13px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition: transform 0.2s var(--dshgb-ease), border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease);
}
.dshgb-fb-cat:hover { transform: translateY(-1px); border-color: color-mix(in oklch, var(--dshgb-ink) 20%, transparent); }
.dshgb-fb-cat[data-on="true"] {
  border-color: color-mix(in oklch, var(--dshgb-accent) 55%, transparent);
  background: var(--dshgb-tint);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 10%, transparent);
}
.dshgb-fb-cat-top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 6px; }
.dshgb-fb-cat-icon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border-radius: 9px;
  color: var(--kind, var(--dshgb-accent));
  background: color-mix(in oklch, var(--kind, var(--dshgb-accent)) 12%, transparent);
  transition: background 0.2s var(--dshgb-ease), color 0.2s var(--dshgb-ease);
}
.dshgb-fb-cat[data-kind="bug"] { --kind: #c0392b; }
.dshgb-fb-cat[data-kind="feature"] { --kind: var(--dshgb-accent); }
.dshgb-fb-cat[data-kind="question"] { --kind: var(--dshgb-tone-blue); }
.dshgb-fb-cat[data-on="true"] .dshgb-fb-cat-icon { background: var(--dshgb-accent); color: #fff; }
.dshgb-fb-cat-tick {
  display: grid;
  place-items: center;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dshgb-accent);
  color: #fff;
}
.dshgb-fb-cat-label { font-size: 12.5px; font-weight: 600; }
.dshgb-fb-cat-hint { color: var(--dshgb-muted); font-size: 11px; line-height: 1.4; }

.dshgb-fb-field { display: block; margin-top: 14px; }
.dshgb-fb-field:first-of-type { margin-top: 0; }
.dshgb-fb-fieldhead { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; font-size: 11.5px; font-weight: 500; }
.dshgb-fb-count { color: var(--dshgb-muted); font-size: 10px; font-variant-numeric: tabular-nums; }
.dshgb-fb-input, .dshgb-fb-textarea {
  width: 100%;
  margin-top: 6px;
  padding: 8px 11px;
  border: 1px solid var(--dshgb-line);
  border-radius: 9px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12.5px;
  outline: none;
  transition: border-color 0.18s var(--dshgb-ease), box-shadow 0.18s var(--dshgb-ease);
}
.dshgb-fb-input { height: 36px; }
.dshgb-fb-textarea { min-height: 150px; resize: vertical; line-height: 1.6; }
.dshgb-fb-input:focus, .dshgb-fb-textarea:focus {
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-fb-hint { margin: 8px 0 0; color: var(--dshgb-muted); font-size: 11px; }
.dshgb-fb-warn {
  margin: 8px 0 0;
  padding: 8px 10px;
  border: 1px solid color-mix(in oklch, var(--dshgb-tone-amber) 35%, transparent);
  border-radius: 9px;
  background: color-mix(in oklch, var(--dshgb-tone-amber) 8%, transparent);
  color: var(--dshgb-tone-amber);
  font-size: 11px;
}
.dshgb-fb-switch { display: inline-flex; align-items: center; gap: 9px; cursor: pointer; flex: none; }
.dshgb-fb-switchlabel { font-size: 11.5px; color: var(--dshgb-muted); white-space: nowrap; }
.dshgb-fb-diag { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; transition: opacity 0.2s var(--dshgb-ease); }
.dshgb-fb-diag[data-dim="true"] { opacity: 0.45; }
.dshgb-fb-diagrow {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 10px;
  padding: 6px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
  min-width: 0;
}
.dshgb-fb-diaglabel { flex: none; color: var(--dshgb-muted); font-size: 10px; }
.dshgb-fb-diagvalue {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  text-align: right;
}

.dshgb-fb-preview { padding: 0; }
.dshgb-fb-preview-head {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid var(--dshgb-line);
  font-size: 12px;
  font-weight: 600;
}
.dshgb-fb-badge {
  margin-left: auto;
  padding: 2px 8px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 12%, transparent);
  color: var(--dshgb-muted);
  font-size: 10px;
  font-weight: 500;
}
.dshgb-fb-preview-body { padding: 12px 16px 4px; }
.dshgb-fb-preview-label { color: var(--dshgb-muted); font-size: 10px; }
.dshgb-fb-preview-title { margin-top: 3px; font-size: 12.5px; font-weight: 600; min-height: 18px; }
.dshgb-fb-placeholder { color: var(--dshgb-muted); font-weight: 400; }
.dshgb-fb-preview-subhead { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-top: 12px; }
.dshgb-fb-preview-text {
  width: 100%;
  min-height: 220px;
  margin-top: 6px;
  padding: 9px 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 9px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
  color: var(--dshgb-ink);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10.5px;
  line-height: 1.6;
  outline: none;
  resize: vertical;
}
.dshgb-fb-preview-text:focus { border-color: var(--dshgb-accent); }
.dshgb-fb-actions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 16px 14px;
  border-top: 1px solid var(--dshgb-line);
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
}
.dshgb-fb-submit, .dshgb-fb-copy {
  height: 34px;
  border-radius: 9px;
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.18s var(--dshgb-ease), border-color 0.18s var(--dshgb-ease), opacity 0.18s var(--dshgb-ease);
}
.dshgb-fb-submit {
  border: 1px solid var(--dshgb-accent);
  background: var(--dshgb-accent);
  color: #fff;
}
.dshgb-fb-submit:hover:not([disabled]) { background: color-mix(in oklch, var(--dshgb-accent) 88%, #000); }
.dshgb-fb-submit[disabled] { opacity: 0.55; cursor: default; }
.dshgb-fb-copy {
  border: 1px solid var(--dshgb-line);
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
}
.dshgb-fb-copy:hover { border-color: color-mix(in oklch, var(--dshgb-ink) 22%, transparent); }
.dshgb-fb-footnote { margin: 0; text-align: center; color: var(--dshgb-muted); font-size: 9.5px; line-height: 1.5; }
.dshgb-fb-status { margin: 0; font-size: 11px; text-align: center; }
.dshgb-fb-status[data-kind="ok"] { color: var(--dshgb-tone-teal); }
.dshgb-fb-status[data-kind="error"] { color: #c0392b; }

.dshgb-fb-safety { display: flex; align-items: flex-start; gap: 10px; }
.dshgb-fb-safety-mark {
  display: grid;
  place-items: center;
  flex: none;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: color-mix(in oklch, var(--dshgb-tone-teal) 12%, transparent);
  color: var(--dshgb-tone-teal);
}
.dshgb-fb-safety-title { font-size: 12px; font-weight: 600; }
.dshgb-fb-safety p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.6; }

@media (max-width: 1080px) {
  .dshgb-fb-grid { grid-template-columns: 1fr; }
  .dshgb-fb-side { position: static; }
  .dshgb-fb-cats { grid-template-columns: 1fr; }
  .dshgb-fb-diag { grid-template-columns: 1fr; }
}

/* ---- Settings cards ----------------------------------------------------- */
.dshgb-set { width: 100%; }
.dshgb-set-grid { display: flex; flex-direction: column; gap: 16px; }
.dshgb-set-card {
  position: relative;
  padding: 18px 20px;
  border: 1px solid var(--dshgb-line);
  border-radius: 18px;
  background: var(--dshgb-surface);
  box-shadow: var(--dshgb-shadow-card);
  animation: dshgb-page-in 0.45s var(--dshgb-ease) both;
  animation-delay: calc(var(--i, 0) * 50ms);
  transition: transform 0.32s var(--dshgb-ease), box-shadow 0.32s var(--dshgb-ease), border-color 0.32s var(--dshgb-ease);
}
.dshgb-set-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--dshgb-shadow-lift);
  border-color: color-mix(in oklch, var(--dshgb-ink) 12%, transparent);
}
.dshgb-set-cardhead { margin-bottom: 14px; }
.dshgb-set-cardhead h3 { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: -0.01em; }
.dshgb-set-cardhead p { margin: 4px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-set-cardbody { min-width: 0; }
.dshgb-set-input {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  margin: 0;
  pointer-events: none;
}

.dshgb-set-master { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.dshgb-set-mastertext h2 { margin: 0; font-size: 18px; font-weight: 600; letter-spacing: -0.02em; }
.dshgb-set-masterhint { margin: 5px 0 0; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-set-masterswitch { position: relative; display: inline-flex; align-items: center; gap: 10px; cursor: pointer; }
.dshgb-set-masterlabel { font-size: 12.5px; font-weight: 600; }
.dshgb-set-masterswitches { display: flex; flex-direction: column; margin-top: 12px; padding-top: 2px; border-top: 1px solid var(--dshgb-line); }
.dshgb-set-masterswitches > .dshgb-gwfield { margin-top: 4px; border-top: 1px solid var(--dshgb-line); border-bottom: 0; padding-bottom: 0; }
.dshgb-set-switch {
  position: relative;
  flex: none;
  width: 36px;
  height: 20px;
  border-radius: 999px;
  background: color-mix(in oklch, var(--dshgb-muted) 30%, transparent);
  transition: background 0.2s var(--dshgb-ease);
}
.dshgb-set-switch-knob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: #fff;
  box-shadow: 0 1px 3px rgba(16, 24, 40, 0.25);
  transition: transform 0.2s var(--dshgb-ease);
}
.dshgb-set-input:checked + .dshgb-set-switch { background: var(--dshgb-accent); }
.dshgb-set-input:checked + .dshgb-set-switch .dshgb-set-switch-knob { transform: translateX(16px); }
.dshgb-set-input:focus-visible + .dshgb-set-switch { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }

.dshgb-set-switchrow { position: relative; display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 6px 0; }
.dshgb-set-switchtext { display: flex; flex-direction: column; gap: 1px; min-width: 0; }
.dshgb-set-switchlabel { font-size: 12.5px; }
.dshgb-set-switchhint { color: var(--dshgb-muted); font-size: 11px; }

.dshgb-set-categories { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 8px; }
.dshgb-set-cat {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 9px 11px;
  border: 1px solid var(--dshgb-line);
  border-radius: 11px;
  background: var(--dshgb-surface);
  cursor: pointer;
  font-size: 12.5px;
  transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), transform 0.2s var(--dshgb-ease);
}
.dshgb-set-cat:hover { border-color: color-mix(in oklch, var(--dshgb-accent) 40%, transparent); transform: translateY(-1px); }
.dshgb-set-cat-tick {
  display: grid;
  place-items: center;
  flex: none;
  width: 16px;
  height: 16px;
  border: 1.5px solid var(--dshgb-line-strong, color-mix(in oklch, var(--dshgb-ink) 22%, transparent));
  border-radius: 5px;
  color: transparent;
  transition: background 0.18s var(--dshgb-ease), border-color 0.18s var(--dshgb-ease), color 0.18s var(--dshgb-ease);
}
.dshgb-set-cat[data-on="true"] { background: var(--dshgb-tint); border-color: color-mix(in oklch, var(--dshgb-accent) 28%, transparent); }
.dshgb-set-cat[data-on="true"] .dshgb-set-cat-tick { background: var(--dshgb-accent); border-color: var(--dshgb-accent); color: #fff; }
.dshgb-set-input:focus-visible ~ .dshgb-set-cat-tick { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-set-cat-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }

.dshgb-set-styles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; align-items: stretch; }
.dshgb-set-styles > .dshgb-set-switchrow { grid-column: 1 / -1; }
.dshgb-set-style {
  position: relative;
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 13px 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 13px;
  background: var(--dshgb-surface);
  cursor: pointer;
  transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease), box-shadow 0.2s var(--dshgb-ease), transform 0.2s var(--dshgb-ease);
}
.dshgb-set-style:hover { transform: translateY(-1px); border-color: color-mix(in oklch, var(--dshgb-accent) 40%, transparent); }
.dshgb-set-style[data-on="true"] {
  border-color: color-mix(in oklch, var(--dshgb-accent) 55%, transparent);
  background: var(--dshgb-tint);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 10%, transparent);
}
.dshgb-set-style-dot {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 1px;
  border: 1.5px solid color-mix(in oklch, var(--dshgb-ink) 24%, transparent);
  border-radius: 50%;
  transition: border-color 0.18s var(--dshgb-ease), box-shadow 0.18s var(--dshgb-ease);
}
.dshgb-set-style[data-on="true"] .dshgb-set-style-dot {
  border-color: var(--dshgb-accent);
  box-shadow: inset 0 0 0 4px var(--dshgb-accent);
}
.dshgb-set-input:focus-visible ~ .dshgb-set-style-dot { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }
.dshgb-set-style-text { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dshgb-set-style-title { font-size: 12.5px; font-weight: 600; }
.dshgb-set-style-desc { color: var(--dshgb-muted); font-size: 11px; }

.dshgb-set-preview {
  margin-top: 12px;
  padding: 12px 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 13px;
  background: color-mix(in oklch, var(--dshgb-muted) 5%, transparent);
}
.dshgb-set-preview-label { display: block; margin-bottom: 7px; color: var(--dshgb-muted); font-size: 10.5px; font-weight: 600; letter-spacing: 0.07em; text-transform: uppercase; }
.dshgb-set-preview-rows { display: flex; flex-direction: column; gap: 6px; }
.dshgb-set-preview-row { display: flex; align-items: baseline; gap: 10px; min-width: 0; }
.dshgb-set-preview-tag { flex: none; width: 52px; color: var(--dshgb-muted); font-size: 11px; }
.dshgb-set-preview-row code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 12px;
  word-break: break-all;
}
.dshgb-set-preview-after code { color: var(--dshgb-accent-ink); font-weight: 600; }

.dshgb-set-fields { display: flex; flex-direction: column; gap: 2px; }
.dshgb-set-field { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 8px 0; font-size: 12.5px; border-bottom: 1px solid var(--dshgb-line); }
.dshgb-set-field-label { color: var(--dshgb-ink); }
.dshgb-set-select {
  min-width: 160px;
  height: 30px;
  padding: 0 8px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
}
.dshgb-set-clear { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; padding-top: 10px; }
.dshgb-set-clearbtn { border: 1px solid var(--dshgb-line); transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease); }
.dshgb-set-clearbtn:hover:not([disabled]) { border-color: color-mix(in oklch, var(--dshgb-accent) 45%, transparent); }
.dshgb-set-language { display: flex; align-items: center; justify-content: space-between; gap: 10px; font-size: 12.5px; }
.dshgb-set-language-value { color: var(--dshgb-muted); font-size: 11.5px; }

/* The gateway's own rows, drawn inside the DSHG cards by the same hook the
   plugin page uses. The pgw row styles are global (loaded by the gateway half). */
.dshgb-set-gwrows { display: flex; flex-direction: column; margin-top: 6px; }
.dshgb-set-gwrows > .pgw-cfg__row { padding: 10px 0; border-bottom: 1px solid var(--dshgb-line); }
.dshgb-set-gwrows > .pgw-cfg__row:last-child { border-bottom: 0; padding-bottom: 0; }
.dshgb-set-gwrows-first { margin-top: 12px; padding-top: 2px; border-top: 1px solid var(--dshgb-line); }
.dshgb-set-note { margin: 6px 0 2px; color: var(--dshgb-muted); font-size: 11.5px; }
.dshgb-set-foot { margin: 0; color: var(--dshgb-muted); font-size: 11.5px; }

/* The dictionary card keeps its natural size. Its dropdown is portalled and
   opens upward when the room below is tight, so no reserved height is needed. */
/* ---- Select ------------------------------------------------------------- */
.dshgb-select { position: relative; display: inline-flex; min-width: 0; }
.dshgb-select-trigger {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  min-width: 150px;
  height: 30px;
  padding: 0 10px;
  border: 1px solid var(--dshgb-line);
  border-radius: 8px;
  background: var(--dshgb-surface);
  color: var(--dshgb-ink);
  font: inherit;
  font-size: 12px;
  text-align: left;
  cursor: pointer;
  transition: border-color 0.18s var(--dshgb-ease), box-shadow 0.18s var(--dshgb-ease);
}
.dshgb-select-trigger:hover { border-color: color-mix(in oklch, var(--dshgb-ink) 22%, transparent); }
.dshgb-select-trigger:focus-visible {
  outline: none;
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 16%, transparent);
}
.dshgb-select-trigger[aria-expanded="true"] {
  border-color: var(--dshgb-accent);
  box-shadow: 0 0 0 3px color-mix(in oklch, var(--dshgb-accent) 14%, transparent);
}
.dshgb-select-value { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dshgb-select-chevron { flex: none; color: var(--dshgb-muted); transition: transform 0.18s var(--dshgb-ease); }
.dshgb-select-trigger[aria-expanded="true"] .dshgb-select-chevron { transform: rotate(180deg); }
.dshgb-select-list {
  position: fixed;
  z-index: 2147483000;
  min-width: 150px;
  max-height: 260px;
  overflow-y: auto;
  padding: 5px;
  border: 1px solid var(--dshgb-line);
  border-radius: 11px;
  background: var(--dshgb-surface);
  box-shadow: 0 18px 40px -18px rgba(16, 24, 40, 0.28), 0 2px 6px rgba(16, 24, 40, 0.06);
  outline: none;
  animation: dshgb-select-in 0.14s var(--dshgb-ease);
}
body[data-ds-dark-theme] .dshgb-select-list {
  box-shadow: 0 18px 40px -18px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.35);
}
@keyframes dshgb-select-in {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: none; }
}
.dshgb-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding: 7px 9px;
  border-radius: 7px;
  color: var(--dshgb-ink);
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.12s var(--dshgb-ease), color 0.12s var(--dshgb-ease);
}
.dshgb-select-option[data-active="true"] {
  background: color-mix(in oklch, var(--dshgb-ink) 7%, transparent);
}
.dshgb-select-option[data-selected="true"] {
  color: var(--dshgb-accent-ink);
  font-weight: 600;
  background: var(--dshgb-tint);
}
.dshgb-select-option[data-selected="true"][data-active="true"] {
  background: color-mix(in oklch, var(--dshgb-accent) 16%, transparent);
}
.dshgb-select-tick { flex: none; color: var(--dshgb-accent); }

/* ---- Dictionary on the DSHG page ---------------------------------------- */
.dshgb-dict-head { display: flex; align-items: baseline; gap: 6px; margin-bottom: 4px; }
.dshgb-dict-count-num { font-size: 24px; font-weight: 650; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
.dshgb-dict-count-max { color: var(--dshgb-muted); font-size: 11px; }
.dshgb-dict-count-label { color: var(--dshgb-muted); font-size: 11px; margin-left: 4px; }
.dshgb-dict-empty {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 14px 14px;
  margin-bottom: 4px;
  border: 1px dashed color-mix(in oklch, var(--dshgb-ink) 18%, transparent);
  border-radius: 12px;
  color: var(--dshgb-muted);
  font-size: 12px;
}
.dshgb-dict-empty-mark { display: grid; place-items: center; flex: none; width: 32px; height: 32px; border-radius: 9px; background: var(--dshgb-tint); color: var(--dshgb-accent); }
.dshgb-dict-item { min-width: 0; }
.dshgb-dict-row {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 10px;
  border-radius: 10px;
  transition: background 0.15s var(--dshgb-ease);
}
.dshgb-dict-row:hover { background: var(--dshgb-hover); }
.dshgb-dict-main { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.dshgb-dict-line { display: flex; align-items: center; flex-wrap: wrap; gap: 6px; min-width: 0; }
.dshgb-dict-badge {
  flex: none;
  padding: 1px 8px;
  border-radius: 999px;
  background: var(--dshgb-tint);
  color: var(--dshgb-accent-ink);
  font-size: 10.5px;
  font-weight: 600;
}
.dshgb-dict-note { display: inline-flex; align-items: baseline; gap: 4px; min-width: 0; color: var(--dshgb-muted); font-size: 11px; overflow-wrap: anywhere; }
.dshgb-dict-meta-tag { flex: none; color: var(--dshgb-muted); font-size: 10px; letter-spacing: 0.02em; opacity: 0.8; }
.dshgb-dict-effect { display: flex; align-items: baseline; flex-wrap: wrap; gap: 4px; min-width: 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.45; }
.dshgb-dict-effect-value { min-width: 0; overflow-wrap: anywhere; color: color-mix(in oklch, var(--dshgb-ink) 72%, var(--dshgb-muted)); }
.dshgb-dict-effect-value[data-warn="true"] { color: var(--dshgb-accent-ink); }
.dshgb-dict-actions { display: flex; align-items: center; gap: 2px; flex: none; }
.dshgb-dict-action {
  height: 24px;
  padding: 0 7px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--dshgb-muted);
  font: inherit;
  font-size: 11px;
  cursor: pointer;
}
.dshgb-dict-action:hover { background: var(--dshgb-hover); color: var(--dshgb-ink); }
.dshgb-dict-action:focus-visible, .dshgb-dict-addtoggle:focus-visible { outline: 2px solid var(--dshgb-accent); outline-offset: 2px; }

/* The one form shared by adding a term and editing a row. */
.dshgb-dict-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 10px;
  padding: 14px;
  border: 1px solid var(--dshgb-line);
  border-radius: 12px;
  background: color-mix(in oklch, var(--dshgb-muted) 4%, transparent);
}
.dshgb-dict-item .dshgb-dict-form { margin-top: 0; }
.dshgb-dict-form-title { margin: 0; font-size: 12.5px; font-weight: 650; }
.dshgb-dict-form-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px 12px; }
.dshgb-dict-field { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dshgb-dict-field-wide { grid-column: 1 / -1; }
.dshgb-dict-label { color: var(--dshgb-ink); font-size: 11.5px; font-weight: 600; }
.dshgb-dict-field-hint { color: var(--dshgb-muted); font-size: 10.5px; line-height: 1.45; }
.dshgb-dict-field-error { margin: 0; color: var(--dshgb-accent-ink); font-size: 11px; line-height: 1.45; }
.dshgb-dict-field .dshgb-select { display: flex; min-width: 0; }
.dshgb-dict-field .dshgb-select-trigger { height: 32px; width: 100%; min-width: 0; }
.dshgb-dict-form-foot { display: flex; flex-direction: column; gap: 8px; }
.dshgb-dict-form-actions { display: flex; justify-content: flex-end; gap: 6px; flex-wrap: wrap; }
.dshgb-dict-form .dshgb-settings-btn { height: 30px; padding: 0 12px; font-size: 11.5px; }
.dshgb-dict-primary { background: var(--dshgb-accent); border-color: var(--dshgb-accent); color: #fff; font-weight: 600; }
.dshgb-dict-primary:hover { background: color-mix(in oklch, var(--dshgb-accent) 88%, #000); color: #fff; }
.dshgb-dict-addtoggle {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 34px;
  padding: 0 12px;
  border: 1px dashed color-mix(in oklch, var(--dshgb-ink) 20%, transparent);
  border-radius: 10px;
  background: transparent;
  color: var(--dshgb-accent-ink);
  font: inherit;
  font-size: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.15s var(--dshgb-ease), border-color 0.15s var(--dshgb-ease);
}
.dshgb-dict-addtoggle:hover { background: var(--dshgb-tint); border-color: color-mix(in oklch, var(--dshgb-accent) 45%, transparent); }
.dshgb-dict-plus { font-size: 14px; line-height: 1; }
.dshgb-dict-confirm {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 12px 14px;
  border: 1px solid color-mix(in oklch, var(--dshgb-accent) 30%, transparent);
  border-radius: 12px;
  background: color-mix(in oklch, var(--dshgb-accent) 6%, transparent);
}
.dshgb-dict-confirm-title { font-size: 12.5px; font-weight: 650; }
.dshgb-dict-confirm-text { margin: 0; font-size: 11.5px; line-height: 1.5; }
.dshgb-dict-confirm-note { margin: 0; color: var(--dshgb-muted); font-size: 11px; line-height: 1.45; }
.dshgb-dict-confirm-actions { display: flex; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.dshgb-dict-confirm-actions .dshgb-settings-btn { height: 28px; padding: 0 11px; font-size: 11.5px; }
.dshgb-dictionary-notice { margin: 0; color: var(--dshgb-accent-ink); font-size: 11.5px; line-height: 1.4; }
.dshgb-dictionary-io { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px; }
.dshgb-dictionary-io .dshgb-settings-btn { border: 1px solid var(--dshgb-line); border-radius: 8px; height: 30px; padding: 0 11px; font-size: 11.5px; transition: border-color 0.2s var(--dshgb-ease), background 0.2s var(--dshgb-ease); }
.dshgb-dictionary-io .dshgb-settings-btn:hover:not([disabled]) { border-color: color-mix(in oklch, var(--dshgb-accent) 45%, transparent); }
.dshgb-dict-clearbtn { color: var(--dshgb-muted); margin-left: auto; }

@media (prefers-reduced-motion: reduce) {
  .dshgb-page-card, .dshgb-page-stat, .dshgb-page-record, .dshgb-set-card { animation: none; }
  .dshgb-page-card:hover, .dshgb-page-stat:hover, .dshgb-page-quick-card:hover, .dshgb-set-card:hover, .dshgb-set-cat:hover, .dshgb-set-style:hover { transform: none; }
  .dshgb-page-card::after { display: none; }
  .dshgb-page-card, .dshgb-page-stat, .dshgb-set-card, .dshgb-page-quick-card, .dshgb-set-cat, .dshgb-set-style { transition: none; }
  .dshgb-dict-row, .dshgb-dict-addtoggle, .dshgb-dictionary-input { transition: none; }
}

@media (max-width: 980px) {
  .dshgb-page-stats { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .dshgb-page-grid { grid-template-columns: 1fr; }
  .dshgb-set-styles { grid-template-columns: 1fr; }
}
@media (max-width: 680px) {
  .dshgb-page-hero { grid-template-columns: 1fr; }
  .dshgb-page-stats, .dshgb-page-stats-3 { grid-template-columns: 1fr; }
  .dshgb-dict-form-grid { grid-template-columns: 1fr; }
}
`;
		/** Inject the stylesheet once; safe to call from every mount. */
		function ensureStyles$1() {
			if (typeof document === "undefined") return;
			if (document.querySelector(`style[${STYLE_ATTR}]`) !== null) return;
			const style = document.createElement("style");
			style.setAttribute(STYLE_ATTR, "");
			style.textContent = GLASSBOX_CSS;
			document.head.appendChild(style);
		}
		/** Remove the stylesheet (plugin unload). */
		function removeStyles() {
			if (typeof document === "undefined") return;
			for (const style of document.querySelectorAll(`style[${STYLE_ATTR}]`)) style.remove();
		}
		// src/client/ui/RedactBar.tsx
		/** Drafts longer than this are never auto-scanned (design §7.4). */
		const MAX_AUTO_SCAN_CHARS$1 = 524288;
		/** Vertical gap between the bar's bottom edge and the composer card's top edge. */
		const BAR_GAP = 10;
		/** dsh-cost's whale rises ~30px above the card; clear it when its seat exists. */
		const BAR_GAP_WITH_WHALE = 42;
		/**
		* The clipboard an action writes to: the injected sink wins; otherwise the
		* host page's `navigator.clipboard` (guarded — insecure contexts and jsdom may
		* not expose it). The production registration also injects it explicitly.
		*/
		function resolveClipboard(explicit) {
			if (explicit !== void 0) return explicit;
			try {
				return typeof navigator === "undefined" ? void 0 : navigator.clipboard;
			} catch {
				return;
			}
		}
		/** Debounce window for draft scans. */
		const DEBOUNCE_MS$1 = 250;
		/** Stable identity of one display group (category + rule + exact value). */
		function groupKey(group) {
			return `${group.category}\u0000${group.ruleId}\u0000${group.value}`;
		}
		/**
		* The composer card the bar should sit on: the visible card closest to the
		* viewport bottom (the resident composer in a conversation, the hero card
		* otherwise). Sidebars and the right panel move/resize it; callers remeasure.
		*/
		function findComposerCard() {
			if (typeof document === "undefined") return null;
			const cards = Array.from(document.querySelectorAll("[data-composer-card]"));
			let best = null;
			let bestBottom = -Infinity;
			for (const card of cards) {
				const rect = card.getBoundingClientRect();
				if (rect.width <= 0 || rect.height <= 0) continue;
				if (rect.bottom <= 0 || rect.top >= window.innerHeight) continue;
				if (getComputedStyle(card).visibility === "hidden") continue;
				if (rect.bottom > bestBottom) {
					bestBottom = rect.bottom;
					best = card;
				}
			}
			return best;
		}
		/** Shield glyph matching the host's line-icon language. */
		function ShieldIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M12 3l7 3v5.4c0 4.2-2.9 7.4-7 8.6-4.1-1.2-7-4.4-7-8.6V6l7-3z",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinejoin: "round"
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M9 12l2 2 4-4",
					stroke: "currentColor",
					strokeWidth: "1.8",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})]
			});
		}
		/** Applied-state glyph: the same line weight, no emoji. */
		function CheckIcon() {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M5 12.5l4.2 4.2L19 7",
					stroke: "currentColor",
					strokeWidth: "2",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		/**
		* Builds the persisted items for one action: masked previews only (up to three
		* distinct values per group) and the placeholder of the group's first hit.
		*/
		function recordItems(groups, replacements) {
			const byHit = /* @__PURE__ */ new Map();
			for (const replacement of replacements) byHit.set(replacement.hit, replacement);
			const items = [];
			for (const group of groups) {
				const first = group.hits[0];
				const replacement = first === void 0 ? void 0 : byHit.get(first);
				if (replacement === void 0) continue;
				const previews = [];
				for (const hit of group.hits) {
					const preview = maskValue(group.category, hit.value);
					if (!previews.includes(preview)) previews.push(preview);
					if (previews.length >= 3) break;
				}
				items.push({
					category: group.category,
					ruleId: group.ruleId,
					count: group.count,
					previews,
					placeholder: replacement.placeholder
				});
			}
			return items;
		}
		/**
		* The detection bar above the composer.
		*
		* Reads the composer state through the slot's `useInput`, debounces 250ms,
		* and scans only while `phase === 'plain'`. Drafts above `MAX_AUTO_SCAN_CHARS`
		* are never auto-scanned; they get a manual-scan button instead. "Dismiss"
		* hides the bar until the draft revision changes; a settings change clears
		* the dismissal and rescans.
		*
		* Applying reads the freshest composer snapshot from a ref and refuses to act
		* on hits scanned from a different draft/revision: it rescans and shows a
		* notice instead, so a stale replacement can never write to the draft. When
		* the draft carries file references (`occurrences`), replacing the whole
		* draft would drop them — the bar copies the redacted text to the clipboard
		* instead. Every replace/copy writes at most one masked record.
		*/
		function RedactBar(props) {
			const { t, store } = props;
			const state = props.useInput?.((s) => s);
			const [groups, setGroups] = (0, react.useState)([]);
			/** The draft content the current groups were scanned from (staleness guard). */
			const [scannedFor, setScannedFor] = (0, react.useState)(null);
			/** The draft revision scanned with `scannedFor` (staleness guard). */
			const [scannedRev, setScannedRev] = (0, react.useState)(null);
			const [dismissedRev, setDismissedRev] = (0, react.useState)(null);
			const [expanded, setExpanded] = (0, react.useState)(false);
			/** Checkbox state per group, re-seeded from `defaultChecked` at each scan. */
			const [selection, setSelection] = (0, react.useState)({});
			/**
			* Groups the user dismissed for this session ("this is a false positive").
			* Keyed by rule + value, so the same value stays hidden across rescans but a
			* different value of the same rule still reports.
			*/
			const [ignored, setIgnored] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			/** Bumped on every scan/settings change so rows remount with fresh defaults. */
			const [version, setVersion] = (0, react.useState)(0);
			/** The result of the last successful replacement, kept for the summary + undo. */
			const [applied, setApplied] = (0, react.useState)(null);
			/** A transient translated-key notice (`dock.stale`, `dock.copied`). */
			const [notice, setNotice] = (0, react.useState)(null);
			/** Whether the receipt card is open. */
			const [receiptOpen, setReceiptOpen] = (0, react.useState)(false);
			const latest = (0, react.useRef)(void 0);
			const timer = (0, react.useRef)(null);
			const fallbackRecords = (0, react.useMemo)(() => {
				const options = {};
				if (props.now !== void 0) options.now = props.now;
				if (props.id !== void 0) options.id = props.id;
				return createRecordStore(null, options);
			}, [props.now, props.id]);
			(0, react.useEffect)(() => {
				latest.current = state;
			});
			(0, react.useEffect)(() => {
				ensureStyles$1();
			}, []);
			const [anchor, setAnchor] = (0, react.useState)(null);
			const [hasWhale, setHasWhale] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				if (typeof window === "undefined" || typeof document === "undefined") return;
				let frame = 0;
				let observed = null;
				const observer = typeof ResizeObserver === "function" ? new ResizeObserver(() => schedule()) : null;
				const measure = () => {
					frame = 0;
					const card = findComposerCard();
					if (observer !== null && observed !== card) {
						observer.disconnect();
						if (card !== null) observer.observe(card);
						observed = card;
					}
					if (card === null) {
						setAnchor(null);
						return;
					}
					const rect = card.getBoundingClientRect();
					const left = Math.max(0, rect.left);
					const width = Math.max(240, Math.min(rect.width, window.innerWidth - left));
					const whale = document.querySelector(".dshCostWhaleSeat") !== null;
					setHasWhale(whale);
					const next = {
						left,
						width,
						bottom: window.innerHeight - rect.top + (whale ? BAR_GAP_WITH_WHALE : BAR_GAP),
						gap: whale ? BAR_GAP_WITH_WHALE : BAR_GAP
					};
					setAnchor((prev) => prev !== null && prev.left === next.left && prev.width === next.width && prev.bottom === next.bottom ? prev : next);
				};
				const schedule = () => {
					if (frame !== 0) return;
					frame = typeof requestAnimationFrame === "function" ? requestAnimationFrame(measure) : window.setTimeout(measure, 16);
				};
				schedule();
				const poll = window.setInterval(measure, 200);
				window.addEventListener("resize", schedule);
				window.addEventListener("scroll", schedule, true);
				const mutations = new MutationObserver(schedule);
				mutations.observe(document.body, {
					childList: true,
					subtree: true
				});
				return () => {
					if (frame !== 0) {
						if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(frame);
						else window.clearTimeout(frame);
					}
					window.clearInterval(poll);
					window.removeEventListener("resize", schedule);
					window.removeEventListener("scroll", schedule, true);
					observer?.disconnect();
					mutations.disconnect();
				};
			}, []);
			const barStyle = anchor === null ? void 0 : {
				left: `${anchor.left}px`,
				width: `${anchor.width}px`,
				right: "auto",
				bottom: `${anchor.bottom}px`
			};
			/**
			* The store an action writes to: an injected facade wins; otherwise a
			* session-only fallback unless the user chose `records: 'off'`.
			*/
			const recordsForAction = () => props.records ?? (store.get().records === "off" ? null : fallbackRecords);
			const runScan = (draft, draftRev) => {
				const settings = store.get();
				const nextGroups = groupHits(scanDraft(draft, {
					categories: settings.categories,
					highEntropy: settings.highEntropy,
					...props.dictionary !== void 0 && props.dictionary.get().length > 0 ? { dictionary: props.dictionary.get() } : {}
				})).filter((group) => !ignored.has(groupKey(group)));
				const nextSelection = {};
				for (const group of nextGroups) nextSelection[groupKey(group)] = group.defaultChecked;
				setGroups(nextGroups);
				setScannedFor(draft);
				setScannedRev(draftRev);
				setSelection(nextSelection);
				setVersion((v) => v + 1);
			};
			const debouncedScan = () => {
				const snapshot = latest.current;
				if (snapshot === void 0) return;
				if (!store.get().enabled || snapshot.phase !== "plain") return;
				if (snapshot.draft.length > 524288) return;
				runScan(snapshot.draft, snapshot.draftRev);
			};
			const scheduleScan = () => {
				if (timer.current !== null) clearTimeout(timer.current);
				timer.current = setTimeout(() => {
					timer.current = null;
					debouncedScan();
				}, DEBOUNCE_MS$1);
			};
			(0, react.useEffect)(() => {
				scheduleScan();
				return () => {
					if (timer.current !== null) {
						clearTimeout(timer.current);
						timer.current = null;
					}
				};
			}, [
				state?.draft,
				state?.draftRev,
				state?.phase
			]);
			(0, react.useEffect)(() => {
				return store.subscribe(() => {
					setDismissedRev(null);
					setVersion((v) => v + 1);
					scheduleScan();
				});
			}, [store]);
			(0, react.useEffect)(() => {
				if (applied === null) return;
				if (state === void 0 || state.draft === applied.after) return;
				setApplied(null);
				setNotice("dock.undoUnavailable");
			}, [state?.draft, applied]);
			/**
			* Shared handler for both apply buttons. Uses the latest composer snapshot,
			* refuses stale hits, and writes exactly one record per action.
			*/
			const applySelected = () => {
				const snapshot = latest.current;
				if (snapshot === void 0) return;
				const latestDraft = snapshot.draft;
				const latestRev = snapshot.draftRev;
				if (groups.length === 0 || scannedFor !== latestDraft || scannedRev !== latestRev) {
					runScan(latestDraft, latestRev);
					setNotice("dock.stale");
					return;
				}
				const selectedGroups = groups.filter((group) => selection[groupKey(group)] ?? group.defaultChecked);
				if (selectedGroups.length === 0) return;
				const selectedHits = selectedGroups.flatMap((group) => group.hits).sort((a, b) => a.start - b.start || a.end - b.end);
				const settings = store.get();
				const { text, replacements } = buildReplacement(latestDraft, selectedHits, {
					style: settings.style,
					numberPlaceholders: settings.numberPlaceholders
				});
				const session = hashSessionId(props.sessionId ?? "");
				const target = recordsForAction();
				const items = recordItems(selectedGroups, replacements);
				if (snapshot.occurrences.length > 0) {
					const clipboard = resolveClipboard(props.clipboard);
					if (clipboard === void 0) {
						setNotice("dock.copyUnavailable");
						return;
					}
					let pending;
					try {
						pending = clipboard.writeText(text);
					} catch {
						setNotice("dock.copyUnavailable");
						return;
					}
					pending.then(() => {
						target?.append({
							session,
							via: "copy",
							items
						});
						setNotice("dock.copied");
					}, () => setNotice("dock.copyUnavailable"));
					return;
				}
				props.inputActions?.setDraft(text);
				const fingerprint = textFingerprint(text);
				const record = target?.append({
					session,
					via: "replace",
					items,
					fingerprint
				});
				const receiptItems = items.map((item) => {
					const group = selectedGroups.find((candidate) => candidate.category === item.category && candidate.ruleId === item.ruleId);
					return {
						category: item.category,
						masked: item.previews[0] ?? "",
						placeholder: item.placeholder,
						...group?.label !== void 0 ? { label: group.label } : {}
					};
				});
				const receipt = props.receipts?.append(props.sessionId ?? "", receiptItems, fingerprint) ?? null;
				const remaining = groups.filter((group) => !(selection[groupKey(group)] ?? group.defaultChecked));
				setApplied({
					before: latestDraft,
					after: text,
					recordId: record?.id ?? "",
					count: selectedGroups.length,
					remaining,
					hasReceipt: receipt !== null
				});
				setNotice(null);
			};
			/**
			* Hide one group for the rest of the session. The next scan re-runs and the
			* filter above drops it, so the bar reflects the user's judgement rather
			* than re-asking about the same value on every keystroke.
			*/
			const ignoreGroup = (group) => {
				const key = groupKey(group);
				setIgnored((prev) => {
					const next = new Set(prev);
					next.add(key);
					return next;
				});
				setGroups((prev) => prev.filter((candidate) => groupKey(candidate) !== key));
			};
			const undo = () => {
				if (applied === null) return;
				const snapshot = latest.current;
				if (snapshot === void 0 || snapshot.draft !== applied.after) return;
				props.inputActions?.setDraft(applied.before);
				if (applied.recordId !== "") recordsForAction()?.markUndone(applied.recordId);
				setApplied(null);
				setNotice(null);
			};
			if (props.useInput === void 0 || props.inputActions === void 0) return null;
			if (state === void 0) return null;
			if (!store.get().enabled) return null;
			const { draft, draftRev, phase } = state;
			if (phase !== "plain") return null;
			if (dismissedRev !== null && dismissedRev === draftRev) return null;
			const oversized = draft.length > MAX_AUTO_SCAN_CHARS$1;
			const host = typeof document === "undefined" ? null : document.body;
			const seat = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dshgb-seat",
				"aria-hidden": "true"
			});
			if (oversized && scannedFor !== draft && applied === null) {
				const manual = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "dshgb-scope",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "dshgb-bar",
						role: "status",
						"aria-live": "polite",
						style: barStyle,
						"data-whale": hasWhale ? "true" : void 0,
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-row",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-shield",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShieldIcon, {})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-head",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-title",
										children: t("dock.long")
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-actions",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshgb-btn dshgb-btn-primary",
										onClick: () => {
											const snapshot = latest.current;
											if (snapshot !== void 0 && snapshot.phase === "plain") runScan(snapshot.draft, snapshot.draftRev);
										},
										children: t("dock.scan")
									})
								})
							]
						})
					})
				});
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [seat, host === null ? manual : (0, react_dom.createPortal)(manual, host)] });
			}
			if (groups.length === 0 && applied === null && notice === null) return null;
			const chips = groups.map((group) => `${t(`category.${group.category}`)} ×${group.count}`);
			const hasOccurrences = state.occurrences.length > 0;
			const undoAvailable = applied !== null && draft === applied.after;
			const displayGroups = applied === null ? groups : applied.remaining;
			const appliedNow = applied !== null;
			const card = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dshgb-scope",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-bar",
					role: "status",
					"aria-live": "polite",
					style: barStyle,
					"data-whale": hasWhale ? "true" : void 0,
					"data-expanded": expanded ? "true" : void 0,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-row",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "dshgb-shield",
									"aria-hidden": "true",
									children: appliedNow ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CheckIcon, {}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ShieldIcon, {})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-head",
									children: appliedNow ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "dshgb-title",
										children: [
											t("dock.applied"),
											" ",
											applied.count,
											" ",
											t("dock.itemsUnit")
										]
									}), applied.remaining.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "dshgb-muted",
										children: [
											t("dock.remaining"),
											" ",
											applied.remaining.length,
											" ",
											t("dock.itemsUnit")
										]
									})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-title",
										children: t("dock.summary")
									}), chips.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-chips",
										children: chips.map((chip) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-chip",
											children: chip
										}, chip))
									})] })
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-actions",
									children: [
										!appliedNow && groups.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-btn dshgb-btn-primary",
											onClick: applySelected,
											children: hasOccurrences ? t("dock.copy") : t("dock.applyOne")
										}),
										!appliedNow && groups.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-btn",
											onClick: () => setExpanded((v) => !v),
											children: expanded ? t("dock.collapse") : t("dock.view")
										}),
										!appliedNow && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-btn",
											onClick: () => setDismissedRev(latest.current?.draftRev ?? null),
											children: t("dock.dismiss")
										}),
										appliedNow && applied.hasReceipt && props.receipts !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-btn",
											onClick: () => setReceiptOpen((v) => !v),
											children: receiptOpen ? t("dock.collapse") : t("receipt.view")
										}),
										appliedNow && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "dshgb-btn",
											onClick: undo,
											disabled: !undoAvailable,
											children: t("dock.undo")
										})
									]
								})
							]
						}),
						appliedNow && receiptOpen && props.receipts !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "dshgb-body",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ReceiptCard, {
								receipts: props.receipts.list(props.sessionId ?? ""),
								t,
								onClose: () => setReceiptOpen(false)
							})
						}),
						(hasOccurrences || notice !== null || expanded && displayGroups.length > 0) && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "dshgb-body",
							children: [
								hasOccurrences && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-hint",
									children: t("dock.chipsHint")
								}),
								notice !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-hint is-notice",
									children: t(notice)
								}),
								expanded && displayGroups.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-list",
									children: [displayGroups.map((group) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ItemRow, {
										group,
										t,
										defaultChecked: selection[groupKey(group)] ?? group.defaultChecked,
										onToggle: (checked) => setSelection((prev) => ({
											...prev,
											[groupKey(group)]: checked
										})),
										onIgnore: () => ignoreGroup(group)
									}, `${version}\u0000${groupKey(group)}`)), !appliedNow && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										className: "dshgb-btn dshgb-btn-primary dshgb-apply-inline",
										onClick: applySelected,
										children: hasOccurrences ? t("dock.copy") : t("dock.apply")
									})]
								})
							]
						})
					]
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [seat, host === null ? card : (0, react_dom.createPortal)(card, host)] });
		}
		// src/client/ui/PrivacyView.tsx
		/** How often the seam list is re-read while the tab is open. */
		const POLL_MS = 4e3;
		/** Category counts across the session's records, most frequent first. */
		function categoryTotals(records) {
			const counts = /* @__PURE__ */ new Map();
			for (const record of records) {
				if (record.undone === true) continue;
				for (const item of record.items) counts.set(item.category, (counts.get(item.category) ?? 0) + item.count);
			}
			return [...counts.entries()].sort((a, b) => b[1] - a[1]);
		}
		/**
		* The session's privacy timeline.
		*
		* Three things it answers, in the order a user asks them:
		*
		* 1. **What did I redact?** — the timeline of redaction actions, each with the
		*    masked value and the placeholder it became.
		* 2. **What crossed the wire anyway?** — seam observations from the host half,
		*    refreshed on a timer while the tab is open rather than behind a button.
		* 3. **Which message was it?** — a seam observation carries a fingerprint of
		*    the text it saw, and a receipt carries the fingerprint of the redacted
		*    draft it produced; a match means "this is the message you redacted".
		*    Observations with no matching receipt are the ones worth acting on: text
		*    left the machine without passing through the bar.
		*
		* Every value here is masked. The records store never holds a raw value and
		* the seam log never holds text at all, so this view cannot leak one.
		*/
		function PrivacyView({ t, records, seams, store, sessionId, gatewayPanel }) {
			const [records_, setRecords] = (0, react.useState)([]);
			const [observations, setObservations] = (0, react.useState)([]);
			const [tick, setTick] = (0, react.useState)(0);
			const [autoRefresh, setAutoRefresh] = (0, react.useState)(true);
			const mounted = (0, react.useRef)(true);
			(0, react.useEffect)(() => {
				mounted.current = true;
				return () => {
					mounted.current = false;
				};
			}, []);
			(0, react.useEffect)(() => {
				if (records === void 0 || sessionId === void 0) {
					setRecords([]);
					return;
				}
				setRecords(records.list(hashSessionId(sessionId)));
			}, [
				records,
				sessionId,
				tick
			]);
			const loadSeams = (0, react.useCallback)(async () => {
				if (seams === void 0 || sessionId === void 0) {
					setObservations([]);
					return;
				}
				if (store !== void 0 && !store.get().hostObserve) {
					setObservations([]);
					return;
				}
				const list = await seams.get(sessionId);
				if (mounted.current) setObservations(list);
			}, [
				seams,
				sessionId,
				store
			]);
			(0, react.useEffect)(() => {
				loadSeams();
				if (!autoRefresh) return;
				const timer = setInterval(() => {
					loadSeams();
				}, POLL_MS);
				return () => clearInterval(timer);
			}, [
				loadSeams,
				autoRefresh,
				tick
			]);
			if (records === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dshgb-privacy-view dshgb-scope",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "dshgb-privacy-empty",
					children: t("privacy.disabled")
				})
			});
			const totals = categoryTotals(records_);
			const actions = records_.filter((record) => record.undone !== true);
			const items = totals.reduce((sum, [, count]) => sum + count, 0);
			const unhandled = observations;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "dshgb-privacy-view dshgb-scope",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "dshgb-privacy-inner",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
							className: "dshgb-privacy-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-privacy-heading",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("privacy.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "dshgb-privacy-sub",
									children: t("privacy.subtitle")
								})]
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "dshgb-privacy-actions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									role: "switch",
									"aria-checked": autoRefresh,
									"aria-label": t("privacy.autoRefresh"),
									className: "dshgb-switch",
									onClick: () => setAutoRefresh((value) => !value),
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-switch-track",
										"aria-hidden": "true",
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "dshgb-switch-knob" })
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "dshgb-switch-label",
										children: t("privacy.autoRefresh")
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									className: "dshgb-btn",
									onClick: () => setTick((value) => value + 1),
									"aria-label": t("privacy.refresh"),
									children: t("privacy.refresh")
								})]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: "dshgb-pcard dshgb-privacy-overview",
							"aria-label": t("privacy.overview"),
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-privacy-kpis",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-privacy-kpi",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-privacy-kpi-value",
											children: actions.length
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshgb-privacy-kpi-text",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-privacy-kpi-label",
												children: t("privacy.kpi.actions")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-privacy-kpi-sub",
												children: t("privacy.kpi.items").replace("{n}", String(items))
											})]
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "dshgb-privacy-kpi",
										"data-tone": unhandled.length > 0 ? "warn" : void 0,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "dshgb-privacy-kpi-value",
											children: unhandled.length
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "dshgb-privacy-kpi-text",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-privacy-kpi-label",
												children: t("privacy.kpi.seams")
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-privacy-kpi-sub",
												children: t("privacy.kpi.seamsSub")
											})]
										})]
									})]
								}),
								unhandled.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-privacy-alert",
									role: "alert",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: t("privacy.alert.title") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("privacy.alert.body").replace("{n}", String(unhandled.length)) })]
								}),
								actions.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "dshgb-privacy-empty-box",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dshgb-privacy-empty-title",
										children: t("privacy.emptyTitle")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										className: "dshgb-privacy-empty-hint",
										children: t("privacy.emptyHint")
									})]
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [totals.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "dshgb-privacy-chips",
									children: totals.map(([category, count]) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
										className: "dshgb-chip",
										children: [
											t(`category.${category}`),
											" ×",
											count
										]
									}, category))
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
									className: "dshgb-privacy-timeline",
									children: actions.map((record) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
										className: "dshgb-privacy-entry",
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("time", {
												className: "dshgb-privacy-time",
												children: new Date(record.at).toLocaleString()
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "dshgb-privacy-via",
												children: t(`privacy.via.${record.via}`)
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
												className: "dshgb-privacy-items",
												children: record.items.map((item, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-privacy-cat",
														children: t(`category.${item.category}`)
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-privacy-preview",
														children: item.previews[0] ?? ""
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-privacy-arrow",
														"aria-hidden": "true",
														children: "→"
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "dshgb-privacy-placeholder",
														children: item.placeholder
													})
												] }, index))
											})
										]
									}, record.id))
								})] })
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(PrivacyFlow, {
							observations,
							t
						}),
						gatewayPanel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
							className: "dshgb-pcard dshgb-gateway-section",
							"aria-label": t("privacy.gatewaySection"),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("header", {
								className: "dshgb-pcard-head",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", { children: t("privacy.gatewaySection") })
							}), gatewayPanel]
						})
					]
				})
			});
		}
		// src/client/ui/ShieldBadge.tsx
		/** Debounce for the badge's own scan; matches the bar's rhythm. */
		const DEBOUNCE_MS = 250;
		/** Drafts above this are never scanned automatically (same rule as the bar). */
		const MAX_AUTO_SCAN_CHARS = 524288;
		/**
		* The composer's risk indicator: a small shield beside the send button that
		* says how many unhandled items the draft still carries.
		*
		* It exists because the bar's own "apply" button is easy to ignore — a user
		* finishes writing, presses Enter, and the sensitive value goes out. The badge
		* makes the outstanding count visible at the exact moment of sending, without
		* blocking anything: the public contract has no send interception, so this is
		* a nudge, not a gate.
		*
		* Rendering rules, in order:
		*  - nothing when the plugin is off, the phase is not `plain`, or the draft is
		*    empty (an empty draft has nothing to leak);
		*  - a muted shield with no count when the draft is clean;
		*  - an amber shield with the count when items are outstanding.
		*/
		function ShieldBadge(props) {
			const { t, store } = props;
			const state = props.useInput?.((s) => s);
			const [count, setCount] = (0, react.useState)(0);
			const latest = (0, react.useRef)(void 0);
			const timer = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				latest.current = state;
			});
			(0, react.useEffect)(() => {
				latest.current;
				if (timer.current !== null) clearTimeout(timer.current);
				timer.current = setTimeout(() => {
					timer.current = null;
					const current = latest.current;
					if (current === void 0) return;
					const settings = store.get();
					if (!settings.enabled || current.phase !== "plain" || current.draft === "") {
						setCount(0);
						return;
					}
					if (current.draft.length > MAX_AUTO_SCAN_CHARS) return;
					const hits = scanDraft(current.draft, {
						categories: settings.categories,
						highEntropy: settings.highEntropy
					});
					setCount(hits.filter((hit) => hit.defaultChecked).length);
				}, DEBOUNCE_MS);
				return () => {
					if (timer.current !== null) {
						clearTimeout(timer.current);
						timer.current = null;
					}
				};
			}, [
				state?.draft,
				state?.draftRev,
				state?.phase,
				store
			]);
			if (props.useInput === void 0) return null;
			if (state === void 0 || state.draft === "") return null;
			if (state.phase !== "plain") return null;
			if (!store.get().enabled) return null;
			const risky = count > 0;
			const label = risky ? t("badge.outstanding").replace("{n}", String(count)) : t("badge.clean");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
				className: "dshgb-badge",
				"data-risky": risky ? "true" : void 0,
				role: "status",
				"aria-live": "polite",
				title: label,
				"aria-label": label,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
					viewBox: "0 0 24 24",
					fill: "none",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
						d: "M12 3l7 3v5.4c0 4.2-2.9 7.4-7 8.6-4.1-1.2-7-4.4-7-8.6V6l7-3z",
						stroke: "currentColor",
						strokeWidth: "2",
						strokeLinejoin: "round"
					})
				}), risky && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "dshgb-badge-count",
					children: count
				})]
			});
		}
		// src/gateway/client/ConfigSection.ts
		/**
		* This plugin's configuration, drawn in two official places from one component
		* (docs/adr/0017, docs/adr/0018):
		*  - the bundle's detail page (`plugins.bundle.config`), inline, where the
		*    entry's form is taken from the settings mirror;
		*  - the plugin manager's row page (`plugins.row.config`), which hands the
		*    entry's `form` over itself.
		* Both write through the same revision-aware `mutate`, one write at a time
		* (writeQueue.ts), and both use the Web shell's own controls (configControls.ts).
		*
		* The fields are the everyday ones (fields.ts, docs/adr/0021), all volatile:
		* a change applies from the next model request, without remounting the plugin.
		* A change that sends content as it is or deletes kept data is confirmed
		* first, with the shell's RiskConfirmation.
		* Each group folds; a folded group's header says its state, and which groups
		* are open is kept in this browser.
		*
		* The state and the controls live in useGatewayConfig.ts; the merged DSHG
		* settings page uses the same hook, so a field behaves the same in both.
		*/
		/** Where the open groups are kept, so the page comes back as it was left. */
		const OPEN_KEY = "dsh-glassgate.config.open";
		/** The groups open on first visit: the masking switches. */
		const FIRST_OPEN = ["mask"];
		function readOpen() {
			try {
				const raw = JSON.parse(globalThis.localStorage?.getItem(OPEN_KEY) ?? "null");
				if (Array.isArray(raw)) return GROUPS.filter((g) => raw.includes(g));
			} catch {}
			return [...FIRST_OPEN];
		}
		function writeOpen(open) {
			try {
				globalThis.localStorage?.setItem(OPEN_KEY, JSON.stringify(open));
			} catch {}
		}
		/** Locale keys built from a field's name (they all exist: test/fields.test.ts checks them). */
		const key = (s) => s;
		function ConfigSection(props) {
			const { t } = props;
			const cfg = useGatewayConfig(props.ctx, props.t, props.form);
			const [open, setOpen] = (0, react.useState)(readOpen);
			const toggle = (g) => setOpen((was) => {
				const next = was.includes(g) ? was.filter((x) => x !== g) : GROUPS.filter((x) => x === g || was.includes(x));
				writeOpen(next);
				return next;
			});
			if (!cfg.form) return (0, react.createElement)("div", { className: "pgw-empty" }, t("cfg.unavailable"));
			const loading = cfg.ready ? null : (0, react.createElement)("div", {
				className: "pgw-cfg__desc",
				role: "status"
			}, t("cfg.loading"));
			const shown = Object.fromEntries(FIELDS.map((f) => [f.key, cfg.value(f.key)]));
			const group = (g) => {
				const fields = FIELDS.filter((f) => f.group === g);
				const name = t(key(`cfg.g.${g}`));
				const isOpen = open.includes(g);
				const parts = groupSummary(g, shown);
				const problem = fields.some((f) => cfg.note(f) !== void 0);
				const summary = cfg.ready ? [...parts.map((p, i) => (0, react.createElement)("span", {
					key: i,
					className: p.off ? "pgw-fold__part pgw-fold__part--off" : "pgw-fold__part"
				}, t(key(p.key), p.params))), problem ? (0, react.createElement)("span", {
					key: "problem",
					className: "pgw-fold__part pgw-fold__part--error"
				}, t("cfg.s.problem")) : null] : null;
				return (0, react.createElement)(Fold, {
					key: g,
					title: name,
					summary,
					open: isOpen,
					toggleLabel: t(isOpen ? "cfg.collapse" : "cfg.expand", { name }),
					onToggle: () => toggle(g)
				}, fields.map((f) => (0, react.createElement)(Row, {
					key: f.key,
					title: t(key(`cfg.f.${f.key}`)),
					titleId: `${cfg.ids}${f.key}`,
					hint: t(key(`cfg.f.${f.key}.hint`)),
					note: cfg.showHint(f),
					inline: inline(f),
					half: f.half === true
				}, cfg.control(f))));
			};
			return (0, react.createElement)(react.Fragment, null, (0, react.createElement)("section", {
				className: "pgw-cfg",
				"aria-busy": cfg.busy || void 0
			}, props.form ? null : (0, react.createElement)("h3", { className: "pgw-title" }, t("cfg.title")), cfg.failed ? (0, react.createElement)("div", {
				className: "pgw-notice pgw-notice--error",
				role: "alert"
			}, t("cfg.failed")) : null, loading, (0, react.createElement)("div", { className: "pgw-cfg__folds" }, GROUPS.map(group)), (0, react.createElement)("p", { className: "pgw-cfg__desc pgw-cfg__foot" }, t("cfg.applies"), " ", t("cfg.others"))), cfg.confirmation);
		}
		// src/gateway/client/ids.ts
		/** The names this client half registers under, apart so the tests can read them without loading the entry. */
		/** The bundle's package name: the page whose subject it is gets the card (test/card.test.ts checks it against package.json). */
		const PACKAGE = "dsh-glassgate";
		/** The row this bundle's patch inserts: its configuration page is keyed by it. */
		const ROW_ID = "dsh-glassgate";
		// src/gateway/client/styles.ts
		/**
		* The card's CSS, injected once; colours through the theme's --dsw-alias-*
		* tokens only, except the shell's hover card: it paints a fixed dark surface
		* (#2C2C2E) and leaves the content's colour to the page, so its text takes the
		* light palette the shell's own hover cards use (styles keep code in the
		* theme's code font, --ds-font-family-code, which dsh-client-ui-theme defines
		* and the shell's markdown uses).
		*/
		const MONO = "var(--ds-font-family-code,ui-monospace,monospace)";
		const CSS = `
.pgw-card{display:flex;flex-direction:column;gap:16px;padding:16px 20px 20px;border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);background:var(--dsw-alias-bg-layer-1,transparent);color:var(--dsw-alias-label-primary);font-size:13px}
.pgw-card--panel{box-sizing:border-box;width:min(calc(100% - 32px),var(--dsh-chat-content-width,920px));margin:0 auto;border:none;border-radius:0;background:transparent;padding:12px 0 20px}
.pgw-session{display:inline-flex;align-items:center;gap:8px;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);cursor:pointer}
.pgw-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.pgw-head__main{display:flex;align-items:center;gap:8px;flex-wrap:wrap;min-width:0}
.pgw-head__actions{display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-left:auto}
.pgw-head__actions>:first-child{margin-right:8px}
.pgw-title{font-size:15px;font-weight:600;line-height:22px;margin:0}
.pgw-meta{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}
.pgw-version{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);font-variant-numeric:tabular-nums}
.pgw-spacer{flex:1}
.pgw-mono{font-family:${MONO}}
.pgw-reset{display:inline-flex;align-items:center;gap:4px;color:var(--dsw-alias-label-secondary)}
@media (hover:hover){.pgw-reset:hover:not(:disabled){color:var(--dsw-alias-state-error-primary)}}
.pgw-empty{font-size:12px;color:var(--dsw-alias-label-tertiary)}
.pgw-empty--block{padding:24px 0;text-align:center}
.pgw-empty--diagram{display:flex;align-items:center;justify-content:center;min-height:clamp(280px,45vh,520px)}
.pgw-diagram{--pgw-diagram-accent:#686af5;display:flex;flex-direction:column;align-items:center;gap:10px;padding:8px 0 4px}
.pgw-diagram__svg{display:block;width:100%;max-width:520px;height:auto}
.pgw-diagram__box{fill:var(--dsw-alias-bg-layer-2);stroke:var(--dsw-alias-border-l1);stroke-width:1}
.pgw-diagram__gateway{fill:color-mix(in srgb,var(--pgw-diagram-accent) 10%,transparent);stroke:color-mix(in srgb,var(--pgw-diagram-accent) 55%,transparent);stroke-width:1}
.pgw-diagram__vendor{fill:color-mix(in srgb,var(--dsw-alias-state-success-primary) 9%,transparent);stroke:color-mix(in srgb,var(--dsw-alias-state-success-primary) 40%,transparent);stroke-width:1}
.pgw-diagram__title{fill:var(--dsw-alias-label-primary);font-size:12px;font-weight:500}
.pgw-diagram__sub{fill:color-mix(in srgb,var(--pgw-diagram-accent) 70%,var(--dsw-alias-label-secondary));font-size:10px}
.pgw-diagram__label{fill:var(--dsw-alias-label-tertiary);font-size:10px}
.pgw-diagram__chip{fill:var(--dsw-alias-state-warn-primary);font-size:10px;font-weight:600}
.pgw-diagram__out{fill:none;stroke:var(--pgw-diagram-accent);stroke-width:1.4}
.pgw-diagram__in{fill:none;stroke:var(--dsw-alias-label-tertiary);stroke-width:1.2}
.pgw-diagram__head-out{fill:var(--pgw-diagram-accent)}
.pgw-diagram__head-in{fill:var(--dsw-alias-label-tertiary)}
.pgw-diagram__note{max-width:520px;margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);text-align:center}
.pgw-diagram__hint{max-width:520px;margin:0;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);text-align:center}
.pgw-flash{font-size:12px;line-height:18px;padding:8px 12px;border-radius:8px;background:color-mix(in srgb,var(--dsw-alias-state-success-primary) 10%,transparent);color:var(--dsw-alias-label-primary)}
.pgw-flash--error{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
.pgw-notices{display:flex;flex-direction:column;gap:6px}
.pgw-notice{display:flex;align-items:flex-start;gap:8px;font-size:12px;line-height:18px;padding:8px 12px;border-radius:8px;color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 10%,transparent)}
.pgw-notice--error{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 10%,transparent)}
.pgw-notice__icon{flex:none;margin-top:2px;color:var(--dsw-alias-state-warn-primary)}
.pgw-notice--error .pgw-notice__icon{color:var(--dsw-alias-state-error-primary)}
.pgw-kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));border-radius:10px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
.pgw-kpi{display:flex;flex-direction:column;gap:2px;padding:12px 16px;box-shadow:-.5px 0 0 var(--dsw-alias-border-l2)}
.pgw-kpis--outbound{margin-top:8px}
.pgw-kpis--outbound .pgw-kpi__value{font-size:16px;line-height:24px}
.pgw-kpi__label{font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary);white-space:nowrap}
.pgw-kpi__value{font-size:22px;line-height:30px;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
.pgw-kpi__sub{font-size:11px;line-height:16px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.pgw-kpi--warn .pgw-kpi__value{color:var(--dsw-alias-state-warn-primary)}
.pgw-kpi--error .pgw-kpi__value{color:var(--dsw-alias-state-error-primary)}
.pgw-dists{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px}
.pgw-log__tabs{margin-top:14px}
.pgw-log__panel{display:flex;flex-direction:column;padding-top:10px}
.pgw-log__panel[hidden]{display:none}
.pgw-dist{display:flex;flex-direction:column;gap:10px;padding:12px 14px;border:.5px solid var(--dsw-alias-border-l2);border-radius:10px;min-width:0}
.pgw-section{display:flex;flex-direction:column;gap:8px}
.pgw-section__head{display:flex;align-items:baseline;gap:8px}
.pgw-section__title,.pgw-dist__title{display:flex;align-items:center;gap:4px;font-size:12px;font-weight:600;line-height:18px;color:var(--dsw-alias-label-secondary)}
.pgw-bar{display:flex;flex-direction:column;gap:4px;font-size:12px}
.pgw-bar__head{display:flex;justify-content:space-between;gap:8px}
.pgw-bar__head>*{min-width:0}
.pgw-bar__label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:${MONO};color:var(--dsw-alias-label-primary)}
.pgw-bar__label--hint{cursor:help}
.pgw-bar__value{flex:none;font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary)}
.pgw-bar__track{height:4px;border-radius:2px;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
.pgw-bar__fill{height:100%;border-radius:2px;background:var(--dsw-alias-state-business-primary)}
.pgw-recs{display:flex;flex-direction:column;border:.5px solid var(--dsw-alias-border-l2);border-radius:10px;overflow:hidden}
.pgw-recs__list{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}
.pgw-recs__item{display:flex;flex-direction:column}
.pgw-rec{box-sizing:border-box;display:grid;grid-template-columns:16px 76px 56px minmax(0,200px) minmax(0,1fr) 64px 64px;gap:8px;align-items:center;width:100%;min-height:40px;padding:6px 12px;font:inherit;font-size:12px;text-align:left;background:none;border:none;border-top:.5px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);cursor:pointer}
.pgw-rec--head{min-height:30px;border-top:none;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-tertiary);font-weight:500;cursor:default}
@media (hover:hover){.pgw-rec:not(.pgw-rec--head):hover{background:var(--dsw-alias-interactive-bg-hover)}}
.pgw-rec--open{background:var(--dsw-alias-bg-layer-2)}
.pgw-rec--zero{color:var(--dsw-alias-label-tertiary)}
.pgw-rec__chevron{color:var(--dsw-alias-label-tertiary);transition:transform .15s}
.pgw-rec--open .pgw-rec__chevron{transform:rotate(90deg)}
.pgw-rec__time{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.pgw-rec__step{font-variant-numeric:tabular-nums;color:var(--dsw-alias-label-tertiary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pgw-rec__where{display:flex;flex-direction:column;min-width:0;line-height:16px}
.pgw-rec__model,.pgw-rec__host,.pgw-rec__from{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pgw-rec__host{font-size:11px;color:var(--dsw-alias-label-tertiary)}
.pgw-rec__from{color:var(--dsw-alias-label-secondary)}
.pgw-rec__layer{font-size:10px;color:var(--dsw-alias-label-tertiary)}
.pgw-rec__num{min-width:0;text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.pgw-rec__dim{color:var(--dsw-alias-label-secondary)}
.pgw-rec__bad{color:var(--dsw-alias-state-error-primary);font-weight:600}
.pgw-rec__unknown{color:var(--dsw-alias-state-warn-primary);font-weight:500}
.pgw-detail{display:flex;flex-direction:column;gap:8px;padding:8px 12px 12px 36px;background:var(--dsw-alias-bg-layer-2);font-size:12px;overflow-x:auto;border-top:.5px solid var(--dsw-alias-border-l1)}
.pgw-values{border-collapse:collapse;width:100%}
.pgw-values th{text-align:left;font-weight:500;color:var(--dsw-alias-label-tertiary);padding:4px 12px 4px 0;border-bottom:.5px solid var(--dsw-alias-border-l2);white-space:nowrap}
.pgw-values td{padding:4px 12px 4px 0;white-space:nowrap;font-variant-numeric:tabular-nums}
.pgw-values__empty td{padding:12px 0;color:var(--dsw-alias-label-tertiary)}
.pgw-filter{display:inline-flex;align-items:center;gap:2px;padding:0;border:none;background:none;font:inherit;font-size:12px;line-height:18px;color:inherit;cursor:pointer}
@media (hover:hover){.pgw-filter:hover{color:var(--dsw-alias-label-primary)}}
.pgw-filter--on{color:var(--dsw-alias-label-primary);font-weight:600}
.pgw-filter__chevron{opacity:.7}
.pgw-dist__anchor{display:inline-flex;align-items:center;gap:4px;cursor:help}
.pgw-dist__info{color:var(--dsw-alias-label-tertiary)}
.pgw-hint{display:flex;flex-direction:column;gap:6px;font-size:12px;line-height:18px;text-align:left;color:#fff}
.pgw-hint__title{font-weight:600}
.pgw-hint__body,.pgw-hint__note{color:#cfd3d6}
.pgw-values__ctx td{padding:0 12px 8px 0;white-space:normal}
.pgw-values__ctx td>*{vertical-align:middle}
.pgw-ctx{display:flex;flex-direction:column;gap:2px}
.pgw-ctx__line{display:flex;flex-wrap:wrap;align-items:baseline}
.pgw-ctx__place{margin-right:6px;font-size:11px}
.pgw-ctx__path{margin-left:4px;font-size:11px;opacity:.7}
.pgw-ctx__more{font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
.pgw-ctx__text{flex:1 1 auto;min-width:0;font-size:12px;line-height:18px;letter-spacing:0;color:var(--dsw-alias-label-secondary);overflow-wrap:anywhere}
.pgw-ctx__mark{margin:0 1px;padding:0 2px;font-size:11px;border-radius:3px;background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 16%,transparent);color:var(--dsw-alias-label-primary)}
.pgw-recs-block{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.pgw-recs__head{display:flex;align-items:flex-start;justify-content:space-between;gap:8px;flex-wrap:wrap}
.pgw-recs__controls{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.pgw-pager{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:4px;margin-top:4px}
.pgw-pager__at{min-width:56px;text-align:center;font-variant-numeric:tabular-nums}
.pgw-pager__size{display:inline-flex;align-items:center;gap:2px;padding:0;border:none;background:none;font:inherit;font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary);cursor:pointer}
@media (hover:hover){.pgw-pager__size:hover{color:var(--dsw-alias-label-primary)}}
.pgw-pager__chevron{opacity:.7}
.pgw-pager__jump{display:inline-flex;align-items:center;gap:4px;margin-inline-start:4px}
.pgw-pager .pgw-pager__jump-input{box-sizing:border-box;width:56px;height:24px;min-height:24px;padding:0 4px;font-size:12px;line-height:22px;text-align:center;border-radius:6px;font-variant-numeric:tabular-nums}
.pgw-pager__error{flex-basis:100%;text-align:end;font-size:12px;line-height:18px;color:var(--dsw-alias-state-error-primary)}
@media (max-width:640px){.pgw-rec{grid-template-columns:16px 64px minmax(0,1fr) 56px 56px}.pgw-rec__from,.pgw-rec__step{display:none}.pgw-rec--head>:nth-child(3),.pgw-rec--head>:nth-child(5){display:none}}
.pgw-cfg{display:flex;flex-direction:column;gap:12px;container-type:inline-size}
.pgw-cfg__folds{display:flex;flex-direction:column;gap:8px}
.pgw-fold{border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg)}
.pgw-fold__heading{margin:0;font:inherit}
.pgw-fold__head{display:flex;align-items:center;gap:8px;width:100%;min-height:48px;padding:0 16px;border:0;border-radius:var(--dsw-radius-lg);background:none;font:inherit;text-align:start;color:var(--dsw-alias-label-primary);cursor:pointer}
.pgw-fold[data-open] .pgw-fold__head{border-end-start-radius:0;border-end-end-radius:0}
@media (hover:hover){.pgw-fold__head:hover{background:var(--dsw-alias-interactive-bg-hover)}}
.pgw-fold__head:focus-visible{outline:2px solid var(--dsw-alias-border-focus,currentColor);outline-offset:-2px}
.pgw-fold__chevron{flex:none;color:var(--dsw-alias-label-tertiary);transform:rotate(-90deg);transition:transform .15s ease}
.pgw-fold[data-open] .pgw-fold__chevron{transform:none}
@media (prefers-reduced-motion:reduce){.pgw-fold__chevron{transition:none}}
.pgw-fold__title{flex:none;font-size:14px;font-weight:500;line-height:22px}
.pgw-fold__summary{flex:0 1 auto;min-width:0;margin-inline-start:auto;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:12px;line-height:18px;color:var(--dsw-alias-label-tertiary)}
.pgw-fold__part+.pgw-fold__part::before{content:"·";margin:0 6px;color:var(--dsw-alias-label-tertiary)}
.pgw-fold__part--off{color:var(--dsw-alias-state-warn-label)}
.pgw-fold__part--error{color:var(--dsw-alias-state-error-primary)}
.pgw-fold__body{padding:0 16px;border-top:.5px solid var(--dsw-alias-border-l2);overflow:hidden}
.pgw-fold__grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);column-gap:32px;margin-bottom:-1px}
@container (max-width:600px){.pgw-fold__grid{grid-template-columns:minmax(0,1fr)}}
.pgw-cfg__row{grid-column:1/-1;display:flex;flex-direction:column;align-items:stretch;gap:10px;min-width:0;padding:16px 0;border-bottom:.5px solid var(--dsw-alias-border-l2)}
.pgw-cfg__row--half{grid-column:auto}
@container (max-width:600px){.pgw-cfg__row--half{grid-column:1/-1}}
.pgw-cfg__row--inline{flex-direction:row;align-items:center;justify-content:space-between;gap:24px}
.pgw-cfg__text{display:flex;flex:1 1 auto;flex-direction:column;gap:4px;min-width:0}
.pgw-cfg__name{color:var(--dsw-alias-label-primary);font-size:14px;font-weight:400;line-height:20px}
.pgw-cfg__desc{color:var(--dsw-alias-label-secondary);font-size:12px;font-weight:400;line-height:18px;white-space:pre-line}
.pgw-cfg__foot{margin:0;color:var(--dsw-alias-label-tertiary)}
.pgw-cfg__desc--error{color:var(--dsw-alias-state-error-primary)}
.pgw-cfg__control{display:flex;align-items:center;gap:8px;min-width:0;max-width:100%}
.pgw-cfg__row--inline .pgw-cfg__control{flex:none}
.pgw-select{display:inline-flex;align-items:center;gap:12px;height:36px;max-width:100%;padding:0 14px;border:none;border-radius:var(--dsw-radius-md);background:var(--dsw-alias-bg-module-platform);font:inherit;font-size:14px;line-height:22px;color:var(--dsw-alias-label-primary);cursor:pointer}
@media (hover:hover){.pgw-select:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover)}}
.pgw-select:disabled{cursor:default;opacity:.6}
.pgw-select__label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pgw-select__chevron{flex:none}
.pgw-cfg__list{display:flex;flex-direction:column;gap:8px;min-width:0;width:100%}
.pgw-cfg__add{display:flex;align-items:center;gap:8px;max-width:420px}
.pgw-cfg__input{flex:1 1 auto;min-width:0;width:240px}
.pgw-cfg__input--count{flex:none;width:96px}
.pgw-cfg__tags{display:flex;flex-wrap:wrap;gap:6px}
.pgw-cfg__tag{display:inline-flex;align-items:center;gap:4px;max-width:240px}
.pgw-cfg__tagText{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pgw-cfg__tagX{display:inline-flex;align-items:center;justify-content:center;padding:0;border:0;background:none;color:inherit;cursor:pointer;opacity:.6}
.pgw-cfg__tagX:hover:not(:disabled){opacity:1}
.pgw-cfg__tagX:disabled{opacity:.3;cursor:default}
.pgw-view{display:flex;flex-direction:column;gap:8px;margin-top:8px;padding-top:8px;border-top:1px solid var(--dsw-alias-border-l2)}
.pgw-view__scroll{max-height:420px;overflow:auto;border:1px solid var(--dsw-alias-border-l2);border-radius:6px;background:var(--dsw-alias-bg-layer-1,transparent)}
.pgw-view__table{border-collapse:collapse;width:100%;table-layout:fixed}
.pgw-view__table th{position:sticky;top:0;background:var(--dsw-alias-bg-layer-2);font-weight:500;color:var(--dsw-alias-label-tertiary);text-align:left;padding:4px 8px}
.pgw-view__table th:first-child,.pgw-view__n{width:44px}
.pgw-view__n{color:var(--dsw-alias-label-tertiary);text-align:right;font-variant-numeric:tabular-nums;padding:2px 8px;vertical-align:top}
.pgw-detail .pgw-view__code{font-family:${MONO};white-space:pre-wrap;word-break:break-all;padding:2px 8px;vertical-align:top;border-left:1px solid var(--dsw-alias-border-l2)}
.pgw-view__mark{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 18%,transparent);color:inherit;border-radius:3px;padding:0 2px}
.pgw-view__mark--agent{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 18%,transparent)}
.pgw-outbound{display:flex;flex-direction:column;gap:10px;padding-top:12px}
.pgw-outbound__head{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}
.pgw-outbound__summary{margin-inline-start:auto;font-variant-numeric:tabular-nums}
.pgw-outbound__table{display:flex;flex-direction:column;border:.5px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);overflow:hidden;background:var(--dsw-alias-bg-layer-1,transparent)}
.pgw-outbound__list{display:flex;flex-direction:column;margin:0;padding:0;list-style:none}
.pgw-outbound__item{display:flex;flex-direction:column;border-top:.5px solid var(--dsw-alias-border-l1)}
.pgw-outbound__row{display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr) 76px 68px minmax(0,1.1fr) 84px;gap:10px;align-items:center;min-height:38px;padding:6px 12px;font-size:12px}
.pgw-outbound__row--head{min-height:30px;border-top:none;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-tertiary);font-weight:500}
.pgw-outbound__host{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-primary)}
.pgw-outbound__methods{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pgw-outbound__item .pgw-outbound__methods{font-size:11px;color:var(--dsw-alias-label-secondary)}
.pgw-outbound__num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.pgw-outbound__item .pgw-outbound__bytes{color:var(--dsw-alias-label-secondary)}
.pgw-outbound__time{font-variant-numeric:tabular-nums;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.pgw-outbound__verdicts{display:flex;flex-wrap:wrap;gap:4px;min-width:0}
.pgw-outbound__verdict{display:inline-flex;align-items:center;padding:0 6px;border-radius:var(--dsw-radius-md,8px);font-size:11px;line-height:18px;white-space:nowrap;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary)}
.pgw-outbound__verdict--masked{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 12%,transparent);color:var(--dsw-alias-label-primary)}
.pgw-outbound__verdict--stream{background:color-mix(in srgb,var(--dsw-alias-state-business-primary) 8%,transparent);color:var(--dsw-alias-label-secondary)}
.pgw-outbound__verdict--egress{background:color-mix(in srgb,var(--dsw-alias-state-warn-primary) 12%,transparent);color:var(--dsw-alias-state-warn-primary)}
.pgw-outbound__verdict--refused{background:color-mix(in srgb,var(--dsw-alias-state-error-primary) 12%,transparent);color:var(--dsw-alias-state-error-primary)}
.pgw-outbound__paths{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;padding:0 12px 8px;font-size:11px;line-height:16px;color:var(--dsw-alias-label-tertiary)}
.pgw-outbound__paths-label{font-weight:500}
.pgw-outbound__path{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-secondary)}
.pgw-outbound__recent{display:flex;flex-direction:column;gap:6px}
.pgw-outbound__row--recent{grid-template-columns:84px 48px minmax(0,1fr) minmax(0,1.8fr) 64px}
.pgw-outbound__row--recent .pgw-outbound__time{text-align:start}
.pgw-outbound__item .pgw-outbound__method{color:var(--dsw-alias-label-secondary)}
@media (max-width:640px){.pgw-outbound__row{grid-template-columns:minmax(0,1.5fr) 76px minmax(0,1fr) 84px}.pgw-outbound__methods,.pgw-outbound__bytes{display:none}.pgw-outbound__row--recent{grid-template-columns:72px minmax(0,1fr) minmax(0,1.6fr) 64px}.pgw-outbound__method{display:none}}
`;
		const ID = "dsh-glassgate-styles";
		function ensureStyles() {
			if (typeof document === "undefined" || document.getElementById(ID)) return;
			const el = document.createElement("style");
			el.id = ID;
			el.textContent = CSS;
			document.head.appendChild(el);
		}
		// src/gateway/client/index.ts
		/**
		* dsh-glassgate client half:
		*  - the bundle's configuration, in the `plugins.bundle.config` slot of its
		*    detail page and the `plugins.row.config` slot of its row (docs/adr/0021);
		*  - the statistics card, in the `plugins.detail.section` slot of this
		*    bundle's detail page, under the page's own content;
		*  - the Privacy tab at the top of the session, in the `conversation.view`
		*    strip, while the config's showPanel is on (docs/adr/0017).
		*/
		/** Mounted by the merged client entry (src/client/index.ts). */
		function applyGatewayClient(ctx) {
			ensureStyles();
			const locale = ctx.locale;
			if (locale !== void 0) ctx.effect(() => locale.register("privacyGateway", DICTIONARIES) ?? void 0, "dsh-glassgate: dictionaries");
			const t = locale !== void 0 ? locale.bind(NS) : (key) => key;
			followConfigForms(ctx);
			ctx.effect(() => {
				const handle = ctx.slots.inject("plugins.detail.section", () => ctx.slots.register({
					name: "plugins.detail.section",
					id: "dsh-glassgate-stats",
					locale: NS
				}, (props) => props.subject?.kind === "bundle" && props.subject.pkg?.name === "dsh-glassgate" ? (0, react.createElement)(StatsCard, {
					ctx,
					t
				}) : null));
				return typeof handle === "function" ? handle : void 0;
			}, "dsh-glassgate: statistics card");
			ctx.effect(() => {
				const handle = ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({
					name: "plugins.bundle.config",
					key: PACKAGE,
					locale: NS
				}, (props) => props.view === "summary" ? t("cfg.title") : (0, react.createElement)(ConfigSection, {
					ctx,
					t
				})));
				return typeof handle === "function" ? handle : void 0;
			}, "dsh-glassgate: configuration (bundle page)");
			ctx.effect(() => {
				const handle = ctx.slots.inject("plugins.row.config", () => ctx.slots.register({
					name: "plugins.row.config",
					key: `${PACKAGE}#${ROW_ID}`,
					locale: NS
				}, (props) => props.view === "summary" ? t("cfg.title") : (0, react.createElement)(ConfigSection, {
					ctx,
					t,
					form: props.form
				})));
				return typeof handle === "function" ? handle : void 0;
			}, "dsh-glassgate: configuration (row page)");
		}
		// src/gateway/client/GatewayPanel.ts
		/**
		* The gateway's per-session card as it appears inside the merged Privacy
		* view. The gateway client used to register its own `conversation.view` tab;
		* the merged client keeps one Privacy tab and embeds this card in it.
		*/
		function GatewayPanel({ ctx, sessionId }) {
			const locale = ctx.locale;
			const t = locale !== void 0 ? locale.bind(NS) : (key) => key;
			return (0, react.createElement)(StatsCard, {
				ctx,
				t,
				panel: true,
				...sessionId === void 0 ? {} : { sessionId }
			});
		}
		// src/client/index.ts
		/** Slot services this client plugin cannot work without. */
		const inject = [
			"slots",
			"locale",
			"connection"
		];
		/** Plugin name as the client loader knows it (merged half of the gateway). */
		const name = "dsh-glassgate";
		/** The composer dock slot the detection bar lives in. */
		const DOCK = "conversation.input.dock";
		/** The page identity: sidebar entry id and the keyed `main` key. */
		const PANEL_ID = "dsh-glassbox";
		/** The composer toolbar slot just before the send action. */
		const INPUT_RIGHT = "conversation.input.right";
		/** The session's view-tab roster. */
		const CONVERSATION_VIEW = "conversation.view";
		/** localStorage access can throw (sandboxed webviews); degradation is in-memory. */
		function safeLocalStorage() {
			try {
				return typeof localStorage === "undefined" ? null : localStorage;
			} catch {
				return null;
			}
		}
		/**
		* The host page clipboard for the copy-only fallback. Guarded: insecure
		* contexts and test environments may not expose `navigator.clipboard`.
		*/
		function safeClipboard() {
			try {
				return typeof navigator === "undefined" ? void 0 : navigator.clipboard;
			} catch {
				return;
			}
		}
		/**
		* A records facade whose destination follows `settings.records` at call time,
		* so changing the setting takes effect immediately without rebuilding the
		* plugin. `'off'` appends to an unreachable store: callers still get a record
		* object back, but nothing is persisted or listed. Undo/clear reach both real
		* stores so a mode switch never strands a record.
		*/
		function createRecordsFacade(store, storage) {
			const retention = () => store.retention();
			const persistent = createRecordStore(storage, { retention });
			const session = createRecordStore(null, { retention });
			const ephemeral = createRecordStore(null, { retention });
			return {
				append(record) {
					const mode = store.get().records;
					if (mode === "persist") return persistent.append(record);
					if (mode === "session") return session.append(record);
					return ephemeral.append(record);
				},
				list(sessionHash) {
					const mode = store.get().records;
					if (mode === "persist") return persistent.list(sessionHash);
					if (mode === "session") return session.list(sessionHash);
					return [];
				},
				listAll() {
					const mode = store.get().records;
					if (mode === "persist") return persistent.listAll();
					if (mode === "session") return session.listAll();
					return [];
				},
				markUndone(recordId) {
					persistent.markUndone(recordId);
					session.markUndone(recordId);
					ephemeral.markUndone(recordId);
				},
				clear() {
					persistent.clear();
					session.clear();
					ephemeral.clear();
				},
				count() {
					return persistent.count() + session.count();
				}
			};
		}
		/**
		* Client plugin entry. Registration runs inside one `ctx.effect`, so plugin
		* unload disposes every contribution. Undeclared slots simply never fire —
		* `slots.inject` waits for the declaration instead of failing.
		*/
		function apply(ctx) {
			applyGatewayClient(ctx);
			ctx.effect(() => {
				const disposers = [];
				ensureStyles$1();
				disposers.push(removeStyles);
				if (ctx.locale !== void 0) disposers.push(ctx.locale.register(NS$1, {
					zh: zh_default,
					en: en_default
				}));
				const t = ctx.locale?.bind("glassbox") ?? ((key) => key);
				const storage = safeLocalStorage();
				const store = createSettingsStore(storage);
				let stopMirror;
				const bindComposerConfig = () => {
					stopMirror?.();
					stopMirror = void 0;
					const forms = configForms.get();
					if (forms === void 0) {
						store.bindConfig(void 0);
						return;
					}
					let mirror;
					try {
						mirror = forms.describe();
					} catch {
						mirror = void 0;
					}
					if (mirror === void 0) {
						store.bindConfig(void 0);
						return;
					}
					const resolve = () => {
						try {
							const view = mirror.getSnapshot().view;
							const ns = view === void 0 ? void 0 : findNamespace(view.namespaces);
							store.bindConfig(ns === void 0 ? void 0 : forms.get(ns));
						} catch {
							store.bindConfig(void 0);
						}
					};
					stopMirror = mirror.subscribe(resolve);
					Promise.resolve(mirror.ensure()).catch(() => {});
					resolve();
				};
				disposers.push(configForms.subscribe(bindComposerConfig), () => {
					stopMirror?.();
					store.bindConfig(void 0);
				});
				bindComposerConfig();
				const records = createRecordsFacade(store, storage);
				const dictionary = createDictionaryStore(storage, store);
				const receipts = createReceiptStore();
				const seams = createSeamClient();
				const clipboard = safeClipboard();
				disposers.push(ctx.slots.inject(DOCK, () => ctx.slots.register({
					name: DOCK,
					id: "glassbox",
					order: 20
				}, (props) => (0, react.createElement)(RedactBar, {
					...props,
					t,
					store,
					records,
					dictionary,
					receipts,
					...clipboard === void 0 ? {} : { clipboard }
				}))));
				disposers.push(ctx.slots.inject(INPUT_RIGHT, () => ctx.slots.register({
					name: INPUT_RIGHT,
					id: "glassbox-badge",
					order: 20
				}, (props) => (0, react.createElement)(ShieldBadge, {
					...props,
					t,
					store
				}))));
				disposers.push(ctx.slots.inject(CONVERSATION_VIEW, () => ctx.slots.register({
					name: CONVERSATION_VIEW,
					id: "glassbox-privacy",
					order: 60,
					label: () => t("privacy.tab")
				}, (props) => (0, react.createElement)(PrivacyView, {
					...props,
					t,
					records,
					seams,
					store,
					gatewayPanel: (0, react.createElement)(GatewayPanel, {
						ctx,
						...props.sessionId === void 0 ? {} : { sessionId: props.sessionId }
					})
				}))));
				disposers.push(ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
					name: "sidebar.panellist",
					id: PANEL_ID,
					order: 40,
					label: () => t("nav")
				}, GlassboxIcon)));
				const sessions = ctx.get?.("sessions");
				const sessionSource = createSessionSource(sessions);
				const gatewayT = ctx.locale !== void 0 ? ctx.locale.bind("privacyGateway") : (key) => key;
				const gatewayCtx = ctx;
				const gatewayFeed = async () => {
					try {
						const result = await fetchOverview(gatewayCtx, 200);
						return result.ok ? result.value.recent : void 0;
					} catch {
						return;
					}
				};
				disposers.push(ctx.slots.inject("main", () => ctx.slots.register({
					name: "main",
					key: PANEL_ID,
					label: () => t("nav")
				}, () => (0, react.createElement)(GlassboxPage, {
					t,
					store,
					records,
					dictionary,
					seams,
					sessionSource,
					gatewaySettings: {
						ctx: gatewayCtx,
						t: gatewayT
					},
					gatewayRecords: (0, react.createElement)(GatewayPanel, { ctx: gatewayCtx }),
					clearGatewayRecords: async () => (await resetData(gatewayCtx)).ok,
					gatewayFeed
				}))));
				return () => {
					for (const dispose of disposers) dispose();
				};
			}, "dsh-glassbox: client registration");
		}
		exports.apply = apply;
		exports.inject = inject;
		exports.name = name;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map