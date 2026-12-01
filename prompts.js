/* Standalone library bootstrap: no providers, workspace writes or auto-save. */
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
        const host = root.document.getElementById('prompt-library');
        let store, collectionStore, modelCollectionStore;
        try {
            store = new root.LocalItabPrompts.Store(root.LocalItabWorkspaces.manager.createPromptBackend(root.LocalItabPrompts));
        } catch (error) {
            // Still render a recoverable error state; never fall back to a writer
            // that bypasses a complete-backup restore fence.
            store = { subscribe: () => () => {}, read: async () => { throw error; } };
        }
        try {
            const collections = new root.LocalItabAICollections.Store(root.LocalItabWorkspaces.manager.createCollectionBackend(root.LocalItabAICollections));
            modelCollectionStore = collections;
            collectionStore = { read: () => collections.read(), subscribe: listener => collections.subscribe(listener) };
        } catch (error) { collectionStore = { subscribe: () => () => {}, read: async () => { throw error; } }; }
        const controller = new root.LocalItabPromptsController.Controller({ store, collectionStore });
        root.LocalItabAISearch.prepareTarget(controller, root.location.search);
        const view = new root.LocalItabPromptsView.View({ host, controller });
        view.modelCollectionStore = modelCollectionStore;
        root.localPromptsView = view; view.attachDepartureGuard(); view.render();
        root.addEventListener?.('pagehide', event => { if (!event.persisted) controller.dispose(); });
        void applyAppearance(); await controller.start(); if (controller.subscriptionError) return;
        root.chrome?.storage?.onChanged?.addListener((changes, area) => {
            if (area === 'local' && Object.keys(changes).some(key => key === 'appearance' || key.startsWith('__localItabWorkspace'))) void applyAppearance();
        });
    }
    void boot();
})(window);
