<script setup>
import { ref, onMounted, computed } from 'vue'
import { registrationsApi } from '@/services/registrations'
import ConfirmDialog from './ConfirmDialog.vue'

const items = ref([])

function refresh() {
  items.value = registrationsApi.list()
}
onMounted(refresh)

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((i) =>
    [i.name, i.email, i.mobile, i.workshopTitle, i.source]
      .filter(Boolean)
      .some((v) => String(v).toLowerCase().includes(q))
  )
})

function formatDate(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })
}

function exportCsv() {
  if (!items.value.length) return
  const cols = ['createdAt', 'name', 'email', 'mobile', 'workshopTitle', 'experience', 'source']
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`
  const rows = [cols.join(',')]
  items.value.forEach((r) => rows.push(cols.map((c) => esc(r[c])).join(',')))
  const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `registrations-${new Date().toISOString().slice(0, 10)}.csv`
  a.click()
  URL.revokeObjectURL(url)
}

const confirmOpen = ref(false)
const pendingDelete = ref(null)
function remove(item) {
  pendingDelete.value = item
  confirmOpen.value = true
}
function confirmRemove() {
  if (pendingDelete.value) {
    registrationsApi.remove(pendingDelete.value.id)
    refresh()
  }
  pendingDelete.value = null
}

const clearOpen = ref(false)
function confirmClearAll() {
  registrationsApi.clear()
  refresh()
}

const sourceLabel = (s) => (s === 'dialog' ? 'Popup' : s === 'landing' ? 'Landing' : s || '—')

const today = computed(() => {
  const start = new Date(); start.setHours(0, 0, 0, 0)
  return items.value.filter((i) => i.createdAt && new Date(i.createdAt).getTime() >= start.getTime()).length
})
</script>

<template>
  <section class="ws-panel">
    <header class="ws-head">
      <div class="ws-head__left">
        <h2 class="ws-head__title">Registrations</h2>
        <p class="ws-head__sub">Submissions from the landing register form and popup.</p>
      </div>
      <div class="ws-head__right">
        <div class="ws-search">
          <v-icon size="14" class="ws-search__icon">mdi-magnify</v-icon>
          <input v-model="query" type="search" placeholder="Search by name, email, mobile" class="ws-search__input" />
        </div>
        <button class="ws-btn ws-btn--ghost" type="button" @click="refresh">
          <v-icon size="14">mdi-refresh</v-icon><span>Refresh</span>
        </button>
        <button class="ws-btn ws-btn--ghost" type="button" :disabled="!items.length" @click="exportCsv">
          <v-icon size="14">mdi-download</v-icon><span>Export CSV</span>
        </button>
        <button class="ws-btn ws-btn--danger" type="button" :disabled="!items.length" @click="clearOpen = true">
          <v-icon size="14">mdi-delete-sweep-outline</v-icon><span>Clear all</span>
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
        <span class="ws-metastrip__k">Today</span>
        <span class="ws-metastrip__v">{{ today }}</span>
      </span>
      <span class="ws-metastrip__sep" />
      <span class="ws-metastrip__item">
        <span class="ws-metastrip__k">From popup</span>
        <span class="ws-metastrip__v">{{ items.filter(i => i.source === 'dialog').length }}</span>
      </span>
    </div>

    <div class="ws-list ws-list--registrations" role="table" aria-label="Registrations">
      <div class="ws-list__head" role="row">
        <div class="ws-col">Submitted</div>
        <div class="ws-col">Name</div>
        <div class="ws-col ws-col--contact">Contact</div>
        <div class="ws-col ws-col--ws">Workshop</div>
        <div class="ws-col">Source · Actions</div>
      </div>

      <div v-if="!filtered.length" class="ws-empty">
        <div class="ws-empty__title">No registrations yet</div>
        <p class="ws-empty__msg">Submissions from the landing register form will appear here.</p>
      </div>

      <div
        v-for="item in filtered"
        :key="item.id"
        class="ws-row"
        role="row"
      >
        <div class="ws-col">
          <div class="ws-when__d">{{ formatDate(item.createdAt) }}</div>
        </div>

        <div class="ws-col">
          <div class="ws-mentor__name">{{ item.name || '—' }}</div>
          <div v-if="item.experience" class="ws-mentor__role">{{ item.experience }}</div>
        </div>

        <div class="ws-col ws-col--contact">
          <div class="ws-mentor__name">
            <a :href="`mailto:${item.email}`" class="ws-link">{{ item.email }}</a>
          </div>
          <div class="ws-mentor__role">
            <a :href="`tel:${item.mobile}`" class="ws-link">{{ item.mobile }}</a>
          </div>
        </div>

        <div class="ws-col ws-col--ws">
          <div class="ws-main__title">{{ item.workshopTitle || '—' }}</div>
        </div>

        <div class="ws-col ws-col--row-end">
          <span class="ws-tag" :data-src="item.source">{{ sourceLabel(item.source) }}</span>
          <button class="ws-iconbtn ws-iconbtn--danger" type="button" aria-label="Delete" @click="remove(item)">
            <v-icon size="15">mdi-trash-can-outline</v-icon>
          </button>
        </div>
      </div>
    </div>

    <ConfirmDialog
      v-model="confirmOpen"
      title="Delete this registration?"
      message="The submission will be permanently removed."
      :item-label="pendingDelete?.name || ''"
      confirm-label="Delete"
      @confirm="confirmRemove"
    />
    <ConfirmDialog
      v-model="clearOpen"
      title="Clear all registrations?"
      message="All saved registration entries will be permanently removed."
      confirm-label="Clear all"
      @confirm="confirmClearAll"
    />
  </section>
</template>

<style scoped>
.ws-link { color: #2563EB; text-decoration: none; }
.ws-link:hover { text-decoration: underline; }
.ws-col--row-end {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
}
.ws-btn[disabled] { opacity: 0.4; cursor: not-allowed; pointer-events: none; }
</style>
