<script setup>
import { ref, computed } from 'vue'
import { useContentStore } from '@/stores/content'
import ConfirmDialog from './ConfirmDialog.vue'

const content = useContentStore()
const items = computed(() =>
  (content.testimonials || []).map((t, i) => ({ ...t, _idx: i }))
)

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((i) =>
    [i.name, i.city, i.quote].filter(Boolean).some((v) => String(v).toLowerCase().includes(q))
  )
})

const dialog = ref(false)
const editing = ref(null)
const form = ref(blank())

function blank() {
  return { name: '', city: '', since: String(new Date().getFullYear()), image: 'https://i.pravatar.cc/320', quote: '', rating: 5 }
}
function openAdd() { editing.value = null; form.value = blank(); dialog.value = true }
function openEdit(item) { editing.value = item; form.value = { ...item }; dialog.value = true }

function save() {
  const payload = { ...form.value }
  payload.rating = Number(payload.rating) || 5
  if (editing.value) {
    const idx = editing.value._idx
    const next = [...content.testimonials]
    next[idx] = { ...next[idx], ...payload }
    content.testimonials = next
  } else {
    content.testimonials = [payload, ...content.testimonials]
  }
  dialog.value = false
}
const confirmOpen = ref(false)
const pendingDelete = ref(null)
function remove(item) {
  pendingDelete.value = item
  confirmOpen.value = true
}
function confirmRemove() {
  if (pendingDelete.value) {
    const next = [...content.testimonials]
    next.splice(pendingDelete.value._idx, 1)
    content.testimonials = next
  }
  pendingDelete.value = null
}

const avg = computed(() => {
  if (!items.value.length) return 0
  const sum = items.value.reduce((acc, i) => acc + (Number(i.rating) || 0), 0)
  return Math.round((sum / items.value.length) * 10) / 10
})
</script>

