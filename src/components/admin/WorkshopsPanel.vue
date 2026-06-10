<script setup>
import { ref, computed } from 'vue'
import { useContentStore } from '@/stores/content'
import ConfirmDialog from './ConfirmDialog.vue'

const props = defineProps({
  storeKey: { type: String, default: 'workshops' },
  itemType: { type: String, default: 'workshop' },
  title: { type: String, default: 'Workshops' },
  subtitle: { type: String, default: 'Paid & free workshop cards shown on landing and workshops page.' },
})

const content = useContentStore()
const items = computed(() => content[props.storeKey])

const levels = ['Beginner', 'Intermediate', 'Advanced', 'All levels']

const assetUrls = import.meta.glob('@/assets/*.{png,jpg,jpeg,webp}', { eager: true, import: 'default' })
function resolveImage(value) {
  if (!value) return ''
  if (/^(https?:|data:|blob:|\/)/i.test(value)) return value
  const match = Object.entries(assetUrls).find(([k]) => k.endsWith(`/${value}`))
  return match ? match[1] : ''
}

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((i) =>
    [i.title, i.mentor, i.category, i.format, i.level]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q))
  )
})

const dialog = ref(false)
const editing = ref(null)
const form = ref(blank())

function blank() {
  return {
    id: '',
    type: props.itemType,
    image: '',
    title: '',
    description: '',
    mentor: '',
    mentorRole: '',
    category: '',
    format: '',
    date: '',
    dateLabel: '',
    time: '',
    duration: '',
    level: 'Beginner',
    seats: '',
    price: 0,
    originalPrice: null,
    isFree: false,
    ctaLabel: 'Reserve seat',
    registrationUrl: '#register',
  }
}

function openAdd() {
  editing.value = null
  form.value = blank()
  dialog.value = true
}
function openEdit(item) {
  editing.value = item
  form.value = { ...item }
  dialog.value = true
}
function save() {
  const payload = { ...form.value }
  payload.price = Number(payload.price) || 0
  payload.originalPrice = payload.originalPrice === '' || payload.originalPrice == null ? null : Number(payload.originalPrice)
  payload.isFree = payload.price === 0
  if (editing.value) {
    content.updateItem(props.storeKey, { field: 'id', value: editing.value.id }, payload)
  } else {
    if (!payload.id) payload.id = `${props.itemType}-${Date.now()}`
    content.addItem(props.storeKey, payload)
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
    content.removeItem(props.storeKey, { field: 'id', value: pendingDelete.value.id })
  }
  pendingDelete.value = null
}

function priceLabel(item) {
  if (item.isFree || Number(item.price) === 0) return 'Free'
  return `₹${Number(item.price).toLocaleString('en-IN')}`
}
function isUpcoming(item) {
  if (!item.date) return true
  return new Date(item.date).getTime() >= Date.now() - 86400000
}
</script>

