(function initShortcutGroups(global) {
    'use strict';

    // A shortcut group is an ordinary saved shortcut record with one extra
    // field: `group: [{ title, url, icon }, ...]`. It takes exactly one tile.
    // The record's own `url` mirrors its first member, so every older code
    // path that only understands plain shortcuts keeps working unchanged.
    // Records saved before groups existed never carry the field and are never
    // rewritten by this module.

    const MAX_MEMBERS = 200;
    const DEFAULT_ICON = '🌐';
    // More sites than this and the picker offers a filter box.
    const FILTER_FROM = 13;
    const ICON_CONCURRENCY = 4;
    const ICON_DEADLINE_MS = 20000;
    const svg = body => `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
    const GRIP_SVG = svg('<path d="M9 5h.01M9 12h.01M9 19h.01M15 5h.01M15 12h.01M15 19h.01"/>');
    const FETCH_SVG = svg('<path d="M12 4v11"/><path d="M7 10l5 5 5-5"/><path d="M5 20h14"/>');
    const SPINNER_SVG = '<svg class="icon-fetch-spinner" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 11-6.219-8.56"/></svg>';
    // Hand-picked hues: every one reads well behind a white letter.
    const MONOGRAM_HUES = [212, 228, 252, 272, 318, 340, 4, 22, 168, 188, 150];
    const t = (key, fallback, substitutions) => {
        const text = global.i18n?.t?.(key, substitutions);
        return text && text !== key ? text : fallback;
    };
    const el = (tag, className, text) => {
        const node = document.createElement(tag);
        if (className) node.className = className;
        if (text !== undefined) node.textContent = text;
        return node;
    };

    // An empty `group` array is still a group: dragging its last site out
    // keeps the tile so sites can be dropped back into it.
    function isGroup(link) {
        return Boolean(link) && Array.isArray(link.group);
    }

    function normalizeUrl(raw) {
        const text = String(raw || '').trim();
        if (!text) return '';
        try {
            const parsed = new URL(/^[a-z][a-z0-9+.-]*:/i.test(text) ? text : `https://${text}`);
            return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : '';
        } catch (_) { return ''; }
    }

    function hostname(url) {
        try { return new URL(url).hostname.replace(/^www\./, ''); } catch (_) { return ''; }
    }

    function originOf(raw) {
        const url = normalizeUrl(raw);
        return url ? new URL(url).origin : '';
    }

    const isImageAddress = icon => /^https?:\/\//i.test(icon || '');
    const isImageData = icon => /^data:image\//i.test(icon || '');

    // Deterministic letter tile for records that never chose an icon. The DOM
    // text stays untouched; presentation is attribute + CSS only.
    function monogram(slot, title, url) {
        if (!slot?.setAttribute) return;
        const source = String(title || hostname(url) || '').trim();
        const letter = Array.from(source)[0];
        if (!letter) return;
        let hash = 0;
        for (const character of source) hash = (hash * 31 + character.codePointAt(0)) % 9973;
        slot.setAttribute('data-monogram', letter.toUpperCase());
        slot.style?.setProperty?.('--monogram-hue', String(MONOGRAM_HUES[hash % MONOGRAM_HUES.length]));
    }

    function renderMemberIcon(component, slot, member, options) {
        component.setShortcutIconContent(slot, member.icon || DEFAULT_ICON, member.url, options);
        // An image address shows its letter until (or unless) the image is cached.
        if ((member.icon || DEFAULT_ICON) === DEFAULT_ICON || isImageAddress(member.icon)) monogram(slot, member.title, member.url);
    }

    // Tile icon: a chosen emoji/text wins; otherwise a 2x2 mosaic of members.
    function renderIcon(component, slot, link, options = {}) {
        const custom = typeof link.icon === 'string' && link.icon && link.icon !== DEFAULT_ICON;
        slot.classList?.add('is-group');
        if (custom) {
            component.setShortcutIconContent(slot, link.icon, '', options);
            return;
        }
        slot.classList?.add('is-group-mosaic');
        slot.classList?.toggle('is-group-empty', link.group.length === 0);
        slot.replaceChildren(...link.group.slice(0, 4).map(member => {
            const mini = el('span', 'shortcut-group-mini');
            renderMemberIcon(component, mini, member, options);
            return mini;
        }));
    }

    // ---- Picker: choose which member to open -------------------------------

    let picker = null;

    function closePicker() {
        const session = picker;
        if (!session) return;
        picker = null;
        global.contextMenu?.close?.();
        session.close?.();
        session.overlay.remove();
    }

    function openPicker(component, index, focusSlot = 0) {
        const link = component.links[index];
        if (!isGroup(link) || !global.LocalItabDialog) return false;
        closePicker();
        closeEditor();

        const overlay = el('div', 'modal-overlay shortcut-group-overlay');
        overlay.id = 'shortcut-group-picker';
        overlay.setAttribute('aria-hidden', 'true');
        const dialog = el('div', 'modal shortcut-group-picker');
        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-labelledby', 'shortcut-group-picker-title');

        const header = el('div', 'modal-header');
        const heading = el('div', 'shortcut-group-heading');
        const title = el('h3', 'modal-title', link.title);
        title.id = 'shortcut-group-picker-title';
        heading.append(title, el('span', 'shortcut-group-count', t('shortcutGroupCount', `${link.group.length} sites`, [String(link.group.length)])));
        const tools = el('div', 'shortcut-group-tools');
        const openAll = el('button', 'modal-btn secondary shortcut-group-edit shortcut-group-open-all', t('shortcutGroupOpenAll', 'Open all sites'));
        openAll.type = 'button';
        openAll.hidden = !link.group.length;
        const edit = el('button', 'modal-btn secondary shortcut-group-edit', t('shortcutGroupEdit', 'Edit group'));
        edit.type = 'button';
        const close = el('button', 'modal-close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', t('cancel', 'Cancel'));
        tools.append(openAll, edit, close);
        header.append(heading, tools);

        const grid = el('div', 'shortcut-group-grid');
        const status = el('div', 'shortcut-group-status');
        status.setAttribute('role', 'status');
        const isCurrent = () => picker?.overlay === overlay && component.links[index] === link;
        link.group.forEach((member, slot) => {
            const button = el('button', 'shortcut-group-member');
            button.type = 'button';
            button.dataset.member = String(slot);
            button.title = member.url;
            button.setAttribute('aria-label', `${t('openInNewTab', 'Open in new tab')}: ${member.title}`);
            const icon = el('span', 'shortcut-icon');
            icon.setAttribute('aria-hidden', 'true');
            // Saved icons are drawn right here, before this picker is the open one.
            // Only a late cached icon has to check that it still is.
            renderMemberIcon(component, icon, member, { isCurrent: asynchronous => !asynchronous || isCurrent() });
            button.append(icon, el('span', 'shortcut-group-member-title', member.title),
                el('span', 'shortcut-group-member-domain', hostname(member.url)));
            // Drag a site out of the group onto the main grid.
            button.draggable = true;
            const more = el('button', 'shortcut-group-member-more', '⋯');
            more.type = 'button';
            more.dataset.action = 'more';
            more.dataset.member = String(slot);
            more.setAttribute('aria-haspopup', 'menu');
            more.setAttribute('aria-expanded', 'false');
            more.setAttribute('aria-label', `${t('shortcutMoreActions', 'More actions')}: ${member.title}`);
            const cell = el('div', 'shortcut-group-cell');
            cell.append(button, more);
            grid.appendChild(cell);
        });
        if (!link.group.length) {
            grid.appendChild(el('p', 'shortcut-group-empty-hint',
                t('shortcutGroupEmptyHint', 'This group is empty. Drag sites onto it, or add one here.')));
        }
        const visibleMembers = () => Array.from(grid.querySelectorAll('.shortcut-group-cell'))
            .filter(cell => !cell.hidden).map(cell => cell.querySelector('.shortcut-group-member'));
        if (link.group.length < MAX_MEMBERS) {
            const add = el('button', 'shortcut-group-add-tile');
            add.type = 'button';
            const plus = el('span', 'shortcut-icon', '+');
            plus.setAttribute('aria-hidden', 'true');
            add.append(plus, el('span', 'shortcut-group-member-title', t('shortcutGroupAddMember', 'Add a site')));
            add.addEventListener('click', () => {
                if (!isCurrent()) return closePicker();
                closePicker();
                openEditor(component, index, { addRow: true });
            });
            grid.appendChild(add);
        }
        let filter = null;
        if (link.group.length >= FILTER_FROM) {
            filter = el('input', 'form-input shortcut-group-filter');
            filter.type = 'search';
            filter.placeholder = t('shortcutGroupFilter', 'Search this group');
            filter.setAttribute('aria-label', filter.placeholder);
            filter.addEventListener('input', () => {
                const words = filter.value.toLowerCase().split(/\s+/).filter(Boolean);
                grid.querySelectorAll('.shortcut-group-cell').forEach((cell, slot) => {
                    const text = `${link.group[slot].title} ${link.group[slot].url}`.toLowerCase();
                    cell.hidden = !words.every(word => text.includes(word));
                });
                status.textContent = words.length && !visibleMembers().length ? t('shortcutGroupNoMatch', 'No matching sites in this group.') : '';
            });
            filter.addEventListener('keydown', event => {
                if (event.isComposing || event.keyCode === 229 || !['Enter', 'ArrowDown'].includes(event.key)) return;
                const first = visibleMembers()[0];
                if (!first) return;
                event.preventDefault();
                if (event.key === 'Enter') openMember(first, false);
                else first.focus();
            });
        }

        const openMember = (button, keepOpen) => {
            const member = isCurrent() && link.group[Number(button.dataset.member)];
            if (!member) return;
            component.openShortcutRecord({ url: member.url });
            if (!keepOpen) closePicker();
        };
        const openMenu = (origin, slot, pointer = null) => {
            const member = link.group[slot];
            if (!isCurrent() || !member || !global.contextMenu?.openIn) return false;
            return global.contextMenu.openIn(overlay, origin, {
                label: `${t('shortcutMoreActions', 'More actions')}: ${member.title}`,
                pointer,
                items: [
                    { key: 'openInNewTab', fallback: 'Open in new tab', action: 'open' },
                    { key: 'finderCopyURL', fallback: 'Copy URL', action: 'copy' },
                    { key: 'edit', fallback: 'Edit', action: 'edit' },
                    null,
                    { key: 'shortcutGroupMoveOut', fallback: 'Move to the home page', action: 'out', disabled: !component.canChangeShortcutStructure?.() },
                    { key: 'remove', fallback: 'Delete', action: 'remove', disabled: !component.canChangeGroupSites?.() }
                ],
                isValid: isCurrent,
                onAction: action => {
                    if (action === 'open') { component.openShortcutRecord({ url: member.url }); closePicker(); return; }
                    if (action === 'edit') { closePicker(); openEditor(component, index, { focusSlot: slot }); return; }
                    if (action === 'copy') return copyAddress(member.url, status, isCurrent);
                    return changeMember(component, index, slot, action);
                }
            });
        };

        const launch = (event, keepOpen) => {
            const button = event.target.closest?.('.shortcut-group-member');
            if (!button) return;
            event.preventDefault();
            openMember(button, keepOpen);
        };
        grid.addEventListener('click', event => {
            const more = event.target.closest?.('.shortcut-group-member-more');
            if (more) { if (!(event.detail > 1)) openMenu(more, Number(more.dataset.member)); return; }
            launch(event, event.ctrlKey || event.metaKey);
        });
        grid.addEventListener('contextmenu', event => {
            const cell = event.target.closest?.('.shortcut-group-cell');
            const button = cell?.querySelector('.shortcut-group-member');
            if (!button || !openMenu(button, Number(button.dataset.member), event)) return;
            event.preventDefault();
            event.stopPropagation();
        });
        grid.addEventListener('auxclick', event => { if (event.button === 1) launch(event, true); });
        // Arrow keys move through members like a small launcher.
        grid.addEventListener('keydown', event => {
            const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
            if (!moves[event.key]) return;
            const buttons = visibleMembers();
            const current = buttons.indexOf(document.activeElement);
            if (current < 0) return;
            event.preventDefault();
            buttons[(current + moves[event.key] + buttons.length) % buttons.length].focus();
        });
        grid.addEventListener('dragstart', event => {
            const button = event.target.closest?.('.shortcut-group-member');
            const slot = Number(button?.dataset.member);
            if (!button || !isCurrent() || !component.beginGroupMemberDrag?.(index, slot)) { event.preventDefault(); return; }
            if (event.dataTransfer) {
                event.dataTransfer.effectAllowed = 'move';
                event.dataTransfer.setData('text/plain', link.group[slot].url);
            }
            // Let the grid underneath receive the drop: release this dialog's
            // inert lock and fade it out. The dragged button must stay in the
            // document until dragend, so the overlay is removed afterwards.
            setTimeout(() => {
                const session = picker;
                if (session?.overlay !== overlay) return;
                session.close?.(false);
                session.close = null;
                overlay.classList.add('active', 'is-dragging-out');
            }, 0);
        });
        grid.addEventListener('dragend', () => {
            component.endGroupMemberDrag?.();
            if (picker?.overlay === overlay) closePicker();
        });
        close.addEventListener('click', closePicker);
        overlay.addEventListener('click', event => { if (event.target === overlay) closePicker(); });
        edit.addEventListener('click', () => {
            if (!isCurrent()) return closePicker();
            closePicker();
            openEditor(component, index);
        });
        openAll.addEventListener('click', () => {
            const current = isCurrent();
            closePicker();
            if (current) component.openGroupSites?.(link);
        });

        dialog.append(header, ...(filter ? [filter] : []), grid, status);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
        const session = { overlay, close: null };
        picker = session;
        const members = grid.querySelectorAll('.shortcut-group-member');
        session.close = global.LocalItabDialog.open(overlay,
            (focusSlot ? members[focusSlot] : filter) || members[0] || grid.querySelector('.shortcut-group-add-tile') || close, closePicker);
        return true;
    }

    async function copyAddress(url, status, isCurrent) {
        const say = (key, fallback) => { if (isCurrent()) status.textContent = t(key, fallback); };
        try {
            await global.navigator.clipboard.writeText(url);
            say('finderCopySuccess', 'URL copied.');
        } catch (_) { say('finderCopyError', 'Could not copy the URL. Try again.'); }
    }

    // Move one site out beside its group, or remove it, then show the group again.
    async function changeMember(component, index, slot, action) {
        const link = component.links[index], member = link.group[slot];
        if (action === 'remove' && await ask({
            title: t('shortcutGroupRemoveTitle', 'Delete this site?'),
            message: t('shortcutGroupRemoveMessage', `Delete "${member.title}" from the group "${link.title}"? This cannot be undone.`, [member.title, link.title]),
            choices: [{ value: null, label: t('cancel', 'Cancel') }, { value: 'remove', label: t('remove', 'Delete'), kind: 'danger' }]
        }) !== 'remove') return;
        if (component.links[index] !== link) {
            closePicker();
            global.showErrorMessage?.(t('contextTargetChanged', 'This item changed. Reopen the action and try again.'));
            return;
        }
        if (action === 'remove' ? !component.canChangeGroupSites() : !component.canChangeShortcutStructure()) {
            global.showErrorMessage?.(t('shortcutOrderPending', 'Wait for shortcut order to finish saving, then try again.'));
            return;
        }
        closePicker();
        const changed = action === 'remove' ? await component.removeGroupMember(index, slot)
            : await component.extractGroupMember(index, slot, index + 1);
        // Never cover something the user opened while this was saving.
        const group = component.links[index];
        if (!changed || picker || editor || question || component.modal?.classList.contains('active') || !isGroup(group)) return;
        openPicker(component, index, Math.max(0, Math.min(slot, group.group.length - 1)));
    }

    // ---- Editor: create or change a group ----------------------------------

    let editor = null;

    function closeEditor() {
        const session = editor;
        if (!session) return;
        editor = null;
        session.close?.();
        session.overlay.remove();
    }

    const allRows = session => Array.from(session.rows.querySelectorAll('.shortcut-group-row'));
    const nameOf = row => row.querySelector('.shortcut-group-row-title');
    const addressOf = row => row.querySelector('.shortcut-group-row-url');

    // An icon read from a site belongs to that site: it is kept while the
    // address stays on the same origin. One typed by hand is always kept.
    function iconOf(row) {
        const { icon, origin } = row.site;
        return icon === DEFAULT_ICON || origin === null || origin === originOf(addressOf(row).value) ? icon : DEFAULT_ICON;
    }

    function readDraft(session) {
        return JSON.stringify([session.title.value, session.icon.value, session.category.value,
            allRows(session).map(row => [nameOf(row).value, addressOf(row).value, iconOf(row)])]);
    }

    function hasUncommittedWork() {
        return Boolean(editor && (editor.saving || readDraft(editor) !== editor.baseline));
    }

    // Row previews only ever read icons already cached on this device.
    function paintRow(session, row) {
        const slot = el('span', 'shortcut-icon');
        slot.setAttribute('aria-hidden', 'true');
        const url = normalizeUrl(addressOf(row).value);
        row.iconSlot = slot;
        row.iconButton.replaceChildren(slot);
        renderMemberIcon(session.component, slot, { title: nameOf(row).value.trim(), url, icon: iconOf(row) }, {
            cacheOnly: true, isCurrent: () => editor === session && row.iconSlot === slot
        });
        const name = nameOf(row).value.trim() || hostname(url);
        const label = (key, fallback) => name ? `${t(key, fallback)}: ${name}` : t(key, fallback);
        row.iconButton.setAttribute('aria-label', label('shortcutGroupIconChange', 'Change icon'));
        row.fetchButton.setAttribute('aria-label', label('autoFetchIcon', 'Auto-fetch website icon'));
        row.handle.setAttribute('aria-label', label('shortcutGroupReorder', 'Drag to reorder, or press the up and down arrow keys'));
    }

    function setRowBusy(row, busy) {
        row.fetchButton.disabled = busy;
        row.fetchButton.setAttribute('aria-busy', String(busy));
        row.fetchButton.innerHTML = busy ? SPINNER_SVG : FETCH_SVG;
    }

    // A changed address, icon or row no longer wants the icon being fetched.
    function cancelFetch(row) {
        if (!row.site.job) return;
        row.site.job = null;
        setRowBusy(row, false);
    }

    function setRowIcon(session, row, icon, origin) {
        row.site.icon = icon || DEFAULT_ICON;
        row.site.origin = origin;
        row.iconInput.value = isImageData(row.site.icon) || row.site.icon === DEFAULT_ICON ? '' : row.site.icon;
        paintRow(session, row);
    }

    function toggleIconPanel(session, row, open) {
        for (const other of allRows(session)) {
            const show = other === row && open;
            other.iconPanel.hidden = !show;
            other.iconButton.setAttribute('aria-expanded', String(show));
        }
        (open ? row.iconInput : row.iconButton).focus();
    }

    function withDeadline(promise) {
        let timer;
        const late = new Promise(resolve => { timer = setTimeout(() => resolve(null), ICON_DEADLINE_MS); });
        return Promise.race([promise, late]).finally(() => clearTimeout(timer));
    }

    // Ask the listed sites for their icons. Must start in the user's click:
    // Chrome shows one access prompt covering every site in the list.
    async function fetchIcons(session, rows) {
        const { component, error, status } = session;
        const jobs = [];
        for (const row of rows) {
            const url = normalizeUrl(addressOf(row).value);
            if (!url) continue;
            cancelFetch(row);
            const typed = iconOf(row);
            const job = { row, url, iconUrl: isImageAddress(typed) ? typed : '' };
            row.site.job = job;
            setRowBusy(row, true);
            jobs.push(job);
        }
        error.textContent = '';
        if (!jobs.length) { status.textContent = t('shortcutGroupIconsNone', 'Enter a site address first.'); return; }
        const owned = job => editor === session && job.row.site.job === job && allRows(session).includes(job.row);
        session.fetching++;
        session.fetchAll.disabled = true;
        status.textContent = t('shortcutGroupIconsFetching', 'Fetching icons…');
        let found = 0, denied = false;
        const missing = [];
        const run = async job => {
            if (!owned(job)) return;
            let title = '', icon = null;
            try { icon = await withDeadline(component.readSiteIcon(job.url, value => { title = value; }, job.iconUrl)); } catch (_) {}
            if (!owned(job)) return;
            cancelFetch(job.row);
            const name = nameOf(job.row);
            // The page's own title replaces an empty or host-derived name only.
            if (title && (!name.value.trim() || name.value === job.row.site.autoName)) name.value = job.row.site.autoName = title;
            // Anything shorter is a blank placeholder the tiles would not show.
            if (icon && icon.length >= 200) { found++; setRowIcon(session, job.row, icon, job.iconUrl ? null : originOf(job.url)); }
            else { missing.push(hostname(job.url)); paintRow(session, job.row); }
        };
        try {
            denied = !await component.requestSiteAccess(jobs.flatMap(job => [job.url, job.iconUrl]));
            if (!denied) {
                const queue = jobs.slice();
                await Promise.all(Array.from({ length: Math.min(ICON_CONCURRENCY, queue.length) }, async () => {
                    while (queue.length) await run(queue.shift());
                }));
            }
        } finally {
            for (const job of jobs) if (job.row.site.job === job) cancelFetch(job.row);
            session.fetching--;
        }
        if (editor !== session) return;
        session.fetchAll.disabled = session.fetching > 0;
        const hosts = missing.slice(0, 3).join(', ') + (missing.length > 3 ? ' …' : '');
        status.textContent = denied || (!found && !missing.length) ? '' : !missing.length
            ? t('shortcutGroupIconsDone', `Icons fetched: ${found}.`, [String(found)])
            : t('shortcutGroupIconsPartial', `Icons fetched: ${found}. No icon found for: ${hosts}. Click its icon to choose one yourself.`, [String(found), hosts]);
        if (denied) {
            session.saveQueued = false;
            error.textContent = t('iconSitePermissionDenied', 'Site access was not granted, so the icon cannot be fetched.');
        } else if (session.saveQueued && !session.fetching) session.submit();
    }

    // Sites still without an icon first; when none are left, refresh the
    // fetched ones. Icons typed by hand are never replaced.
    function fetchAllIcons(session) {
        const rows = allRows(session).filter(row => normalizeUrl(addressOf(row).value));
        const without = rows.filter(row => iconOf(row) === DEFAULT_ICON || isImageAddress(iconOf(row)));
        return fetchIcons(session, without.length ? without : rows.filter(row => isImageData(iconOf(row))));
    }

    function moveRow(session, row, direction) {
        const rows = allRows(session), target = rows.indexOf(row) + direction;
        if (target < 0 || target >= rows.length) return;
        session.rows.insertBefore(row, direction < 0 ? rows[target] : rows[target].nextElementSibling);
        row.handle.focus();
        session.status.textContent = t('shortcutGroupMoved', `Moved to position ${target + 1} of ${rows.length}.`, [String(target + 1), String(rows.length)]);
    }

    function showDropLine(session, spot) {
        for (const row of allRows(session)) {
            row.classList.toggle('drop-before', Boolean(spot && spot.over === row && !spot.after));
            row.classList.toggle('drop-after', Boolean(spot && spot.over === row && spot.after));
        }
    }

    let rowId = 0;

    function addRow(session, member = null) {
        const row = el('div', 'shortcut-group-row');
        row.site = { icon: member?.icon || DEFAULT_ICON, origin: originOf(member?.url), autoName: '', job: null };
        const button = (className, body, label) => {
            const node = el('button', className);
            node.type = 'button';
            node.innerHTML = body;
            if (label) node.title = label;
            return node;
        };
        const handle = row.handle = button('shortcut-group-row-handle', GRIP_SVG, t('shortcutGroupReorder', 'Drag to reorder, or press the up and down arrow keys'));
        handle.draggable = true;
        const iconButton = row.iconButton = button('shortcut-group-row-icon', '', t('shortcutGroupIconChange', 'Change icon'));
        const title = el('input', 'form-input shortcut-group-row-title');
        title.type = 'text';
        title.placeholder = t('shortcutGroupMemberTitle', 'Name');
        title.setAttribute('aria-label', t('shortcutGroupMemberTitle', 'Name'));
        title.value = member?.title || '';
        const url = el('input', 'form-input shortcut-group-row-url');
        url.type = 'text';
        url.inputMode = 'url';
        url.placeholder = 'https://example.com';
        url.setAttribute('aria-label', t('url', 'URL'));
        url.value = member?.url || '';
        const fetchButton = row.fetchButton = button('shortcut-group-row-fetch', FETCH_SVG, t('autoFetchIcon', 'Auto-fetch website icon'));
        const remove = el('button', 'shortcut-group-row-remove', '×');
        remove.type = 'button';
        remove.title = t('shortcutGroupRemoveMember', 'Remove from group');
        remove.setAttribute('aria-label', remove.title);

        // Choose an icon by hand: emoji, text or an image address.
        const panel = row.iconPanel = el('div', 'shortcut-group-icon-panel');
        panel.id = `shortcut-group-icon-panel-${++rowId}`;
        panel.hidden = true;
        iconButton.setAttribute('aria-controls', panel.id);
        iconButton.setAttribute('aria-expanded', 'false');
        const iconInput = row.iconInput = el('input', 'form-input shortcut-group-icon-input');
        iconInput.type = 'text';
        iconInput.placeholder = t('shortcutGroupMemberIcon', 'Emoji, text or image address');
        iconInput.setAttribute('aria-label', iconInput.placeholder);
        const reset = el('button', 'modal-btn secondary shortcut-group-icon-reset', t('shortcutGroupIconReset', 'Use the letter icon'));
        reset.type = 'button';
        panel.append(iconInput, reset);

        iconButton.addEventListener('click', () => toggleIconPanel(session, row, panel.hidden));
        iconInput.addEventListener('input', () => {
            cancelFetch(row);
            const typed = iconInput.value.trim();
            row.site.icon = typed || DEFAULT_ICON;
            row.site.origin = null;
            paintRow(session, row);
        });
        reset.addEventListener('click', () => {
            cancelFetch(row);
            setRowIcon(session, row, DEFAULT_ICON, null);
            toggleIconPanel(session, row, false);
        });
        panel.addEventListener('keydown', event => {
            if (event.isComposing || event.keyCode === 229) return;
            if (event.key === 'Escape') {
                // Close this panel only, never the whole draft.
                event.preventDefault();
                event.stopPropagation();
                toggleIconPanel(session, row, false);
            } else if (event.key === 'Enter' && event.target === iconInput) {
                event.preventDefault();
                if (isImageAddress(iconOf(row))) fetchIcons(session, [row]);
                toggleIconPanel(session, row, false);
            }
        });
        fetchButton.addEventListener('click', () => fetchIcons(session, [row]));
        remove.addEventListener('click', () => {
            cancelFetch(row);
            const rows = allRows(session);
            if (rows.length <= 1) {
                title.value = ''; url.value = ''; row.site.autoName = '';
                setRowIcon(session, row, DEFAULT_ICON, null);
                title.focus();
                return;
            }
            const next = row.nextElementSibling || row.previousElementSibling;
            row.remove();
            next?.querySelector('input')?.focus();
        });
        handle.addEventListener('keydown', event => {
            const direction = { ArrowUp: -1, ArrowDown: 1 }[event.key];
            if (!direction) return;
            event.preventDefault();
            moveRow(session, row, direction);
        });
        handle.addEventListener('dragstart', event => {
            session.movingRow = row;
            row.classList.add('is-moving');
            if (!event.dataTransfer) return;
            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', '');
            event.dataTransfer.setDragImage?.(row, 16, 20);
        });
        handle.addEventListener('dragend', () => {
            session.movingRow = null;
            row.classList.remove('is-moving');
            showDropLine(session, null);
        });
        title.addEventListener('input', () => paintRow(session, row));
        url.addEventListener('input', () => { cancelFetch(row); paintRow(session, row); });
        // Leaving an empty name next to an address fills it from the host.
        url.addEventListener('blur', () => fillName(session, row));
        row.append(handle, iconButton, title, url, fetchButton, remove, panel);
        session.rows.appendChild(row);
        setRowIcon(session, row, row.site.icon, row.site.origin);
        return row;
    }

    function fillName(session, row) {
        const name = nameOf(row), url = normalizeUrl(addressOf(row).value);
        if (name.value.trim() || !url) return;
        name.value = row.site.autoName = hostname(url);
        paintRow(session, row);
    }

    function openEditor(component, index = -1, seed = null) {
        if (!global.LocalItabDialog) return false;
        closePicker();
        closeEditor();
        const original = index >= 0 ? component.links[index] : null;
        if (index >= 0 && !isGroup(original)) return false;

        const overlay = el('div', 'modal-overlay shortcut-group-overlay');
        overlay.id = 'shortcut-group-editor';
        overlay.setAttribute('aria-hidden', 'true');
        const dialog = el('div', 'modal shortcut-group-editor');
        dialog.setAttribute('role', 'dialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-labelledby', 'shortcut-group-editor-title');

        const header = el('div', 'modal-header');
        const heading = el('h3', 'modal-title', original ? t('shortcutGroupEditTitle', 'Edit group') : t('shortcutGroupAddTitle', 'Add group'));
        heading.id = 'shortcut-group-editor-title';
        const close = el('button', 'modal-close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', t('cancel', 'Cancel'));
        header.append(heading, close);

        const form = el('form', 'modal-form');
        form.noValidate = true;
        if (!original) form.appendChild(createTypeSwitch('group', () => { closeEditor(); component.openAddModal(); }));

        const field = (label, control, id) => {
            const group = el('div', 'form-group');
            const caption = el('label', 'form-label', label);
            caption.htmlFor = id; control.id = id;
            group.append(caption, control);
            return group;
        };
        const title = el('input', 'form-input');
        title.type = 'text';
        title.placeholder = t('shortcutGroupNamePlaceholder', 'For example: Design tools');
        const icon = el('input', 'form-input');
        icon.type = 'text';
        icon.placeholder = t('shortcutGroupIconPlaceholder', 'Optional emoji; empty shows the sites inside');
        const category = el('select', 'form-input');
        const categories = global.categoryNavigation?.getCategoriesForSelect?.() || [];
        for (const item of categories) {
            const option = el('option', '', `${item.icon || ''} ${item.name || ''}`.trim());
            option.value = item.id;
            category.appendChild(option);
        }
        const savedCategory = original?.category;
        if (typeof savedCategory === 'string' && savedCategory && !categories.some(item => item.id === savedCategory)) {
            const option = el('option', '', savedCategory);
            option.value = savedCategory;
            category.appendChild(option);
        }
        const current = global.categoryNavigation?.getCurrentCategory?.() || 'work';
        const fallbackCategory = current === 'all' ? (categories.some(item => item.id === 'work') ? 'work' : categories[0]?.id || 'work') : current;

        const top = el('div', 'shortcut-group-fields');
        top.append(field(t('shortcutGroupName', 'Group name'), title, 'shortcut-group-title'),
            field(t('categoryLabel', 'Category'), category, 'shortcut-group-category'));
        const members = el('div', 'form-group');
        const membersHeader = el('div', 'shortcut-group-members-header');
        const membersLabel = el('div', 'form-label', t('shortcutGroupMembers', 'Sites in this group'));
        const fetchAll = el('button', 'shortcut-group-fetch-all', t('shortcutGroupFetchAll', 'Fetch all icons'));
        fetchAll.type = 'button';
        membersHeader.append(membersLabel, fetchAll);
        const status = el('div', 'shortcut-group-status');
        status.setAttribute('role', 'status');
        const rows = el('div', 'shortcut-group-rows');
        const add = el('button', 'shortcut-group-add-row', `+ ${t('shortcutGroupAddMember', 'Add a site')}`);
        add.type = 'button';
        const error = el('div', 'form-error');
        error.id = 'shortcut-group-error';
        error.setAttribute('role', 'alert');
        members.append(membersHeader, rows, add, status, error);

        const actions = el('div', 'modal-actions');
        const cancel = el('button', 'modal-btn secondary', t('cancel', 'Cancel'));
        cancel.type = 'button';
        const save = el('button', 'modal-btn primary', t('save', 'Save'));
        save.type = 'submit';
        actions.append(cancel, save);
        form.append(top, field(t('icon', 'Icon'), icon, 'shortcut-group-icon'), members, actions);
        dialog.append(header, form);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);

        const session = { component, overlay, title, icon, category, rows, error, status, fetchAll, fetching: 0,
            saveQueued: false, movingRow: null, submit: null, saving: false, baseline: '', close: null };
        // Rows paint themselves as they are added, so own the dialog first.
        editor = session;
        title.value = original?.title || seed?.title || '';
        icon.value = original && original.icon !== DEFAULT_ICON ? (original.icon || '') : '';
        category.value = original ? (original.category || 'work') : fallbackCategory;
        const initial = original ? original.group : (seed?.members?.length ? seed.members : [null, null]);
        initial.forEach(member => addRow(session, member));
        if (!initial.length) addRow(session);

        const dismiss = () => { if (!session.saving) closeEditor(); };
        close.addEventListener('click', dismiss);
        cancel.addEventListener('click', dismiss);
        // A stray click outside must not throw away edited sites or icons.
        overlay.addEventListener('click', event => { if (event.target === overlay && !hasUncommittedWork()) dismiss(); });
        fetchAll.addEventListener('click', () => fetchAllIcons(session));
        add.addEventListener('click', () => {
            if (allRows(session).length >= MAX_MEMBERS) return;
            addressOf(addRow(session)).focus();
        });
        // Only a line shows where the row will land. The order changes on drop,
        // so a drag cancelled with Escape leaves it untouched.
        const dropSpot = event => {
            const over = session.movingRow && event.target.closest?.('.shortcut-group-row');
            if (!over) return null;
            const rect = over.getBoundingClientRect();
            return { over, after: event.clientY > rect.top + rect.height / 2 };
        };
        rows.addEventListener('dragover', event => {
            if (!session.movingRow) return;
            event.preventDefault();
            const spot = dropSpot(event);
            if (spot) showDropLine(session, spot.over === session.movingRow ? null : spot);
        });
        rows.addEventListener('drop', event => {
            if (!session.movingRow) return;
            event.preventDefault();
            const spot = dropSpot(event);
            showDropLine(session, null);
            if (spot && spot.over !== session.movingRow) rows.insertBefore(session.movingRow, spot.after ? spot.over.nextElementSibling : spot.over);
        });
        // Pasting several addresses (one per line) fills several rows at once.
        rows.addEventListener('paste', event => {
            const text = event.clipboardData?.getData('text') || '';
            const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
            if (lines.length < 2 || !event.target.classList?.contains('shortcut-group-row-url')) return;
            event.preventDefault();
            let row = event.target.closest('.shortcut-group-row');
            for (const [position, line] of lines.entries()) {
                if (position > 0) {
                    const next = row.nextElementSibling;
                    if (next && !addressOf(next).value) row = next;
                    else if (allRows(session).length >= MAX_MEMBERS) break;
                    else row = rows.insertBefore(addRow(session), next);
                }
                cancelFetch(row);
                addressOf(row).value = line;
                fillName(session, row);
                paintRow(session, row);
            }
        });

        form.addEventListener('submit', event => {
            event.preventDefault();
            session.submit();
        });
        session.submit = async () => {
            if (session.saving || editor !== session) return;
            error.textContent = '';
            // Do not drop icons that are still on their way; a second press does.
            if (session.fetching && !session.saveQueued) {
                session.saveQueued = true;
                status.textContent = t('shortcutGroupSaveQueued', 'Saving as soon as the icons arrive. Press Save again to save now.');
                return;
            }
            session.saveQueued = false;
            for (const input of overlay.querySelectorAll('[aria-invalid="true"]')) input.setAttribute('aria-invalid', 'false');
            const invalid = (input, message) => {
                input.setAttribute('aria-invalid', 'true');
                error.textContent = message;
                input.focus();
            };
            const name = title.value.trim();
            if (!name) return invalid(title, t('shortcutGroupNameRequired', 'Give this group a name.'));
            const group = [];
            for (const row of allRows(session)) {
                const rowTitle = nameOf(row), rowUrl = addressOf(row);
                if (!rowTitle.value.trim() && !rowUrl.value.trim()) continue;
                const url = normalizeUrl(rowUrl.value);
                if (!url) return invalid(rowUrl, t('urlInvalid', 'Please enter a valid URL'));
                group.push({ title: rowTitle.value.trim() || hostname(url) || url, url, icon: iconOf(row) });
            }
            // A new group needs a site; an existing group may be saved empty.
            if (!group.length && !original) return invalid(rows.querySelector('.shortcut-group-row-url'), t('shortcutGroupEmpty', 'Add at least one site to this group.'));
            if (component._isSaving || component._pendingDelete || component._shortcutOrderPending || component._pendingSave) {
                error.textContent = t('shortcutOrderPending', 'Wait for shortcut order to finish saving, then try again.');
                return;
            }
            // The list may have changed while this editor was open. Never let
            // an old index overwrite a different record.
            if (original && component.links[index] !== original) {
                error.textContent = t('contextTargetChanged', 'This item changed. Reopen the action and try again.');
                return;
            }
            // Keep every existing field (layout identity included) untouched.
            const record = { ...(original || {}), title: name, url: group[0]?.url || original.url, icon: icon.value.trim() || DEFAULT_ICON,
                category: category.value || 'work', group };
            const previous = component.links.map(link => ({ ...link }));
            const next = previous.map(link => ({ ...link }));
            if (original) next[index] = record; else next.push(record);
            const pending = {};
            for (const row of allRows(session)) cancelFetch(row);
            session.saving = true;
            save.disabled = true;
            component._pendingSave = pending;
            component.setSavingState(true);
            try {
                const saved = await component.saveShortcutLinks(next, previous,
                    { type: original ? 'edit' : 'add', index: original ? index : previous.length });
                if (!saved) throw new Error('Storage write returned false');
                component.links = saved.links || next;
                session.saving = false;
                if (editor === session) closeEditor();
                component.updateGrid(original ? { key: component.getShortcutFocusKey(record), index, action: 'launch' } : { action: 'add' });
            } catch (failure) {
                session.saving = false;
                const message = component.recoverShortcutWrite(failure, component.links);
                component.updateGrid();
                console.error('Error saving shortcut group:', failure);
                const feedback = message || t('failedToSave', 'Failed to save shortcut. Please try again.');
                if (editor === session) { error.textContent = feedback; save.disabled = false; }
                else global.showErrorMessage?.(feedback);
            } finally {
                if (component._pendingSave === pending) {
                    component._pendingSave = null;
                    component.setSavingState(false);
                }
            }
        };

        session.baseline = readDraft(session);
        // Opened for one site: start there instead of at the group's name.
        const target = original && seed?.addRow ? addRow(session) : original && allRows(session)[seed?.focusSlot];
        session.close = global.LocalItabDialog.open(overlay, target ? addressOf(target) : title, dismiss);
        target?.scrollIntoView?.({ block: 'nearest' });
        return true;
    }

    // "Site | Group" switch shown at the top of both Add dialogs.
    function createTypeSwitch(active, onSwitch) {
        const wrap = el('div', 'shortcut-type-switch');
        wrap.setAttribute('role', 'group');
        wrap.setAttribute('aria-label', t('shortcutTypeLabel', 'Shortcut type'));
        for (const [type, label] of [['site', t('shortcutTypeSite', 'Site')], ['group', t('shortcutTypeGroup', 'Group')]]) {
            const button = el('button', 'shortcut-type-option', label);
            button.type = 'button';
            button.dataset.type = type;
            button.setAttribute('aria-pressed', String(type === active));
            if (type !== active) button.addEventListener('click', onSwitch);
            wrap.appendChild(button);
        }
        return wrap;
    }

    // ---- Drag to merge / drag out ------------------------------------------
    // Pure record transforms used by the grid's drag handlers. They never
    // mutate their inputs and keep every other field (layoutId included).

    function groupError(code) {
        const error = new Error(code);
        error.code = code;
        return error;
    }

    // A plain shortcut as a group member. Only http(s) sites can join a group.
    function toMember(link) {
        const url = normalizeUrl(link?.url);
        if (!url) return null;
        const title = String(link.title || '').trim() || hostname(url) || url;
        return { title, url, icon: typeof link.icon === 'string' && link.icon ? link.icon : DEFAULT_ICON };
    }

    function membersOf(link) {
        if (isGroup(link)) return link.group.map(member => ({ ...member }));
        const member = toMember(link);
        if (!member) throw groupError('GROUP_MEMBER_UNSUPPORTED');
        return [member];
    }

    // Drop `source` onto `target`: a site becomes a new group with both, a
    // group receives the source's site(s) at its end. Groups never nest.
    function mergeRecords(target, source, newTitle) {
        if (!target || !source || target === source) throw groupError('GROUP_MERGE_INVALID');
        const added = membersOf(source);
        if (isGroup(target)) {
            const group = [...target.group.map(member => ({ ...member })), ...added];
            if (group.length > MAX_MEMBERS) throw groupError('GROUP_FULL');
            // The record's own url mirrors its first member; an empty group
            // keeps its last address until a site arrives.
            return { ...target, url: group[0]?.url || target.url, group };
        }
        const group = [...membersOf(target), ...added];
        if (group.length > MAX_MEMBERS) throw groupError('GROUP_FULL');
        return { ...target, title: newTitle || t('shortcutGroupDefaultName', 'New group'), url: group[0].url,
            icon: DEFAULT_ICON, category: target.category || 'work', group };
    }

    // Take one member out of a group. The group stays, even when emptied.
    function extractMember(groupRecord, memberIndex) {
        if (!isGroup(groupRecord) || !Number.isInteger(memberIndex) || !groupRecord.group[memberIndex]) throw groupError('GROUP_MERGE_INVALID');
        const member = groupRecord.group[memberIndex];
        const group = groupRecord.group.filter((_, slot) => slot !== memberIndex).map(item => ({ ...item }));
        return {
            group: { ...groupRecord, url: group[0]?.url || groupRecord.url, group },
            record: { title: member.title, url: member.url, icon: member.icon || DEFAULT_ICON, category: groupRecord.category || 'work' }
        };
    }

    // Every site of a group as its own plain shortcut, in the same category.
    function splitGroup(groupRecord) {
        return groupRecord.group.map(member => ({ title: member.title, url: member.url, icon: member.icon,
            category: groupRecord.category || 'work' }));
    }

    function errorText(error) {
        if (error?.code === 'GROUP_FULL') return t('shortcutGroupFull', 'A group can hold at most 200 sites.');
        if (error?.code === 'GROUP_MEMBER_UNSUPPORTED') return t('shortcutGroupUnsupported', 'Only web addresses (http or https) can be put in a group.');
        return t('contextTargetChanged', 'This item changed. Reopen the action and try again.');
    }

    // One small question at a time. Resolves the chosen value, or null when dismissed.
    let question = null;

    function closeQuestion(result = null) {
        const session = question;
        if (!session) return;
        question = null;
        session.close?.();
        session.overlay.remove();
        session.resolve(result);
    }

    function ask({ id = 'shortcut-group-question', title, message, choices }) {
        closeQuestion();
        if (!global.LocalItabDialog) return Promise.resolve(null);
        const overlay = el('div', 'modal-overlay shortcut-group-overlay');
        overlay.id = id;
        overlay.setAttribute('aria-hidden', 'true');
        const dialog = el('div', 'modal confirm-dialog shortcut-group-merge');
        dialog.setAttribute('role', 'alertdialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-labelledby', `${id}-title`);
        dialog.setAttribute('aria-describedby', `${id}-message`);
        const header = el('div', 'modal-header');
        const heading = el('h3', 'modal-title', title);
        heading.id = `${id}-title`;
        const close = el('button', 'modal-close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', t('cancel', 'Cancel'));
        header.append(heading, close);
        const body = el('div', 'confirm-message', message);
        body.id = `${id}-message`;
        const actions = el('div', 'modal-actions');
        const buttons = choices.map(({ value, label, kind = 'secondary' }) => {
            const button = el('button', `modal-btn ${kind}`, label);
            button.type = 'button';
            button.dataset.choice = value || 'cancel';
            return button;
        });
        actions.append(...buttons);
        dialog.append(header, body, actions);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
        return new Promise(resolve => {
            const session = { overlay, resolve, close: null };
            question = session;
            const finish = result => { if (question === session) closeQuestion(result); };
            close.addEventListener('click', () => finish(null));
            buttons.forEach((button, slot) => button.addEventListener('click', () => finish(choices[slot].value)));
            overlay.addEventListener('click', event => { if (event.target === overlay) finish(null); });
            // Enter confirms ordinary questions, but never a deletion.
            const initial = choices.some(choice => choice.kind === 'danger') ? buttons[0] : buttons[buttons.length - 1];
            session.close = global.LocalItabDialog.open(overlay, initial, () => finish(null));
        });
    }

    // "Merge into a group?" after dropping on a site or another group.
    // Resolves 'merge', 'move' (No: keep today's reorder) or null (dismissed).
    function confirmMerge(source, target) {
        if (!global.LocalItabDialog) return Promise.resolve('move');
        const both = isGroup(source) && isGroup(target);
        return ask({
            id: 'shortcut-group-merge',
            title: both ? t('shortcutGroupMergeGroupsTitle', 'Merge groups?') : t('shortcutGroupMergeTitle', 'Merge into a group?'),
            message: both
                ? t('shortcutGroupMergeGroupsMessage', `Move every site in "${source.title}" into "${target.title}"? "${source.title}" will be removed.`, [source.title, target.title])
                : t('shortcutGroupMergeMessage', `Put "${source.title}" and "${target.title}" together in a new group?`, [source.title, target.title]),
            choices: [{ value: 'move', label: t('shortcutGroupMergeNo', 'No, just move it') },
                { value: 'merge', label: t('shortcutGroupMergeYes', 'Yes, merge'), kind: 'primary' }]
        });
    }

    function confirmUngroup(link) {
        return ask({
            title: t('shortcutGroupUngroupTitle', 'Ungroup these sites?'),
            message: t('shortcutGroupUngroupMessage', `Put all ${link.group.length} sites in "${link.title}" back on the home page and remove the group? No site is deleted.`,
                [String(link.group.length), link.title]),
            choices: [{ value: null, label: t('cancel', 'Cancel') }, { value: 'ungroup', label: t('shortcutGroupUngroup', 'Ungroup'), kind: 'primary' }]
        });
    }

    function destroy() { closePicker(); closeEditor(); closeQuestion(); }

    global.LocalItabGroups = { isGroup, monogram, renderIcon, openPicker, openEditor, createTypeSwitch, hasUncommittedWork, closePicker, destroy, DEFAULT_ICON,
        toMember, mergeRecords, extractMember, splitGroup, errorText, confirmMerge, confirmUngroup, MAX_MEMBERS };
})(typeof window !== 'undefined' ? window : globalThis);
