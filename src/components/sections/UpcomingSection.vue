<script setup>
import { computed, ref } from 'vue'
import { useContentStore } from '@/stores/content'

const content = useContentStore()
const filters = computed(() => content.site?.filterCategories || [])
const activeFilter = ref('All workshops')

const items = computed(() => {
  if (activeFilter.value === 'All workshops') return content.workshops
  if (activeFilter.value === 'Free events') return content.workshops.filter(w => w.isFree)
  return content.workshops.filter(w => w.category === activeFilter.value)
})
</script>

<template>
  <section id="upcoming" class="zebu-section zebu-section--cream">
    <v-container>
      <v-row class="section-head" align="end">
        <v-col cols="12" md="7" class="reveal">
          <span class="zebu-eyebrow">Upcoming workshops</span>
          <h2 class="zebu-heading">Skills you can put to work on Monday morning.</h2>
        </v-col>
        <v-col cols="12" md="5" class="reveal" style="--reveal-delay: 80ms;">
          <p class="zebu-subheading">
            Curated workshops across options, technical analysis, algorithmic trading and risk management.
            Each one is taught by an experienced market participant.
          </p>
        </v-col>
      </v-row>

      <div class="filters-row reveal">
        <button
          v-for="f in filters"
          :key="f"
          class="zebu-filter"
          :class="{ 'zebu-filter--active': activeFilter === f }"
          @click="activeFilter = f"
        >{{ f }}</button>
      </div>

      <v-row>
        <v-col v-for="(w, i) in items" :key="w.id" cols="12" md="4">
          <article class="zebu-card zebu-card--cream workshop-card reveal" :style="`--reveal-delay: ${i * 90}ms;`">
            <header class="workshop-card__head">
              <span class="workshop-date" :class="{ 'is-free': w.isFree }">{{ w.dateLabel }}</span>
              <span class="workshop-level">{{ w.level }}</span>
            </header>

            <h3 class="workshop-title">{{ w.title }}</h3>
            <p class="workshop-desc">{{ w.description }}</p>

            <hr class="zebu-divider-x" />

            <dl class="workshop-meta">
              <div>
                <dt>Format</dt>
                <dd>{{ w.format }}</dd>
              </div>
              <div>
                <dt>Duration</dt>
                <dd>{{ w.duration }}</dd>
              </div>
              <div>
                <dt>Mentor</dt>
                <dd>{{ w.mentor }}</dd>
              </div>
              <div>
                <dt>Seats</dt>
                <dd>{{ w.seats }}</dd>
              </div>
            </dl>

            <footer class="workshop-card__foot">
              <div class="workshop-price">
                <template v-if="w.isFree">
                  <span class="price-free">Free</span>
                </template>
                <template v-else>
                  <span class="price-now">₹{{ w.price.toLocaleString('en-IN') }}</span>
                  <span v-if="w.originalPrice" class="price-was">
                    ₹{{ w.originalPrice.toLocaleString('en-IN') }}
                  </span>
                </template>
              </div>
              <v-btn
                class="zebu-pill"
                color="secondary"
                size="default"
                :href="w.registrationUrl"
                append-icon="mdi-arrow-right"
              >{{ w.ctaLabel }}</v-btn>
            </footer>
          </article>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<style scoped>
.section-head { margin-bottom: 28px; }

.filters-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}

.workshop-card {
  padding: 28px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.workshop-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 22px;
}

.workshop-date {
  display: inline-flex;
  align-items: center;
  padding: 5px 10px;
  background: #E6F4EC;
  color: #0F7A3E;
  border-radius: 4px;
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  font-feature-settings: 'tnum';
}

.workshop-level {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
}

.workshop-title {
  font-size: 1.02rem;
  font-weight: 600;
  line-height: 1.32;
  letter-spacing: -0.015em;
  color: var(--zebu-text);
}

.workshop-desc {
  margin-top: 10px;
  font-size: 0.92rem;
  line-height: 1.6;
  color: var(--zebu-text-muted);
}

.zebu-divider-x { margin: 22px 0; }

.workshop-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 18px 24px;
  margin: 0;
}
.workshop-meta dt {
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--zebu-text-muted);
  margin-bottom: 3px;
}
.workshop-meta dd {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--zebu-text);
}

.workshop-card__foot {
  margin-top: auto;
  padding-top: 26px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.workshop-price {
  display: flex;
  align-items: baseline;
  gap: 8px;
}
.price-now {
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--zebu-text);
  font-feature-settings: 'tnum';
}
.price-was {
  font-size: 0.88rem;
  color: var(--zebu-text-muted);
  text-decoration: line-through;
  font-feature-settings: 'tnum';
}
.price-free {
  font-size: 1.25rem;
  font-weight: 700;
  color: #0F7A3E;
  letter-spacing: -0.02em;
}
</style>
