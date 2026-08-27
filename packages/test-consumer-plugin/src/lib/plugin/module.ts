import { definePlugin } from 'rimecms';
import type { Plugin } from 'rimecms/types';
import type { Component } from 'svelte';
import HeaderButton from './HeaderButton.svelte';
import { withPluginCollections } from './shared.js';

// See module.server.ts's matching const for why: `typeof HeaderButton` leaking into
// consumerPlugin's inferred return type is what broke `.d.ts` emission ("cannot be named").
const HeaderButtonComponent: Component = HeaderButton;

// Signature has to match module.server.ts's — the same call site (whatever the consumer
// wrote in rime.config.ts) compiles against both, whichever one this build resolves to.
// No routes/actions/handler here: server-only concerns, and the client bundle never reads
// a plugin's `actions`/`handler` off the built config.
export const consumerPlugin = definePlugin(() => {
	return {
		name: 'consumer-plugin',
		configure: (config) => {
			config = withPluginCollections(config);
			const header = config.panel?.components?.header || [];
			return {
				...config,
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
		}
	} as const satisfies Plugin;
});
