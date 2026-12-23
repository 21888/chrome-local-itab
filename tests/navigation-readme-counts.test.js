const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Catalog = require('../shared/navigation-catalog');
const sites = require('../shared/navigation-sites');

const counts = {
    sites: new Set(sites.map(site => site.id)).size,
    categories: Catalog.categories.length,
    tags: new Set(sites.flatMap(site => site.tags)).size
};
const guides = [
    ['README.md', '发现网站', {
        sites: /(\d+)\s*个网站/,
        categories: /(\d+)\s*个分类/,
        tags: /(\d+)\s*个用途标签/
    }],
    ['README.en.md', 'Discover sites', {
        sites: /(\d+)\s+built-in sites/,
        categories: /(\d+)\s+categories/,
        tags: /(\d+)\s+use tags/
    }],
    ['README.es-ES.md', 'Discover sites', {
        sites: /(\d+)\s+sitios integrados/,
        categories: /(\d+)\s+categorías/,
        tags: /(\d+)\s+etiquetas de uso/
    }]
];

for (const [file, heading, patterns] of guides) {
    for (const [kind, pattern] of Object.entries(patterns)) {
        test(`${file}: current discovery ${kind} count matches the catalog`, () => {
            const content = fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
            // Only the feature list entry is current inventory; historical
            // screenshots elsewhere and per-category membership totals are unrelated.
            const entries = content.split('\n').filter(line => line.startsWith(`- **${heading}**`));
            assert.equal(entries.length, 1, `${file}: expected one current discovery entry`);
            const introduction = entries[0];
            const match = introduction.match(pattern);
            assert.ok(match, `${file}: missing current ${kind} count in discovery introduction`);
            assert.equal(Number(match[1]), counts[kind],
                `${file}: current ${kind} count must match the live catalog`);
        });
    }
}
