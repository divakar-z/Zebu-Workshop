<script setup>
import { ref, computed } from 'vue'
import { useContentStore } from '@/stores/content'
import ConfirmDialog from './ConfirmDialog.vue'

const content = useContentStore()
const items = computed(() => content.updates)

const categories = ['webinar', 'speaker', 'schedule', 'highlight']

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((i) =>
    [i.title, i.body, i.category, i.link_label]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q))
  )
})

const dialog = ref(false)
const editing = ref(null)
const form = ref(blank())

function blank() {
  return {
    id: null,
    title: '',
    body: '',
    category: 'webinar',
    link_url: '',
    link_label: '',
    starts_at: '',
    ends_at: '',
    is_active: true,
    show_in_banner: true,
  }
}

function fmtDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}

function openAdd() {
  editing.value = null
  form.value = blank()
  dialog.value = true
}
function openEdit(item) {
  editing.value = item
  form.value = { ...item, starts_at: item.starts_at?.slice(0, 10) || '', ends_at: item.ends_at?.slice(0, 10) || '' }
  dialog.value = true
}
function save() {
  const payload = {
    ...form.value,
    starts_at: form.value.starts_at ? new Date(form.value.starts_at).toISOString() : null,
    ends_at: form.value.ends_at ? new Date(form.value.ends_at).toISOString() : null,
  }
  if (editing.value) {
    content.updateItem('updates', { field: 'id', value: editing.value.id }, payload)
  } else {
    payload.id = Date.now()
    content.addItem('updates', payload)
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
    content.removeItem('updates', { field: 'id', value: pendingDelete.value.id })
  }
  pendingDelete.value = null
}

function isLive(item) {
  if (!item.is_active) return false
  const now = Date.now()
  if (item.starts_at && new Date(item.starts_at).getTime() > now) return false
  if (item.ends_at && new Date(item.ends_at).getTime() < now) return false
  return true
}
</script>

<template>
  <section class="ws-panel">
    <header class="ws-head">
      <div class="ws-head__left">
        <h2 class="ws-head__title">Banners</h2>
        <p class="ws-head__sub">Announcement strips shown above the header and on the landing page.</p>
      </div>
      <div class="ws-head__right">
        <div class="ws-search">
          <v-icon size="14" class="ws-search__icon">mdi-magnify</v-icon>
          <input v-model="query" type="search" placeholder="Search banners" class="ws-search__input" />
        </div>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon>
          <span>New banner</span>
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
        <span class="ws-metastrip__k">Live now</span>
        <span class="ws-metastrip__v">{{ items.filter(isLive).length }}</span>
      </span>
      <span class="ws-metastrip__sep" />
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">In top strip</span>
        <span class="ws-metastrip__v">{{ items.filter(i => i.show_in_banner).length }}</span>
      </span>
    </div>

    <div class="ws-list ws-list--banners" role="table" aria-label="Banners">
      <div class="ws-list__head" role="row">
        <div class="ws-col">Banner</div>
        <div class="ws-col">Category</div>
        <div class="ws-col">Schedule</div>
        <div class="ws-col">Status</div>
        <div class="ws-col ws-col--act" />
      </div>

      <div v-if="!filtered.length" class="ws-empty">
        <div class="ws-empty__title">No banners yet</div>
        <p class="ws-empty__msg">Create one to announce a webinar, speaker, or schedule change.</p>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon><span>New banner</span>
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
          <div class="ws-main">
            <div class="ws-main__title">{{ item.title || 'Untitled banner' }}</div>
            <div v-if="item.body" class="ws-main__multiline">{{ item.body }}</div>
          </div>
        </div>

        <div class="ws-col">
          <span class="ws-tag">{{ item.category || '—' }}</span>
        </div>

        <div class="ws-col">
          <div class="ws-when__d">{{ fmtDate(item.starts_at) }}</div>
          <div class="ws-when__t">until {{ fmtDate(item.ends_at) }}</div>
        </div>

        <div class="ws-col">
          <span class="ws-status">
            <span class="ws-status__dot" :data-state="isLive(item) ? 'live' : 'past'" />
            <span>{{ isLive(item) ? 'Live' : item.is_active ? 'Scheduled' : 'Inactive' }}</span>
          </span>
          <div v-if="item.show_in_banner" class="ws-meta__sub">In top strip</div>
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
            <span>Banners</span>
            <v-icon size="12" color="#9AA4B2">mdi-chevron-right</v-icon>
            <span class="wsd-head__crumbs__active">{{ editing ? (form.title || 'Untitled') : 'New banner' }}</span>
          </div>
          <h3 class="wsd-head__title">{{ editing ? 'Edit banner' : 'Create banner' }}</h3>
        </header>

        <div class="wsd-body">
          <div class="wsd-form">
            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Content</h4>
                <p>What the banner says and where it links.</p>
              </div>
              <div class="wsd-field">
                <label>Title</label>
                <v-text-field v-model="form.title" variant="outlined" hide-details density="compact" placeholder="e.g. New webinar this Saturday" />
              </div>
              <div class="wsd-field">
                <label>Body</label>
                <v-textarea v-model="form.body" variant="outlined" rows="2" auto-grow hide-details density="compact" placeholder="Short supporting line" />
              </div>
              <div class="wsd-field">
                <label>Category</label>
                <v-select v-model="form.category" :items="categories" variant="outlined" hide-details density="compact" />
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Link URL</label>
                  <v-text-field v-model="form.link_url" variant="outlined" hide-details density="compact" placeholder="#register" />
                </div>
                <div class="wsd-field">
                  <label>Link label</label>
                  <v-text-field v-model="form.link_label" variant="outlined" hide-details density="compact" placeholder="Register free" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Schedule</h4>
                <p>When the banner becomes visible and when it expires.</p>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Starts at</label>
                  <v-text-field v-model="form.starts_at" type="date" variant="outlined" hide-details density="compact" />
                </div>
                <div class="wsd-field">
                  <label>Ends at</label>
                  <v-text-field v-model="form.ends_at" type="date" variant="outlined" hide-details density="compact" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Visibility</h4>
                <p>Toggle the banner on/off and choose where it appears.</p>
              </div>
              <div class="wsd-field">
                <label>Active</label>
                <v-switch v-model="form.is_active" color="primary" hide-details inset density="compact" />
                <div class="wsd-field__hint">Inactive banners are hidden everywhere.</div>
              </div>
              <div class="wsd-field">
                <label>Show in top strip</label>
                <v-switch v-model="form.show_in_banner" color="primary" hide-details inset density="compact" />
                <div class="wsd-field__hint">Display in the rotating banner above the header.</div>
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
              {{ editing ? 'Save changes' : 'Create banner' }}
            </button>
          </div>
        </footer>
      </v-card>
    </v-dialog>

    <ConfirmDialog
      v-model="confirmOpen"
      title="Delete this banner?"
      message="This banner will be removed from every page. This action cannot be undone."
      :item-label="pendingDelete?.title"
      confirm-label="Delete banner"
      @confirm="confirmRemove"
    />
  </section>
</template>
