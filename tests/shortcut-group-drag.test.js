'use strict';

// Drag to merge shortcuts into groups, drag sites out of a group, empty
// groups, and group-onto-group merges. Real dashboard handlers on the
// synthetic DOM; native Chrome drag painting is checked in the browser.

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const StorageManager = require('../storage');
const Identity = require('../shared/layout-identity');
const { createHarness, deferred } = require('./helpers/dashboard-harness');
const clone = value => JSON.parse(JSON.stringify(value));
const tick = () => new Promise(setImmediate);

const site = (title, extra = {}) => ({ title, url: `https://${title.toLowerCase()}.example.test/`, icon: title[0], category: 'work', ...extra });
const member = title => ({ title, url: `https://${title.toLowerCase()}.example.test/`, icon: title[0] });
const groupRecord = (title, members, extra = {}) => ({ title, url: members[0]?.url || 'https://leftover.example.test/', icon: '🌐',
    category: 'work', group: members, ...extra });

function harness(links) {
    const h = createHarness(links);
    vm.runInContext(fs.readFileSync('shared/shortcut-groups.js', 'utf8'), h.context);
    h.groups = h.context.window.LocalItabGroups;
    h.writes = [];
    h.storageManager.set = async (...args) => { h.writes.push(clone(args)); return true; };
    h.errors = [];
    vm.runInContext('showErrorMessage = message => errors.push(message);', Object.assign(h.context, { errors: h.errors }));
    h.component.updateGrid();
    return h;
}
function dragTile(h, from, to) {
    h.control(from).dispatch('dragstart', { dataTransfer: { setData() {} } });
    return h.component.handleDrop({ target: to === 'grid' ? h.grid : h.tile(to), preventDefault() {} });
}
const mergeDialog = h => h.document.getElementById('shortcut-group-merge');
const choose = (h, choice) => {
    const dialog = mergeDialog(h);
    assert.ok(dialog, 'the merge question must be shown');
    const button = choice === 'close' ? dialog.querySelector('.modal-close') : dialog.querySelector(`[data-choice="${choice}"]`);
    button.dispatch('click');
};
function dragMemberOut(h, groupIndex, memberIndex, to) {
    h.component.openShortcut(groupIndex);
    const picker = h.document.getElementById('shortcut-group-picker');
    assert.ok(picker, 'the group picker opens');
    const button = picker.querySelectorAll('.shortcut-group-member')[memberIndex];
    const start = button.dispatch('dragstart', { dataTransfer: { setData() {} } });
    assert.equal(start.prevented, false);
    const dropped = h.component.handleDrop({ target: to === 'grid' ? h.grid : h.tile(to), preventDefault() {} });
    button.dispatch('dragend');
    return dropped;
}

// ---- Pure record transforms ------------------------------------------------

test('merging two sites makes a new group in the target slot with both sites', () => {
    const h = harness([]);
    const target = site('Alpha', { layoutId: `l_${'a'.repeat(32)}` });
    const merged = h.groups.mergeRecords(target, site('Beta'));
    assert.deepEqual(clone(merged), { layoutId: target.layoutId, title: 'New group', url: target.url, icon: '🌐', category: 'work',
        group: [member('Alpha'), member('Beta')] });
    assert.equal(h.groups.isGroup(merged), true);
});

test('a site dropped on a group joins it; a group dropped on a group brings every member', () => {
    const h = harness([]);
    const target = groupRecord('Tools', [member('Alpha')], { icon: 'T' });
    const withSite = h.groups.mergeRecords(target, site('Beta'));
    assert.deepEqual(clone(withSite.group), [member('Alpha'), member('Beta')]);
    assert.equal(withSite.title, 'Tools'); assert.equal(withSite.icon, 'T');
    const both = h.groups.mergeRecords(target, groupRecord('More', [member('Gamma'), member('Delta')]));
    assert.deepEqual(clone(both.group), [member('Alpha'), member('Gamma'), member('Delta')]);
    // Inputs are never mutated.
    assert.deepEqual(clone(target.group), [member('Alpha')]);
});

