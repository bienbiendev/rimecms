import { icons } from '$lib/site/icons';
import { Collection } from '$rime/config';

import { combobox, group, relation, select, text } from 'rimecms/fields';

export const features = Collection.create('features', {
  nested: true,
  panel: {
    group: 'content'
  },
  access: {
    read: () => true
  },
  fields: [
    text('title').isTitle(),
    text('description'),
    select('scope').options('Administration', 'Content', 'Developper experience').many(),
    combobox('icon').options(
      ...Object.entries(icons).map(([key, value]) => ({ value: key, icon: value }))
    ),
    group('previews').fields(relation('light').to('medias'), relation('dark').to('medias'))
  ]
});
