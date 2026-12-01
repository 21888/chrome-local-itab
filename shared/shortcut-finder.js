(function (root, factory) {
    const api = factory(typeof module === 'object' && module.exports
        ? require('./stored-shortcut-url.js') : root.LocalItabStoredURL);
    if (typeof module !== 'undefined' && module.exports) module.exports = api;
    else root.LocalItabFinder = api;
})(typeof window === 'undefined' ? globalThis : window, function (storedURL) {
    'use strict';
    const PAGE_SIZE = 50;
    // Keep variation selectors/Chinese marks intact; fold canonical Latin accents.
    const fold = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    const fingerprint = link => JSON.stringify([link?.title || '', link?.url || '', link?.category || 'work']);
    function safeUrl(value) {
        try {
            const raw = String(value || '').trim();
            if (!raw) return null;
            const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`);
            return ['http:', 'https:'].includes(url.protocol) ? url : null;
        } catch (_) { return null; }
    }
    // An optional read-only overlay. Saved rows and their identity tokens stay raw.
    function catalogLookup(catalog, entries, label = tag => tag.replace(/[-_]/g, ' ')) {
        const index = new Map();
        try {
            catalog.validate(entries);
            for (const site of entries) {
                const fields = [...new Set([...site.tags, ...site.tags.map(label), ...(site.searchAliases || [])])];
                index.set(catalog.canonicalURL(site.url), fields);
            }
        } catch (_) { return () => []; } // A missing/invalid catalog cannot break saved-site search.
        return raw => index.get(catalog.canonicalURL(raw) || storedURL.destinationForSavedURL(raw)) || [];
    }
    class Controller {
        constructor({ getSnapshot, readSnapshot = getSnapshot, activate, reserve, activateAll, getCatalogFields = () => [] }) {
            this.getSnapshot = getSnapshot;
            this.activateAll = activateAll;
            this.searchEpoch = 0;
            this.getCatalogFields = getCatalogFields;
            this.readSnapshot = readSnapshot;
            this.reserve = reserve || (() => ({ open: activate, close() {} }));
            this.pending = null;
            this.query = '';
            this.category = '';
            this.matchMode = 'phrase';
            this.page = 0;
        }
        search(query = this.query, page = 0, category = this.category, matchMode = this.matchMode) {
            this.cancelPending();
            const searchEpoch = ++this.searchEpoch;
            this.query = String(query);
            this.category = String(category || '');
            this.matchMode = matchMode === 'all-words' ? 'all-words' : 'phrase';
            const snapshot = this.getSnapshot() || {};
            const links = Array.isArray(snapshot.links) ? snapshot.links : [];
            const categories = new Map((snapshot.categories || []).map(item => [item.id, item.name]));
            const counts = new Map();
            for (const link of links) {
                const id = link.category || 'work';
                counts.set(id, (counts.get(id) || 0) + 1);
            }
            const choices = new Map((snapshot.categories || []).map(item => [item.id, snapshot.scope === 'all' ? item.label || item.name : item.name]));
            for (const id of counts.keys()) if (!choices.has(id)) choices.set(id, id);
            // A deleted filter stays explicit and empty, never silently widens the search.
            if (this.category && !choices.has(this.category)) choices.set(this.category, this.category);
            const categoryOptions = Array.from(choices, ([id, name]) => ({ id, name, count: counts.get(id) || 0 }));
            const needle = fold(this.query.trim());
            // Whitespace separates literal terms only in the explicitly chosen mode.
            // Each term can match a different field; punctuation is never query syntax.
            const terms = this.matchMode === 'all-words' ? [...new Set(needle.split(/\s+/u).filter(Boolean))] : [needle];
            const matches = [];
            links.forEach((link, index) => {
                const category = categories.get(link.category || 'work') || link.category || 'work';
                if (this.category && (link.category || 'work') !== this.category) return;
                if (!needle && !this.category) return;
                let catalogMatches = [];
                if (needle) {
                    const fields = [link.title, link.url, category,
                        // Sites inside a group are searchable through their group's tile.
                        ...(Array.isArray(link.group) ? link.group.flatMap(member => [member?.title, member?.url]).filter(value => typeof value === 'string') : [])].map(fold);
                    const missing = terms.filter(term => !fields.some(value => value.includes(term)));
                    if (missing.length) {
                        const extra = this.getCatalogFields(link.url);
                        if (!missing.every(term => extra.some(value => fold(value).includes(term)))) return;
                        catalogMatches = extra.filter(value => missing.some(term => fold(value).includes(term)));
                    }
                }
                matches.push({ link, category, index, catalogMatches });
            });
            this.page = Math.min(Math.max(0, Math.floor(page) || 0), Math.max(0, Math.ceil(matches.length / PAGE_SIZE) - 1));
            const visible = matches.slice(this.page * PAGE_SIZE, (this.page + 1) * PAGE_SIZE);
            // Only legacy rows need a complete snapshot for fresh-read identity checks.
            // Keep icons and other unrelated data out of ordinary saved-ID searches.
            const all = snapshot.scope === 'all';
            const baseline = !all && visible.some(({ link }) => !link.layoutId) ? JSON.stringify(links) : null;
            const rows = visible.map(({ link, category, index, catalogMatches }) => {
                const url = safeUrl(link.url);
                return { title: link.title || link.url || '', url: link.url || '', domain: url?.hostname || '', category,
                    safe: all ? Boolean(storedURL.destinationForSavedURL(link.url)) : Boolean(url), catalogMatches, workspace: all ? link.workspaceName : null,
                    token: all ? { crossWorkspace: link.finderToken, reference: link, searchEpoch } : { id: link.layoutId || null, reference: link, fingerprint: fingerprint(link), baseline, index } };
            });
            return { query: this.query, category: this.category, matchMode: this.matchMode, categoryOptions, total: matches.length, saved: links.length, page: this.page,
                start: this.page * PAGE_SIZE, rows,
                hasPrevious: this.page > 0, hasNext: (this.page + 1) * PAGE_SIZE < matches.length };
        }
        resolve(token, links, fresh = false) {
            if (token?.crossWorkspace) return token.searchEpoch === this.searchEpoch && links.includes(token.reference) && storedURL.destinationForSavedURL(token.reference.url) ? token.reference : null;
            let candidates;
            if (token?.id) candidates = links.filter(link => link.layoutId === token.id);
            else if (fresh) {
                // No persistent identity exists for legacy unique records. Fresh reads clone
                // objects, so require the complete displayed sequence to remain unchanged.
                if (!token || JSON.stringify(links) !== token.baseline) return null;
                candidates = [links[token.index]].filter(Boolean);
                // Legacy duplicate URLs need PM-07 identities; identical replacements cannot
                // be distinguished safely by a fresh cloned snapshot alone.
                if (candidates.length && links.filter(link => link.url === candidates[0].url).length !== 1) return null;
            } else candidates = links.filter(link => link === token?.reference);
            return candidates.length === 1 && fingerprint(candidates[0]) === token.fingerprint && safeUrl(candidates[0].url) ? candidates[0] : null;
        }
        async activate(token) {
            if (this.pending) return 'busy';
            if (!this.resolve(token, this.getSnapshot()?.links || [])) return 'stale';
            // Reserve under the original trusted click, before awaiting the local read.
            let lease;
            try { lease = this.reserve(); } catch (_) { return 'blocked'; }
            if (!lease) return 'blocked';
            const request = { lease };
            this.pending = request;
            try {
                if (token.crossWorkspace) {
                    if (!this.activateAll) { lease.close(); return 'error'; }
                    const outcome = await this.activateAll(token.crossWorkspace, record => lease.open(record) === true, () => this.pending === request);
                    if (outcome !== 'opened') lease.close();
                    return this.pending === request ? outcome : 'cancelled';
                }
                const snapshot = await this.readSnapshot();
                if (this.pending !== request) return 'cancelled';
                const record = this.resolve(token, snapshot?.links || [], true);
                if (!record) { lease.close(); return 'stale'; }
                if (lease.open(record) === false) { lease.close(); return 'blocked'; }
                return 'opened';
            } catch (_) {
                lease.close();
                return this.pending === request ? 'error' : 'cancelled';
            } finally {
                if (this.pending === request) this.pending = null;
            }
        }
        cancelPending() {
            if (!this.pending) return;
            const request = this.pending; this.pending = null; request.lease.close();
        }
        invalidate() { this.searchEpoch++; this.cancelPending(); }
        clear() { this.searchEpoch++; this.cancelPending(); this.query = ''; this.category = ''; this.matchMode = 'phrase'; this.page = 0; }

    }
    return { Controller, fold, safeUrl, PAGE_SIZE, catalogLookup };
});