<template>
  <section class="ws-panel">
    <!-- Page header -->
    <header class="ws-head">
      <div class="ws-head__left">
        <h2 class="ws-head__title">{{ title }}</h2>
        <p class="ws-head__sub">{{ subtitle }}</p>
      </div>
      <div class="ws-head__right">
        <div class="ws-search">
          <v-icon size="14" class="ws-search__icon">mdi-magnify</v-icon>
          <input
            v-model="query"
            type="search"
            placeholder="Search workshops"
            class="ws-search__input"
          />
        </div>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon>
          <span>New workshop</span>
        </button>
      </div>
    </header>

    <!-- Meta strip -->
    <div class="ws-metastrip">
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">Total</span>
        <span class="ws-metastrip__v">{{ items.length }}</span>
      </span>
      <span class="ws-metastrip__sep" />
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">Upcoming</span>
        <span class="ws-metastrip__v">{{ items.filter(isUpcoming).length }}</span>
      </span>
      <span class="ws-metastrip__sep" />
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">Free</span>
        <span class="ws-metastrip__v">{{ items.filter(i => i.isFree || Number(i.price)===0).length }}</span>
      </span>
    </div>

    <!-- List -->
    <div class="ws-list" role="table" aria-label="Workshops">
      <div class="ws-list__head" role="row">
        <div class="ws-col ws-col--main">Workshop</div>
        <div class="ws-col ws-col--mentor">Mentor</div>
        <div class="ws-col ws-col--when">Schedule</div>
        <div class="ws-col ws-col--meta">Level · Seats</div>
        <div class="ws-col ws-col--price">Price</div>
        <div class="ws-col ws-col--act" />
      </div>

      <div v-if="!filtered.length" class="ws-empty">
        <div class="ws-empty__title">No workshops yet</div>
        <p class="ws-empty__msg">Create the first one to see it on the landing page.</p>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon><span>New workshop</span>
        </button>
      </div>

      <div
        v-for="item in filtered"
        :key="item.id"
        class="ws-row"
        role="row"
        @dblclick="openEdit(item)"
      >
        <div class="ws-col ws-col--main">
          <div class="ws-thumb">
            <img v-if="resolveImage(item.image)" :src="resolveImage(item.image)" :alt="item.title" />
            <v-icon v-else size="16" color="#9AA4B2">mdi-image-outline</v-icon>
          </div>
          <div class="ws-main">
            <div class="ws-main__title">{{ item.title || 'Untitled workshop' }}</div>
            <div class="ws-main__sub">
              <span v-if="item.category">{{ item.category }}</span>
              <span v-if="item.category && item.format" class="dot">·</span>
              <span v-if="item.format">{{ item.format }}</span>
            </div>
          </div>
        </div>

        <div class="ws-col ws-col--mentor">
          <div class="ws-mentor__name">{{ item.mentor || '—' }}</div>
          <div v-if="item.mentorRole" class="ws-mentor__role">{{ item.mentorRole }}</div>
        </div>

        <div class="ws-col ws-col--when">
          <div class="ws-when__d">{{ item.dateLabel || item.date || '—' }}</div>
          <div v-if="item.time || item.duration" class="ws-when__t">
            <span v-if="item.time">{{ item.time }}</span>
            <span v-if="item.time && item.duration" class="dot">·</span>
            <span v-if="item.duration">{{ item.duration }}</span>
          </div>
        </div>

        <div class="ws-col ws-col--meta">
          <span class="ws-status">
            <span class="ws-status__dot" :data-state="isUpcoming(item) ? 'live' : 'past'" />
            <span>{{ item.level || '—' }}</span>
          </span>
          <div v-if="item.seats" class="ws-meta__sub">{{ item.seats }}</div>
        </div>

        <div class="ws-col ws-col--price">
          <span class="ws-price" :class="{ 'is-free': item.isFree || Number(item.price)===0 }">
            {{ priceLabel(item) }}
          </span>
          <div v-if="item.originalPrice && !item.isFree && Number(item.price) > 0" class="ws-price__orig">
            &#8377;{{ Number(item.originalPrice).toLocaleString('en-IN') }}
          </div>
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

    <!-- Dialog -->
    <v-dialog
      v-model="dialog"
      class="adm-dialog adm-dialog--side adm-dialog--panel"
      transition="adm-side"
      scrollable
    >
      <v-card style="border-radius: 4px !important;" >
        <header class="wsd-head">
          <div class="wsd-head__crumbs">
            <span>Workshops</span>
            <v-icon size="12" color="#9AA4B2">mdi-chevron-right</v-icon>
            <span class="wsd-head__crumbs__active">
              {{ editing ? (form.title || 'Untitled') : 'New workshop' }}
            </span>
          </div>
          <h3 class="wsd-head__title">
            {{ editing ? 'Edit workshop' : 'Create workshop' }}
          </h3>
        </header>

        <div class="wsd-body">
          <!-- form -->
          <div class="wsd-form">
            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Basic information</h4>
                <p>How the workshop appears on the landing card and detail page.</p>
              </div>
              <div class="wsd-field">
                <label>Title</label>
                <v-text-field
                  v-model="form.title"
                  variant="outlined"
                  hide-details density="compact"
                  placeholder="e.g. Options Selling for Steady Monthly Income"
                />
              </div>
              <div class="wsd-field">
                <label>Description</label>
                <v-textarea
                  v-model="form.description"
                  variant="outlined"
                  rows="3" auto-grow hide-details density="compact"
                  placeholder="One-paragraph summary used on cards and the detail header."
                />
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Category</label>
                  <v-text-field v-model="form.category" variant="outlined" hide-details density="compact" placeholder="Options & F&O" />
                </div>
                <div class="wsd-field">
                  <label>Format</label>
                  <v-text-field v-model="form.format" variant="outlined" hide-details density="compact" placeholder="Online · Zoom" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Cover image</h4>
                <p>Paste the CMS image URL. Used on cards and detail pages.</p>
              </div>
              <div class="wsd-field">
                <label>Image URL</label>
                <v-text-field
                  v-model="form.image"
                  variant="outlined"
                  hide-details density="compact"
                  placeholder="https://cms.example.com/cover.jpg"
                />
              </div>
              <div class="wsd-cover-preview" :class="{ 'is-empty': !resolveImage(form.image) }">
                <img v-if="resolveImage(form.image)" :src="resolveImage(form.image)" :alt="form.title || 'Cover'" />
                <div v-else class="wsd-cover-preview__ph">
                  <v-icon size="18" color="#9AA4B2">mdi-image-outline</v-icon>
                  <span>Preview appears once a valid URL is entered</span>
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Mentor details</h4>
                <p>Shown beneath the title and in registration confirmations.</p>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Mentor name</label>
                  <v-text-field v-model="form.mentor" variant="outlined" hide-details density="compact" placeholder="e.g. Ramesh M." />
                </div>
                <div class="wsd-field">
                  <label>Mentor role</label>
                  <v-text-field v-model="form.mentorRole" variant="outlined" hide-details density="compact" placeholder="Options Strategist · 14 yrs" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Event details</h4>
                <p>When the workshop runs, who it's for, and seat capacity.</p>
              </div>
              <div class="wsd-grid wsd-grid--3">
                <div class="wsd-field">
                  <label>Date</label>
                  <v-text-field v-model="form.date" type="date" variant="outlined" hide-details density="compact" />
                </div>
                <div class="wsd-field">
                  <label>Date label</label>
                  <v-text-field v-model="form.dateLabel" variant="outlined" hide-details density="compact" placeholder="30 MAY · SAT" />
                </div>
                <div class="wsd-field">
                  <label>Time</label>
                  <v-text-field v-model="form.time" variant="outlined" hide-details density="compact" placeholder="10:00 AM IST" />
                </div>
              </div>
              <div class="wsd-grid wsd-grid--3">
                <div class="wsd-field">
                  <label>Duration</label>
                  <v-text-field v-model="form.duration" variant="outlined" hide-details density="compact" placeholder="4 hours" />
                </div>
                <div class="wsd-field">
                  <label>Level</label>
                  <v-select v-model="form.level" :items="levels" variant="outlined" hide-details density="compact" />
                </div>
                <div class="wsd-field">
                  <label>Seats</label>
                  <v-text-field v-model="form.seats" variant="outlined" hide-details density="compact" placeholder="50 max" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Pricing &amp; registration</h4>
                <p>Set price to 0 to mark the workshop as free.</p>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Price (₹)</label>
                  <v-text-field v-model.number="form.price" type="number" variant="outlined" hide-details density="compact" placeholder="0" />
                </div>
                <div class="wsd-field">
                  <label>Original price (₹) <span class="wsd-field__opt">optional</span></label>
                  <v-text-field v-model.number="form.originalPrice" type="number" variant="outlined" hide-details density="compact" />
                </div>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>CTA label</label>
                  <v-text-field v-model="form.ctaLabel" variant="outlined" hide-details density="compact" placeholder="Reserve seat" />
                </div>
                <div class="wsd-field">
                  <label>Registration URL</label>
                  <v-text-field v-model="form.registrationUrl" variant="outlined" hide-details density="compact" placeholder="#register" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Additional settings</h4>
                <p>Internal identifiers — only change if you know what you're doing.</p>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>ID <span class="wsd-field__opt">auto-generated</span></label>
                  <v-text-field
                    v-model="form.id"
                    variant="outlined"
                    hide-details density="compact"
                    :placeholder="`${itemType}-${Date.now()}`"
                    :disabled="!!editing"
                  />
                </div>
                <div class="wsd-field">
                  <label>Type</label>
                  <v-text-field v-model="form.type" variant="outlined" hide-details density="compact" disabled />
                </div>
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
              {{ editing ? 'Save changes' : 'Create workshop' }}
            </button>
          </div>
        </footer>
      </v-card>
    </v-dialog>

    <ConfirmDialog
      v-model="confirmOpen"
      :title="`Delete this ${itemType}?`"
      :message="`Removing this ${itemType} will hide it from the landing and listing pages. This action cannot be undone.`"
      :item-label="pendingDelete?.title"
      :confirm-label="`Delete ${itemType}`"
      @confirm="confirmRemove"
    />
  </section>
</template>

