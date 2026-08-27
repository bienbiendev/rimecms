import type { FormFieldBuilder } from 'rimecms/fields';
import type { DocumentFormContext } from 'rimecms/types';
import type { ConsumerFieldType } from '../index.js';

export type ConsumerFieldProps = {
  path?: string;
  config: FormFieldBuilder<ConsumerFieldType>;
  form: DocumentFormContext;
};
