'use strict';

// The group editor's icons, ordering and saving, the opened group's per-site
// actions, and ungrouping. Real page code on the synthetic DOM; native
// permission prompts, drag painting and focus are checked in the browser.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const StorageManager = require('../storage');
const Identity = require('../shared/layout-identity');
const { createHarness, deferred, mountContextMenu } = require('./helpers/dashboard-harness');
const clone = value => JSON.parse(JSON.stringify(value));
const tick = async () => { for (let i = 0; i < 6; i++) await new Promise(setImmediate); };

const png = name => `data:image/png;base64,${Buffer.from(name.repeat(200)).toString('base64').slice(0, 240)}`;
const url = name => `https://${name.toLowerCase()}.example.test/`;
const member = (title, icon = title[0]) => ({ title, url: url(title), icon });
const site = title => ({ ...member(title), category: 'work' });
const group = (title, members, extra = {}) => ({ title, url: members[0]?.url || url('left'), icon: '🌐', category: 'work', group: members, ...extra });

function harness(links) {
    const h = createHarness(links);
    // Sibling operations the small shared DOM model does not have.
    const proto = Object.getPrototypeOf(h.document.body);
    proto.insertBefore = function (node, before) {
        node.remove();
        const at = before ? this.children.indexOf(before) : this.children.length;
        node.parentElement = this; this.children.splice(at, 0, node);
        return node;
    };
    for (const [name, step] of [['nextElementSibling', 1], ['previousElementSibling', -1]]) {
        Object.defineProperty(proto, name, { get() { const all = this.parentElement?.children || []; return all[all.indexOf(this) + step] || null; } });
    }
    vm.runInContext(fs.readFileSync('shared/shortcut-groups.js', 'utf8'), h.context);
    vm.runInContext('isSafeImageDataUrl = () => true;', h.context);
    h.groups = h.context.window.LocalItabGroups;
    h.writes = []; h.requests = []; h.reads = [];
    h.storageManager.set = async (...args) => { h.writes.push(clone(args)); return true; };
    h.component.requestSiteAccess = urls => { h.requests.push(clone(urls.filter(Boolean))); return Promise.resolve(h.granted !== false); };
    h.answer = () => null;
    h.component.readSiteIcon = async (pageUrl, onTitle, iconUrl) => { h.reads.push([pageUrl, iconUrl]); return h.answer(pageUrl, onTitle, iconUrl); };
    h.editor = () => h.document.getElementById('shortcut-group-editor');
    h.picker = () => h.document.getElementById('shortcut-group-picker');
    h.rows = () => h.editor().querySelectorAll('.shortcut-group-row');
    h.set = (row, field, value) => { const input = row.querySelector(`.shortcut-group-${field}`); input.value = value; input.dispatch('input'); return input; };
    h.press = selector => h.editor().querySelector(selector).dispatch('click');
    h.save = () => h.editor().querySelector('form').dispatch('submit');
    h.status = () => h.editor().querySelector('.shortcut-group-status').textContent;
    h.component.updateGrid();
    return h;
}

test('fetching one site fills its icon and an empty name, and Save stores both', async () => {
    const h = harness([]);
    h.answer = (_, onTitle) => { onTitle('Alpha Docs'); return png('a'); };
    h.groups.openEditor(h.component);
    h.editor().querySelector('#shortcut-group-title').value = 'Tools';
    h.set(h.rows()[0], 'row-url', 'alpha.example.test');
    h.rows()[0].querySelector('.shortcut-group-row-fetch').dispatch('click');
    await tick();
    assert.deepEqual(h.requests, [[url('Alpha')]]);
    assert.equal(h.rows()[0].querySelector('.shortcut-group-row-title').value, 'Alpha Docs');
    assert.ok(h.rows()[0].querySelector('.shortcut-group-row-icon').querySelector('img'), 'the row shows the fetched icon');
    h.save(); await tick();
    assert.deepEqual(h.writes[0][1][0].group, [{ title: 'Alpha Docs', url: url('Alpha'), icon: png('a') }]);
});