<template>
  <section class="ws-panel">
    <header class="ws-head">
      <div class="ws-head__left">
        <h2 class="ws-head__title">Student feedback</h2>
        <p class="ws-head__sub">Testimonials shown in the feedback carousel on the landing page.</p>
      </div>
      <div class="ws-head__right">
        <div class="ws-search">
          <v-icon size="14" class="ws-search__icon">mdi-magnify</v-icon>
          <input v-model="query" type="search" placeholder="Search feedback" class="ws-search__input" />
        </div>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon>
          <span>New feedback</span>
        </button>
      </div>
    </header>

    <div class="ws-metastrip">
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">Total</span>
        <span class="ws-metastrip__v">{{ items.length }}</span>
      </span>
      <span class="ws-metastrip__sep" />
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">Average rating</span>
        <span class="ws-metastrip__v">{{ avg || '—' }}</span>
      </span>
      <span class="ws-metastrip__sep" />
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">5-star</span>
        <span class="ws-metastrip__v">{{ items.filter(i => Number(i.rating) === 5).length }}</span>
      </span>
    </div>

    <div class="ws-list ws-list--feedback" role="table" aria-label="Feedback">
      <div class="ws-list__head" role="row">
        <div class="ws-col ws-col--main">Student</div>
        <div class="ws-col">City · Since</div>
        <div class="ws-col">Rating</div>
        <div class="ws-col ws-col--quote">Quote</div>
        <div class="ws-col ws-col--act" />
      </div>

      <div v-if="!filtered.length" class="ws-empty">
        <div class="ws-empty__title">No feedback yet</div>
        <p class="ws-empty__msg">Add a testimonial to populate the feedback carousel.</p>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon><span>New feedback</span>
        </button>
      </div>

      <div
        v-for="item in filtered"
        :key="item._idx"
        class="ws-row"
        role="row"
        @dblclick="openEdit(item)"
      >
        <div class="ws-col ws-col--main">
          <div class="ws-thumb ws-thumb--round">
            <img v-if="item.image" :src="item.image" :alt="item.name" />
            <v-icon v-else size="16" color="#9AA4B2">mdi-account-outline</v-icon>
          </div>
          <div class="ws-main">
            <div class="ws-main__title">{{ item.name || 'Anonymous' }}</div>
            <div v-if="item.city || item.since" class="ws-main__sub">
              <span v-if="item.city">{{ item.city }}</span>
              <span v-if="item.city && item.since" class="dot">·</span>
              <span v-if="item.since">Since {{ item.since }}</span>
            </div>
          </div>
        </div>

        <div class="ws-col">
          <div class="ws-mentor__name">{{ item.city || '—' }}</div>
          <div v-if="item.since" class="ws-mentor__role">Since {{ item.since }}</div>
        </div>

        <div class="ws-col">
          <span class="ws-rating">
            <v-icon v-for="n in Number(item.rating) || 0" :key="n" size="13">mdi-star</v-icon>
            <span class="ws-rating__num">{{ item.rating }}</span>
          </span>
        </div>

        <div class="ws-col ws-col--quote">
          <div class="ws-main__multiline">{{ item.quote || '—' }}</div>
        </div>

        <div class="ws-col ws-col--act">
          <button class="ws-iconbtn" type="button" aria-label="Edit" @click="openEdit(item)">
            <v-icon size="15">mdi-pencil-outline</v-icon>
          </button>
          <button class="ws-iconbtn ws-iconbtn--danger" type="button" aria-label="Delete" @click="remove(item)">
            <v-icon size="15">mdi-trash-can-outline</v-icon>
          </button>
        </div>
      </div>
    </div>

    <v-dialog
      v-model="dialog"
      class="adm-dialog adm-dialog--side adm-dialog--panel"
      transition="adm-side"
      scrollable
    >
      <v-card>
        <header class="wsd-head">
          <div class="wsd-head__crumbs">
            <span>Feedback</span>
            <v-icon size="12" color="#9AA4B2">mdi-chevron-right</v-icon>
            <span class="wsd-head__crumbs__active">{{ editing ? (form.name || 'Untitled') : 'New feedback' }}</span>
          </div>
          <h3 class="wsd-head__title">{{ editing ? 'Edit feedback' : 'Create feedback' }}</h3>
        </header>

        <div class="wsd-body">
          <div class="wsd-form">
            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Student</h4>
                <p>Who the testimonial is from.</p>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Name</label>
                  <v-text-field v-model="form.name" variant="outlined" hide-details density="compact" placeholder="e.g. Priya S." />
                </div>
                <div class="wsd-field">
                  <label>City</label>
                  <v-text-field v-model="form.city" variant="outlined" hide-details density="compact" placeholder="Chennai" />
                </div>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Student since</label>
                  <v-text-field v-model="form.since" variant="outlined" hide-details density="compact" placeholder="2024" />
                </div>
                <div class="wsd-field">
                  <label>Rating (1–5)</label>
                  <v-text-field v-model.number="form.rating" type="number" min="1" max="5" variant="outlined" hide-details density="compact" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Avatar</h4>
                <p>Paste the CMS image URL or an external profile photo.</p>
              </div>
              <div class="wsd-field">
                <label>Image URL</label>
                <v-text-field v-model="form.image" variant="outlined" hide-details density="compact" placeholder="https://..." />
              </div>
              <div class="wsd-cover-preview wsd-cover-preview--square" :class="{ 'is-empty': !form.image }">
                <img v-if="form.image" :src="form.image" :alt="form.name || 'Avatar'" />
                <div v-else class="wsd-cover-preview__ph">
                  <v-icon size="18" color="#9AA4B2">mdi-account-outline</v-icon>
                  <span>Preview</span>
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Quote</h4>
                <p>The testimonial body shown on the card.</p>
              </div>
              <div class="wsd-field">
                <label>Quote</label>
                <v-textarea v-model="form.quote" variant="outlined" rows="4" auto-grow hide-details density="compact" placeholder="What did they say about the workshop?" />
              </div>
            </section>
          </div>
        </div>

        <footer class="wsd-foot">
          <div class="wsd-foot__hint">
            <v-icon size="13" color="#9AA4B2">mdi-information-outline</v-icon>
            <span>Changes are saved to local content store.</span>
          </div>
          <div class="wsd-foot__actions">
            <button class="ws-btn ws-btn--ghost" type="button" @click="dialog = false">Cancel</button>
            <button class="ws-btn ws-btn--primary" type="button" @click="save">
              {{ editing ? 'Save changes' : 'Create feedback' }}
            </button>
          </div>
        </footer>
      </v-card>
    </v-dialog>

    <ConfirmDialog
      v-model="confirmOpen"
      title="Delete this feedback?"
      message="The testimonial will be removed from the carousel. This action cannot be undone."
      :item-label="pendingDelete?.name ? `Feedback from ${pendingDelete.name}` : ''"
      confirm-label="Delete feedback"
      @confirm="confirmRemove"
    />
  </section>
</template>
