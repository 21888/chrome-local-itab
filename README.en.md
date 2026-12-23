# Local iTab

[简体中文](README.md) · [English](README.en.md) · [Español](README.es-ES.md)

A Chrome new tab page built around your local data: search, your favorite sites and a small personal dashboard in one place.

**Offline first · Categorized shortcuts and groups · Twenty-one templates · Local AI library · Optional sync and backup**

No build step and no account. The clock, shortcuts, local images and manually filled cards all work offline; only web search, opening sites and the optional cloud / model features need a network.

[Preview](#preview) · [Install](#install) · [Features](#features) · [Privacy & backup](#privacy) · [Development](#development)

<a id="preview"></a>

## Preview

Captured on 1.1.162 (Chrome for Testing, 1440 × 900, uncropped and unretouched; shortcuts are synthetic examples).

| Chinese, light | English, dark |
| --- | --- |
| ![1.1.162 Chinese light dashboard: categories, search and a shortcut grid with groups](docs/screenshots/release-1.1.162/dashboard-light-zh.png) | ![1.1.162 English dark dashboard](docs/screenshots/release-1.1.162/dashboard-dark-en.png) |
| ![1.1.162 Chinese light: the Docs shortcut group opened](docs/screenshots/release-1.1.162/group-light-zh.png) | ![1.1.162 English dark: the Docs shortcut group opened](docs/screenshots/release-1.1.162/group-dark-en.png) |

Top row: the dashboard (category sidebar, clock, search and shortcut grid). Bottom row: an opened shortcut group. The interface follows the system light / dark setting. [Capture sources and checksums](docs/screenshots/release-1.1.162/capture-metadata.json)

<details>
<summary>Earlier screenshots (templates, AI library, workspaces, tools)</summary>

These keep the version they were captured on and do not show the current interface. Each group links to its capture record.

**1.1.118 · Dashboard, Discover sites, local prompt review, AI collections** · [Sources](docs/screenshots/release-1.1.118/capture-metadata.json)

![1.1.118 Chinese light dashboard](docs/screenshots/release-1.1.118/dashboard-light-zh.jpg)
![1.1.118 Chinese Discover sites](docs/screenshots/release-1.1.118/navigation-overview-light-zh.jpg)
![1.1.118 Chinese local prompt review](docs/screenshots/release-1.1.118/ai-context-local-review-light-zh.jpg)
![1.1.118 English dark collections tag filter](docs/screenshots/release-1.1.118/collections-tags-dark-en.jpg)

**1.1.35 / 1.1.36 · Prompt version comparison and result draft** · [Comparison acceptance](docs/qa/prompt-version-comparison/native-acceptance.md) · [Draft acceptance](docs/qa/exact-version-result-draft/native-acceptance.md)

![Prompt version comparison](docs/qa/prompt-version-comparison/diff-light.jpg)
![Exact-version result draft](docs/qa/exact-version-result-draft/unsaved-exact-v1-review.jpg)

**Before 1.1.22 · Separate workspaces** · [Validation scope](docs/workspaces-native-validation.md) · [Sources](docs/qa/workspaces-native/captures.json)

![Light Folio: separate workspaces](docs/qa/workspaces-native/screenshots/05-folio-workspace-bar.jpg)
![Light settings: workspace manager and trash](docs/qa/workspaces-native/screenshots/15-workspace-manager-light.jpg)
![Dark dashboard: separate workspaces](docs/qa/workspaces-native/screenshots/16-workspace-dashboard-dark.jpg)
![510 px narrow window: workspace picker](docs/qa/workspaces-native/screenshots/18-workspace-picker-dark-narrow.jpg)

**1.1.14 · Version & updates, new tab** · [Sources](docs/screenshots/release-1.1.14/capture-metadata.json)

![1.1.14 Version & updates](docs/screenshots/release-1.1.14/updates-backup-light-en.jpg)
![1.1.14 dark new tab](docs/screenshots/release-1.1.14/newtab-dark-en.jpg)

**Twelve extra templates · light / dark overview** · [24 individual screenshots](docs/template-gallery.en.md#screenshot-gallery) · [Sources](docs/screenshots/templates/capture-manifest.json)

![Twelve templates, light overview](docs/screenshots/templates/overview-light.png)
![Twelve templates, dark overview](docs/screenshots/templates/overview-dark.png)

**A Clarity / B Graphite / C Folio · original templates and free layout**

![A Clarity light](docs/screenshots/clarity-light-grid.png)
![A Clarity dark](docs/screenshots/clarity-dark-grid.png)
![B Graphite light](docs/screenshots/graphite-light-grid.png)
![B Graphite dark](docs/screenshots/graphite-dark-grid.png)
![C Folio light](docs/screenshots/folio-light-grid.png)
![C Folio dark](docs/screenshots/folio-dark-grid.png)
![A Clarity free layout](docs/screenshots/free-layout.png)

**Tools (around 1.1.7)** · [Tasks / focus](docs/screenshots/tasks-focus-1.1.7/capture-metadata.json) · [Undo completion / calculator](docs/screenshots/completion-calculator-1.1.7/capture-metadata.json) · [Feature captures](docs/screenshots/current-features/capture-manifest.json) · [Site menu](docs/screenshots/shortcut-menu/capture-metadata.json)

![Tasks and focus timer](docs/screenshots/tasks-focus-1.1.7/tasks-focus-light-zh.png)
![Unsaved focus duration](docs/screenshots/tasks-focus-1.1.7/tasks-focus-draft-dark-en.png)
![Undo completion (Chinese)](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-zh.jpg)
![Undo completion (English)](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-en.jpg)
![Calculator with scientific notation](docs/screenshots/completion-calculator-1.1.7/calculator-scientific-light-en.jpg)
![Light tasks filter](docs/screenshots/current-features/tasks-filter-light.png)
![Dark tasks](docs/screenshots/current-features/tasks-filter-dark.png)
![Local calculation in the search box](docs/screenshots/current-features/calculator.png)
![Bookmark import preview](docs/screenshots/current-features/bookmark-preview.png)
![Site more-actions menu](docs/screenshots/shortcut-menu/more-light-wide.png)
![Dark narrow site menu](docs/screenshots/shortcut-menu/more-dark-narrow.png)

**Scratchpad import, month calendar, countdown** · [Scratchpad](docs/screenshots/scratchpad-import/capture-metadata.json) · [Calendar](docs/screenshots/month-calendar/capture-metadata.json) · [Countdown](docs/screenshots/countdown/capture-metadata.json)

![Scratchpad TXT import (light)](docs/screenshots/scratchpad-import/scratchpad-import-light-wide.png)
![Scratchpad TXT import (dark)](docs/screenshots/scratchpad-import/scratchpad-import-dark-wide.png)
![Month calendar, light wide window](docs/screenshots/month-calendar/calendar-light-wide.png)
![Month calendar, dark narrow window](docs/screenshots/month-calendar/calendar-dark-narrow.png)
![Countdown light](docs/screenshots/countdown/countdown-en-light-wide.png)
![Countdown dark](docs/screenshots/countdown/countdown-en-dark-wide.png)

</details>

<a id="install"></a>

## Install

1. Download and unzip the source (or clone this repository). Nothing to build.
2. Open `chrome://extensions/` and turn on **Developer mode**.
3. Click **Load unpacked** and pick **the folder that directly contains `manifest.json`** (not the ZIP, not a parent folder).
4. Open a new tab, add your sites, then adjust appearance, search and modules in Settings.

Requires a Chrome with Manifest V3 and `navigator.locks`.

### Upgrading an unpacked install

1. Save your edits in every open page and download a [complete local backup](docs/complete-backup.en.md), selecting the saved modules you need. Ordinary settings JSON and Drive snapshots exclude personal modules. Older versions without complete backup require the available separate exports and manually noted Focus preferences. Unsaved drafts and timer sessions cannot be migrated. Export Scratchpad from the existing tab containing the text you want to keep, especially an unsaved or conflicted draft.
2. Download the runtime ZIP from a GitHub Release, unzip it and replace the files **inside the same permanent folder originally loaded**. Do not remove the extension or load a new folder: a different folder can mean a different extension identity, and your data would no longer be reachable.
3. Click **Reload** on Local iTab in `chrome://extensions/`, then refresh any open new tabs and the Settings page and verify the installed version and existing data.

**Settings → Privacy → Version & updates** checks GitHub for a new version manually (or at most once a day), but never downloads or installs anything. [Update checks and upgrade steps](docs/version-updates.md)

<a id="features"></a>

## Features

### New tab

- **Search and go**: Google, Bing, DuckDuckGo or a custom template (`%s` stands for the query); you can also type an address directly.
- **Local calculator**: start the search box with `=`, e.g. `=(12+3)/2` → `7.5`. Handles scientific notation and `×÷−`, can copy and continue from a result, and keeps the last 5 results on the page; no network, nothing saved. Uses JavaScript floating point (`=0.1+0.2` gives `0.30000000000000004`), so not for exact financial math; no percentages, variables or unit conversion. [Flow](docs/calculator-native-flow-validation.md)
- **Categorized shortcuts**: filter sites by category; grid (drag to reorder), free placement or snap-to-grid layouts. Every site has a **⋯** menu, and deletions can be undone. [Site menu and order](docs/shortcut-order.md) · [Undo delete](docs/shortcut-undo.md)
- **Shortcut groups**: in the grid layout, drop one site on another to make a group; drag sites out of a group or into an existing one. Fetch icons for one site or the whole group, choose your own, and reorder sites; open every site at once or ungroup them.
- **Auto-fetch icons**: reads the icon the site declares (LAN addresses too), with per-site permission.
- **Discover sites**: 149 built-in sites, 18 categories and 218 use tags; search, filter, review sources and add several at once. Browsing stays offline. [Site library](docs/navigation-library.md)
- **Find saved sites**: search by title, address or category in the current or all workspaces. [Guide](docs/shortcut-finder.en.md)
- **Bookmark import / export**: preview and append Chrome, Edge or Firefox bookmark HTML; export your sites as bookmark HTML. [Import](docs/bookmark-import.en.md) · [Export](docs/bookmark-export.md)

### Appearance and layout

- **Twenty-one templates**, each with light and dark; try one with your real content before applying it. Switching templates changes only the look, never your sites or data. [Template guide](docs/template-gallery.en.md) · [Live preview](docs/template-live-preview.md) · [Six newer layouts](docs/dashboard-template-expansion.md)
- **Card order and width**: reorder cards, or use a custom grid with cards 1–4 columns wide. [Guide](docs/dashboard-card-layout.md)
- **Background and style**: template background, solid color or a local image; columns, spacing, icon and title style are adjustable, and each module can be shown or hidden.
- **Settings search**: find a setting across the six Settings tabs. [Guide](docs/settings-search.md#english)

### Clocks, calendar and countdown

- **Main clock time zone**: click the time on the dashboard to change its time zone and add up to four clocks beside it.
- **World clocks card**: up to four zones, fully offline. **Compare times** lets you drag a slider, step 24 hours back or forward, or enter a local time to preview, and copy a comparison summary. [Guide](docs/world-clocks.en.md) · [Time entry](docs/world-clock-time-entry-validation.md)
- **Month calendar**: click **Calendar** under the clock to browse months, with a date-difference tool. [Calendar guide](docs/month-calendar.en.md)
- **Countdown**: days left or since one milestone; fill the date as "N days from today", copy it or export it as text. [Guide](docs/local-countdown.en.md)

### Productivity tools (off by default, turn on in Module Visibility)

- **Tasks**: add, edit, filter, pin a "next up" task, reorder; add / complete / reopen / restore in batches; copy the original text; mistakes can be undone. [Tasks guide](docs/local-tasks.en.md)
- **Focus timer**: 25 / 5 minutes by default, 1–180 minutes allowed; shows progress and the expected end time. Everything starts by hand: no notifications, no network. [Progress](docs/focus-stage-progress-validation.md) · [Expected end](docs/focus-expected-end-validation.md)
- **Scratchpad**: saved automatically on this device and keeps your draft on cross-tab conflicts; find text, line count, copy a selection, TXT import / export. [Scratchpad guide](docs/local-scratchpad.en.md)
- **Light cards**: weather, trending topics, movies and a quote. You fill in the content yourself; nothing is fetched live.

<a id="local-ai"></a>

### Local AI library

The prompt library and AI collections live on this device and are shared by all workspaces. **By default no model is called and nothing is uploaded.**

1. **Prompt library**: save a title, body, category, tags and `{{variables}}`. Bodies keep a version history; compare two versions line by line, or start a new draft from an old version. [Prompt library guide](docs/prompt-library.md#english) · [Version comparison](docs/prompt-version-comparison.md)
2. **Fill variables**: type values, or review a saved collection's text and fill it in. Values stay only on the current page. [Filling from excerpts](docs/prompt-excerpt-variables.md)
3. **Save results**: save a result as an AI collection, linked to the exact prompt version it used; compare several results of the same version side by side. [Collections guide (Chinese)](docs/ai-collections.zh-CN.md) · [Exact linked results](docs/prompt-linked-results.md)
4. **Find it again**: one search on the new tab covers prompts and collections. [Search scope](docs/ai-library-search.md#english)

Collections also support saving selected web text from the right-click menu as a draft ([guide](docs/selection-capture.md)), reading two saved versions of an excerpt side by side ([guide](docs/collection-history-reading.md)), exporting filtered results as one Markdown file ([guide](docs/collection-result-markdown-validation.md)), and importing / restoring standalone collection JSON ([guide](docs/collection-json-import.md#english)).

**AI context Q&A**: pick collection excerpts or scratchpad notes, write a question, then **Review prompt locally** to check and copy the full prompt for use in any external AI. No endpoint setup needed. A task JSON returned by an external AI can be pasted back and added to Tasks item by item after confirmation. [Flow and privacy](docs/ai-context-workflow.md) · [External task JSON](docs/ai-context-external-tasks.md)

**Optional: connect your own model**. Any OpenAI-compatible HTTPS service. You always see the endpoint and full request first, grant access to that host separately, then send by hand. The key stays only in the dialog, never in storage or backups; your provider may charge.

- [Model workflow](docs/ai-model-workflow.md): optional streamed answers; answers are saved only when you choose.
- [Compare models](docs/ai-model-comparison.md): send one prompt to one or two connections and compare side by side.
- [Reviewed prompt refinement](docs/ai-prompt-refinement.md): compare suggested improvements and save an accepted one as a new version.

### Workspaces

- **Separate workspaces**: keep work, study and personal apart, each with its own sites, layout, appearance, tasks, scratchpad, countdown and focus state; duplicate them or move them to trash. They are not accounts or a security boundary. [Guide and recovery](docs/workspaces.en.md)
- **Workspace presets**: only a combination of module visibility (tasks / focus timer on or off), unrelated to the separate data workspaces above. [Guide](docs/workspace-presets.en.md)

<a id="privacy"></a>

## Data, privacy and backup

Data lives mainly in `chrome.storage.local`, with icons cached in IndexedDB. No analytics or ad scripts.

| What | When it goes online |
| --- | --- |
| Search | Only when you submit a search or open an address |
| Site icons | **Auto-fetch** requests the site directly after per-site permission; background refresh of sites without permission uses Google's favicon service (**Online favicon fetching**, off by default) |
| Chrome Sync | Off by default; when on, syncs the light configuration without embedded images |
| Google Drive | Separate authorization; manual backup snapshots, no scheduled backups |
| Model services | Only to a host you granted, after you review and click send |

### What each backup covers

| Content | Settings JSON | Chrome Sync | Drive snapshot | [Complete local backup](docs/complete-backup.en.md) |
| --- | :-: | :-: | :-: | :-: |
| Sites, categories, appearance, world clocks | ✓ | ✓ (no images) | ✓ | ✓ |
| Local images | ✓ | — | ✓ | ✓ |
| Tasks, scratchpad, countdown, focus preferences | — | — | — | ✓ |
| Prompt library, AI collections | — | — | — | ✓ |

Unsaved drafts and a running focus session are in no backup, and local data and exports are not encrypted. Before uninstalling or clearing data, follow the [migration checklist](docs/migration.en.md).

- **Google Drive**: snapshots go to Drive's hidden app folder `appDataFolder` (`drive.appdata` scope), are managed per computer name, keep the latest 20 per computer, and are limited to 25 MiB each. Before a restore, the current configuration is backed up first when possible.
- **Compatibility**: backups with independent positions use format 2, and older versions may drop those fields on import. [Details](docs/layout-identities.md) A complete local backup is schema 4 with AI collections, schema 3 with prompts but no collections, and schema 2 with workspace modules only.
- **Editing in several tabs**: only changed fields are saved; on a conflict your draft is kept for review. [Save safety](docs/settings-save-safety.md)

### Extension permissions

See [manifest.json](manifest.json):

- `storage`, `unlimitedStorage`: configuration and local images.
- `contextMenus`: save selected text as a collection draft from the right-click menu.
- `identity` and `https://www.googleapis.com/*`: the optional Google Drive backup.
- Optional `https://www.google.com/*`: online site icons.
- Optional `https://*/*`, `http://*/*`: auto-fetching site icons and connecting a model service of your choice. Requested per host at run time; granting access sends nothing by itself.
- Optional `scripting` (only for `https://claude.ai/*`): the [Claude usage experiment page](docs/claude-usage/EXPERIMENT.md).

## Interface languages

The extension UI ships in Simplified Chinese and English (`_locales/`), follows the browser language and falls back to English; Spanish is documentation only for now. Newly created default categories and greetings are localized; saved or imported content is never translated.

<a id="development"></a>

## Development

Plain JavaScript + CSS, Manifest V3, no dependencies and no build step.

```bash
# Regression tests
node --test tests/*.test.js

# JavaScript syntax check
for file in *.js shared/*.js tests/*.js tests/helpers/*.js assets/*.js; do node --check "$file" || exit 1; done

# Validate manifest and locale JSON
node -e 'const fs=require("node:fs");for(const f of ["manifest.json",...fs.readdirSync("_locales").map(l=>"_locales/"+l+"/messages.json")])JSON.parse(fs.readFileSync(f,"utf8"));console.log("JSON OK")'

git diff --check
```

Automated checks do not replace a real browser: before a release, go through the [release checklist](docs/release-checklist.md) by hand.

### Packaging a ZIP

Requires Python 3.10+ (standard library only):

```bash
python3 tools/package_extension.py --output dist/local-itab-current.zip
python3 tools/package_extension.py --verify dist/local-itab-current.zip
python3 -m unittest discover -s tests -p '*_test.py'
```

Without `--output` it writes `dist/local-itab-<version>.zip` and never overwrites an existing file. Only runtime files listed in the tool's `RUNTIME_FILES` are packed, so add new dependencies there. Output is reproducible (fixed timestamps, sorted paths). Passing `--verify` means the package is correct, not that browser testing passed.

### Commits and releases

- Each feature or fix is its own commit, pushed to `master`; ordinary commits do not change the `manifest.json` version.
- After 2–3 feature commits, a separate release commit bumps the patch version and adds `docs/releases/<version>.md` (Chinese notes + English summary).
- CI runs the full tests on every push; only release commits produce a tag, Release and runtime ZIP. Chrome Web Store submissions are manual, at most one a day (UTC+08).

See [GitHub release flow and recovery](docs/github-releases.md).

### Code layout

| Path | Contents |
| --- | --- |
| `newtab.html/.css/.js` | New tab page |
| `options.html/.css/.js` | Settings and data management |
| `collections.*`, `ai-context.js` | AI collections and context Q&A |
| `storage.js` | Storage, validation, import / export, Chrome Sync |
| `drive-backup.js` | Google Drive snapshots |
| `favicon-cache.js` | Site icon cache |
| `shared/` | Shared modules |
| `_locales/` · `tests/` · `tools/` · `docs/` | Translations · tests · packaging tool · docs |

## License

Earlier project documents describe the license as MIT; the repository does not yet contain a separate `LICENSE` file.