test('fetch all asks once, keeps typed names and hand-picked icons, and names sites without an icon', async () => {
    const h = harness([group('G', [member('Alpha', '🌐'), member('Beta', '🚀'), member('Gamma', '🌐')])]);
    h.answer = (page, onTitle) => { onTitle('From page'); return page === url('Alpha') ? png('a') : null; };
    h.groups.openEditor(h.component, 0);
    h.press('.shortcut-group-fetch-all'); await tick();
    assert.deepEqual(h.requests, [[url('Alpha'), url('Gamma')]], 'one prompt, without the site that has an icon');
    assert.match(h.status(), /fetched: 1\..*gamma\.example\.test/);
    h.save(); await tick();
    assert.deepEqual(h.writes[0][1][0].group, [member('Alpha', png('a')), member('Beta', '🚀'), member('Gamma', '🌐')]);
});

test('a refused permission reads nothing and says so', async () => {
    const h = harness([group('G', [member('Alpha', '🌐')])]);
    h.granted = false;
    h.groups.openEditor(h.component, 0);
    h.press('.shortcut-group-fetch-all'); await tick();
    assert.deepEqual(h.reads, []);
    assert.match(h.editor().querySelector('#shortcut-group-error').textContent, /not granted/);
    assert.equal(h.editor().querySelector('.shortcut-group-fetch-all').disabled, false);
});

test('a late icon never lands on a row whose address or icon changed, or on a reopened editor', async () => {
    for (const change of ['address', 'icon', 'remove', 'reopen']) {
        const h = harness([group('G', [member('Alpha', '🌐'), member('Beta', '🌐')])]);
        const wait = deferred();
        h.answer = async () => { await wait.promise; return png('late'); };
        h.groups.openEditor(h.component, 0);
        const row = h.rows()[0];
        row.querySelector('.shortcut-group-row-fetch').dispatch('click'); await tick();
        assert.equal(row.querySelector('.shortcut-group-row-fetch').disabled, true);
        if (change === 'address') h.set(row, 'row-url', url('Other'));
        if (change === 'icon') h.set(row, 'icon-input', '⭐');
        if (change === 'remove') row.querySelector('.shortcut-group-row-remove').dispatch('click');
        if (change === 'reopen') h.groups.openEditor(h.component, 0);
        wait.resolve(); await tick();
        h.set(h.rows()[0], 'row-title', 'Edited');
        h.save(); await tick();
        const icons = h.writes[0][1][0].group.map(item => item.icon);
        assert.deepEqual(icons, { address: ['🌐', '🌐'], icon: ['⭐', '🌐'], remove: ['🌐'], reopen: ['🌐', '🌐'] }[change], change);
    }
});

test('an icon follows its site: kept on the same origin, dropped for another; a typed one always stays', async () => {
    const h = harness([group('G', [member('Alpha', png('a')), member('Beta', png('b')), member('Gamma', png('c'))])]);
    h.groups.openEditor(h.component, 0);
    const rows = h.rows();
    h.set(rows[0], 'row-url', `${url('Alpha')}deep/page`);
    h.set(rows[1], 'row-url', url('Elsewhere'));
    h.set(rows[2], 'icon-input', 'γ'); h.set(rows[2], 'row-url', url('Elsewhere2'));
    h.save(); await tick();
    assert.deepEqual(h.writes[0][1][0].group.map(item => item.icon), [png('a'), '🌐', 'γ']);
});

test('Save waits for icons on their way, and a second press saves at once', async () => {
    for (const twice of [false, true]) {
        const h = harness([group('G', [member('Alpha', '🌐')])]);
        const wait = deferred();
        h.answer = async () => { await wait.promise; return png('a'); };
        h.groups.openEditor(h.component, 0);
        h.press('.shortcut-group-fetch-all'); await tick();
        h.save(); await tick();
        assert.equal(h.writes.length, 0);
        if (twice) { h.save(); await tick(); assert.equal(h.writes.length, 1); }
        wait.resolve(); await tick();
        assert.equal(h.writes.length, 1);
        assert.equal(h.writes[0][1][0].group[0].icon, twice ? '🌐' : png('a'));
        assert.equal(h.editor(), null);
    }
});

