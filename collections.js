/* Collection bootstrap: fenced local content only; no auto-save or providers. */
(function (root) {
    'use strict';
    async function applyAppearance() {
        try {
            const workspaces = root.LocalItabWorkspaces;
            let appearance;
            const raw = await root.chrome.storage.local.get(['appearance', workspaces.REGISTRY_KEY]);
            if (raw[workspaces.REGISTRY_KEY]) {
                const registry = workspaces.validateRegistry(raw[workspaces.REGISTRY_KEY]);
                const entry = registry.workspaces.find(item => item.id === registry.lastUsedId);
                const values = await workspaces.manager.readBundle(entry); appearance = values.appearance;
            } else appearance = raw.appearance;
            // One look in two tones: saved template/colour mode are kept in
            // storage but the page always follows the system light/dark setting.
            const dark = root.matchMedia?.('(prefers-color-scheme: dark)');
            const paint = () => { root.document.documentElement.dataset.colorMode = dark?.matches ? 'dark' : 'light'; };
            root.document.documentElement.dataset.dashboardTemplate = 'clarity';
            paint();
            dark?.addEventListener?.('change', paint);
        } catch (_) { /* Appearance failure never changes or blocks personal content. */ }
    }
    async function boot() {
        root.i18n?.localizeDocument();
        const host = root.document.getElementById('collection-library');
        let store, promptStore;
        try {
            store = new root.LocalItabAICollections.Store(root.LocalItabWorkspaces.manager.createCollectionBackend(root.LocalItabAICollections));
        } catch (error) {
            // Still render a recoverable error state; never fall back to a writer
            // that bypasses a complete-backup restore fence.
            store = { subscribe: () => () => {}, read: async () => { throw error; } };
        }
        try {
            const prompts = new root.LocalItabPrompts.Store(root.LocalItabWorkspaces.manager.createPromptBackend(root.LocalItabPrompts));
            promptStore = { read: () => prompts.read(), subscribe: listener => prompts.subscribe(listener) };
        } catch (error) { promptStore = { subscribe: () => () => {}, read: async () => { throw error; } }; }
        const controller = new root.LocalItabCollectionsController.Controller({ store, promptStore });
        const resultRequest = root.LocalItabPromptDraft.target(root.location.search);
        if (!resultRequest) root.LocalItabAISearch.prepareTarget(controller, root.location.search);
        const view = new root.LocalItabCollectionsView.View({ host, controller });
        root.localCollectionsView = view; view.attachDepartureGuard(); view.render();
        root.addEventListener?.('pagehide', event => { if (!event.persisted) controller.dispose(); });
        const resultDraft = resultRequest ? new root.LocalItabPromptDraft.Handoff({
            controller, request: resultRequest,
            clearURL: () => root.history.replaceState(null, '', root.location.pathname),
            blocked: () => view.openDialog || view.revisionDraft !== null || view.proposals.size > 0
        }) : null;
        const capture = resultRequest ? null : new root.LocalItabCapturePage.Handoff({
            controller, search: root.location.search,
            send: message => root.chrome.runtime.sendMessage(message),
            clearURL: () => root.history.replaceState(null, '', root.location.pathname),
            blocked: () => view.openDialog || view.revisionDraft !== null || view.proposals.size > 0
        });
        void applyAppearance(); await controller.start(); if (controller.subscriptionError) return; if (resultDraft) await resultDraft.run(); else await capture.run();
        root.chrome?.storage?.onChanged?.addListener((changes, area) => {
            if (area === 'local' && Object.keys(changes).some(key => key === 'appearance' || key.startsWith('__localItabWorkspace'))) void applyAppearance();
        });
    }
    void boot();
})(window);
