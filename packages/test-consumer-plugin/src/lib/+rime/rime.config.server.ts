import { consumerPlugin } from '$lib/index.js';
import { Collection, rime } from '$rime/config';
import { adapterSqlite } from 'rimecms/adapter-sqlite';
import { text } from 'rimecms/fields';

const Pages = Collection.create('pages', {
	fields: [text('title').isTitle()]
});

const Medias = Collection.create('medias', {
	upload: true,
	fields: [text('alt').required()]
});

export default rime({
	$adapter: adapterSqlite('consumer-plugin.sqlite'),
	collections: [Pages, Medias],
	plugins: [consumerPlugin()]
});

Collection.hook.afterCreate<'pages'>(async (args) => {
	return args;
});