test('arrow keys on the handle reorder sites; the order is a draft until saved', async () => {
    const h = harness([group('G', [member('Alpha'), member('Beta'), member('Gamma')])]);
    h.groups.openEditor(h.component, 0);
    assert.equal(h.groups.hasUncommittedWork(), false);
    const key = (slot, name) => h.rows()[slot].querySelector('.shortcut-group-row-handle').dispatch('keydown', { key: name });
    key(2, 'ArrowUp'); key(0, 'ArrowUp');
    assert.equal(h.groups.hasUncommittedWork(), true);
    // A stray click outside keeps an edited draft open.
    h.editor().dispatch('click');
    assert.ok(h.editor());
    h.save(); await tick();
    assert.deepEqual(h.writes[0][1][0].group.map(item => item.title), ['Alpha', 'Gamma', 'Beta']);
});

test('an opened group paints saved image icons', () => {
    const h = harness([group('G', [member('Alpha', png('a')), member('Beta')])]);
    h.component.openShortcut(0);
    const icons = h.picker().querySelectorAll('.shortcut-group-member').map(item => item.querySelector('.shortcut-icon'));
    assert.equal(icons[0].querySelector('img')?.src, png('a'));
    assert.equal(icons[1].textContent, 'B');
});

test('large groups get a filter that searches names and addresses', () => {
    const names = Array.from({ length: 13 }, (_, i) => `Site${String.fromCharCode(65 + i)}`);
    const h = harness([group('Big', names.map(name => member(name))), group('Small', names.slice(1).map(name => member(name)))]);
    h.component.openShortcut(1);
    assert.equal(h.picker().querySelector('.shortcut-group-filter'), null);
    h.component.openShortcut(0);
    const filter = h.picker().querySelector('.shortcut-group-filter');
    const shown = () => h.picker().querySelectorAll('.shortcut-group-cell').filter(cell => !cell.hidden).length;
    filter.value = 'sitec.example'; filter.dispatch('input');
    assert.equal(shown(), 1);
    filter.dispatch('keydown', { key: 'Enter' });
    assert.deepEqual(h.opened, [url('SiteC')]);
    h.component.openShortcut(0);
    const again = h.picker().querySelector('.shortcut-group-filter');
    again.value = 'nothing'; again.dispatch('input');
    assert.equal(shown(), 0);
    assert.match(h.picker().querySelector('.shortcut-group-status').textContent, /No matching/);
});

function chooseMember(h, slot, action) {
    mountContextMenu(h);
    h.component.openShortcut(0);
    h.picker().querySelectorAll('.shortcut-group-member-more')[slot].dispatch('click', { detail: 1 });
    const menu = h.picker().querySelector('.context-menu');
    assert.ok(menu, 'the menu lives inside the dialog, which makes the rest of the page inert');
    menu.querySelectorAll('.ctx-item')[['open', 'copy', 'edit', 'out', 'remove'].indexOf(action)].dispatch('click', { detail: 1 });
}

test('a site can be moved to the home page beside its group', async () => {
    const h = harness([group('G', [member('Alpha'), member('Beta')]), site('Gamma')]);
    chooseMember(h, 0, 'out'); await tick();
    assert.deepEqual(h.writes[0][2].operation, { type: 'extract', index: 0, to: 1 });
    assert.deepEqual(h.component.links.map(link => link.title), ['G', 'Alpha', 'Gamma']);
    assert.equal(h.picker().querySelectorAll('.shortcut-group-member').length, 1, 'the group is shown again');
});

