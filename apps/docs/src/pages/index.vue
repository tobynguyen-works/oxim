<script setup lang="ts">
import { Link, useSite } from 'vuesho/client'
import HomeLayout from 'vuesho/layouts/home'

const { name, description } = useSite()
const docsUrl = '/docs'

const features = [
  { title: 'Markdown', details: 'Write pages in Markdown, with Vue components.' },
  { title: 'Search', details: 'Search every page, with no setup.' },
  { title: 'Vite', details: 'Start in an instant, and update as you type.' },
]
</script>

<template>
  <HomeLayout>
    <main class="home">
      <section class="hero">
        <h1>{{ name }}</h1>
        <div class="intro">
          <p>{{ description ?? 'Documentation built with Vuesho.' }}</p>
          <div class="actions">
            <Link :href="docsUrl" class="action">Get Started</Link>
            <Link href="https://vuesho.dev" class="link">Learn Vuesho</Link>
          </div>
        </div>
      </section>
      <ol class="features">
        <li v-for="(feature, i) in features" :key="feature.title">
          <span class="number">{{ String(i + 1).padStart(2, '0') }}</span>
          <h2>{{ feature.title }}</h2>
          <p>{{ feature.details }}</p>
        </li>
      </ol>
    </main>
  </HomeLayout>
</template>

<style scoped>
/* One ink on the page, as a print in one color: the primary color of the theme draws the type and the rules. */
.home {
  --ink: var(--color-fd-primary);
  --rule: color-mix(in oklab, var(--ink) 30%, transparent);
  --serif: Charter, 'Bitstream Charter', 'Sitka Text', Cambria, serif;

  width: 100%;
  max-width: 80rem;
  margin: 0 auto;
  padding: 2.5rem 3rem 6rem;
  color: var(--ink);
}

/* A grid of 12 columns: the name takes 8, and the description the last 4, with the actions on the name's baseline. */
.hero {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  align-items: last baseline;
  column-gap: 1.5rem;
  padding-top: 3rem;
}

.hero h1 {
  grid-column: 1 / 9;
  font-family: var(--serif);
  font-size: clamp(4rem, 13vw, 10.5rem);
  font-weight: 700;
  line-height: 0.86;
  letter-spacing: -0.035em;
  overflow-wrap: anywhere;
}

.intro {
  grid-column: 9 / 13;
}

.intro p {
  font-size: 1.1875rem;
  line-height: 1.45;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1.5rem;
  margin-top: 1.75rem;
}

.action {
  padding: 0.5rem 1.25rem;
  border-radius: 9999px;
  background: var(--ink);
  color: var(--color-fd-primary-foreground);
  font-weight: 500;
}

.action:hover {
  background: color-mix(in oklab, var(--ink) 85%, var(--color-fd-background));
}

.link {
  padding-bottom: 2px;
  border-bottom: 1px solid var(--rule);
  color: var(--color-fd-muted-foreground);
  font-weight: 500;
}

.link:hover {
  border-color: var(--ink);
  color: var(--ink);
}

/* The features are an index: a row each, between rules, on the columns of the hero. */
.features {
  margin-top: 4rem;
  border-bottom: 1px solid var(--rule);
}

.features li {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  column-gap: 1.5rem;
  align-items: baseline;
  padding: 1rem 0;
  border-top: 1px solid var(--rule);
}

.number {
  grid-column: 1 / 2;
  font-size: 0.8125rem;
  font-variant-numeric: tabular-nums;
  color: var(--color-fd-muted-foreground);
}

.features h2 {
  grid-column: 2 / 6;
  font-family: var(--serif);
  font-size: 1.625rem;
  font-weight: 700;
}

.features p {
  grid-column: 6 / 13;
  font-size: 0.9375rem;
  color: var(--color-fd-muted-foreground);
}

/* On a narrow screen, the description goes under the name, and each feature's under its title. */
@media (width < 48rem) {
  .home {
    padding-inline: 1.5rem;
  }

  .hero {
    padding-top: 1rem;
  }

  .hero h1,
  .intro {
    grid-column: 1 / -1;
  }

  .intro {
    padding-top: 2rem;
  }

  .number {
    grid-column: 1 / 3;
  }

  .features h2 {
    grid-column: 3 / -1;
  }

  .features p {
    grid-column: 3 / -1;
    margin-top: 0.25rem;
  }
}
</style>
