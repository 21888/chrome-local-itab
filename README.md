# Local iTab

[简体中文](README.md) · [English](README.en.md) · [Español](README.es-ES.md)

一个以本地数据为中心的 Chrome 新标签页：搜索、常用网站和自己的小看板放在一处，打开即用。

**离线优先 · 分类快捷方式与分组 · 二十一种模版 · 本地 AI 资料库 · 可选同步与备份**

无需构建，也无需注册账号。时钟、快捷方式、本地图片和手动填写的卡片都可离线使用；网络搜索、打开网站和可选的云端 / 模型功能才需要联网。

[界面预览](#preview) · [安装](#install) · [功能](#features) · [隐私与备份](#privacy) · [开发](#development)

<a id="preview"></a>

## 界面预览

1.1.162 实拍（Chrome for Testing，1440 × 900，未裁切修饰；快捷方式为合成示例）。

| 中文浅色 | 英文深色 |
| --- | --- |
| ![1.1.162 中文浅色首页：分类、搜索与包含分组的快捷方式网格](docs/screenshots/release-1.1.162/dashboard-light-zh.png) | ![1.1.162 英文深色首页](docs/screenshots/release-1.1.162/dashboard-dark-en.png) |
| ![1.1.162 中文浅色：展开的 Docs 快捷方式分组](docs/screenshots/release-1.1.162/group-light-zh.png) | ![1.1.162 英文深色：展开的 Docs 快捷方式分组](docs/screenshots/release-1.1.162/group-dark-en.png) |

上排为首页（分类侧栏、时钟、搜索与快捷方式网格），下排为展开的快捷方式分组。界面跟随系统切换浅色 / 深色。[截图来源与校验](docs/screenshots/release-1.1.162/capture-metadata.json)

<details>
<summary>历史版本截图（模版、AI 资料库、工作空间、小工具）</summary>

以下截图保留各自拍摄时的版本，不代表当前界面。每组的拍摄条件见对应的来源记录。

**1.1.118 · 首页、发现网站、本地提示词审阅、AI 收藏** · [来源](docs/screenshots/release-1.1.118/capture-metadata.json)

![1.1.118 中文浅色首页](docs/screenshots/release-1.1.118/dashboard-light-zh.jpg)
![1.1.118 中文网站发现](docs/screenshots/release-1.1.118/navigation-overview-light-zh.jpg)
![1.1.118 中文本地提示词审阅](docs/screenshots/release-1.1.118/ai-context-local-review-light-zh.jpg)
![1.1.118 英文深色收藏标签筛选](docs/screenshots/release-1.1.118/collections-tags-dark-en.jpg)

**1.1.35 / 1.1.36 · 提示词版本比较与结果草稿** · [比较验收](docs/qa/prompt-version-comparison/native-acceptance.md) · [草稿验收](docs/qa/exact-version-result-draft/native-acceptance.md)

![提示词版本比较](docs/qa/prompt-version-comparison/diff-light.jpg)
![精确版本结果草稿](docs/qa/exact-version-result-draft/unsaved-exact-v1-review.jpg)

**1.1.22 发布前 · 独立工作空间** · [验收范围](docs/workspaces-native-validation.md) · [来源](docs/qa/workspaces-native/captures.json)

![浅色 Folio：独立工作空间](docs/qa/workspaces-native/screenshots/05-folio-workspace-bar.jpg)
![浅色设置：工作空间管理与回收站](docs/qa/workspaces-native/screenshots/15-workspace-manager-light.jpg)
![深色首页：独立工作空间](docs/qa/workspaces-native/screenshots/16-workspace-dashboard-dark.jpg)
![510 像素窄窗口：工作空间选择器](docs/qa/workspaces-native/screenshots/18-workspace-picker-dark-narrow.jpg)

**1.1.14 · 版本与更新、新标签页** · [来源](docs/screenshots/release-1.1.14/capture-metadata.json)

![1.1.14 版本与更新](docs/screenshots/release-1.1.14/updates-backup-light-en.jpg)
![1.1.14 深色新标签页](docs/screenshots/release-1.1.14/newtab-dark-en.jpg)

**十二种扩展模版 · 浅色 / 深色总览** · [24 张独立截图](docs/template-gallery.zh-CN.md#截图画廊) · [来源](docs/screenshots/templates/capture-manifest.json)

![十二种模版浅色总览](docs/screenshots/templates/overview-light.png)
![十二种模版深色总览](docs/screenshots/templates/overview-dark.png)

**A 澄明 / B 墨序 / C 拾页 · 原有模版与自由布局**

![A 澄明浅色](docs/screenshots/clarity-light-grid.png)
![A 澄明深色](docs/screenshots/clarity-dark-grid.png)
![B 墨序浅色](docs/screenshots/graphite-light-grid.png)
![B 墨序深色](docs/screenshots/graphite-dark-grid.png)
![C 拾页浅色](docs/screenshots/folio-light-grid.png)
![C 拾页深色](docs/screenshots/folio-dark-grid.png)
![A 澄明自由布局](docs/screenshots/free-layout.png)

**小工具（1.1.7 前后）** · [待办 / 专注](docs/screenshots/tasks-focus-1.1.7/capture-metadata.json) · [撤销完成 / 计算器](docs/screenshots/completion-calculator-1.1.7/capture-metadata.json) · [功能截图](docs/screenshots/current-features/capture-manifest.json) · [网站菜单](docs/screenshots/shortcut-menu/capture-metadata.json)

![待办与专注](docs/screenshots/tasks-focus-1.1.7/tasks-focus-light-zh.png)
![未保存专注时长](docs/screenshots/tasks-focus-1.1.7/tasks-focus-draft-dark-en.png)
![撤销完成（中文）](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-zh.jpg)
![撤销完成（英文）](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-en.jpg)
![计算器科学记数法](docs/screenshots/completion-calculator-1.1.7/calculator-scientific-light-en.jpg)
![浅色待办筛选](docs/screenshots/current-features/tasks-filter-light.png)
![深色待办](docs/screenshots/current-features/tasks-filter-dark.png)
![搜索框本地计算](docs/screenshots/current-features/calculator.png)
![书签导入预览](docs/screenshots/current-features/bookmark-preview.png)
![网站更多操作菜单](docs/screenshots/shortcut-menu/more-light-wide.png)
![深色窄屏网站菜单](docs/screenshots/shortcut-menu/more-dark-narrow.png)

**便笺导入、月历、倒计时** · [便笺](docs/screenshots/scratchpad-import/capture-metadata.json) · [月历](docs/screenshots/month-calendar/capture-metadata.json) · [倒计时](docs/screenshots/countdown/capture-metadata.json)

![便笺 TXT 导入（浅色）](docs/screenshots/scratchpad-import/scratchpad-import-light-wide.png)
![便笺 TXT 导入（深色）](docs/screenshots/scratchpad-import/scratchpad-import-dark-wide.png)
![月历浅色宽窗口](docs/screenshots/month-calendar/calendar-light-wide.png)
![月历深色窄窗口](docs/screenshots/month-calendar/calendar-dark-narrow.png)
![倒计时浅色](docs/screenshots/countdown/countdown-en-light-wide.png)
![倒计时深色](docs/screenshots/countdown/countdown-en-dark-wide.png)

</details>

<a id="install"></a>

## 安装

1. 下载并解压仓库源码（或克隆本仓库），无需构建。
2. 打开 `chrome://extensions/`，开启「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择**直接包含 `manifest.json` 的文件夹**（不要选 ZIP 或上级目录）。
4. 打开新标签页，添加常用网站，再到设置里调整外观、搜索和模块。

需要支持 Manifest V3 和 `navigator.locks` 的 Chrome。

### 升级已有的解压安装

1. 保存所有页面中的编辑，下载一份[完整本地备份](docs/complete-backup.zh-CN.md)，选择需要的已保存模块。普通设置 JSON 和 Drive 快照不包含个人模块。尚无完整备份的旧版请使用原有独立导出，并手动记录专注偏好；未保存草稿和计时会话不可迁移。便签请从包含要保留文本的原标签页导出，尤其是未保存或冲突草稿。
2. 从 GitHub Release 下载运行文件 ZIP，解压后将文件替换到**最初加载的固定文件夹内**。不要移除扩展，也不要另外加载新目录：目录变了扩展身份可能随之改变，原数据就读不到了。
3. 在 `chrome://extensions/` 点 Local iTab 的「重新加载」，再刷新已打开的新标签页和设置页，确认安装版本及原有数据。

「设置 → 隐私 → 版本与更新」可手动（或每天至多一次）检查 GitHub 新版本，但不会自动下载或安装。[版本检查与更新步骤](docs/version-updates.md)

<a id="features"></a>

## 功能

### 新标签页

- **搜索与直达**：Google、Bing、DuckDuckGo 或自定义模板（`%s` 代表关键词），也可直接输入网址。
- **本地计算器**：在搜索框以 `=` 开头，例如 `=(12+3)/2` → `7.5`。支持科学记数法、`×÷−`，可复制结果、续算，并保留本页最近 5 次记录；不联网、不保存。使用 JavaScript 浮点数（`=0.1+0.2` 得 `0.30000000000000004`），不适合精确财务计算；不支持百分比、变量或单位换算。[使用流程](docs/calculator-native-flow-validation.md)
- **分类快捷方式**：按分类筛选网站；网格（可拖拽排序）、自由摆放或吸附网格三种布局。每个网站都有「⋯」菜单，删除可撤销。[网站菜单与排序](docs/shortcut-order.md) · [撤销删除](docs/shortcut-undo.md)
- **快捷方式分组**：在网格布局中把一个网站拖到另一个上即可建组，也可把网站拖出来或拖进已有分组。组内每个网站都能单独或一键获取图标、自定义图标和排序；整组可以全部打开或解散。
- **自动获取图标**：直接读取网站声明的图标（局域网地址也可以），需按网站授权。
- **发现网站**：内置 149 个网站、18 个分类和 218 个用途标签，可搜索、筛选、复核来源后批量添加，浏览过程不联网。[网站库说明](docs/navigation-library.md)
- **查找已保存的网站**：在当前或全部工作空间里按标题、地址、分类查找。[说明](docs/shortcut-finder.zh-CN.md)
- **书签导入 / 导出**：预览并追加 Chrome、Edge、Firefox 的书签 HTML；也可把网站导出为书签 HTML。[导入](docs/bookmark-import.zh-CN.md) · [导出](docs/bookmark-export.md)

### 外观与布局

- **二十一种模版**，均有浅色 / 深色；可以先用真实内容试看，再决定是否应用。切换模版只改外观，不动网站和数据。[模版说明](docs/template-gallery.zh-CN.md) · [试看](docs/template-live-preview.md) · [新增六种布局](docs/dashboard-template-expansion.md)
- **卡片顺序与宽度**：自定义卡片顺序，或使用 1–4 列宽的自定义网格。[说明](docs/dashboard-card-layout.md#中文)
- **背景与样式**：模版背景、纯色或本地图片；列数、间距、图标和标题样式均可调整，模块可按需显示或隐藏。
- **设置搜索**：在六个设置标签页里查找设置项。[说明](docs/settings-search.md#中文)

### 时钟、日历与倒计时

- **主时钟时区**：点击首页时间可切换主时钟的时区，并在时间旁边最多再加四个时钟。
- **世界时钟卡片**：最多四个时区，完全离线；「比较时间」可拖动滑块、按 24 小时前后翻看，或输入本地时间预览，并复制比较摘要。[使用说明](docs/world-clocks.zh-CN.md) · [时间输入](docs/world-clock-time-entry-validation.md)
- **月历**：点时钟下方的「日历」查看月份，内置日期间隔计算。[月历指南](docs/month-calendar.zh-CN.md)
- **倒计时**：为一个里程碑显示剩余 / 已过天数，可按「从今天起 N 天」填日期，可复制、导出文本。[说明](docs/local-countdown.zh-CN.md)

### 效率工具（默认关闭，在「模块显示」中开启）

- **待办**：添加、编辑、筛选、置顶「下一件事」、调整顺序，批量添加 / 完成 / 重新打开 / 恢复，复制原文；误操作可撤销。[待办使用说明](docs/local-tasks.zh-CN.md)
- **专注计时器**：默认 25 / 5 分钟，可设 1–180 分钟；显示进度和预计结束时间，全部手动开始，无通知、无联网。[进度](docs/focus-stage-progress-validation.md) · [预计结束](docs/focus-expected-end-validation.md)
- **便签**：自动保存在本设备，多标签页冲突时保留草稿；支持查找、行数统计、复制选区，以及 TXT 导入 / 导出。[便签说明](docs/local-scratchpad.zh-CN.md)
- **轻量卡片**：天气、热榜、电影、一句话。内容由你手动维护，不会自动抓取实时数据。

<a id="local-ai"></a>

### 本地 AI 资料库

提示词库和 AI 收藏保存在当前设备，所有工作空间共用。**默认不调用任何模型、不上传内容**。

1. **提示词库**：保存标题、正文、分类、标签和 `{{变量}}`；正文有版本历史，可逐行比较两个版本，或从历史版本新建草稿。[提示词库指南](docs/prompt-library.zh-CN.md) · [版本比较](docs/prompt-version-comparison.md)
2. **填入变量**：手动填写，或把一条已保存收藏的正文审阅后填入。变量值只在本页临时保留。[摘录填入](docs/prompt-excerpt-variables.md#中文)
3. **保存结果**：把结果存为 AI 收藏，并关联到它所用的那个提示词版本；可以并排对比同一版本的多条结果。[收藏指南](docs/ai-collections.zh-CN.md) · [精确关联结果](docs/prompt-linked-results.md#中文)
4. **再次查找**：在新标签页统一搜索提示词和收藏。[搜索范围](docs/ai-library-search.md)

收藏还支持：网页右键把选中文字存为草稿（[说明](docs/selection-capture.md)）、摘录版本历史并排阅读（[说明](docs/collection-history-reading.md#中文)）、把筛选结果导出为 Markdown 合集（[说明](docs/collection-result-markdown-validation.md#中文)）、导入 / 恢复独立收藏 JSON（[说明](docs/collection-json-import.md#中文)）。

**AI 资料问答**：选中收藏摘录或便笺，写好问题，先在本地生成完整提示词审阅并复制，可直接粘贴到外部 AI 使用，不需要配置任何接口。外部 AI 返回的任务 JSON 也可以粘贴回来，逐条确认后加入待办。[流程与隐私边界](docs/ai-context-workflow.md) · [外部任务 JSON](docs/ai-context-external-tasks.md)

**可选：连接自己的模型**。支持兼容 OpenAI 接口的 HTTPS 服务。每次都会先展示接口地址和完整请求，单独授权该地址后再手动发送；密钥只暂存在对话框中，不写入存储或备份，服务商可能收费。

- [模型运行流程](docs/ai-model-workflow.md)：可选逐步显示回答，回答需手动保存。
- [对比模型](docs/ai-model-comparison.md)：同一份提示词发给一至两个连接，并排比较。
- [审核式提示词优化](docs/ai-prompt-refinement.md)：比较优化建议，确认接受后保存为新版本。

### 工作空间

- **独立工作空间**：把工作、学习、个人分开，各自保存网站、布局、外观、待办、便签、倒计时和专注状态；支持复制和回收站。它不是账号或安全隔离。[使用与恢复](docs/workspaces.zh-CN.md)
- **推荐工作空间**：只是一套模块显示组合（待办 / 专注计时器的开关），跟上面的独立数据空间是两回事。[说明](docs/workspace-presets.zh-CN.md)

<a id="privacy"></a>

## 数据、隐私与备份

数据主要保存在 `chrome.storage.local`，图标缓存在 IndexedDB。扩展不含分析或广告脚本。

| 行为 | 何时联网 |
| --- | --- |
| 搜索 | 提交搜索或打开网址时才访问对应服务 |
| 网站图标 | 点「自动获取」时按网站授权直接请求；后台刷新未授权的网站走 Google favicon 服务（「在线获取网站图标」默认关闭） |
| Chrome Sync | 默认关闭；开启后同步轻量配置，嵌入图片会被省略 |
| Google Drive | 需单独授权；手动备份快照，无定时备份 |
| 模型服务 | 仅在你审阅并点击发送后，访问你授权的地址 |

### 备份范围

| 内容 | 设置 JSON | Chrome Sync | Drive 快照 | [完整本地备份](docs/complete-backup.zh-CN.md) |
| --- | :-: | :-: | :-: | :-: |
| 网站、分类、外观、世界时钟 | ✓ | ✓（不含图片） | ✓ | ✓ |
| 本地图片 | ✓ | — | ✓ | ✓ |
| 待办、便签、倒计时、专注偏好 | — | — | — | ✓ |
| 提示词库、AI 收藏 | — | — | — | ✓ |

未保存的草稿和正在进行的专注计时不在任何备份中，本地数据和导出文件都未加密。卸载或清理数据前，请按[迁移清单](docs/migration.zh-CN.md)保存副本。

- **Google Drive**：快照存放在 Drive 的隐藏应用目录 `appDataFolder`（`drive.appdata` 权限），按电脑名称管理，每台电脑保留最近 20 个，单个上限 25 MiB。恢复前会先尝试把当前配置也备份一份。
- **兼容性**：带独立位置的备份使用格式 2，旧版导入可能丢弃这些字段。[说明](docs/layout-identities.md) 完整本地备份含 AI 收藏时为 schema 4，不含收藏但含提示词为 schema 3，仅工作区模块为 schema 2。
- **多标签页编辑**：只保存改动过的字段，遇到冲突会保留草稿并提示复核。[保存保护](docs/settings-save-safety.md)

### 扩展权限

见 [manifest.json](manifest.json)：

- `storage`、`unlimitedStorage`：保存配置和本地图片。
- `contextMenus`：右键把选中文字存为收藏草稿。
- `identity` 与 `https://www.googleapis.com/*`：可选的 Google Drive 备份。
- 可选 `https://www.google.com/*`：在线网站图标。
- 可选 `https://*/*`、`http://*/*`：自动获取网站图标、连接自选的模型服务。运行时只按具体主机申请，授权本身不会发送任何内容。
- 可选 `scripting`（仅用于 `https://claude.ai/*`）：[Claude 用量实验页](docs/claude-usage/EXPERIMENT.md)。

## 界面语言

扩展界面支持简体中文和英文（`_locales/`），跟随浏览器语言，默认回退英文；西班牙语目前只有文档翻译。新生成的默认分类和欢迎语会本地化，已保存或导入的内容不会被翻译。

<a id="development"></a>

## 开发

原生 JavaScript + CSS，Manifest V3，无依赖、无构建步骤。

```bash
# 回归测试
node --test tests/*.test.js

# JavaScript 语法检查
for file in *.js shared/*.js tests/*.js tests/helpers/*.js assets/*.js; do node --check "$file" || exit 1; done

# manifest 与语言资源 JSON 校验
node -e 'const fs=require("node:fs");for(const f of ["manifest.json",...fs.readdirSync("_locales").map(l=>"_locales/"+l+"/messages.json")])JSON.parse(fs.readFileSync(f,"utf8"));console.log("JSON OK")'

git diff --check
```

自动检查替代不了真实浏览器验证，发布前请按[发布检查清单](docs/release-checklist.md)实际操作一遍。

### 打包 ZIP

需要 Python 3.10+（只用标准库）：

```bash
python3 tools/package_extension.py --output dist/local-itab-current.zip
python3 tools/package_extension.py --verify dist/local-itab-current.zip
python3 -m unittest discover -s tests -p '*_test.py'
```

不加 `--output` 时生成 `dist/local-itab-<版本>.zip`，不会覆盖已有文件。只打包工具中 `RUNTIME_FILES` 列出的运行文件，新增依赖需同步更新该清单。输出可复现（固定时间戳、排序路径）。`--verify` 通过只代表打包正确，不代表浏览器测试通过。

### 提交与发布

- 每个功能或修复单独提交并推送到 `master`，普通提交不改 `manifest.json` 版本。
- 每 2～3 个功能提交后，用一个独立的发布提交将补丁版本加一，并编写 `docs/releases/<版本>.md`（中文说明 + 英文摘要）。
- CI 对每次 push 运行完整测试；只有发布提交会生成 tag、Release 和运行 ZIP。Chrome 商店按 UTC+08 每天最多提交一个版本，需手动提交。

详见 [GitHub 发布流程与恢复说明](docs/github-releases.md)。

### 代码结构

| 路径 | 内容 |
| --- | --- |
| `newtab.html/.css/.js` | 新标签页 |
| `options.html/.css/.js` | 设置与数据管理 |
| `collections.*`、`ai-context.js` | AI 收藏与资料问答 |
| `storage.js` | 存储、校验、导入导出、Chrome Sync |
| `drive-backup.js` | Google Drive 快照 |
| `favicon-cache.js` | 网站图标缓存 |
| `shared/` | 共享模块 |
| `_locales/` · `tests/` · `tools/` · `docs/` | 翻译 · 测试 · 打包工具 · 文档 |

## 许可

原有项目文档将许可证标为 MIT；仓库目前尚未包含独立的 `LICENSE` 文件。
