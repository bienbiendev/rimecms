import { Hooks } from '$rime/config';
import { json } from '@sveltejs/kit';
import { definePlugin } from 'rimecms';
import type { Plugin } from 'rimecms/types';
import type { Component } from 'svelte';
import { handler } from './handler.server.js';
import HeaderButton from './HeaderButton.svelte';
import { withPluginCollections } from './shared.js';

// Cast to the publicly-exported `Component` type, not `typeof HeaderButton` (svelte2tsx's
// generated `.svelte.d.ts` names that as an internal isomorphic-component type nothing else
// can reference) — left un-cast, `HeaderButton` leaking into consumerPlugin's *inferred*
// return type is exactly what broke `.d.ts` emission for this file (see git history: "cannot
// be named"). Kept as a separate `const` rather than casting inline so `configure` below
// still infers everything else (name, actions, routes) as literal - narrow types other code
// depends on for `locals.rime.plugin['consumer-plugin'].ping()`-style completion.
const HeaderButtonComponent: Component = HeaderButton;

/** Fires on every `pages` update — proves a plugin can attach a hook to a collection it
 * doesn't own, not just ones it creates itself (see withPluginCollections for the field
 * side of that same claim). Writes to the plugin's own `plugin-visits` collection so the
 * effect is checkable through the panel, the same way a real consumer would verify it. */
const recordVisit = Hooks.afterUpdate<'pages'>(async (args) => {
	await args.event.locals.rime.collection('pluginVisits').create({
		data: { path: `/pages/${args.doc.id}`, note: 'afterUpdate hook fired' }
	});
	return args;
});

export const consumerPlugin = definePlugin((options?: { pingMessage?: string }) => {
	const message = options?.pingMessage ?? 'pong';

	return {
		name: 'consumer-plugin',

		// Plugin.configure isn't guaranteed to run exactly once (it doesn't here, in dev — every
		// append below is guarded so a second pass is a no-op instead of a duplicate).
		configure: (config) => {
			config = withPluginCollections(config);
			const collections = (config.collections || []).map((collection) => {
				if (collection.slug !== 'pages') return collection;
				const afterUpdate = collection.$hooks?.afterUpdate || [];
				if (afterUpdate.includes(recordVisit)) return collection;
				return {
					...collection,
					$hooks: { ...collection.$hooks, afterUpdate: [...afterUpdate, recordVisit] }
				};
			});
			const header = config.panel?.components?.header || [];
			return {
				...config,
				collections,
				panel: {
					...(config.panel || {}),
					components: {
						...(config.panel?.components || { header: [], collectionHeader: [] }),
						header: header.includes(HeaderButtonComponent)
							? header
							: [...header, HeaderButtonComponent]
					}
				}
			};
		},

		routes: {
			'/api/consumer-plugin/ping': {
				GET: async () => json({ message })
			}
		},

		actions: {
			ping: () => message
		},

		handler
	} as const satisfies Plugin;
});
