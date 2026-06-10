<script setup>
import { ref, computed } from 'vue'
import { useContentStore } from '@/stores/content'
import ConfirmDialog from './ConfirmDialog.vue'

const content = useContentStore()
const items = computed(() => content.speakers)

const query = ref('')
const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return items.value
  return items.value.filter((i) =>
    [i.name, i.role, ...(i.tags || [])].filter(Boolean).some((v) => String(v).toLowerCase().includes(q))
  )
})

const dialog = ref(false)
const editing = ref(null)
const form = ref(blank())
const tagsText = ref('')

function blank() {
  return { id: '', name: '', initials: '', role: '', experienceYears: 1, bio: '', tags: [], accent: '#0B5FFF', imageUrl: '' }
}
function initialsOf(name) {
  return (name || '').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
}
function openAdd() {
  editing.value = null
  form.value = blank()
  tagsText.value = ''
  dialog.value = true
}
function openEdit(item) {
  editing.value = item
  form.value = { ...item, tags: [...(item.tags || [])] }
  tagsText.value = (item.tags || []).join(', ')
  dialog.value = true
}
function save() {
  const payload = { ...form.value }
  payload.tags = tagsText.value.split(',').map((t) => t.trim()).filter(Boolean)
  payload.experienceYears = Number(payload.experienceYears) || 0
  if (!payload.initials) payload.initials = initialsOf(payload.name)
  if (editing.value) {
    content.updateItem('speakers', { field: 'id', value: editing.value.id }, payload)
  } else {
    if (!payload.id) payload.id = `speaker-${Date.now()}`
    content.addItem('speakers', payload)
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
    content.removeItem('speakers', { field: 'id', value: pendingDelete.value.id })
  }
  pendingDelete.value = null
}

const totalYears = computed(() => items.value.reduce((a, i) => a + (Number(i.experienceYears) || 0), 0))
</script>

