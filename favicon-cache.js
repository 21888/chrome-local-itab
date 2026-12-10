// Favicon cache with IndexedDB primary and Cache API fallback
// Public API:
//   faviconCache.getIconDataUrl(origin) -> Promise<string|null>
//   faviconCache.invalidate(origin) -> Promise<void>
//   faviconCache.prefetch(origin) -> Promise<void>

(function() {
	const DB_NAME = 'local_itab_icons';
	const DB_STORE = 'icons';
	const DB_VERSION = 1;
	const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000; // 7 days
	let onlineEnabled = false;

	function setOnlineEnabled(enabled) {
		onlineEnabled = enabled === true;
	}

	function getOriginFromUrl(url) {
		try {
			const u = new URL(url.startsWith('http') ? url : 'https://' + url);
			return u.origin;
		} catch (_) {
			return null;
		}
	}

	function openDb() {
		return new Promise((resolve, reject) => {
			const req = indexedDB.open(DB_NAME, DB_VERSION);
			req.onupgradeneeded = () => {
				const db = req.result;
				if (!db.objectStoreNames.contains(DB_STORE)) {
					const store = db.createObjectStore(DB_STORE, { keyPath: 'origin' });
					store.createIndex('updatedAt', 'updatedAt', { unique: false });
				}
			};
			req.onsuccess = () => resolve(req.result);
			req.onerror = () => reject(req.error);
		});
	}

	async function idbGet(origin) {
		try {
			const db = await openDb();
			return await new Promise((resolve, reject) => {
				const tx = db.transaction(DB_STORE, 'readonly');
				const store = tx.objectStore(DB_STORE);
				const req = store.get(origin);
				req.onsuccess = () => resolve(req.result || null);
				req.onerror = () => reject(req.error);
			});
		} catch (_) {
			return null;
		}
	}

    // Read-only preview path: never create/upgrade a database, refresh expired
    // records, use Cache API (open creates caches), or reach the network.
    async function peekIconDataUrl(key) {
        let db;
        try {
            if (!key || typeof indexedDB.databases !== 'function') return null;
            const databases = await indexedDB.databases();
            if (!databases.some(entry => entry.name === DB_NAME)) return null;
            db = await new Promise((resolve, reject) => {
                const request = indexedDB.open(DB_NAME);
                request.onupgradeneeded = () => request.transaction.abort();
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
            const record = await new Promise((resolve, reject) => {
                const request = db.transaction(DB_STORE, 'readonly').objectStore(DB_STORE).get(key);
                request.onsuccess = () => resolve(request.result);
                request.onerror = () => reject(request.error);
            });
            return record?.dataUrl && Date.now() - (record.updatedAt || 0) < MAX_AGE_MS ? record.dataUrl : null;
        } catch (_) { return null; }
        finally { db?.close(); }
    }

	async function idbSet(record) {
		try {
			const db = await openDb();
			await new Promise((resolve, reject) => {
				const tx = db.transaction(DB_STORE, 'readwrite');
				const store = tx.objectStore(DB_STORE);
				store.put(record);
				tx.oncomplete = () => resolve(true);
				tx.onerror = () => reject(tx.error);
			});
			return true;
		} catch (_) {
			return false;
		}
	}

	async function idbDelete(origin) {
		try {
			const db = await openDb();
			await new Promise((resolve, reject) => {
				const tx = db.transaction(DB_STORE, 'readwrite');
				const store = tx.objectStore(DB_STORE);
				store.delete(origin);
				tx.oncomplete = () => resolve(true);
				tx.onerror = () => reject(tx.error);
			});
		} catch (_) {}
	}

	async function fetchAsDataUrl(url) {
		try {
			const resp = await fetch(url, { cache: 'no-cache', redirect: 'follow' });
			if (!resp.ok) return null;
			const blob = await resp.blob();
			return await new Promise((resolve, reject) => {
				const reader = new FileReader();
				reader.onload = () => resolve(reader.result);
				reader.onerror = reject;
				reader.readAsDataURL(blob);
			});
		} catch (_) {
			return null;
		}
	}

	// --- Direct site icon resolution ---
	// Fetch the page itself, read <link rel="icon"> / apple-touch-icon, then
	// fall back to /favicon.ico. Works for LAN hosts that Google cannot reach.
	// Requires host permission for the site (otherwise CORS blocks the fetch).
	const DIRECT_TIMEOUT_MS = 8000;
	const MAX_ICON_PX = 128;

	// One pattern per scheme: Chrome only grants a pattern that a single
	// optional_host_permissions entry covers, so "*://host/*" would be refused
	// against "http://*/*" + "https://*/*". Ports are matched by any pattern.
	function sitePermissionOrigins(pageUrl) {
		try {
			const u = new URL(pageUrl);
			if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
			return [`http://${u.hostname}/*`, `https://${u.hostname}/*`];
		} catch (_) {
			return null;
		}
	}

	function hasSitePermission(pageUrl) {
		let origins = sitePermissionOrigins(pageUrl);
		if (!origins || typeof chrome === 'undefined' || !chrome.permissions?.contains) return Promise.resolve(false);
		// The page's own scheme is enough for background refresh.
		origins = [`${new URL(pageUrl).protocol}//${new URL(pageUrl).hostname}/*`];
		return new Promise(resolve => {
			try {
				chrome.permissions.contains({ origins }, granted => {
					void chrome.runtime?.lastError;
					resolve(granted === true);
				});
			} catch (_) {
				resolve(false);
			}
		});
	}

	async function fetchWithTimeout(url, options = {}) {
		const controller = new AbortController();
		const timer = setTimeout(() => controller.abort(), DIRECT_TIMEOUT_MS);
		try {
			return await fetch(url, { redirect: 'follow', credentials: 'include', ...options, signal: controller.signal });
		} finally {
			clearTimeout(timer);
		}
	}

	function largestSize(sizes) {
		const value = String(sizes || '').toLowerCase();
		if (value.includes('any')) return 256;
		let best = 0;
		for (const match of value.matchAll(/(\d+)x(\d+)/g)) best = Math.max(best, Number(match[1]) || 0);
		return best;
	}

	function rankIconCandidate(link, href) {
		const rel = String(link.getAttribute('rel') || '').toLowerCase();
		let size = largestSize(link.getAttribute('sizes'));
		if (!size) {
			if (/\.svg(?:$|[?#])/i.test(href) || /svg/i.test(link.getAttribute('type') || '')) size = 256;
			else if (rel.includes('apple-touch-icon')) size = 180;
			else size = 32;
		}
		// Prefer the smallest icon that is at least 64px, then the largest below.
		return size >= 64 ? 10000 - size : size;
	}

	function parseIconLinks(doc, baseUrl) {
		try {
			let base = baseUrl;
			const baseHref = doc.querySelector('base[href]')?.getAttribute('href');
			if (baseHref) {
				try { base = new URL(baseHref, baseUrl).href; } catch (_) {}
			}
			const found = [];
			for (const link of doc.querySelectorAll('link[rel][href]')) {
				const rels = String(link.getAttribute('rel')).toLowerCase().split(/\s+/);
				if (!rels.includes('icon') && !rels.includes('apple-touch-icon') && !rels.includes('apple-touch-icon-precomposed')) continue;
				let href;
				try { href = new URL(link.getAttribute('href'), base).href; } catch (_) { continue; }
				if (href.startsWith('data:image/')) { found.push({ href, score: rankIconCandidate(link, href) }); continue; }
				if (!/^https?:/i.test(href)) continue;
				found.push({ href, score: rankIconCandidate(link, href) });
			}
			found.sort((a, b) => b.score - a.score);
			return found.map(item => item.href);
		} catch (_) {
			return [];
		}
	}

	// Decode any browser-supported image (ico, svg, png, ...) and re-encode as PNG,
	// so the stored value always passes the page's PNG/JPEG/GIF/WebP data-URL check.
	function blobToPngDataUrl(blob) {
		return new Promise(resolve => {
			const objectUrl = URL.createObjectURL(blob);
			const img = new Image();
			const finish = value => { URL.revokeObjectURL(objectUrl); resolve(value); };
			img.onload = () => {
				try {
					let w = img.naturalWidth || MAX_ICON_PX;
					let h = img.naturalHeight || MAX_ICON_PX;
					// Vector art is redrawn at the full size instead of its tiny
					// nominal size (e.g. a 32x32 viewBox), so it stays crisp.
					const isVector = /svg/i.test(blob.type || '');
					const scale = isVector ? MAX_ICON_PX / Math.max(w, h) : Math.min(1, MAX_ICON_PX / Math.max(w, h));
					w = Math.max(1, Math.round(w * scale));
					h = Math.max(1, Math.round(h * scale));
					const canvas = document.createElement('canvas');
					canvas.width = w;
					canvas.height = h;
					canvas.getContext('2d').drawImage(img, 0, 0, w, h);
					finish(canvas.toDataURL('image/png'));
				} catch (_) {
					finish(null);
				}
			};
			img.onerror = () => finish(null);
			img.src = objectUrl;
		});
	}

	// Give servers that send a wrong/missing type a second chance from the
	// bytes themselves (an SVG served as text/plain, an .ico as octet-stream).
	async function asImageBlob(blob, url) {
		if (!blob || !blob.size) return null;
		const type = (blob.type || '').toLowerCase();
		if (type.startsWith('image/')) return blob;
		const head = new TextDecoder('utf-8').decode(new Uint8Array(await blob.slice(0, 1024).arrayBuffer())).trimStart().toLowerCase();
		if (/<svg[\s>]/.test(head) && !/<html[\s>]/.test(head)) return new Blob([blob], { type: 'image/svg+xml' });
		// SPA servers often answer /favicon.ico with index.html.
		if (type.startsWith('text/') || type.includes('json') || head.startsWith('<')) return null;
		return new Blob([blob], { type: /\.svg(?:$|[?#])/i.test(url) ? 'image/svg+xml' : 'image/x-icon' });
	}

	async function fetchImageAsPng(url) {
		try {
			if (String(url).startsWith('data:image/')) return await blobToPngDataUrl(await (await fetch(url)).blob());
			const resp = await fetchWithTimeout(url);
			if (!resp.ok) return null;
			const blob = await asImageBlob(await resp.blob(), resp.url || url);
			return blob ? await blobToPngDataUrl(blob) : null;
		} catch (_) {
			return null;
		}
	}

	// Icons listed in a web app manifest (<link rel="manifest">), best first.
	async function fetchManifestIcons(doc, baseUrl) {
		const href = doc.querySelector('link[rel~="manifest" i][href]')?.getAttribute('href');
		if (!href) return [];
		try {
			const manifestUrl = new URL(href, baseUrl).href;
			const resp = await fetchWithTimeout(manifestUrl);
			if (!resp.ok) return [];
			const icons = (await resp.json())?.icons;
			if (!Array.isArray(icons)) return [];
			return icons.filter(icon => icon && typeof icon.src === 'string' && !/monochrome/i.test(icon.purpose || ''))
				.map(icon => {
					let size = largestSize(icon.sizes);
					if (!size && /svg/i.test(icon.type || icon.src)) size = 256;
					return { href: new URL(icon.src, manifestUrl).href, score: size >= 64 ? 10000 - size : size };
				})
				.filter(icon => /^https?:/i.test(icon.href))
				.sort((a, b) => b.score - a.score)
				.map(icon => icon.href);
		} catch (_) {
			return [];
		}
	}

	const WELL_KNOWN_ICON_PATHS = ['/favicon.svg', '/favicon.png', '/apple-touch-icon.png', '/favicon.ico'];

	const MAX_TITLE_LENGTH = 50;

	// Decode with the page's own charset (header, then <meta>), so GBK/Big5
	// intranet pages do not come back garbled; default to UTF-8.
	function decodeHtml(buffer, contentType) {
		const bytes = new Uint8Array(buffer);
		let charset = /charset\s*=\s*["']?([\w-]+)/i.exec(contentType || '')?.[1];
		if (!charset) {
			const head = new TextDecoder('latin1').decode(bytes.subarray(0, 4096));
			charset = /<meta[^>]+charset\s*=\s*["']?([\w-]+)/i.exec(head)?.[1];
		}
		try {
			return new TextDecoder(charset || 'utf-8').decode(bytes);
		} catch (_) {
			return new TextDecoder('utf-8').decode(bytes);
		}
	}

	function parsePageTitle(doc) {
		const pick = value => String(value || '').replace(/\s+/g, ' ').trim();
		const title = pick(doc.querySelector('title')?.textContent) ||
			pick(doc.querySelector('meta[property="og:title"]')?.getAttribute('content')) ||
			pick(doc.querySelector('meta[name="application-name"]')?.getAttribute('content')) ||
			pick(doc.querySelector('meta[property="og:site_name"]')?.getAttribute('content'));
		return title ? Array.from(title).slice(0, MAX_TITLE_LENGTH).join('').trim() : '';
	}

	// Returns { icon: PNG data URL | null, title: string } from one page request.
	async function fetchSiteInfo(pageUrl, options = {}) {
		const info = { icon: null, title: '' };
		let page;
		try {
			page = new URL(pageUrl);
		} catch (_) {
			return info;
		}
		if (page.protocol !== 'http:' && page.protocol !== 'https:') return info;

		const candidates = [];
		let finalUrl = page.href;
		try {
			const resp = await fetchWithTimeout(page.href, { headers: { Accept: 'text/html,application/xhtml+xml' } });
			if (resp.url) finalUrl = resp.url;
			const type = resp.headers.get('content-type') || '';
			if (resp.ok && (!type || type.toLowerCase().includes('html'))) {
				const html = decodeHtml(await resp.arrayBuffer(), type);
				const doc = new DOMParser().parseFromString(html, 'text/html');
				info.title = parsePageTitle(doc);
				if (options.titleOnly) return info;
				candidates.push(...parseIconLinks(doc, finalUrl));
				candidates.push(...await fetchManifestIcons(doc, finalUrl));
			} else if (resp.ok && !options.titleOnly) {
				// The address itself is an image (e.g. .../favicon.svg).
				const blob = await asImageBlob(await resp.blob(), finalUrl);
				if (blob) info.icon = await blobToPngDataUrl(blob);
				if (info.icon) return info;
			}
		} catch (_) {}
		if (options.titleOnly) return info;

		for (const base of new Set([finalUrl, page.href])) {
			for (const path of WELL_KNOWN_ICON_PATHS) {
				try { candidates.push(new URL(path, base).href); } catch (_) {}
			}
		}

		for (const href of [...new Set(candidates)]) {
			const dataUrl = await fetchImageAsPng(href);
			if (dataUrl) {
				info.icon = dataUrl;
				break;
			}
		}
		return info;
	}

	async function fetchSiteIconDataUrl(pageUrl) {
		return (await fetchSiteInfo(pageUrl)).icon;
	}

	function buildFaviconUrls(origin) {
		try {
				const u = new URL(origin);
				return [
					`https://www.google.com/s2/favicons?domain=${u.hostname}&sz=64`
				];
		} catch (_) {
			return [];
		}
	}

	async function tryFetchFavicon(origin) {
		const candidates = buildFaviconUrls(origin);
		for (const url of candidates) {
			const dataUrl = await fetchAsDataUrl(url);
			if (dataUrl) return dataUrl;
		}
		return null;
	}

	async function getIconDataUrl(origin) {
		if (!origin) return null;
		// 1) IDB cache
		const rec = await idbGet(origin);
		const now = Date.now();
		if (rec && rec.dataUrl && (now - (rec.updatedAt || 0)) < MAX_AGE_MS) {
			return rec.dataUrl;
		}

		if (!onlineEnabled) return null;

		// 2) Sites the user granted access to are asked directly (LAN-friendly).
		if (await hasSitePermission(origin)) {
			const direct = await fetchSiteIconDataUrl(origin);
			if (direct) {
				await idbSet({ origin, dataUrl: direct, updatedAt: now });
				return direct;
			}
		}

		// 3) Google S2 fallback, then store
		const dataUrl = await tryFetchFavicon(origin);
		if (dataUrl) {
			await idbSet({ origin, dataUrl, updatedAt: now });
			return dataUrl;
		}

		// 3) Fallback: Cache API with request (optional)
		try {
			const cache = await caches.open('local-itab-favicons');
			const urls = buildFaviconUrls(origin);
			for (const u of urls) {
				const match = await cache.match(u);
				if (match) {
					const blob = await match.blob();
					const du = await new Promise((resolve, reject) => {
						const r = new FileReader();
						r.onload = () => resolve(r.result);
						r.onerror = reject;
						r.readAsDataURL(blob);
					});

					await idbSet({ origin, dataUrl: du, updatedAt: now });
					return du;
				}
			}
		} catch (_) {}

		return null;
	}

	// --- URL-based cache helpers ---
	// Use the same IDB store but key with the absolute icon URL string
	async function getIconDataUrlByUrl(iconUrl) {
		if (!iconUrl) return null;
		const rec = await idbGet(iconUrl);
		const now = Date.now();
		if (rec && rec.dataUrl && (now - (rec.updatedAt || 0)) < MAX_AGE_MS) {
			return rec.dataUrl;
		}
		if (!onlineEnabled) return null;
		try {
			const parsed = new URL(iconUrl);
			if (parsed.origin !== 'https://www.google.com') return null;
		} catch (_) {
			return null;
		}
		const du = await fetchAsDataUrl(iconUrl);
		if (du) {
			await idbSet({ origin: iconUrl, dataUrl: du, updatedAt: now });
			return du;
		}
		return null;
	}

	async function prefetchByUrl(iconUrl) {
		if (!onlineEnabled) return;
		try {
			const parsed = new URL(iconUrl);
			if (parsed.origin !== 'https://www.google.com') return;
		} catch (_) {
			return;
		}
		const du = await fetchAsDataUrl(iconUrl);
		if (du) await idbSet({ origin: iconUrl, dataUrl: du, updatedAt: Date.now() });
	}

	async function invalidateByUrl(iconUrl) {
		await idbDelete(iconUrl);
	}

	async function prefetch(origin) {
		if (!onlineEnabled) return;
		if (await hasSitePermission(origin)) {
			const direct = await fetchSiteIconDataUrl(origin);
			if (direct) {
				await idbSet({ origin, dataUrl: direct, updatedAt: Date.now() });
				return;
			}
		}
		const du = await tryFetchFavicon(origin);
		if (du) await idbSet({ origin, dataUrl: du, updatedAt: Date.now() });
	}

	async function invalidate(origin) {
		await idbDelete(origin);
	}

	window.faviconCache = { peekIconDataUrl, getIconDataUrl, prefetch, invalidate, getOriginFromUrl, getIconDataUrlByUrl, prefetchByUrl, invalidateByUrl, setOnlineEnabled, fetchSiteInfo, fetchSiteIconDataUrl, fetchImageAsPng, sitePermissionOrigins, hasSitePermission };
	})();