test('an empty group takes its first arrival as the tile address', () => {
    const h = harness([]);
    const empty = groupRecord('Empty', []);
    assert.equal(h.groups.isGroup(empty), true);
    const filled = h.groups.mergeRecords(empty, site('Beta'));
    assert.equal(filled.url, site('Beta').url);
    assert.deepEqual(clone(filled.group), [member('Beta')]);
});

test('taking the last site out of a group keeps an empty group', () => {
    const h = harness([]);
    const one = groupRecord('Solo', [member('Alpha')], { layoutId: `l_${'b'.repeat(32)}`, category: 'social' });
    const { group, record } = h.groups.extractMember(one, 0);
    assert.deepEqual(clone(group.group), []);
    assert.equal(group.url, one.url, 'an emptied group keeps its last address');
    assert.equal(group.layoutId, one.layoutId);
    assert.deepEqual(clone(record), { title: 'Alpha', url: member('Alpha').url, icon: 'A', category: 'social' });
});

test('sites that cannot be group members and full groups are refused', () => {
    const h = harness([]);
    assert.throws(() => h.groups.mergeRecords(site('Alpha'), { title: 'Ext', url: 'chrome://extensions', icon: 'E', category: 'work' }),
        error => error.code === 'GROUP_MEMBER_UNSUPPORTED');
    const full = groupRecord('Full', Array.from({ length: 200 }, (_, i) => member(`S${i}`)));
    assert.throws(() => h.groups.mergeRecords(full, site('Beta')), error => error.code === 'GROUP_FULL');
});

// ---- Storage operations ------------------------------------------------------

test('storage accepts merge and extract operations and still rejects unrelated changes', () => {
    const m = new StorageManager();
    const previous = [site('Alpha'), site('Beta'), site('Gamma')];
    const merged = [groupRecord('New group', [member('Alpha'), member('Beta')]), site('Gamma')];
    m.validateShortcutOperation(previous, merged, { type: 'merge', from: 1, into: 0 });
    assert.throws(() => m.validateShortcutOperation(previous, [merged[0], { ...site('Gamma'), title: 'Changed' }], { type: 'merge', from: 1, into: 0 }));
    assert.throws(() => m.validateShortcutOperation(previous, merged, { type: 'merge', from: 0, into: 0 }));

    const groups = [site('Alpha'), groupRecord('G', [member('Beta'), member('Gamma')])];
    const extracted = [site('Beta'), site('Alpha'), groupRecord('G', [member('Gamma')])];
    m.validateShortcutOperation(groups, extracted, { type: 'extract', index: 1, to: 0 });
    assert.throws(() => m.validateShortcutOperation(groups, [site('Beta'), { ...site('Alpha'), icon: 'X' }, extracted[2]], { type: 'extract', index: 1, to: 0 }));
    assert.throws(() => m.validateShortcutOperation(groups, extracted, { type: 'extract', index: 1, to: 9 }));
});

test('a site dragged out next to its group\'s mirrored address gets layout identities', () => {
    const previous = [groupRecord('G', [member('Beta')])];
    const next = [site('Beta'), groupRecord('G', [], { url: member('Beta').url })];
    let id = 0;
    const result = Identity.allocate(next, { autoArrange: true, positions: {} }, previous, { type: 'extract', index: 0, to: 0 },
        () => `l_${(++id).toString(16).padStart(32, '0')}`);
    assert.equal(result.changed, true);
    assert.ok(result.links.every(link => Identity.idPattern.test(link.layoutId)));
});

// ---- Grid interactions ---------------------------------------------------------

