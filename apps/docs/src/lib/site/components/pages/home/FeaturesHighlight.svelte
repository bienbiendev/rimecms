<script lang="ts">
  import { icons } from '$lib/site/icons';

  const { features }: { features: FeaturesDoc[] } = $props();

  // const theme = getThemeContext();
</script>

<section class="features-highlight">
  <ul>
    {#each features.slice(0, 3) as feature, index (index)}
      <li class="block-radius">
        {#if feature.icon && feature.icon in icons}
          {@const Icon = icons[feature.icon]}
          <Icon />
        {/if}
        <div class="features-highlight__content">
          <p class="features-highlight__uptitle">{feature.scope}</p>
          <h3>{feature.title}</h3>
          <p>{feature.description}</p>
        </div>
      </li>
    {/each}
  </ul>
</section>

<style>
  .features-highlight ul {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    border-inline: 0.5px solid var(--color-border);
  }

  h3 {
    font-size: var(--font-size-headline-sm);
    margin-bottom: var(--size-2);
  }

  .features-highlight__uptitle {
    text-transform: uppercase;
    font-size: var(--font-size-headline-eyebrow);
    font-family: var(--font-mono);
    letter-spacing: 0.05em;
    opacity: 0.5;
    margin-bottom: var(--size-2);
  }

  li {
    display: grid;
    min-height: 30vw;
    background-color: var(--color-bg);
    border-inline-width: 0.5px;
    .features-highlight__content {
      padding: var(--size-12);
    }
  }
</style>
