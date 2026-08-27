<script lang="ts">
  import { Field, Input } from 'rimecms/panel';
  import type { ConsumerFieldProps } from './props.js';

  const { path, config, form }: ConsumerFieldProps = $props();
  const field = $derived(form.useField<string>(path || config.name, config));

  const onInput = (event: Event) => {
    field.value = (event.target as HTMLInputElement).value;
  };
</script>

<fieldset use:Field.fieldset={field} class="rz-consumer-field {config.get.className || ''}">
  <Field.Label {config} for={path || config.name} />
  <Input
    id={path || config.name}
    name={path || config.name}
    autocomplete="off"
    value={field.value}
    data-error={field.error ? '' : null}
    oninput={onInput}
  />
  <Field.Hint {config} />
  <Field.Error error={field.error} />
</fieldset>
