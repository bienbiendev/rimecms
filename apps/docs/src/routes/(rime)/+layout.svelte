<script lang="ts">
  import type { Dictionaries } from 'rimecms';
  import i18n from 'rimecms';
  import 'rimecms/panel/style/index.css';
  import type { Snippet } from 'svelte';

  type Props = { children: Snippet; data: { translations: Dictionaries } };

  const { children, data }: Props = $props();

  // svelte-ignore state_referenced_locally
  i18n.init(data.translations);
</script>

<div class="rz-root">
  {@render children()}
</div>
