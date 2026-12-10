'use strict';

// Shortcut groups add one optional field to saved shortcut records. These
// checks pin the compatibility promise: data saved before groups existed is
// read back byte-for-byte, and group records survive every strict validator.

const test = require('node:test');
const assert = require('node:assert/strict');
const Codec = require('../shared/configuration-codec.js');

const codec = Codec.create({ now: () => '2026-12-01T00:00:00.000Z', workspace: true });
const clone = value => JSON.parse(JSON.stringify(value));
const legacy = () => [
    { title: 'GitHub', url: 'https://github.com/', icon: '🌐', category: 'work' },
    { layoutId: `l_${'a'.repeat(32)}`, title: 'Docs', url: 'https://example.com/docs', icon: 'D', category: 'learning' }
];
const group = () => ({ title: 'AI', url: 'https://chatgpt.com/', icon: '🌐', category: 'work', group: [
    { title: 'ChatGPT', url: 'https://chatgpt.com/', icon: '🌐' },
    { title: 'Claude', url: 'https://claude.ai/', icon: 'data:image/png;base64,QUJD' }
] });

test('records saved before groups existed are returned unchanged and gain no field', () => {
    const saved = legacy();
    const read = codec.validateStoredLinksConfig(clone(saved));
    assert.deepEqual(read, saved);
    assert.ok(read.every(link => !Object.hasOwn(link, 'group')));
});

test('a group record round-trips exactly beside legacy records', () => {
    const saved = [...legacy(), group()];
    assert.deepEqual(codec.validateStoredLinksConfig(clone(saved)), saved);
    assert.deepEqual(codec.validateLinksConfig(clone(saved)), saved);
});

test('a complete stored configuration containing a group validates without rewriting', () => {
    const config = clone(codec.defaultConfig);
    config.links = [...legacy().slice(0, 1), group()];
    const validated = codec.validateStoredConfigObject(clone(config));
    assert.deepEqual(validated.links, config.links);
});

test('malformed groups are rejected instead of silently losing sites', () => {
    const broken = [
        'x', [null], [{ title: 'A', url: 'javascript:alert(1)', icon: '🌐' }],
        [{ title: '', url: 'https://example.com/', icon: '🌐' }],
        [{ title: 'A', url: 'https://example.com/', icon: '🌐', extra: 1 }],
        [{ title: 'A', url: 'https://example.com/' }]
    ];
    for (const value of broken) {
        assert.throws(() => codec.validateStoredLinksConfig([{ ...group(), group: value }]), undefined, JSON.stringify(value));
    }
    // Saved members are never re-spelled on read.
    assert.throws(() => codec.validateStoredLinksConfig([{ ...group(), group: [{ title: 'A', url: 'example.com', icon: '🌐' }] }]));
});

test('an empty group is valid: dragging out its last site keeps the group', () => {
    const empty = { ...group(), group: [] };
    assert.deepEqual(codec.validateStoredLinksConfig(clone([empty])), [empty]);
    const Export = require('../shared/bookmark-export.js');
    const categories = [{ id: 'work', name: 'Work' }];
    // Its leftover tile address is not exported as a site.
    assert.equal(Export.prepare({ links: [empty], categories }).siteCount, 0);
});

test('bookmark export writes every site inside a group and leaves plain shortcuts unchanged', () => {
    const Export = require('../shared/bookmark-export.js');
    const categories = [{ id: 'work', name: 'Work' }, { id: 'learning', name: 'Learning' }];
    const plain = Export.prepare({ links: legacy(), categories });
    assert.equal(plain.siteCount, 2);
    const withGroup = Export.prepare({ links: [...legacy(), group()], categories });
    assert.equal(withGroup.siteCount, 4);
    assert.match(withGroup.html, /HREF="https:\/\/chatgpt\.com\/">ChatGPT</);
    assert.match(withGroup.html, /HREF="https:\/\/claude\.ai\/">Claude</);
    assert.ok(withGroup.html.startsWith(plain.html.slice(0, plain.html.indexOf('GitHub'))));
});
