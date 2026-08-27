<script lang="ts">
  import Home from '$lib/site/components/pages/home/Home.svelte';
  import Page from '$lib/site/components/pages/Page.svelte';
  import Header from '$lib/site/components/sections/header/Header.svelte';
  import type { PageData } from './$types';

  type Props = { data: PageData };
  const { data }: Props = $props();
</script>

<Header border={!data.doc.attributes.isHome} />

{#if data.doc.attributes.isHome}
  <Home version={data.version} doc={data.doc} features={data.features} />
{:else}
  <Page doc={data.doc} nav={data.nav} pagination={data.pagination} />
{/if}

<!-- <Font /> -->