<template>
  <section class="ws-panel">
    <header class="ws-head">
      <div class="ws-head__left">
        <h2 class="ws-head__title">Speakers &amp; mentors</h2>
        <p class="ws-head__sub">Roster shown in the “Learn from traders” section.</p>
      </div>
      <div class="ws-head__right">
        <div class="ws-search">
          <v-icon size="14" class="ws-search__icon">mdi-magnify</v-icon>
          <input v-model="query" type="search" placeholder="Search speakers" class="ws-search__input" />
        </div>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon>
          <span>New speaker</span>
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
        <span class="ws-metastrip__k">Combined experience</span>
        <span class="ws-metastrip__v">{{ totalYears }} yrs</span>
      </span>
    </div>

    <div class="ws-list ws-list--speakers" role="table" aria-label="Speakers">
      <div class="ws-list__head" role="row">
        <div class="ws-col ws-col--main">Speaker</div>
        <div class="ws-col">Role</div>
        <div class="ws-col">Experience</div>
        <div class="ws-col ws-col--tags">Tags</div>
        <div class="ws-col ws-col--act" />
      </div>

      <div v-if="!filtered.length" class="ws-empty">
        <div class="ws-empty__title">No speakers yet</div>
        <p class="ws-empty__msg">Add a mentor to populate the speakers carousel.</p>
        <button class="ws-btn ws-btn--primary" type="button" @click="openAdd">
          <v-icon size="14">mdi-plus</v-icon><span>New speaker</span>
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
          <div class="ws-thumb ws-thumb--round" :style="`background:${item.accent || '#1F2937'}; color:#fff; font-weight: 700; font-size:0.78rem;`">
            <span>{{ item.initials || initialsOf(item.name) }}</span>
          </div>
          <div class="ws-main">
            <div class="ws-main__title">{{ item.name || 'Unnamed' }}</div>
            <div v-if="item.bio" class="ws-main__multiline">{{ item.bio }}</div>
          </div>
        </div>

        <div class="ws-col">
          <div class="ws-mentor__name">{{ item.role || '—' }}</div>
        </div>

        <div class="ws-col">
          <div class="ws-when__d">{{ item.experienceYears || 0 }} yrs</div>
        </div>

        <div class="ws-col ws-col--tags">
          <div class="ws-tags">
            <span v-for="t in (item.tags || []).slice(0, 4)" :key="t" class="ws-tag">{{ t }}</span>
            <span v-if="!(item.tags || []).length">—</span>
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

    <v-dialog
      v-model="dialog"
      class="adm-dialog adm-dialog--side adm-dialog--panel"
      transition="adm-side"
      scrollable
    >
      <v-card>
        <header class="wsd-head">
          <div class="wsd-head__crumbs">
            <span>Speakers</span>
            <v-icon size="12" color="#9AA4B2">mdi-chevron-right</v-icon>
            <span class="wsd-head__crumbs__active">{{ editing ? (form.name || 'Untitled') : 'New speaker' }}</span>
          </div>
          <h3 class="wsd-head__title">{{ editing ? 'Edit speaker' : 'Create speaker' }}</h3>
        </header>

        <div class="wsd-body">
          <div class="wsd-form">
            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Identity</h4>
                <p>Name, role and years of experience.</p>
              </div>
              <div class="wsd-field">
                <label>Full name</label>
                <v-text-field v-model="form.name" variant="outlined" hide-details density="compact" placeholder="e.g. Ramesh M." />
              </div>
              <div class="wsd-field">
                <label>Role</label>
                <v-text-field v-model="form.role" variant="outlined" hide-details density="compact" placeholder="Options Strategist" />
              </div>
              <div class="wsd-grid wsd-grid--3">
                <div class="wsd-field">
                  <label>Initials</label>
                  <v-text-field v-model="form.initials" variant="outlined" hide-details density="compact" placeholder="RM" />
                </div>
                <div class="wsd-field">
                  <label>Years</label>
                  <v-text-field v-model.number="form.experienceYears" type="number" variant="outlined" hide-details density="compact" />
                </div>
                <div class="wsd-field">
                  <label>Accent</label>
                  <v-text-field v-model="form.accent" variant="outlined" hide-details density="compact" placeholder="#0B5FFF" />
                </div>
              </div>
            </section>

            <section class="wsd-sec">
              <div class="wsd-sec__head">
                <h4>Profile</h4>
                <p>Short bio and badge tags shown on the card.</p>
              </div>
              <div class="wsd-field">
                <label>Image URL <span class="wsd-field__opt">optional</span></label>
                <v-text-field v-model="form.imageUrl" variant="outlined" hide-details density="compact" placeholder="https://…/photo.jpg" />
                <div v-if="form.imageUrl" class="wsd-img-preview">
                  <img :src="form.imageUrl" :alt="form.name || 'Speaker photo'" @error="(e) => (e.target.style.display = 'none')" />
                </div>
              </div>
              <div class="wsd-field">
                <label>Bio</label>
                <v-textarea v-model="form.bio" variant="outlined" rows="3" auto-grow hide-details density="compact" placeholder="One-paragraph background and credentials." />
              </div>
              <div class="wsd-field">
                <label>Tags <span class="wsd-field__opt">comma-separated</span></label>
                <v-text-field v-model="tagsText" variant="outlined" hide-details density="compact" placeholder="NSE-012, OPN-12" />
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
              {{ editing ? 'Save changes' : 'Create speaker' }}
            </button>
          </div>
        </footer>
      </v-card>
    </v-dialog>

    <ConfirmDialog
      v-model="confirmOpen"
      title="Remove this speaker?"
      message="The mentor profile will be removed from the speakers carousel. This action cannot be undone."
      :item-label="pendingDelete?.name"
      confirm-label="Remove speaker"
      @confirm="confirmRemove"
    />
  </section>
</template>

<style scoped>
.wsd-img-preview {
  margin-top: 8px;
  width: 64px; height: 64px;
  border-radius: 50%;
  overflow: hidden;
  border: 1px solid var(--ws-border, #E6E8EE);
  background: var(--ws-bg-soft, #FAFBFC);
}
.wsd-img-preview img { width: 100%; height: 100%; object-fit: cover; display: block; }
</style>
