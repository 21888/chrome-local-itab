# Local iTab

[简体中文](README.md) · [English](README.en.md) · [Español](README.es-ES.md)

A local-first Chrome new tab page that keeps search, saved websites, and a small personal dashboard together. A simple starting point for the things you use every day.

**Offline-first · Categorized shortcuts · Custom layouts · Optional sync and backups**

No build step or Local iTab account is required. The clock, shortcut management, local images, and manually maintained cards work offline; web searches, website visits, and optional cloud features need a network connection.

[Preview](#preview) · [Install](#install) · [Features](#features) · [Privacy & backups](#privacy) · [Development](#development)

**A local AI workflow:** organize prompts and body versions, review variable previews, and save results linked to the exact version. Optionally connect your own model provider, review the destination and exact prompt, send it, and choose whether to save the response. [Usage](#local-ai)

<a id="preview"></a>

## Preview

### Current interface · 1.1.162

Captured on 2026-12-10 from the 1.1.162 runtime in an isolated Chrome for Testing profile (1440 × 900, no cropping or retouching). Shortcuts and groups are synthetic examples; icons are the built-in letter monograms.

**Homepage · Chinese, light**: category sidebar, clock, search and the shortcut grid; Docs and Music are shortcut groups.

![1.1.162 Chinese light homepage with categories, search and a shortcut grid that includes groups](docs/screenshots/release-1.1.162/dashboard-light-zh.png)

**Shortcut group · Chinese, light**: click a group to open its sites. Drag shortcuts together to make a group, and drag sites back out.

![1.1.162 Chinese light: the Docs shortcut group opened](docs/screenshots/release-1.1.162/group-light-zh.png)

**Homepage · English, dark**: the interface follows the system light or dark setting.

![1.1.162 English dark homepage](docs/screenshots/release-1.1.162/dashboard-dark-en.png)

**Shortcut group · English, dark**

![1.1.162 English dark: the Docs shortcut group opened](docs/screenshots/release-1.1.162/group-dark-en.png)

[Capture provenance and checksums](docs/screenshots/release-1.1.162/capture-metadata.json)

<details>
<summary>Earlier workspace, feature and template captures</summary>

### Historical interface · 1.1.118

Captured on 2026-10-13 from the published 1.1.118 runtime in isolated Linux Chrome for Testing. These four original fullscreen images use 100% browser zoom and retain the browser notice, without cropping, redrawing or retouching. 1364 × 1024 is the image size, not a tested mobile CSS viewport. Interface languages are stated below; workspace names and record contents are synthetic examples, with natural-English sample text.

**Homepage · Chinese, light**: the new L brand, compact toolbar and five demonstration shortcuts visible together.

![1.1.118 Chinese light homepage with a demonstration workspace and five complete shortcut cards](docs/screenshots/release-1.1.118/dashboard-light-zh.jpg)

**Discover sites · Chinese, light**: full-catalog category counts and use, operator-location, company and pricing filters.

![1.1.118 Chinese discovery overview with category counts, filters and site cards](docs/screenshots/release-1.1.118/navigation-overview-light-zh.jpg)

**Local prompt review · Chinese, light**: view sources beside the question and full prompt built from a synthetic excerpt. No model request was sent or answer generated.

![1.1.118 Chinese local prompt review with synthetic source material and an unsent full prompt](docs/screenshots/release-1.1.118/ai-context-local-review-light-zh.jpg)

**AI collections · English, dark**: exact study-tag filtering with the synthetic excerpt and annotation.

![1.1.118 English dark collections showing study-tag filtering, an excerpt and annotation](docs/screenshots/release-1.1.118/collections-tags-dark-en.jpg)

[Capture provenance and checksums](docs/screenshots/release-1.1.118/capture-metadata.json) · [Corresponding release](https://github.com/21888/chrome-local-itab/releases/tag/v1.1.118)


The following retain their original capture versions, provenance and verification scope.

### Prompt comparison and result drafts

These original English-interface captures were taken on 2026-10-11 in cloud Linux Chrome for Testing, using isolated synthetic data only. Prompt comparison shows 1.1.35; the unsaved exact-version result draft shows 1.1.36. They document the interface and acceptance scope of their capture versions, not the current version or full all-device validation.

![Prompt version comparison: removed, added and unchanged literal lines](docs/qa/prompt-version-comparison/diff-light.jpg)
![Exact-version result draft: reviewed version link in a new tab, with an empty unsaved body](docs/qa/exact-version-result-draft/unsaved-exact-v1-review.jpg)

[Comparison acceptance and limits](docs/qa/prompt-version-comparison/native-acceptance.md) · [Result-draft acceptance and limits](docs/qa/exact-version-result-draft/native-acceptance.md)


### Earlier workspace screenshots · pre-release 1.1.22 acceptance

Captured in native cloud Linux Chrome on 2026-10-10 with disposable synthetic data. The frozen runtime is 1.1.21 plus the complete workspace feature; the then-local 1.1.22 candidate changed only its version number and had not yet been pushed. These original screenshots are not represented as post-release captures.

![Light Folio dashboard with workspace navigation](docs/qa/workspaces-native/screenshots/05-folio-workspace-bar.jpg)
![Light workspace manager and Trash](docs/qa/workspaces-native/screenshots/15-workspace-manager-light.jpg)
![Dark workspace dashboard](docs/qa/workspaces-native/screenshots/16-workspace-dashboard-dark.jpg)

<details><summary>Narrow window and keyboard focus</summary>

![Dark workspace picker in a 510-pixel native window](docs/qa/workspaces-native/screenshots/18-workspace-picker-dark-narrow.jpg)

</details>

[Verified scope and limitations](docs/workspaces-native-validation.md) · [Capture provenance](docs/qa/workspaces-native/captures.json)

### Release captures · 1.1.14

Captured on 2026-10-10 from the published 1.1.14 runtime in an isolated Chrome profile. These two original fullscreen captures use the English interface, with no cropping, resizing or redrawing. The five sample sites came from Create Starter Set. Automatic update checks, online icons and sync stayed off by default; no account was signed in.

**Version & updates · Light**: installed version, the disabled-by-default checking option, and the settings/Countdown backup shortcuts.

![1.1.14 English light Version & updates with backup guidance and both export-navigation buttons](docs/screenshots/release-1.1.14/updates-backup-light-en.jpg)

**New tab · Dark**: localized default categories, five starter examples and local letter/emoji icons.

![1.1.14 English dark new tab with localized categories and starter-example sites](docs/screenshots/release-1.1.14/newtab-dark-en.jpg)

[Release package](https://github.com/21888/chrome-local-itab/releases/tag/v1.1.14) · [Capture provenance and checksums](docs/screenshots/release-1.1.14/capture-metadata.json) · [Backup-navigation validation scope](docs/upgrade-backup-navigation-validation.md)

<details>
<summary>Earlier feature and template captures</summary>

These historical examples retain their own version and crop records; they were not all captured from 1.1.14.

Real extension screenshots captured at different feature stages. Template previews use the English interface with Chinese sample category names; feature sections identify their capture languages. Site choices, icons, and card content are illustrative; weather, topics, and movie cards are manually entered examples, not live feeds.

[Narrow templates, focus spacing and upgrade-preservation checks](docs/narrow-template-and-upgrade-validation.md)

### Earlier interactions · 1.1.7 Undo completion and scientific literals

Undo an accidental completion without automatically pinning the task again; the current draft and filter remain. Calculator results in scientific notation can now be reused, for example `=1e-7*2`. These are original 1.1.7 development desktop captures, including browser chrome, with no cropping or redrawing.

<details>
<summary>View Chinese / English dark Tasks and the light calculator</summary>

![Chinese dark Tasks: Undo completion](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-zh.jpg)

![English dark Tasks: draft and filter retained alongside Undo completion](docs/screenshots/completion-calculator-1.1.7/tasks-undo-dark-en.jpg)

![English light calculator: reuse a scientific literal](docs/screenshots/completion-calculator-1.1.7/calculator-scientific-light-en.jpg)

[Capture provenance](docs/screenshots/completion-calculator-1.1.7/capture-metadata.json)

</details>

### Earlier feature captures · 1.1.7 Tasks and Focus

Complete the pinned Next up task directly, without expanding a long list. Start stays disabled while minutes are unsaved; saving a duration never starts the timer. These actual 1.1.7 development captures use synthetic English tasks: the Chinese light interface shows saved 30-minute Ready state; the cropped English dark Focus card shows an unsaved 30-minute draft while the committed timer remains 25 minutes.

![Chinese light interface: direct pinned-task completion and saved Focus duration](docs/screenshots/tasks-focus-1.1.7/tasks-focus-light-zh.png)

![English dark interface: unsaved minutes reveal Save and disable Start](docs/screenshots/tasks-focus-1.1.7/tasks-focus-draft-dark-en.png)

[Capture provenance and crops](docs/screenshots/tasks-focus-1.1.7/capture-metadata.json) · [Tasks acceptance scope](docs/tasks-pinned-completion-validation.md) · [Focus draft protection](docs/focus-duration-draft-validation.md)

### Earlier captures · More actions

Every saved-site tile now has a visible “⋯” button for the existing Open, Edit, Delete and reorder menu, with keyboard access. These actual English-interface captures use six test sites and are cropped only, not redrawn.

![Earlier light wide interface with a site's More actions menu](docs/screenshots/shortcut-menu/more-light-wide.png)

<details>
<summary>Dark narrow menu capture</summary>

![Dark narrow interface with the edge menu kept in the visible area](docs/screenshots/shortcut-menu/more-dark-narrow.png)

</details>

[Usage and acceptance scope](docs/shortcut-order.md) · [Capture versions and crops](docs/screenshots/shortcut-menu/capture-metadata.json)

**A / Clarity · Light · Grid layout**

![Local iTab Clarity light template with sample categorized shortcuts, search, and clock](docs/screenshots/clarity-light-grid.png)

### Earlier template captures · Twelve additional styles · Light / Dark

Actual interface captures of the twelve additional templates use the same 18-site sample setup, with English controls and Chinese categories. Only the browser's testing notice and bottom bar were cropped away; the interface was not redrawn. Images show the captured visible area, and longer content continues below it. Weather and other cards contain manually entered examples, not live data.

The overviews below are contact sheets assembled from proportionally reduced actual captures. See the links for individual images and capture/crop provenance.

![Twelve new light templates, ordered Atelier, Quiet, Studio, Console, Prism, Library, Horizon, Ledger, Meadow, Blueprint, Terrace, Column](docs/screenshots/templates/overview-light.png)

![Twelve new dark templates in the same order as the light overview](docs/screenshots/templates/overview-dark.png)

[View all 24 individual captures and the style guide](docs/template-gallery.en.md#screenshot-gallery) · [Capture provenance and crop details](docs/screenshots/templates/capture-manifest.json)

<details>
<summary>More templates and actual feature captures</summary>

### Earlier feature captures

Actual interface captures with sample data and English controls. The images are cropped, never redrawn. Task captures focus on the cards; the other images show the visible page area at capture time. Some content requires scrolling.

**Local tasks and focus timer · Light / Dark**: the light capture shows one match for `review` and the clear-filter control; the dark capture shows both tasks without a filter.

![Light task cards with one filtered match and the focus timer](docs/screenshots/current-features/tasks-filter-light.png)

![Dark task cards with two unfiltered tasks and the focus timer](docs/screenshots/current-features/tasks-filter-dark.png)

**Local calculator**: entering `=(12+3)/2` in search displays `7.5`.

![Local calculation result in the search box](docs/screenshots/current-features/calculator.png)

**Bookmark import preview**: review new-item counts, folder mapping and privacy settings before saving.

![Bookmark HTML import preview and confirmation controls](docs/screenshots/current-features/bookmark-preview.png)

[Original captures, revision and crop details](docs/screenshots/current-features/capture-manifest.json)

### Original A / B / C templates and Free layout

**B / Graphite · Dark · Category groups**

![Local iTab Graphite dark template with shortcuts grouped by their categories](docs/screenshots/graphite-dark-grid.png)

**C / Folio · Light · Category groups**

![Local iTab Folio light template showing the first two category groups and sample weather and topics cards](docs/screenshots/folio-light-grid.png)

**A / Clarity · Dark · Grid layout**

![Local iTab Clarity dark template using the same sample setup](docs/screenshots/clarity-dark-grid.png)

**B / Graphite · Light · Category groups**

![Local iTab Graphite light template with shortcuts grouped by their categories](docs/screenshots/graphite-light-grid.png)

**C / Folio · Dark · Category groups**

![Local iTab Folio dark template showing the first two category groups and sample weather and topics cards](docs/screenshots/folio-dark-grid.png)

**A / Clarity · Light · Free layout without grid snapping**

![Local iTab Clarity light Free layout after dragging GitHub, with Saved status visible](docs/screenshots/free-layout.png)

</details>

</details>

</details>

<a id="install"></a>

## Install and get started

1. Download and extract the repository source, or clone this repository. The source loads directly without a build step.
2. Open `chrome://extensions/` in Chrome and enable **Developer mode**.
3. Click **Load unpacked** and select **the folder that directly contains `manifest.json`**, usually `chrome-local-itab/` or the extracted repository folder. Do not select the ZIP file or its parent folder.
4. Open a new tab, add your favorite websites, and visit Settings to customize appearance, search, and modules.

Use Chrome with Manifest V3 support. Shortcut and layout write-conflict protection also relies on `navigator.locks`; if the required browser API is unavailable, those writes fail with an error.

**Backup reminder:** Settings JSON and Drive snapshots exclude Tasks, Focus timer, Scratchpad and Countdown. Use [Complete local backup](docs/complete-backup.en.md) for saved personal modules, or keep using separate exports. Unsaved drafts and Focus sessions cannot be migrated. World-clock preferences belong to settings. Before uninstalling or clearing data, save the copies you need using the [migration checklist](docs/migration.en.md).

### Upgrade an existing unpacked installation

1. Save edits in all open pages and download a [complete local backup](docs/complete-backup.en.md), selecting the saved modules you need. Ordinary settings JSON and Drive snapshots exclude personal modules. Older versions without complete backup require the available separate exports and manually noted Focus preferences. Unsaved drafts and timer sessions cannot be migrated. Export Scratchpad from the existing tab containing the text you want to keep, especially an unsaved or conflicted draft.
2. Download the runtime ZIP from the GitHub release, extract it, and replace files **inside the same permanent folder originally loaded**, keeping `manifest.json` at that folder's root. Do not remove the extension or load the newly extracted folder as another extension; changing folders may change its identity and make existing data inaccessible.
3. Find Local iTab at `chrome://extensions/` and click **Reload**, then refresh open new-tab and Settings pages and verify the installed version and existing data.

See [version checks, separate backup shortcuts and update steps](docs/version-updates.md). Checking for updates never downloads, replaces files or reloads automatically.

<a id="features"></a>

## Features

<a id="local-ai"></a>

### Local AI libraries: from prompts to saved results

Prompt library and AI collections are device-local libraries shared across workspaces. They do not call models or upload content automatically. The optional [model workflow](docs/ai-model-workflow.md) lets you choose an OpenAI-compatible HTTPS endpoint, grant that origin access, review the exact prompt and explicitly send it. Providers may charge. Keys stay only in the dialog and never enter storage or backups; saving the response is a separate action.

1. **Save a template and review its preview.** Create a title and body, optionally add categories, tags and `{{variables}}`, then explicitly Save when you want to keep it. New unsaved drafts also support an explicit local preview: fill variables, review the completed text and choose Copy without saving. Editing any draft field, switching prompts, closing, or starting a save clears these temporary values. Saved templates keep placeholders. Saving body changes retains version history. [Prompt library guide](docs/prompt-library.md#english)
2. **Choose the version to use.** Selecting a history row only inspects its body; **Use this version** switches the usable preview, and **Return to current version** explicitly switches back. Each exact version keeps separate temporary variable values in this tab. Reloading or closing loses them; they never enter saved bodies, history or backups. **Clear values** clears the active and current versions' values and returns to current. Compare two saved versions from history to inspect added, removed and unchanged lines and newline summaries, without restoring or editing either body. [Historical previews](docs/prompt-history-preview.md) · [Version comparison](docs/prompt-version-comparison.md)
3. **Review an excerpt before inserting it.** Choose an active saved collection item, inspect its full body and the value to be replaced, then explicitly replace that one variable. Only the reviewed body is inserted; notes, source and tool labels are excluded. The template and other variables stay unchanged. [Excerpt-to-variable guide](docs/prompt-excerpt-variables.md)
4. **Save a result manually with its exact version.** **Save a result for this version** opens a new tab with an empty, unsaved collection draft linked to the version actually used by the preview. Enter the result body, review its link and explicitly Save; nothing reads the clipboard or fills in a result. You can also choose a prompt and exact version in the collection editor, review and apply the link, then Save. Result lists in the preview and history show only active collections linked to that exact prompt/version. They do not follow the latest version or rank quality; cards open in a new tab. [Collection guide (Chinese)](docs/ai-collections.zh-CN.md) · [Exact linked results](docs/prompt-linked-results.md) · [New result drafts](docs/releases/1.1.36.md#english)
5. **Find saved material again.** Unified search on the new tab matches saved prompt and collection titles, bodies and tags, including collection notes. Filter by record type. Reopening retains this page's query and type while rereading saved data; Clear removes only the query, and a page reload resets both. [Search scope](docs/ai-library-search.md#english)

The collection sidebar's **Sort this page** defaults to **Recently updated**. Choose **Earliest saved** to order items by their initial save time, which annotation edits do not change; this does not order body-history versions. Sorting combines with search, type, tool, tag and archive filters and only reorders the list, retaining the current detail and unsaved drafts. Clearing filters or refreshing saved data retains the choice; reloading the page resets it. Review dialogs and active body revisions temporarily prevent switching. [Sorting scope and verification limits](docs/collection-saved-sort-validation.md)

In an active collection detail with an exact version link, choose **Compare saved results**, then explicitly choose another saved result with the same prompt ID and version ID. The two current bodies appear as literal text side by side (stacked on narrow screens), with titles, tool labels and an equal-body indication, without scoring or ranking. Drafts, archived items, other versions and recovery snapshots are excluded. A missing prompt still allows comparison by saved IDs, with source availability disclosed. Comparison is read-only and makes no network requests. A collection refresh, write or read failure clears it; close and reopen to choose again. Candidates are never silently replaced.

Context answers and pasted excerpts without a prompt link can also use **Compare any saved excerpts**. Explicitly choose another current unarchived item and inspect literal bodies with their own source and body-version details; no shared input or model is assumed. Exact-prompt comparison remains separate, and read failure or saved-data changes require choosing again. [Manual saved-excerpt comparison](docs/manual-saved-excerpt-comparison.md)

In **Excerpt version history**, **Read two saved body versions** opens two selectors for the same item’s saved history, initially showing the latest two. Read literal bodies side by side with exact-ID/date/current labels; this is not a line-by-line diff and never restores or saves text. [History reading and verification limits](docs/collection-history-reading.md)

The web-page context menu can send selected text to a new unsaved collection draft for review and explicit Save. Source URLs are excluded by default; opting in strips query and fragment. The browser may change original line breaks. [Selected-text review](docs/selection-capture.md)

Beside the collection list, **Export filtered results as Markdown** includes all matches for the current search, type, tool, exact tag and Saved/Archived scope, in the current page order, beyond the visible viewport. Review the count, scope, order and complete output before explicitly downloading. While editing, it still exports saved values and retains your drafts. Source URLs, context snapshots, history, recovery copies and linked prompt bodies are always excluded, but text and notes may contain private information and are not anonymized. This is not a recovery backup. [Collection export scope and bounded verification](docs/collection-result-markdown-validation.md)

**Export and back up:** review and download one saved item as Markdown. Prompts keep variable placeholders; collections include their current body, notes and metadata, with source URLs separately opt-in. Markdown is a readable copy, not a history-restoration format. Use library JSON exports or select the libraries in a complete local backup; ordinary settings JSON, Chrome Sync and Drive snapshots exclude them. Unsaved drafts and temporary variables are not backed up. Local data and exported files are unencrypted. [Markdown export](docs/local-ai-markdown-export.md) · [Complete backup](docs/complete-backup.en.md)

Collection **Import / recover JSON** strictly reviews this product’s standalone collection JSON before explicitly replacing the device-wide collection (not merging). The old library remains in recovery and can be reviewed and restored from the same dialog. Cancel writes nothing; changed data needs a new review and uncertain outcomes should be checked read-only. [Standalone collection JSON import](docs/collection-json-import.md#english)

### AI context Q&A: review and copy locally first

For Answer mode only, **Show answer progressively** is optional and off by default. Local and endpoint reviews show whether it is on. Tasks stay non-streaming. Partial text appears in a separate, explicitly incomplete area; it cannot be saved or copied with answer controls. Only a validated complete response becomes an answer. Stop, failures and truncated streams keep an incomplete label; previous completed responses remain separate. Switching away from the page stops the request and clears the key; closing discards the partial text. Nothing runs persistently in the background. This uses the existing strict SSE parser and unchanged explicit review/allow/send flow. Real-provider streaming compatibility has not been verified; tests use only synthetic SSE and mocks.

Open **AI context Q&A** from the new tab, enter a question and optionally select saved excerpts from the global AI collection and the current workspace’s saved note. No source is selected automatically. Without configuring an endpoint, model or key, choose **Review prompt locally**, inspect the complete text and then **Copy reviewed prompt**. The prompt includes selected excerpts; check for private information or secrets before pasting it into an external service. Local review and copying do not call a model, grant endpoint access or save content.

Press `/` from a non-editing area of the panel to focus source search and select its query, keeping filters, selections and reviewed requests unchanged. [Keyboard search guide](docs/ai-context-source-search-shortcut.md#english)

Loaded sources are searched by title by default. Opt into **Also search current excerpt text** to match titles or current outgoing text already loaded in the panel, together with scope and **Show selected only**. [Excerpt search guide](docs/ai-context-loaded-excerpt-search.md). **Clear source filters** shows all already-loaded sources in one step, keeping selections, excerpt edits and reviewed requests. It does not reload, send or save anything. [Filter guide](docs/ai-context-source-filter-reset.md)

To use a model inside the extension, configure your own connection and separately review the complete request, allow endpoint access and explicitly send it. Local review does not replace these steps; providers may charge. Save an answer explicitly, or preview every extracted task before confirming its addition to Tasks. Tasks are never executed automatically. [Workflow and privacy](docs/ai-context-workflow.md)

For tasks returned by an external AI website, choose **Draft tasks for review** → **Review external task JSON**. Paste plain `{"tasks":["one task"]}` JSON, explicitly load it, select the tasks, review the exact list and confirm adding it. No connection or key is required. Loading and reviewing do not send or save anything; only final confirmation writes tasks. The result is marked manually pasted and cannot be saved as an answer or source snapshot. [Limits and safe replacement](docs/ai-context-external-tasks.md).

In the AI context panel, explicitly choose **Copy answer** or **Copy task JSON** to copy only the currently displayed response. No question, source snapshot, endpoint or key fields are appended. An earlier answer stays copyable after request edits, with its previous-request label intact. Copying does not save anything or change task review; if blocked, select the response text and copy manually. Responses may repeat private input, so inspect the text before copying.

### New tab and everyday tools

- **Browser bookmark export**: In Settings → Data, export saved site titles, full URLs and category folders to a local HTML file. After the privacy confirmation, preview All or one existing category with site/folder counts, then explicitly download that reviewed scope. Saved-state changes require a new preview; unsaved edits, icons, settings and local tools are excluded. [Scope and limits](docs/bookmark-export.md).

- **Search and go**: Use Google, Bing, DuckDuckGo, or a custom search URL, or open a website directly. Use `%s` for the search term in a custom template, such as `https://example.com/search?q=%s`.
- **Organized shortcuts**: Add, edit, and delete saved websites; filter by category; choose Grid (default, with drag reordering), Free placement (no snapping), or Manual · snap to grid using the Placement selector on the dashboard or in Settings. Switching keeps saved positions. The context menu includes shortcut actions and an option to open every website in a category. Focus a category and use horizontal Left/Right or vertical Up/Down, plus Home/End, to browse; Enter/Space applies the filter. [Category keyboard guide](docs/category-keyboard-validation.md).
- **Try a template with your content**: The new-tab gallery now offers a temporary preview followed by explicit Apply or Cancel. Closing or Escape discards the preview; existing backgrounds, card overrides, module drafts and saved site coordinates are preserved. Apply verifies a template-only local save before any already-enabled Sync scheduling. Settings and the compact selector retain immediate saving. [Preview behavior and safety](docs/template-live-preview.md).
- **Twenty-one workspace templates**: Choose A / Clarity, B / Graphite, C / Folio or one of eighteen other designs, each with light and dark colors. The six latest additions, Dispatch, Today, Bookmark, Dock, Mosaic and Paper, offer different structures, densities and navigation patterns. [Six-layout guide](docs/dashboard-template-expansion.md). New installations use A/light. Selecting a style saves appearance only, preserving sites, categories, Tasks, backgrounds, placement mode and stored coordinates. Grouped styles use real categories in Grid; manual layouts retain one coordinate plane. [Style guide](docs/template-gallery.en.md).
- **Card order and width**: In Customize, reorder cards while keeping the selected template structure, or choose a clearly labeled custom grid with widths of 1–4 columns. Existing layouts keep their saved behavior. Live preview, Cancel, Save and restore defaults keep control in your hands; widths shrink on narrow screens and rows grow automatically. [Card layout guide](docs/dashboard-card-layout.md).
- **Your layout and appearance**: Use the template background, a solid color, or a local image. Adjust columns, spacing, icons, and titles, and show or hide individual modules.
- **Small local cards**: A clock, weather, topics, a movie, and a personal quote. Weather, topic, and movie cards are manually maintained and hidden by default; they do not fetch live feeds.
- **Local JSON backups**: Export settings and local images, or import an existing backup. Imports validate the data and ask for confirmation. Restoring replaces the current configuration, so export a copy first. Files over 10 MiB show a memory-risk warning before reading and can be cancelled. Restoring large files still depends on available browser memory. The current device's sync state is retained.
- **Optional cloud features**: Chrome Sync handles lightweight settings synchronization; Google Drive stores manual snapshots grouped by computer name. Their behavior and limits are explained below.

- **Find a setting**: Search built-in setting names across all six Settings tabs, then open the matching section with a click or keyboard. Queries stay temporary and local; saved content and form values are excluded. [Settings search guide](docs/settings-search.md).

Settings saves only changed fields and keeps conflicting drafts for review. The dashboard search selector and hide/show controls preserve the latest saved custom search URL, shortcut styles and other preferences. Open fresh Settings and dashboard pages after a whole restore, reset or applied Chrome Sync snapshot. [Save protection and scope](docs/settings-save-safety.md).

### Complete local backup

Settings → Data can export seven selected saved modules: configuration (including sites and local images), Tasks and history, Scratchpad, Countdown, Focus preferences and both global prompt and AI collection libraries (schema 4 with collections; schema 3 with prompts but no collections; schema 2 with workspace modules only). Review modules and confirm each selected global destination before replacement; unselected modules remain unchanged. A recovery snapshot containing all workspace modules and only the selected global libraries is retained before restore, with no automatic page reload. Unsaved drafts and live timer sessions are excluded; unfinished Focus sessions block restoring Focus preferences. Chrome Sync and Drive scope is unchanged. [Guide, limits and recovery](docs/complete-backup.en.md).

Choose **Prepare export summary** first to check the selected modules, generation time, exact UTF-8 byte size and saved counts. Then **Download this backup** requests that exact saved snapshot; later edits are not added. The summary does not display private contents. Check the browser’s downloads yourself; completion cannot be verified here.

## Search and website management

Shortcut and task editors keep the dialog and draft when Escape is used during IME composition. Ordinary Escape after composition still closes the dialog. [Behavior and verification scope](docs/dialog-ime-validation.md#english).

When a shortcut fails title or URL validation, focus moves to the first invalid field and its existing error description is associated with that input. Drafts stay intact; a later save failure does not steal focus. [Validation focus and verification](docs/shortcut-validation-focus.md).

Reloading or closing a tab requests Chrome’s native warning while an Add/Edit shortcut has changed fields or an unresolved save. Pristine or fully reverted forms do not warn. Cancel, ×, backdrop clicks and ordinary Escape still discard the draft; successful saves release protection. Chrome may suppress the warning, and unsaved drafts are not persisted. [Scope and verification](docs/shortcut-departure-validation.md#english).

[Offline local-workflow checks and scope](docs/offline-local-validation.md).

### Discover and add sites

Choose **Discover sites** in the new-tab shortcut area to browse 149 built-in sites, 18 categories and 218 use tags. Search by name or use, then combine category, use, operator location, organization, pricing and **All / Not added / Added** filters. Operator location does not indicate where a site is accessible. Pricing and account requirements can change; check the card’s sources and the official website.

Select sites individually or use **Select current results**, keeping up to 20 selected sites. Choose an existing destination category or enter a new category name, then choose **Review selected**. Check the complete list and destination, then choose **Confirm and add** for an existing category or **Create category and add (N)** for a new one. Sites hidden by filters stay selected, and review includes the whole selection. **Deselect current results (N)** only deselects currently visible results, keeping hidden selections, filters, the destination and any new-category draft; it does not save shortcuts.

Expand **Sources & details** on any review row to inspect its description, all uses, categories, operator, existing pricing notes and source-review date, including sites hidden by filters. Uses here are read-only text; expanding or collapsing does not change filters, selections or the pending confirmation. Removing one site keeps the remaining rows’ open state; returning to browsing or starting a new review resets it. [Review details and verification limits](docs/navigation-library.md#review-sources-in-the-final-list--复核名单中的来源与详情)

Browsing, searching and filtering are offline, and no site is added automatically. Adding uses and rechecks your existing Sync and online-icon settings. Opening a website or source link needs a network connection. [Site library and privacy](docs/navigation-library.md)

### Find saved sites

Use the local shortcut finder to search saved titles, addresses and categories in the current workspace, or explicitly choose All workspaces for active workspaces on this device. Browse an exact category and narrow it with text without sending queries to the web. Results are verified against the latest saved record before opening; queries never alter layout or Tasks. [Finder guide](docs/shortcut-finder.en.md).

### Import browser bookmarks

Preview and add bookmarks from a local Chrome, Edge or Firefox HTML export without replacing your saved dashboard. Review duplicate skips, folder mapping and currently enabled Sync/icon settings before Apply. Optionally expand the read-only added-sites list to inspect exact titles, full URLs and target categories, 50 per page, with a local text filter. Filtering only changes the review list; Apply still adds every site in the current plan. The list starts collapsed because URLs may contain private parameters. [Bookmark import guide](docs/bookmark-import.en.md).

After deleting a shortcut, **Undo delete** restores the latest deletion on the same page. Refreshing clears it; later changes may prevent undo. [Scope and safety details](docs/shortcut-undo.md).

### Local calculator

Start a search with `=` and press Enter (or Calculate), for example `=(12 + 3) / 2` → `7.5`. Supports decimals, unary `+`/`-`, `+ - * /` and parentheses. Pasted `×`, `÷` and `−` are also accepted as `*`, `/` and `-`, including unary minus and exponent signs (`=1e−7×2`). The draft and recent expression retain their exact original text; full-width digits/operators, other dash characters and implicit multiplication are not normalized. [Typographic-operator validation](docs/calculator-typographic-operators-validation.md). Expressions, results and errors stay in this tab, without search requests or storage writes, including with an unconfigured custom search engine. Remove `=` to return to ordinary search. Editing clears the current result.

After a successful calculation, “Use result” replaces the search input with `=` plus the complete result and places the cursor at the end. Append `+`, `-`, `*` or `/`, then explicitly submit the next calculation. This clears the old result and copy feedback without automatically calculating, searching, copying or saving. The input remains an unsaved draft in this tab. [Continue-result validation scope](docs/calculator-continue-result-validation.md).

“Recent calculations on this page” starts collapsed and keeps only the 5 most recent explicitly submitted, successful calculations, newest first, with the original expression and complete result. Each entry’s “Use result” replaces the current search draft with `=` plus the complete result. “Edit expression” instead restores that entry’s exact original expression, including whitespace and scientific notation. Both focus the draft with the cursor at the end and clear the old result/copy feedback; the next calculation still needs an explicit submission. Editing an expression does not copy, save, append or reorder history. [Expression-edit validation scope](docs/calculator-recent-expression-validation.md). Editing, errors, ordinary searches and hiding the search area retain these entries. “Clear recent calculations” removes only the entries, leaving the current input and result unchanged. Entries are not persisted, synced or exported, and are discarded when the search component is remounted or the page reloads. Entries alone do not block a settings-sync reload when no unsaved input remains. [Page-local recent-calculations validation scope](docs/calculator-recent-results-validation.md).

Each expanded recent entry also has “Copy calculation”: it copies that entry's exact original expression, one line break, then its complete saved numeric result. There is no added trailing line break, label or draft text. Copying does not change the input, focus, caret or history and does not recalculate. All calculator copy buttons share one pending system-write lock, including across edits, cleared history and search remounts. Success/failure feedback belongs to that row and reports the past action, not the live clipboard contents. If copying fails, the original expression and value remain available for manual selection. [Bilingual copy guide](docs/calculator-recent-copy-guide.md) · [Validation scope](docs/calculator-recent-copy-validation.md).

Each recent row also has “Remove calculation”, which removes only that entry from this page’s in-memory list, even when another entry has the same expression and result. The draft, caret and current result stay unchanged. If the removed button held focus, focus moves to the next Remove button at that position, otherwise the previous one, or the expanded summary when no entries remain; focus elsewhere is left alone. Redrawing clears old recent-copy feedback without releasing an unfinished system write or clearing current-result copy feedback. [Bilingual removal guide](docs/calculator-recent-remove-guide.md) · [Validation scope](docs/calculator-recent-remove-validation.md).

After a successful calculation, click “Copy result” to write the full number, without `=` or a label, to the system clipboard. You can still Tab to the readonly result field and press Ctrl/Cmd+C to copy with your browser. A separate copy failure message preserves the expression and result for manual copying. Neither calculation nor copying moves focus; editing or starting IME composition clears the field. An unfinished copy cannot be repeated, and clearing the result or changing the view cannot undo an already issued system write. Results may display scientific notation and can be pasted into a new calculation, for example `=1e-7 * 2`. [Copy-result validation scope](docs/calculator-result-copy-validation.md).

<details>
<summary>Calculator scope and precision limits</summary>

Limit: 256 characters after `=` and 32 combined levels of nested parentheses/unary signs. Uses JavaScript floating-point numbers: decimal rounding, underflow and large-integer precision limits apply (`=0.1 + 0.2` gives `0.30000000000000004`). Not for exact financial calculations. Division by zero and non-finite results show local errors. Decimal literals accept an optional `e`/`E`, optional `+`/`-`, then one or more exponent digits, with no spaces inside the literal (for example `.5E+2`). Exponent digits count toward the same 256-character limit; overflow is an error, while underflow may become zero. Percentages, variables and unit conversions are not supported. A settings-sync reload is deferred while calculator input remains; explicitly reloading can discard it.

</details>

## Local productivity tools

### Local Tasks

Enable the optional, empty-by-default Tasks card in module visibility settings. Add/edit/complete tasks, filter all task states locally by text, copy one saved task’s exact text, pin one next action and recover removed items. Tasks stay on this device; settings exports, Chrome Sync and Drive backups exclude all task content and recovery copies. Settings reset/import/restore preserve Tasks. Use the separate task export/import or select Tasks in a complete local backup for migration. [Task guide](docs/local-tasks.en.md).

Choose **New task from text** beside **Copy text** on an active, completed or removed task to open an independent editable draft. Only **Add** creates one new active task; the source, completion state, pin, Undo and quick-entry draft stay intact. Multiple lines remain one task. An uncertain save has a separate retry for the previous exact text, preserving any newer draft. [Reuse behavior and validation limits](docs/tasks-reuse-draft-validation.md).

Use **Actions → Move to list start** to bring an active task into the first position and collapsed four-row preview with one save. Other tasks retain their relative order, and the separate **Next up** pin stays unchanged. Clear the filter first; the first task cannot move further. [Move-to-start validation](docs/tasks-move-first-validation.md).
Use **Actions → Move to list end** to move an active task to the end with one save. Other task order and **Next up** stay unchanged. The four-row preview stays collapsed when the task leaves it; clear the filter before reordering. [Move-to-end validation](docs/tasks-move-last-validation.md).

Use **Add multiple tasks** to paste one task per nonblank line, inspect a numbered preview and confirm the entire batch together. Spaces, bullet prefixes and duplicate lines stay intact; ordinary Add still supports Shift+Enter inside one task. Preview/cancel writes nothing. Limits stay at 500 total records (including completed/removed), 1,000 Unicode characters per task and a 2 MiB collection/file budget. A failed validation adds no tasks; uncertain saves retry the same batch safely. [Batch validation and screenshots](docs/tasks-batch-capture-validation.md).

Choose **Select tasks to complete** to select from the active rows currently displayed. Review the full numbered originals, count and pin effect, then explicitly confirm the batch. Failed validation writes nothing; an unconfirmed save retries only the original command. The page keeps one Undo slot shared with the latest completion/removal: batch Undo reopens every member together, stops if any member changed, and never restores the old pin. Completion does not free the 500-record capacity. [Batch completion and validation limits](docs/tasks-batch-completion-validation.md).

Open **Completed** and choose **Select completed tasks to reopen** to select from the completed rows currently displayed. Review the exact numbered originals, then explicitly reopen the selection in one all-or-nothing save. The list position, text and Next up pin are preserved; this adds no Undo/redo slot. Unconfirmed saves retain the original batch for explicit retry. [Batch reopening and validation limits](docs/tasks-batch-reopening-validation.md).

Open **Removed** and choose **Select removed tasks to restore**. Select from the rows currently displayed, review each exact numbered original and whether it returns to Active or Completed, then explicitly restore the whole selection in one atomic save. Text, order, Next up and record capacity stay unchanged. Uncertain saves retain the original selection and destinations for explicit retry. [Batch restoration and validation limits](docs/tasks-batch-restore-validation.md).

Inside the expanded **Completed** section, **Copy visible completed tasks (N)** copies only those displayed completed rows, in order, as numbered exact saved text. Filtering changes that scope; active/removed rows, drafts and metadata stay out. It shares the existing per-view clipboard lock, writes no task data and keeps separate feedback. [Completed-copy checks and native limits](docs/tasks-copy-completed-validation.md).

Inside expanded **Removed**, **Copy visible removed tasks (N)** copies the current filtered removed rows in saved order, including items removed from Active or Completed. Each exact saved original receives only a numbered prefix and an inter-item newline. Other states, drafts and metadata are excluded; zero matches disables the action. It shares the existing per-view clipboard lock and has separate feedback. [Removed-copy checks and native limits](docs/tasks-copy-removed-validation.md).

### Local focus timer

Enable the optional Focus timer in Settings. It starts hidden, with 25-minute focus and 5-minute break defaults; each phase accepts whole minutes from 1 to 180 while ready. Start, Pause/Resume and Stop/reset are explicit. Choosing the next phase never starts it automatically.

Below the remaining time, interval progress shows elapsed time against the saved interval duration. Unsaved minutes do not change its total. Pausing freezes progress; completion stays full until an explicit reset or next-interval choice. Read failures, uncertain timing and an unavailable workspace hide progress while keeping the existing guidance. [Progress behavior and validation scope](docs/focus-stage-progress-validation.md).

While a confirmed interval is running, a row below progress shows “Expected end (device local time)” with the full date, time and local UTC offset. It formats the saved deadline, hides while paused, pending, failed or uncertain, and uses the new deadline after a confirmed Resume. Estimated using the device clock; recalculated after a pause. No background alert. [Expected-end behavior and validation scope](docs/focus-expected-end-validation.md).

Each workspace has its own device-local session, shared across that workspace's new-tab pages. Hiding the card keeps that session. Settings-only reset preserves its exact state; templates and configuration imports do not start or replace it. Configuration exports, Chrome Sync and Drive backups exclude the timer. It has no task association, history, sound, network requests or system notifications and needs no new permission.

<details>
<summary>Timing and recovery limits</summary>

While a page is active, elapsed time is checked against a monotonic clock. After all pages close, reopening estimates remaining time from the device clock; a clock change during that gap cannot be distinguished from elapsed time. Detected clock disagreement asks you to reset. Completion is shown locally: there is no exact-time alert while all pages are closed. Storage failures offer Read latest state; a failed acknowledgement may still have saved the change, so check the refreshed state before trying again.

</details>

### Local Scratchpad

Enable Scratchpad under Settings → Module Visibility for plain-text notes, links or snippets. It is off by default and autosaves on this device after typing pauses. Conflicting tabs keep your draft and offer an explicit choice between the saved text and your version. Export the current draft as TXT, or select one UTF-8 TXT file to preview and explicitly replace the saved note. Import requires a settled note and accepts up to 32,000 Unicode characters / 128 KiB; Cancel writes nothing. [Text import, limits and recovery](docs/local-scratchpad.en.md).

**Find selected text** fills the query field with the current editor’s exact, complete single-line selection, without automatically finding or counting matches. [Selection entry and validation scope](docs/scratchpad-find-selection-validation.md). Find text selects exact, case-sensitive matches in the current editor, including unsaved and over-limit drafts. Successful Previous/Next/Enter navigation shows “Match n of m” and any wrap notice; overlapping matches count. It does not edit or save text. [Find guide](docs/local-scratchpad.en.md#find-text-in-this-editor) · [Model validation and native limits](docs/scratchpad-match-position-validation.md).

The editor shows **Lines: N** beside its existing character quota. Empty text is 0 lines; CRLF counts as one break, CR/LF and trailing empty lines count, and visual wrapping does not. Both counts use the current editor text, including unsaved or over-limit drafts. [Line-count scope and checks](docs/scratchpad-line-count-validation.md).

**Copy selected text** copies exactly the current nonempty selection from the main editor, including line breaks and spaces. It uses the textarea's displayed LF line endings; **Copy current text** still copies the complete original controller draft, including CRLF. Both work with loaded unsaved, read-only retained, conflicted and over-limit drafts, without saving or changing the selection. Only the selected slice needs complete Unicode. These buttons and Copy saved text share one in-flight clipboard write per view; after a denial, select the original text or explicitly retry. [Selection-copy checks and native limits](docs/scratchpad-copy-selection-validation.md).

**Copy saved text** appears only beside a conflict’s **Latest saved text** preview. It copies that entire known saved snapshot, preserving its original CRLF/CR, whitespace, BOM and Unicode without using or replacing either version. Empty or incomplete-Unicode text leaves the clipboard unchanged. The saved route waits while saving and is unavailable after an unreadable or unconfirmed save; local draft validation errors do not prevent preserving the known saved version. All three copy buttons share one pending write and separate copy feedback. [Saved-copy checks and native limits](docs/scratchpad-copy-saved-validation.md).

Scratchpad is excluded from configuration exports, Chrome Sync and Google Drive backups. Before uninstalling or clearing browser data, include saved Scratchpad text in a complete local backup or export text separately; unsaved/conflicted drafts still need export from their original tabs. [Scope and validation](docs/local-scratchpad-validation.md).

<details>
<summary>Scratchpad TXT import captures</summary>

![Scratchpad TXT import preview: actual English light interface](docs/screenshots/scratchpad-import/scratchpad-import-light-wide.png)

![Scratchpad TXT import preview: actual English dark interface](docs/screenshots/scratchpad-import/scratchpad-import-dark-wide.png)

[Capture provenance and crop record](docs/screenshots/scratchpad-import/capture-metadata.json)

</details>

### Local month calendar

Open **Calendar** beneath the clock date to browse months locally. **Previous / Next / Today** change the view; enter a year and select a month, then choose **View** to jump directly. **Date interval** at the bottom calculates a signed calendar-day difference from two complete ISO dates; **Use today for start / end** fills just that field with the current local date; **Swap dates** exchanges the raw drafts and clears the result until you calculate again; **Clear dates** empties both drafts and clears interval feedback while keeping the calendar open; **Copy result** copies that complete displayed result after calculation. Grid dates are read-only, with no events or reminders. It works offline, does not save the browsed month and has no calendar state to back up or sync. [Calendar guide](docs/month-calendar.en.md) · [Validation scope](docs/month-calendar-validation.md).

<details>
<summary>Calendar captures and dimensions</summary>

The light wide capture uses Simplified Chinese; the dark narrow capture uses English. These historical captures predate the year/month editor and date interval tool; they do not establish native acceptance of either addition.

![Simplified Chinese month calendar in a real light wide window, with the localized date](docs/screenshots/month-calendar/calendar-light-wide.png)

![English month calendar in a real dark narrow window, with the date and calendar expanded](docs/screenshots/month-calendar/calendar-dark-narrow.png)

[Calendar captures and dimensions](docs/screenshots/month-calendar/capture-metadata.json)

</details>

### Offline world clocks

Add up to four time zones in Settings, with optional short labels. They share your clock format, work offline and compare each calendar date with your device date. Use **Move up / Move down** to reorder the draft, then **Save clocks** or **Save settings** to apply it. Saved changes update open dashboards directly; configuration backups and optional Sync retain the saved order. [Setup and backup behavior](docs/world-clocks.en.md).

Choose **Compare times** on the world-clock card to preview a call time. Use **Back 24 hours** / **Forward 24 hours** to keep exploring earlier or later dates without restarting comparison. Each step moves exactly 24 elapsed hours and preserves the slider setting and the originally captured seconds. The unchanged −24 to +24-hour slider adjusts this stepped base in 15-minute increments; the original captured-now reference reports total minutes from the instant you opened comparison. Across daylight saving, 24 elapsed hours may reach a different local clock hour. The preview stays fixed while the main clock, calendar and timers remain live. The local reference includes date, time and time-zone abbreviation; Same day / Previous day / Next day (or signed day counts) are relative to that reference date. Each comparison row also shows its own Gregorian date as `YYYY-MM-DD`, so year-end and date-line previews need no date conversion. Daylight-saving changes and half-/quarter-hour zones use the browser’s time-zone rules. Use the slider’s arrow keys or Home/End, and choose **Back to now** to restore live world clocks. Navigation is limited to Gregorian years 0001–9999, with conservative edge dates reserved so the entire slider window remains safe after a time-zone change. An unavailable direction stays focusable and is marked unavailable. Comparison is only on this page: no save, sync, backup, network request or added permission. Clock setting/template changes preserve the preview while the card exists; removing all clocks or reloading clears it.

You can also enter a **Device-local date and time** and choose **Preview** (or press plain Enter in the field). Editing alone does not apply it. The date is interpreted in the device IANA zone shown beside the field, with optional seconds (omitted seconds become `00`; milliseconds become zero). Invalid dates and local times skipped by daylight saving are rejected without changing the existing preview or rewriting the field. Repeated local times use the earlier occurrence, as the help explains before submission. The applied reference includes the device IANA zone and its actual numeric GMT offset, including historical offset seconds when needed. Preview resets the comparison base and both offsets to zero; subsequent slider and 24-hour steps use elapsed time from that base and keep its seconds. The reference then reports minutes from the current comparison base. The original captured-now path retains its “from start” reference and captured milliseconds.

Drafts and errors survive ticks, display-format/language/order/template changes and hide/show while the card exists. A device-zone change keeps the already-applied instant: an untouched, unfocused field may refresh to the new zone, but an edited or focused field is preserved and asks you to edit again before applying in the new zone. If Preview detects a zone change before the next refresh, it also keeps the field and requires another edit. Returning to now, removing all clocks or recreating the page clears the field and error. Copy always uses the applied visible result, never a pending draft. This does not save, schedule or invite anyone. [Local date/time entry checks and native-test limits](docs/world-clock-time-entry-validation.md).

Use **Copy comparison** to copy the currently displayed local reference and ordered clock rows. Clipboard failure leaves the text available for manual selection and copy. Rows retain both the relative day and the displayed full date; this is not a calendar invitation. Returning to live mode removes the extra dates. [24-hour navigation checks](docs/world-clock-comparison-steps-validation.md); [date checks and native-test limits](docs/world-clock-comparison-dates-validation.md); [copy behavior](docs/world-clock-comparison-copy-validation.md).

### Offline Countdown

Name one milestone and see local calendar days left, Today, or days ago. Hidden by default, saved only on this device, with explicit Save/Cancel and text export. [Usage and privacy](docs/local-countdown.en.md).

In Countdown settings, enter **Days from today**, choose **After today** (default) or **Before today**, then **Fill date**. Digits `0–9` only; `0` means today in either direction. The click-time local-calendar result must stay within `0001-01-01` to `9999-12-31`. Count and direction are temporary, page-local parameters; filling changes only the draft date and **Save** remains separate. [Before/after checks and native-test limits](docs/countdown-relative-direction-validation.md).

Choose **Copy milestone** to copy the exact displayed saved title, one LF newline, and the saved `YYYY-MM-DD`, with no trailing newline, labels or day count. It leaves Settings drafts unchanged and shares copy feedback and one in-flight write lock with **Copy date**. A failure requires another explicit click; title and date remain selectable. This clipboard text is not the TXT import format, which requires a final newline; use **Export text** for a backup. [Milestone-copy validation and native-test limits](docs/countdown-copy-milestone-validation.md).

Choose **Copy date** on the card to copy exactly the displayed saved `YYYY-MM-DD`, without the title or day count. Settings drafts stay unchanged. If copying fails, try again or select the date manually. This uses the already loaded saved version; it does not read storage again, add extension permissions, or separately query/request clipboard permissions. An issued system write can still finish after leaving, but its stale card feedback is discarded. Your operating system or other software may sync clipboard content. [Copy-date checks and native-test limits](docs/countdown-copy-date-validation.md).

<details>
<summary>Countdown captures</summary>

Actual Countdown card in light and dark appearance, with English controls:

![Local Countdown: actual light interface](docs/screenshots/countdown/countdown-en-light-wide.png)

![Local Countdown: actual dark interface](docs/screenshots/countdown/countdown-en-dark-wide.png)

[Capture provenance](docs/screenshots/countdown/capture-metadata.json)

</details>

## Appearance and workspaces

### Independent workspaces

Keep sites, categories, layouts, appearance, Tasks, Scratchpad, Countdown and Focus state separate for work, study or personal use. Create, rename, duplicate and recover spaces from Trash. Existing tabs stay pinned; switching handles drafts explicitly. Migration preserves original data in Default, and complete archives include live and trashed spaces. Chrome Sync / Drive retain their original Default-only configuration scope. In the switch dialog, **Open in new tab** opens the exact space separately, including the current space, keeping this page and its drafts. It does not change the workspace used by ordinary new tabs. These are not account or security boundaries. [Usage and recovery guide](docs/workspaces.en.md).

The recommendations below only choose module visibility; they are separate from independent data workspaces.

### Recommended workspaces

Preview and explicitly apply local Tasks/Focus visibility recommendations separately from visual themes. Existing content and timer sessions stay intact. [Workspace guide](docs/workspace-presets.en.md).

<a id="privacy"></a>

## Data, privacy, and network behavior

**Backup reminder:** Settings JSON and Drive snapshots exclude Tasks, Focus timer, Scratchpad and Countdown. Use [Complete local backup](docs/complete-backup.en.md) for saved personal modules, or keep using separate exports. Unsaved drafts and Focus sessions cannot be migrated. World-clock preferences belong to settings. Before uninstalling or clearing data, save the copies you need using the [migration checklist](docs/migration.en.md).

### Moving to another browser or device

Configuration backups do not include Tasks, Focus timer, Scratchpad or Countdown. Follow the [migration checklist](docs/migration.en.md) to keep a complete local backup or separate exports before uninstalling or clearing data.

Settings, shortcuts, and uploaded images are primarily stored in `chrome.storage.local`. Website icons use a local IndexedDB cache, and some interface state is stored in browser local storage. The extension includes no analytics or advertising scripts.

- **Search**: Typing does not send search input. Submitting a search or opening a URL visits the selected provider or destination website.
- **Website icons**: Online fetching is off by default. Enabling it also requires the optional `https://www.google.com/*` permission on the current device. The extension then sends website domain names to Google's favicon service to retrieve icons. Valid cached icons can be reused offline; the current cache lifetime is seven days.
- **Local cards and backgrounds**: Weather, topic and movie content, and uploaded backgrounds do not depend on remote content feeds.
- **Chrome Sync**: The default configuration is off. Once enabled, settings are shared through `chrome.storage.sync`. A new installation may automatically read and apply an existing enabled sync configuration from the same Chrome account.
- **Google Drive**: Requires separate Google authorization. Connecting, refreshing, backing up, downloading, restoring, and deleting snapshots contact Google APIs. There is no scheduled automatic backup.

Offline-first means the core page can run locally. When you enable cloud features or visit a website, the relevant service receives the data needed for that action.

### Chrome Sync: lightweight settings

Sync shortcuts and settings between browsers using the same Chrome account, subject to Chrome's sync availability and storage quotas. Embedded background images, posters, and icons are omitted or replaced with defaults in the synced data. Use JSON export or Drive snapshots when you need the images included.

Duplicate URLs can have independent positions without losing legacy coordinates. Identity-bearing backups use schema 2 and require an updated importer. Older clients can strip these fields, so Chrome Sync preserves local data and asks for review when copies are incompatible. See [independent positions, compatibility and recovery](docs/layout-identities.md).

### Google Drive: manual snapshots

- Connect Google Drive in Settings and choose a computer name for your backups.
- Snapshots contain settings and local images. They are stored in Drive's hidden `appDataFolder`, using the `drive.appdata` authorization scope.
- Browse, download, restore, or delete snapshots by computer name. After a normal backup, the extension attempts to remove older snapshots for that computer, keeping the latest 20.
- Each snapshot is limited to 25 MiB. Snapshots over 5 MiB require an additional confirmation.
- Before restoring from Drive, the extension attempts to upload the current configuration as a safety snapshot. If that fails, it asks whether to continue. Restoring replaces the current configuration on this device.

This feature depends on the Chrome Identity API, a working OAuth configuration, and Google authorization. Check that configuration for development or self-packaged installations. Local use and JSON import/export do not depend on Drive.

### Extension permissions

The permissions declared in [manifest.json](manifest.json) include:

- `contextMenus`: explicit selected-text review in a fresh unsaved collection draft.
- `storage` and `unlimitedStorage`: settings and local image data.
- `identity` and `https://www.googleapis.com/*`: optional Google Drive authorization and backups.
- Optional `https://www.google.com/*`: online website icon fetching.
- Optional `https://*/*`: user-chosen HTTPS model providers. Runtime permission requests name only the reviewed hostname and port; granting access alone never sends content.

## Documentation and interface languages

The default README is [Simplified Chinese](README.md), with English and [Spanish](README.es-ES.md) translations.

The extension currently includes Simplified Chinese (`_locales/zh_CN`) and English (`_locales/en`) interface resources. It uses the browser language through `chrome.i18n`, with English as the fallback. Spanish is currently a documentation translation only.

The main clock’s complete date, including date order and weekday/month names, follows an explicit locale tag in the displayed CN/EN message catalog, falling back to Chrome’s predefined `@@ui_locale` message, Chrome’s UI language, the preferred browser language and then the runtime locale if unavailable or invalid. Day-of-year and ISO-week labels also use the interface language. Time formatting and date placeholders in custom quotes are unchanged. Newly generated welcome text is localized; saved or imported quotes (including the old English welcome) are never translated or migrated. Existing quote validation, including trimming and the English fallback for empty strings, is unchanged. Missing quote fields receive the new localized default.

New default category names follow the CN/EN message catalog actually selected by Chrome, with English fallback for other languages or unavailable messages. Category IDs, icons and order stay the same. Saved or imported names do not change with the interface language, including names matching old defaults and custom categories. Configurations without a category field and explicit resets receive localized defaults; a saved empty category list remains empty.

The Settings category editor’s field labels and action hints, plus the main save status and error prefix, also use the CN/EN catalog with English fallback. Add Category starts with a name in the current interface language; once saved, it stays unchanged just like existing, imported or user-entered names. Specific error details remain intact, along with the existing dedicated conflict and permission notices.

The Settings background-image selection prompt, format/size hint, Remove button, upload feedback and removal confirmation also use the CN/EN catalog with English fallback when messages are unavailable. Images are still read, decoded and saved locally with the existing format and size limits; filenames and image contents are never translated. Raw error details and the existing dedicated decode-failure and settings-conflict notices stay intact.

Settings JSON import/export preparation, file processing, replacement previews, cancellation, success and existing error branches now use the CN/EN catalog with English fallback. Feedback operation, file-size and item labels follow the same language. Filenames and raw diagnostic details remain intact, so some underlying details may still be English. Size warnings, recovery copies, import receipts, identity protection and download-request semantics stay unchanged; a download request does not establish that the file was saved. See the [Settings JSON transfer localization checks](docs/settings-transfer-localization-validation.md).

<a id="development"></a>

## Local development and checks

Built with Manifest V3, vanilla JavaScript, and CSS. No dependency installation or bundling is needed. With Node.js installed, run these commands from the repository root:

```bash
# Run all regression tests
node --test tests/*.test.js

# Check JavaScript syntax
for file in *.js shared/*.js tests/*.js tests/helpers/*.js assets/*.js; do
  node --check "$file" || exit 1
done

# Validate manifest and locale JSON
node -e 'const fs = require("node:fs"); for (const file of ["manifest.json", ...fs.readdirSync("_locales").map(locale => "_locales/" + locale + "/messages.json")]) JSON.parse(fs.readFileSync(file, "utf8")); console.log("JSON OK");'

git diff --check
```

These checks cover logic regressions, JavaScript syntax, and JSON validity; they do not replace testing in a real browser. Before a release, load the unpacked extension and check both interface languages, keyboard use, dragging, editing across tabs, backup restoration, and optional online flows. See the [release checklist](docs/release-checklist.md) for additional release tasks.

### Build and verify an extension ZIP

For unpacked development, no build is required. For an offline runtime-only ZIP, use Python 3.10+ (standard library only) from the repository root:

```bash
python3 tools/package_extension.py --output dist/local-itab-current.zip
python3 tools/package_extension.py --verify dist/local-itab-current.zip
python3 -m unittest discover -s tests -p '*_test.py'
```

The commands above explicitly use ignored `dist/local-itab-current.zip`. Without `--output`, the filename uses the version in `manifest.json`: `dist/local-itab-<version>.zip`. Existing files are never overwritten; use `--output /path/to/new-package.zip` for another output. Paths inside the source tree must be under `dist/`; historical `release/*.zip` files are preserved and are not current build inputs.

The explicit runtime list includes the shared modules, both interface locales and used icons. Missing listed files or local HTML script/link/image, CSS `url()`/`@import`, and manifest entrypoint/icon references fail the check. New dependencies must be added to `RUNTIME_FILES` in the utility; JavaScript-generated paths and dynamic imports still require manual review. Tests, docs, screenshots, tooling, unlisted files and old archives are excluded. ZIP entries use sorted paths, fixed timestamps and uncompressed bytes for reproducibility.

The command reports the source Git revision (and working-tree status, or unavailable for a source download), file count and ZIP SHA256. `--verify` checks the ZIP against the current source bytes and canonical ZIP metadata, so a package from another revision may fail. This is packaging verification, not browser testing or release approval. Before uploading, extract the new ZIP into a separate directory, load that directory in Chrome and complete the [release checklist](docs/release-checklist.md). Packaging does not change the manifest version or publish anything.

**Commit and release policy:** Make one coherent commit per feature or fix and promptly push it to `master` after testing, leaving `manifest.json` unchanged for ordinary development. After 2–3 feature commits, use a separate release commit to increment the patch version once and record the whole batch; documentation maintenance and the release commit itself are not mechanically counted as features. Every master push in this public repository runs full tests and runtime-package verification. Development commits skip publication; only an explicit version bump creates the matching tag, Release, runtime ZIP and checksums from its exact SHA. The version must be one patch above the latest ancestor formal Release; finish or recover the previous release before retrying a blocked later one. A version already pointing to another SHA is rejected; published files are never overwritten. A short source hash in a test filename is traceability, not an extension version. `master` and GitHub Releases may be ahead of store approval. Chrome Web Store submissions remain consolidated to at most one per UTC+08 calendar day, only with new tested changes and no version under review; otherwise skip submission. CI makes no version-bump commit and does not submit to the store. This guarantees neither daily store availability nor review timing. Each version also requires a source-controlled `docs/releases/<version>.md` with actual additions, fixes, caveats and a concise English summary; changes precede installation instructions. See [GitHub release workflow and recovery](docs/github-releases.md).

### Code map

- `newtab.html` / `newtab.css` / `newtab.js`: new tab interface and interactions.
- `options.html` / `options.css` / `options.js`: settings and data management.
- `storage.js`: local storage, validation, import/export, and Chrome Sync.
- `drive-backup.js`: Google Drive snapshot backups.
- `favicon-cache.js`: website icon caching.
- `shared/`: shared search-template and dialog logic.
- `_locales/`: interface translations; `assets/`: icons and screenshots; `tests/`: local regression tests.

### Version & updates

Settings → Privacy → Version & updates shows the installed version and offers manual GitHub release checks. Optional checks run at most daily while using the new-tab page, with quiet notices and per-version ignore. No automatic installation or reload. See [version checks, privacy and installation guidance](docs/version-updates.md).

Before updating, use the shortcuts in that section to reach the existing settings and Countdown export sections without leaving Settings, saving drafts or downloading files. Tasks and Scratchpad still export from their new-tab cards; the exact paths are listed alongside the shortcuts. Saved Focus preferences can migrate through complete local backup; timer sessions cannot.

**Unavailable saved-source previews:** the collection-to-question flow now offers **Load latest saved sources** beside an invalid preview. Reloaded saved sources are left unselected for a fresh review; the earlier preview stays unchanged and unavailable. Questions, manual excerpts and previous answers are kept. Existing saved-source selections or edits require confirmation, and cancellation/read failure preserves them. [Recovery behavior and verification limits](docs/ai-context-source-recovery.md).

## License

The existing project documentation identifies the license as MIT. A separate `LICENSE` file is not currently included in the repository.

**Reviewed prompt refinement:** choose a saved prompt, review the exact template and refinement instruction sent to your model, compare the proposal, and explicitly accept a new version. Filled values are excluded; original history and variable placeholders are protected. [Workflow](docs/ai-prompt-refinement.md)

The optional original-versus-proposal trial uses one fresh temporary variable mapping and the same model for both reviewed requests. Answers remain temporary; accepting the proposal is still a separate decision.

### Compare models on the same completed prompt

The Prompt library's **Compare models** action can send the same reviewed prompt to one or two saved connections, with separate temporary keys, explicit origin access and a disclosed request count. Side-by-side results fail/cancel independently and are saved individually only on request. No automatic calls or retries. See [comparison workflow and verification boundaries](docs/ai-model-comparison.md).

### Check an earlier AI answer save

If persistence succeeded but its readback failed, the answer panel retains the original operation, title and snapshot choice. **Check earlier save** only reads the original receipt: it does not call the provider, write or re-save content, or request new permissions. Only an exact operation digest with valid current collection-state evidence unlocks the draft. Confirmation acknowledges historical success, not the answer's current presence: it may since have been changed, removed or restored. Backup replacement, recovery, expired receipts or unreadable storage can make verification unavailable; without valid evidence the original operation stays locked rather than guessing success.

### Filter saved excerpts by a detail tag

Click a real tag in a saved or archived excerpt’s details to apply the existing exact tag filter. Type and tool labels remain text. Search, type, tool and archive scope still intersect; comma-bearing and Unicode tags stay intact. The selected detail, focus and unsaved drafts are preserved, with no storage write. The tag dropdown and pressed state stay in sync; use Clear filters to reset.

Configuration imports now verify a local receipt before retrying an uncertain save. Older extension versions may refuse to open workspaces containing this receipt, so do not downgrade that profile. [Interrupted-import protection and recovery limits](docs/settings-save-safety.md#interrupted-configuration-imports).