test('site on site asks first; Yes merges them into a new group in one write', async () => {
    const h = harness([site('Alpha'), site('Beta'), site('Gamma')]);
    const dropped = dragTile(h, 0, 1);
    await tick();
    assert.equal(h.writes.length, 0, 'nothing is written before the answer');
    choose(h, 'merge');
    assert.equal(await dropped, true);
    assert.equal(mergeDialog(h), null);
    assert.equal(h.writes.length, 1);
    const [key, written, options] = h.writes[0];
    assert.equal(key, 'links');
    assert.deepEqual(options.operation, { type: 'merge', from: 0, into: 1 });
    assert.deepEqual(options.expectedLinks, [site('Alpha'), site('Beta'), site('Gamma')]);
    assert.equal(written.length, 2);
    assert.deepEqual(written[0].group, [member('Beta'), member('Alpha')]);
    assert.deepEqual(written[1], site('Gamma'));
    assert.ok(h.tile(0).classList.contains('shortcut-group'));
    assert.equal(h.component._shortcutOrderPending, false);
});

test('site on site: No keeps the existing reorder, closing the question does nothing', async () => {
    const h = harness([site('Alpha'), site('Beta'), site('Gamma')]);
    let dropped = dragTile(h, 0, 2);
    await tick(); choose(h, 'move');
    assert.equal(await dropped, true);
    assert.deepEqual(h.writes[0][2].operation, { type: 'reorder', from: 0, to: 2 });
    assert.deepEqual(h.component.links.map(link => link.title), ['Beta', 'Gamma', 'Alpha']);

    dropped = dragTile(h, 0, 1);
    await tick(); choose(h, 'close');
    assert.equal(await dropped, false);
    assert.equal(h.writes.length, 1);
});

test('a site dropped on a group goes straight in without a question', async () => {
    const h = harness([site('Alpha'), groupRecord('Tools', [member('Beta')]), site('Gamma')]);
    const dropped = dragTile(h, 2, 1);
    await tick();
    assert.equal(mergeDialog(h), null);
    assert.equal(await dropped, true);
    assert.deepEqual(h.writes[0][2].operation, { type: 'merge', from: 2, into: 1 });
    assert.deepEqual(clone(h.component.links[1].group), [member('Beta'), member('Gamma')]);
    assert.equal(h.component.links.length, 2);
});

test('group on group asks first; Yes moves every member into the target group', async () => {
    const h = harness([groupRecord('One', [member('Alpha'), member('Beta')]), site('Gamma'), groupRecord('Two', [member('Delta')])]);
    const dropped = dragTile(h, 0, 2);
    await tick();
    assert.match(mergeDialog(h).querySelector('.modal-title').textContent, /groups/);
    choose(h, 'merge');
    assert.equal(await dropped, true);
    assert.deepEqual(h.component.links.map(link => link.title), ['Gamma', 'Two']);
    assert.deepEqual(clone(h.component.links[1].group), [member('Delta'), member('Alpha'), member('Beta')]);
});

test('a group dropped on a site only moves (groups never nest)', async () => {
    const h = harness([groupRecord('One', [member('Alpha')]), site('Beta')]);
    assert.equal(await dragTile(h, 0, 1), true);
    assert.equal(mergeDialog(h), null);
    assert.deepEqual(h.writes[0][2].operation, { type: 'reorder', from: 0, to: 1 });
});

test('a site dragged out of a group lands before the tile it is dropped on', async () => {
    const h = harness([site('Alpha'), groupRecord('Tools', [member('Beta'), member('Gamma')])]);
    assert.equal(await dragMemberOut(h, 1, 0, 0), true);
    assert.equal(h.document.getElementById('shortcut-group-picker'), null, 'the picker closes after the drop');
    assert.deepEqual(h.writes[0][2].operation, { type: 'extract', index: 1, to: 0 });
    assert.deepEqual(h.component.links.map(link => link.title), ['Beta', 'Alpha', 'Tools']);
    assert.deepEqual(clone(h.component.links[2].group), [member('Gamma')]);
    assert.equal(h.component.links[2].url, member('Gamma').url, 'the tile address follows the new first member');
});

