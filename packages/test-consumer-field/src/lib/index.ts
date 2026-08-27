import { normalizeValue } from '$rime/modules';
import { FormFieldBuilder } from 'rimecms/fields';
import type { FormField } from 'rimecms/types';
import Consumer from './component/Consumer.svelte';

export type ConsumerFieldType = FormField & {
	type: 'consumer-field';
};

export class ConsumerFieldBuilder extends FormFieldBuilder<ConsumerFieldType> {
	constructor(name: string) {
		super(name, 'consumer-field');
		this.field.hooks = { beforeSave: [normalizeValue] };
	}

	get component() {
		return Consumer;
	}

	get cell() {
		return null;
	}

	get dataType() {
		return 'text' as const;
	}

	protected override generateType() {
		return `${this.field.name}${this.get.required ? '' : '?'}: string`;
	}
}

export const consumerField = (name: string) => new ConsumerFieldBuilder(name);