test('deleting a site asks first and changes only its group', async () => {
    const h = harness([group('G', [member('Alpha'), member('Beta')]), site('Gamma')]);
    chooseMember(h, 0, 'remove'); await tick();
    let question = h.document.getElementById('shortcut-group-question');
    question.querySelector('[data-choice="cancel"]').dispatch('click'); await tick();
    assert.equal(h.writes.length, 0);
    h.groups.closePicker();
    chooseMember(h, 0, 'remove'); await tick();
    question = h.document.getElementById('shortcut-group-question');
    question.querySelector('[data-choice="remove"]').dispatch('click'); await tick();
    const [, written, options] = h.writes[0];
    assert.deepEqual(options.operation, { type: 'edit', index: 0 });
    assert.deepEqual(written, [group('G', [member('Beta')]), site('Gamma')]);
    new StorageManager().validateShortcutOperation(options.expectedLinks, written, options.operation);
});

test('ungrouping puts every site back in the group\'s slot in one write', async () => {
    const h = harness([site('Gamma'), group('G', [member('Alpha', png('a')), member('Beta')], { category: 'social' }), site('Delta')]);
    const asked = h.component.ungroupShortcut(1); await tick();
    assert.equal(h.writes.length, 0);
    h.document.getElementById('shortcut-group-question').querySelector('[data-choice="ungroup"]').dispatch('click');
    assert.equal(await asked, true);
    const [, written, options] = h.writes[0];
    assert.deepEqual(options.operation, { type: 'ungroup', index: 1 });
    assert.deepEqual(written, [site('Gamma'), { ...member('Alpha', png('a')), category: 'social' }, { ...member('Beta'), category: 'social' }, site('Delta')]);
});

test('storage accepts only a complete ungroup and gives colliding addresses identities', () => {
    const m = new StorageManager();
    const previous = [site('Alpha'), group('G', [member('Alpha'), member('Beta')], { layoutId: `l_${'c'.repeat(32)}` })];
    const next = [site('Alpha'), site('Alpha'), site('Beta')];
    const operation = { type: 'ungroup', index: 1 };
    m.validateShortcutOperation(previous, next, operation);
    assert.throws(() => m.validateShortcutOperation(previous, next.slice(0, 2), operation), undefined, 'a site is missing');
    assert.throws(() => m.validateShortcutOperation(previous, [next[0], next[1], site('Other')], operation), undefined, 'a site was replaced');
    assert.throws(() => m.validateShortcutOperation(previous, [site('Other'), next[1], next[2]], operation), undefined, 'an unrelated site changed');
    assert.throws(() => m.validateShortcutOperation([site('Alpha')], [site('Alpha')], { type: 'ungroup', index: 0 }), undefined, 'not a group');
    let id = 0;
    const result = Identity.allocate(next, { autoArrange: true, positions: {} }, previous, operation, () => `l_${(++id).toString(16).padStart(32, '0')}`);
    assert.deepEqual(result.links.map(link => Boolean(link.layoutId)), [true, true, false]);
});

test('the group tile menu offers group actions; plain sites keep theirs', () => {
    const h = harness([group('G', [member('Alpha')]), site('Beta'), group('Empty', [])]);
    mountContextMenu(h);
    const items = slot => {
        h.control(slot, 'more').dispatch('click');
        return h.document.querySelector('.context-menu').querySelectorAll('.ctx-item').map(item => [item.children[0].textContent, item.disabled]);
    };
    assert.deepEqual(items(0).slice(0, 5), [['Open group', false], ['Open all sites', false], ['Edit group', false], ['Ungroup', false], ['Delete', false]]);
    assert.deepEqual(items(1).slice(0, 3).map(item => item[0]), ['Open in new tab', 'Edit', 'Delete']);
    assert.deepEqual(items(2).slice(0, 4).map(item => item[1]), [false, true, false, true]);
});

test('both languages carry every group message the code uses', () => {
    const source = fs.readFileSync('shared/shortcut-groups.js', 'utf8') + fs.readFileSync('context-menu.js', 'utf8');
    const keys = [...new Set(source.match(/shortcutGroup[A-Z]\w+/g))];
    for (const locale of ['en', 'zh_CN']) {
        const messages = JSON.parse(fs.readFileSync(`_locales/${locale}/messages.json`, 'utf8'));
        for (const key of keys) assert.ok(messages[key]?.message, `${locale}: ${key}`);
    }
});
