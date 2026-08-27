import { Collection } from '$rime/config';
import { text } from 'rimecms/fields';
import type { Config, SanitizedConfigClient } from 'rimecms/types';

/** Registered by the plugin's `configure()` — proves a plugin can add a whole new
 * collection to the config, not just tweak an existing one. */
export const Visits = Collection.create('pluginVisits', {
	label: { singular: 'Visit', plural: 'Visits' },
	fields: [text('path').isTitle().required(), text('note')],
	access: {
		read: () => true,
		create: () => true,
		update: () => true,
		delete: () => true
	}
});

const FIELD_NAME = 'consumerPluginNote';

/** Appends a field to the `pages` collection if present — proves a plugin can extend an
 * existing consumer-defined collection, not just ones it brings itself. Runs identically
 * client/server since fields need to exist both sides for the panel to render them. */
export function withPluginCollections<C extends Config | SanitizedConfigClient>(config: C): C {
	console.log(
		'withPluginCollections called',
		config.collections?.map((c) => c.slug)
	);
	const collections = (config.collections || []).map((collection) => {
		if (collection.slug !== 'pages') return collection;
		if (collection.fields.some((f) => f.name === FIELD_NAME)) return collection;
		return { ...collection, fields: [...collection.fields, text(FIELD_NAME).label('Plugin note')] };
	});

	const alreadyRegistered = collections.some((c) => c.slug === Visits.slug);
	return {
		...config,
		collections: alreadyRegistered ? collections : [...collections, Visits]
	} as C;
}
