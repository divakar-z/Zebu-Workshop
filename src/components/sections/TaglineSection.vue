<script setup>
</script>

<template>
  <section class="tagline">
    <v-container>
      <div class="tagline-wrap reveal">
        <span class="tagline-mark" aria-hidden="true">&ldquo;</span>
        <p class="tagline-text">
          Learn beyond <span class="tagline-accent"> theory.</span>
        </p>
        <p class="tagline-sub">
          Explore market concepts with real world examples and trading scenarios.
        </p>
      </div>
    </v-container>
  </section>
</template>

<style scoped>
.tagline {
  /* background: var(--zebu-cream); */
  padding-block: clamp(56px, 6vw, 104px);
  position: relative;
}
.tagline::before,
.tagline::after {
  content: '';
  position: absolute;
  left: 50%;
  transform: translateX(-50%);
  width: min(560px, 60%);
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--zebu-cream-strong), transparent);
}
.tagline::before { top: 0; }
.tagline::after  { bottom: 0; }

.tagline-wrap {
  max-width: 820px;
  margin: 0 auto;
  text-align: center;
  position: relative;
}

.tagline-mark {
  display: block;
  font-family: var(--zebu-font-secondary);
  font-size: clamp(3.2rem, 5vw, 4.6rem);
  line-height: 0.4;
  color: var(--zebu-primary);
  opacity: 0.18;
  font-weight: 700;
  margin-bottom: 18px;
  user-select: none;
}

.tagline-text {
  font-size: clamp(1.15rem, 1.6vw, 1.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.38;
  color: var(--zebu-text);
}

.tagline-accent {
  color: var(--zebu-primary);
  font-weight: 700;
  position: relative;
  white-space: nowrap;
}
.tagline-contrast {
  color: var(--zebu-text);
  font-weight: 700;
  position: relative;
  white-space: nowrap;
}


.tagline-sub {
  margin-top: 10px;
  font-size: 1.1rem;
  color: var(--zebu-text-muted);
  line-height: 1.6;
  max-width: 56ch;
  margin-inline: auto;
}

.tagline-attribution {
  margin-top: 32px;
  display: inline-flex;
  align-items: center;
  gap: 14px;
  font-size: 0.74rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--zebu-text-subtle);
}
.tagline-line {
  display: inline-block;
  width: 32px;
  height: 1px;
  background: var(--zebu-text-disabled);
}
</style>
