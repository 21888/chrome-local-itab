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
        if ((member.icon || DEFAULT_ICON) === DEFAULT_ICON) monogram(slot, member.title, member.url);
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
        session.close?.();
        session.overlay.remove();
    }

    function openPicker(component, index) {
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
        const edit = el('button', 'modal-btn secondary shortcut-group-edit', t('shortcutGroupEdit', 'Edit group'));
        edit.type = 'button';
        const close = el('button', 'modal-close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', t('cancel', 'Cancel'));
        tools.append(edit, close);
        header.append(heading, tools);

        const grid = el('div', 'shortcut-group-grid');
        const isCurrent = () => picker?.overlay === overlay && component.links[index] === link;
        link.group.forEach((member, slot) => {
            const button = el('button', 'shortcut-group-member');
            button.type = 'button';
            button.dataset.member = String(slot);
            button.title = member.url;
            button.setAttribute('aria-label', `${t('openInNewTab', 'Open in new tab')}: ${member.title}`);
            const icon = el('span', 'shortcut-icon');
            icon.setAttribute('aria-hidden', 'true');
            renderMemberIcon(component, icon, member, { isCurrent: () => isCurrent() });
            button.append(icon, el('span', 'shortcut-group-member-title', member.title),
                el('span', 'shortcut-group-member-domain', hostname(member.url)));
            // Drag a site out of the group onto the main grid.
            button.draggable = true;
            grid.appendChild(button);
        });
        if (!link.group.length) {
            grid.appendChild(el('p', 'shortcut-group-empty-hint',
                t('shortcutGroupEmptyHint', 'This group is empty. Drag sites onto the group to add them.')));
        }

        const launch = (event, keepOpen) => {
            const button = event.target.closest?.('.shortcut-group-member');
            if (!button || !isCurrent()) return;
            const member = link.group[Number(button.dataset.member)];
            if (!member) return;
            event.preventDefault();
            component.openShortcutRecord({ url: member.url });
            if (!keepOpen) closePicker();
        };
        grid.addEventListener('click', event => launch(event, event.ctrlKey || event.metaKey));
        grid.addEventListener('auxclick', event => { if (event.button === 1) launch(event, true); });
        // Arrow keys move through members like a small launcher.
        grid.addEventListener('keydown', event => {
            const moves = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
            if (!moves[event.key]) return;
            const buttons = Array.from(grid.querySelectorAll('.shortcut-group-member'));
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

        dialog.append(header, grid);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
        const session = { overlay, close: null };
        picker = session;
        session.close = global.LocalItabDialog.open(overlay, grid.querySelector('.shortcut-group-member'), closePicker);
        return true;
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

    function readDraft(session) {
        return JSON.stringify([session.title.value, session.icon.value, session.category.value,
            Array.from(session.rows.querySelectorAll('.shortcut-group-row')).map(row =>
                [row.querySelector('.shortcut-group-row-title').value, row.querySelector('.shortcut-group-row-url').value])]);
    }

    function hasUncommittedWork() {
        return Boolean(editor && (editor.saving || readDraft(editor) !== editor.baseline));
    }

    function addRow(session, member = null) {
        const row = el('div', 'shortcut-group-row');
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
        // Keep the member's saved icon only while its address is unchanged.
        row.savedMember = member;
        const remove = el('button', 'shortcut-group-row-remove', '×');
        remove.type = 'button';
        remove.title = t('shortcutGroupRemoveMember', 'Remove from group');
        remove.setAttribute('aria-label', remove.title);
        remove.addEventListener('click', () => {
            const rows = session.rows.querySelectorAll('.shortcut-group-row');
            if (rows.length <= 1) { title.value = ''; url.value = ''; row.savedMember = null; title.focus(); return; }
            const next = row.nextElementSibling || row.previousElementSibling;
            row.remove();
            next?.querySelector('input')?.focus();
        });
        // Leaving an empty name next to an address fills it from the host.
        url.addEventListener('blur', () => {
            if (!title.value.trim() && normalizeUrl(url.value)) title.value = hostname(normalizeUrl(url.value));
        });
        row.append(title, url, remove);
        session.rows.appendChild(row);
        return row;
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
        const membersLabel = el('div', 'form-label', t('shortcutGroupMembers', 'Sites in this group'));
        const rows = el('div', 'shortcut-group-rows');
        const add = el('button', 'shortcut-group-add-row', `+ ${t('shortcutGroupAddMember', 'Add a site')}`);
        add.type = 'button';
        const error = el('div', 'form-error');
        error.id = 'shortcut-group-error';
        error.setAttribute('role', 'alert');
        members.append(membersLabel, rows, add, error);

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

        const session = { overlay, title, icon, category, rows, saving: false, baseline: '', close: null };
        title.value = original?.title || seed?.title || '';
        icon.value = original && original.icon !== DEFAULT_ICON ? (original.icon || '') : '';
        category.value = original ? (original.category || 'work') : fallbackCategory;
        const initial = original ? original.group : (seed?.members?.length ? seed.members : [null, null]);
        initial.forEach(member => addRow(session, member));
        if (!initial.length) addRow(session);

        const dismiss = () => { if (!session.saving) closeEditor(); };
        close.addEventListener('click', dismiss);
        cancel.addEventListener('click', dismiss);
        overlay.addEventListener('click', event => { if (event.target === overlay) dismiss(); });
        add.addEventListener('click', () => {
            if (rows.querySelectorAll('.shortcut-group-row').length >= MAX_MEMBERS) return;
            addRow(session).querySelector('input').focus();
        });
        // Pasting several addresses (one per line) fills several rows at once.
        rows.addEventListener('paste', event => {
            const text = event.clipboardData?.getData('text') || '';
            const lines = text.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
            if (lines.length < 2 || !event.target.classList?.contains('shortcut-group-row-url')) return;
            event.preventDefault();
            let row = event.target.closest('.shortcut-group-row');
            lines.slice(0, MAX_MEMBERS).forEach((line, position) => {
                if (position > 0) row = (row.nextElementSibling && !row.nextElementSibling.querySelector('.shortcut-group-row-url').value)
                    ? row.nextElementSibling : rows.insertBefore(addRow(session), row.nextElementSibling);
                row.querySelector('.shortcut-group-row-url').value = line;
                const name = row.querySelector('.shortcut-group-row-title');
                if (!name.value.trim()) name.value = hostname(normalizeUrl(line));
            });
        });

        form.addEventListener('submit', async event => {
            event.preventDefault();
            if (session.saving || editor !== session) return;
            error.textContent = '';
            for (const input of overlay.querySelectorAll('[aria-invalid="true"]')) input.setAttribute('aria-invalid', 'false');
            const invalid = (input, message) => {
                input.setAttribute('aria-invalid', 'true');
                error.textContent = message;
                input.focus();
            };
            const name = title.value.trim();
            if (!name) return invalid(title, t('shortcutGroupNameRequired', 'Give this group a name.'));
            const group = [];
            for (const row of rows.querySelectorAll('.shortcut-group-row')) {
                const rowTitle = row.querySelector('.shortcut-group-row-title'), rowUrl = row.querySelector('.shortcut-group-row-url');
                if (!rowTitle.value.trim() && !rowUrl.value.trim()) continue;
                const url = normalizeUrl(rowUrl.value);
                if (!url) return invalid(rowUrl, t('urlInvalid', 'Please enter a valid URL'));
                const saved = row.savedMember;
                group.push({ title: rowTitle.value.trim() || hostname(url) || url, url,
                    icon: saved && saved.url === url && typeof saved.icon === 'string' ? saved.icon : DEFAULT_ICON });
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
        });

        editor = session;
        session.baseline = readDraft(session);
        session.close = global.LocalItabDialog.open(overlay, title, dismiss);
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

    function errorText(error) {
        if (error?.code === 'GROUP_FULL') return t('shortcutGroupFull', 'A group can hold at most 200 sites.');
        if (error?.code === 'GROUP_MEMBER_UNSUPPORTED') return t('shortcutGroupUnsupported', 'Only web addresses (http or https) can be put in a group.');
        return t('contextTargetChanged', 'This item changed. Reopen the action and try again.');
    }

    // "Merge into a group?" after dropping on a site or another group.
    // Resolves 'merge', 'move' (No: keep today's reorder) or null (dismissed).
    let mergeDialog = null;

    function closeMergeDialog(result = null) {
        const session = mergeDialog;
        if (!session) return;
        mergeDialog = null;
        session.close?.();
        session.overlay.remove();
        session.resolve(result);
    }

    function confirmMerge(source, target) {
        closeMergeDialog();
        if (!global.LocalItabDialog) return Promise.resolve('move');
        const both = isGroup(source) && isGroup(target);
        const overlay = el('div', 'modal-overlay shortcut-group-overlay');
        overlay.id = 'shortcut-group-merge';
        overlay.setAttribute('aria-hidden', 'true');
        const dialog = el('div', 'modal confirm-dialog shortcut-group-merge');
        dialog.setAttribute('role', 'alertdialog');
        dialog.setAttribute('aria-modal', 'true');
        dialog.setAttribute('aria-labelledby', 'shortcut-group-merge-title');
        dialog.setAttribute('aria-describedby', 'shortcut-group-merge-message');
        const header = el('div', 'modal-header');
        const heading = el('h3', 'modal-title', both ? t('shortcutGroupMergeGroupsTitle', 'Merge groups?') : t('shortcutGroupMergeTitle', 'Merge into a group?'));
        heading.id = 'shortcut-group-merge-title';
        const close = el('button', 'modal-close', '×');
        close.type = 'button';
        close.setAttribute('aria-label', t('cancel', 'Cancel'));
        header.append(heading, close);
        const message = el('div', 'confirm-message', both
            ? t('shortcutGroupMergeGroupsMessage', `Move every site in "${source.title}" into "${target.title}"? "${source.title}" will be removed.`, [source.title, target.title])
            : t('shortcutGroupMergeMessage', `Put "${source.title}" and "${target.title}" together in a new group?`, [source.title, target.title]));
        message.id = 'shortcut-group-merge-message';
        const actions = el('div', 'modal-actions');
        const no = el('button', 'modal-btn secondary', t('shortcutGroupMergeNo', 'No, just move it'));
        no.type = 'button';
        no.dataset.choice = 'move';
        const yes = el('button', 'modal-btn primary', t('shortcutGroupMergeYes', 'Yes, merge'));
        yes.type = 'button';
        yes.dataset.choice = 'merge';
        actions.append(no, yes);
        dialog.append(header, message, actions);
        overlay.appendChild(dialog);
        document.body.appendChild(overlay);
        return new Promise(resolve => {
            const session = { overlay, resolve, close: null };
            mergeDialog = session;
            const finish = result => { if (mergeDialog === session) closeMergeDialog(result); };
            close.addEventListener('click', () => finish(null));
            no.addEventListener('click', () => finish('move'));
            yes.addEventListener('click', () => finish('merge'));
            overlay.addEventListener('click', event => { if (event.target === overlay) finish(null); });
            session.close = global.LocalItabDialog.open(overlay, yes, () => finish(null));
        });
    }

    function destroy() { closePicker(); closeEditor(); closeMergeDialog(); }

    global.LocalItabGroups = { isGroup, monogram, renderIcon, openPicker, openEditor, createTypeSwitch, hasUncommittedWork, closePicker, destroy, DEFAULT_ICON,
        toMember, mergeRecords, extractMember, errorText, confirmMerge, closeMergeDialog, MAX_MEMBERS };
})(typeof window !== 'undefined' ? window : globalThis);
