<script setup>
import { ref, computed } from 'vue'
import { useContentStore } from '@/stores/content'
import ConfirmDialog from './ConfirmDialog.vue'

const content = useContentStore()
const items = computed(() => content.modules)

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((i) =>
    [i.title, i.mentor, i.category, i.duration].filter(Boolean).some((v) => String(v).toLowerCase().includes(q))
  )
})

const dialog = ref(false)
const editing = ref(null)
const form = ref(blank())

function blank() {
  return { id: '', title: '', mentor: '', duration: '', category: '', youtubeId: '', publishedAt: new Date().toISOString().slice(0, 10) }
}
function thumb(id) {
  return id ? `https://img.youtube.com/vi/${id}/mqdefault.jpg` : ''
}
function fmtDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })
}
function openAdd() { editing.value = null; form.value = blank(); dialog.value = true }
function openEdit(item) { editing.value = item; form.value = { ...item }; dialog.value = true }
function save() {
  const payload = { ...form.value }
  if (editing.value) {
    content.updateItem('modules', { field: 'id', value: editing.value.id }, payload)
  } else {
    if (!payload.id) payload.id = `m-${Date.now()}`
    content.addItem('modules', payload)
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
    content.removeItem('modules', { field: 'id', value: pendingDelete.value.id })
  }
  pendingDelete.value = null
}
</script>

<template>
  <section class="ws-panel">
    <header class="ws-head">
      <div class="ws-head__left">
        <h2 class="ws-head__title">Highlights</h2>
        <p class="ws-head__sub">YouTube videos shown in the Highlights / Modules section.</p>
      </div>
      <div class="ws-head__right">
        <div class="ws-search">
          <v-icon size="14" class="ws-search__icon">mdi-magnify</v-icon>
          <input v-model="query" type="search" placeholder="Search videos" class="ws-search__input" />
        </div>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon>
          <span>New video</span>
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
        <span class="ws-metastrip__k">Categories</span>
        <span class="ws-metastrip__v">{{ new Set(items.map(i => i.category).filter(Boolean)).size }}</span>
      </span>
    </div>

    <div class="ws-list ws-list--highlights" role="table" aria-label="Highlights">
      <div class="ws-list__head" role="row">
        <div class="ws-col ws-col--main">Video</div>
        <div class="ws-col">Mentor</div>
        <div class="ws-col">Category</div>
        <div class="ws-col">Published</div>
        <div class="ws-col ws-col--act" />
      </div>

      <div v-if="!filtered.length" class="ws-empty">
        <div class="ws-empty__title">No videos yet</div>
        <p class="ws-empty__msg">Add a YouTube video ID to feature it in Highlights.</p>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon><span>New video</span>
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
            <img v-if="item.youtubeId" :src="thumb(item.youtubeId)" :alt="item.title" />
            <v-icon v-else size="16" color="#9AA4B2">mdi-youtube</v-icon>
          </div>
          <div class="ws-main">
            <div class="ws-main__title">{{ item.title || 'Untitled video' }}</div>
            <div v-if="item.duration" class="ws-main__sub">
              <v-icon size="11" color="#9AA4B2">mdi-clock-outline</v-icon>
              <span>{{ item.duration }}</span>
            </div>
          </div>
        </div>

        <div class="ws-col">
          <div class="ws-mentor__name">{{ item.mentor || '—' }}</div>
        </div>

        <div class="ws-col">
          <span v-if="item.category" class="ws-tag">{{ item.category }}</span>
          <span v-else>—</span>
        </div>

        <div class="ws-col">
          <div class="ws-when__d">{{ fmtDate(item.publishedAt) }}</div>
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
            <span>Highlights</span>
            <v-icon size="12" color="#9AA4B2">mdi-chevron-right</v-icon>
            <span class="wsd-head__crumbs__active">{{ editing ? (form.title || 'Untitled') : 'New video' }}</span>
          </div>
          <h3 class="wsd-head__title">{{ editing ? 'Edit video' : 'Create video' }}</h3>
        </header>

        <div class="wsd-body">
          <div class="wsd-form">
            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Video details</h4>
                <p>Title, mentor, category and published date.</p>
              </div>
              <div class="wsd-field">
                <label>Title</label>
                <v-text-field v-model="form.title" variant="outlined" hide-details density="compact" placeholder="e.g. The Mindset Behind Profitable Traders" />
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Mentor</label>
                  <v-text-field v-model="form.mentor" variant="outlined" hide-details density="compact" placeholder="e.g. Arjun K." />
                </div>
                <div class="wsd-field">
                  <label>Duration</label>
                  <v-text-field v-model="form.duration" variant="outlined" hide-details density="compact" placeholder="1h 32m" />
                </div>
              </div>
              <div class="wsd-grid wsd-grid--2">
                <div class="wsd-field">
                  <label>Category</label>
                  <v-text-field v-model="form.category" variant="outlined" hide-details density="compact" placeholder="Mindset" />
                </div>
                <div class="wsd-field">
                  <label>Published</label>
                  <v-text-field v-model="form.publishedAt" type="date" variant="outlined" hide-details density="compact" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>YouTube source</h4>
                <p>Paste only the video ID (the part after <code>?v=</code> in the URL).</p>
              </div>
              <div class="wsd-field">
                <label>YouTube video ID</label>
                <v-text-field v-model="form.youtubeId" variant="outlined" hide-details density="compact" placeholder="dQw4w9WgXcQ" />
              </div>
              <div class="wsd-cover-preview wsd-cover-preview--video" :class="{ 'is-empty': !form.youtubeId }">
                <img v-if="form.youtubeId" :src="thumb(form.youtubeId)" :alt="form.title || 'Preview'" />
                <div v-else class="wsd-cover-preview__ph">
                  <v-icon size="18" color="#9AA4B2">mdi-youtube</v-icon>
                  <span>Thumbnail appears once a valid ID is entered</span>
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
              {{ editing ? 'Save changes' : 'Create video' }}
            </button>
          </div>
        </footer>
      </v-card>
    </v-dialog>

    <ConfirmDialog
      v-model="confirmOpen"
      title="Delete this video?"
      message="The video will be removed from the Highlights section. This action cannot be undone."
      :item-label="pendingDelete?.title"
      confirm-label="Delete video"
      @confirm="confirmRemove"
    />
  </section>
</template>