test('dragging the last site out keeps an empty group that opens and accepts sites again', async () => {
    const h = harness([groupRecord('Solo', [member('Alpha')]), site('Beta')]);
    assert.equal(await dragMemberOut(h, 0, 0, 'grid'), true);
    assert.deepEqual(h.writes[0][2].operation, { type: 'extract', index: 0, to: 2 });
    assert.deepEqual(h.component.links.map(link => link.title), ['Solo', 'Beta', 'Alpha']);
    assert.deepEqual(clone(h.component.links[0].group), []);
    // Still a group tile, drawn empty.
    assert.ok(h.tile(0).classList.contains('shortcut-group'));
    assert.ok(h.tile(0).querySelector('.shortcut-icon').classList.contains('is-group-empty'));
    // It opens, with a hint instead of members.
    h.component.openShortcut(0);
    const picker = h.document.getElementById('shortcut-group-picker');
    assert.equal(picker.querySelectorAll('.shortcut-group-member').length, 0);
    assert.ok(picker.querySelector('.shortcut-group-empty-hint'));
    assert.deepEqual(h.opened, []);
    h.groups.closePicker();
    // A site dropped on it goes in and becomes the tile address.
    assert.equal(await dragTile(h, 1, 0), true);
    assert.deepEqual(clone(h.component.links[0].group), [member('Beta')]);
    assert.equal(h.component.links[0].url, member('Beta').url);
});

test('dropping a site back on its own group does nothing', async () => {
    const h = harness([groupRecord('Tools', [member('Alpha'), member('Beta')])]);
    assert.equal(await dragMemberOut(h, 0, 1, 0), false);
    assert.equal(h.writes.length, 0);
});

test('merges keep the save lock: a second drag is refused while the write is pending', async () => {
    const h = harness([site('Alpha'), groupRecord('Tools', [member('Beta')]), site('Gamma')]);
    const write = deferred();
    h.storageManager.set = (...args) => { h.writes.push(clone(args)); return write.promise; };
    const pending = dragTile(h, 0, 1);
    await tick();
    assert.equal(h.component._shortcutOrderPending, true);
    assert.equal(h.control(2).dispatch('dragstart', { dataTransfer: { setData() {} } }).prevented, true);
    assert.equal(await h.component.mergeShortcuts(2, 0), false);
    write.resolve(true);
    assert.equal(await pending, true);
    assert.equal(h.writes.length, 1);
    assert.equal(h.component._shortcutOrderPending, false);
});

test('a conflicting write restores the latest list and reports it', async () => {
    const h = harness([site('Alpha'), site('Beta')]);
    const latest = [site('Alpha'), site('Beta'), site('Other')];
    h.storageManager.set = async () => { throw Object.assign(new Error('conflict'), { code: 'LINKS_CONFLICT', latestLinks: latest }); };
    const dropped = dragTile(h, 0, 1);
    await tick(); choose(h, 'merge');
    assert.equal(await dropped, false);
    assert.deepEqual(clone(h.component.links), latest);
    assert.equal(h.errors.length, 1);
});

test('a site dragged out of one group onto another group moves into that group', async () => {
    const h = harness([groupRecord('One', [member('Alpha'), member('Beta')]), site('Gamma'), groupRecord('Two', [member('Delta')])]);
    assert.equal(await dragMemberOut(h, 0, 0, 2), true);
    assert.deepEqual(h.writes[0][2].operation, { type: 'transfer', from: 0, into: 2 });
    assert.deepEqual(h.component.links.map(link => link.title), ['One', 'Gamma', 'Two']);
    assert.deepEqual(clone(h.component.links[0].group), [member('Beta')]);
    assert.equal(h.component.links[0].url, member('Beta').url);
    assert.deepEqual(clone(h.component.links[2].group), [member('Delta'), member('Alpha')]);
    // Storage accepts exactly those two records changing.
    const m = new StorageManager();
    m.validateShortcutOperation(h.writes[0][2].expectedLinks, h.writes[0][1], { type: 'transfer', from: 0, into: 2 });
    assert.throws(() => m.validateShortcutOperation(h.writes[0][2].expectedLinks, h.writes[0][1], { type: 'transfer', from: 0, into: 1 }));
});
