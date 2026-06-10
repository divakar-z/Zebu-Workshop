<script setup>
import { computed, ref, onMounted } from 'vue'
import { useContentStore } from '@/stores/content'
import { registrationsApi } from '@/services/registrations'

const emit = defineEmits(['navigate'])

const content = useContentStore()
const regs = ref([])
onMounted(() => { regs.value = registrationsApi.list() })

const DAYS = 14

function startOfDay(d) { const x = new Date(d); x.setHours(0, 0, 0, 0); return x }

const dayBuckets = computed(() => {
  const today = startOfDay(new Date())
  const buckets = []
  for (let i = DAYS - 1; i >= 0; i--) {
    const d = new Date(today); d.setDate(today.getDate() - i)
    buckets.push({ date: d, count: 0 })
  }
  regs.value.forEach((r) => {
    if (!r.createdAt) return
    const t = startOfDay(r.createdAt).getTime()
    const b = buckets.find((b) => b.date.getTime() === t)
    if (b) b.count++
  })
  return buckets
})

const maxDay = computed(() => Math.max(1, ...dayBuckets.value.map((b) => b.count)))
const totalLastDays = computed(() => dayBuckets.value.reduce((s, b) => s + b.count, 0))
const prevWeek = computed(() => dayBuckets.value.slice(0, 7).reduce((s, b) => s + b.count, 0))
const thisWeek = computed(() => dayBuckets.value.slice(7).reduce((s, b) => s + b.count, 0))
const wowDelta = computed(() => {
  if (!prevWeek.value && !thisWeek.value) return 0
  if (!prevWeek.value) return 100
  return Math.round(((thisWeek.value - prevWeek.value) / prevWeek.value) * 100)
})

// Donut: registration sources
const sourceBreakdown = computed(() => {
  const map = { landing: 0, dialog: 0, other: 0 }
  regs.value.forEach((r) => {
    if (r.source === 'landing') map.landing++
    else if (r.source === 'dialog') map.dialog++
    else map.other++
  })
  const total = map.landing + map.dialog + map.other
  return [
    { label: 'Landing form', value: map.landing, color: '#2563EB' },
    { label: 'Popup form',   value: map.dialog,  color: '#F59E0B' },
    { label: 'Other',        value: map.other,   color: '#94A3B8' },
  ].map((s) => ({ ...s, pct: total ? (s.value / total) * 100 : 0 }))
})
const sourceTotal = computed(() => sourceBreakdown.value.reduce((s, x) => s + x.value, 0))

// Donut path math — accumulated percentages, used for stroke-dasharray offsets
const donutSegments = computed(() => {
  const C = 2 * Math.PI * 40 // circumference for r=40
  let acc = 0
  return sourceBreakdown.value
    .filter((s) => s.value > 0)
    .map((s) => {
      const len = (s.pct / 100) * C
      const seg = { ...s, dash: `${len} ${C - len}`, offset: -((acc / 100) * C) }
      acc += s.pct
      return seg
    })
})

// Content breakdown bars
const contentMix = computed(() => {
  const rows = [
    { key: 'workshops',  label: 'Workshops',    value: content.workshops.length,    color: '#2563EB' },
    { key: 'webinars',   label: 'Webinars',     value: content.webinars.length,     color: '#0EA5E9' },
    { key: 'highlights', label: 'Highlights',   value: content.modules.length,      color: '#8B5CF6' },
    { key: 'speakers',   label: 'Speakers',     value: content.speakers.length,     color: '#10B981' },
    { key: 'feedback',   label: 'Testimonials', value: content.testimonials.length, color: '#F59E0B' },
    { key: 'banners',    label: 'Banners',      value: content.updates.length,      color: '#EF4444' },
  ]
  const max = Math.max(1, ...rows.map((r) => r.value))
  return rows.map((r) => ({ ...r, pct: (r.value / max) * 100 }))
})

// Rating distribution (1-5 stars)
const ratingDist = computed(() => {
  const buckets = [0, 0, 0, 0, 0]
  content.testimonials.forEach((t) => {
    const r = Math.max(1, Math.min(5, Number(t.rating) || 0))
    buckets[r - 1]++
  })
  const max = Math.max(1, ...buckets)
  return buckets
    .map((count, i) => ({ stars: i + 1, count, pct: (count / max) * 100 }))
    .reverse()
})

// Sparkline points (last 14 days) as SVG path
const sparkPath = computed(() => {
  const w = 100, h = 28
  const pts = dayBuckets.value.map((b, i) => {
    const x = (i / (DAYS - 1)) * w
    const y = h - (b.count / maxDay.value) * h
    return [x, y]
  })
  if (!pts.length) return ''
  const head = `M ${pts[0][0]} ${pts[0][1]}`
  const tail = pts.slice(1).map(([x, y]) => `L ${x} ${y}`).join(' ')
  return `${head} ${tail}`
})
const sparkArea = computed(() => `${sparkPath.value} L 100 28 L 0 28 Z`)

// KPI tiles
const kpis = computed(() => ([
  {
    key: 'registrations',
    label: 'Registrations',
    value: regs.value.length,
    sub: `${totalLastDays.value} in last ${DAYS} days`,
    delta: wowDelta.value,
    icon: 'mdi-account-multiple-plus-outline',
    accent: '#2563EB',
  },
  {
    key: 'workshops',
    label: 'Workshops',
    value: content.workshops.length,
    sub: `${content.workshops.filter((w) => !w.isFree && Number(w.price) > 0).length} paid`,
    icon: 'mdi-school-outline',
    accent: '#0EA5E9',
  },
  {
    key: 'webinars',
    label: 'Free webinars',
    value: content.webinars.length,
    sub: 'Live & upcoming',
    icon: 'mdi-video-outline',
    accent: '#8B5CF6',
  },
  {
    key: 'banners',
    label: 'Active banners',
    value: content.updates.filter((u) => u.is_active).length,
    sub: `${content.updates.filter((u) => u.show_in_banner).length} in top strip`,
    icon: 'mdi-bullhorn-outline',
    accent: '#F59E0B',
  },
]))

const recentRegs = computed(() => regs.value.slice(0, 6))

function fmtShort(iso) {
  if (!iso) return ''
  const d = new Date(iso)
  return d.toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })
}
function dayLabel(d) {
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}
function weekdayLabel(d) {
  return d.toLocaleDateString('en-IN', { weekday: 'short' })
}

function go(key) { emit('navigate', key) }
</script>

<template>
  <div class="dash">
    <!-- KPI row -->
    <div class="dash-kpis">
      <button
        v-for="k in kpis"
        :key="k.key"
        class="kpi"
        type="button"
        :style="`--kpi-accent:${k.accent}`"
        @click="go(k.key)"
      >
        <div class="kpi__row">
          <span class="kpi__icon"><v-icon size="16">{{ k.icon }}</v-icon></span>
          <span class="kpi__label">{{ k.label }}</span>
        </div>
        <div class="kpi__value">{{ k.value.toLocaleString('en-IN') }}</div>
        <div class="kpi__foot">
          <span class="kpi__sub">{{ k.sub }}</span>
          <span v-if="k.delta !== undefined" class="kpi__delta" :data-dir="k.delta >= 0 ? 'up' : 'down'">
            <v-icon size="11">{{ k.delta >= 0 ? 'mdi-trending-up' : 'mdi-trending-down' }}</v-icon>
            {{ Math.abs(k.delta) }}%
          </span>
        </div>
        <!-- Sparkline only on the registrations KPI -->
        <svg v-if="k.key === 'registrations'" class="kpi__spark" viewBox="0 0 100 28" preserveAspectRatio="none">
          <defs>
            <linearGradient :id="`spark-${k.key}`" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" :stop-color="k.accent" stop-opacity="0.32" />
              <stop offset="100%" :stop-color="k.accent" stop-opacity="0" />
            </linearGradient>
          </defs>
          <path :d="sparkArea" :fill="`url(#spark-${k.key})`" />
          <path :d="sparkPath" :stroke="k.accent" stroke-width="1.4" fill="none" class="spark-line" />
        </svg>
      </button>
    </div>

    <!-- Charts row -->
    <div class="dash-grid">
      <!-- Bar chart -->
      <section class="dash-card dash-card--wide">
        <header class="dash-card__head">
          <div>
            <h3 class="dash-card__title">Registrations over time</h3>
            <p class="dash-card__sub">Last {{ DAYS }} days · {{ totalLastDays }} total submissions</p>
          </div>
          <div class="dash-legend">
            <span class="dash-legend__dot" style="background:#2563EB" /> Submissions
          </div>
        </header>
        <div class="bars">
          <div
            v-for="(b, i) in dayBuckets"
            :key="i"
            class="bar"
            :style="`--bar-h:${(b.count / maxDay) * 100}%; --bar-i:${i};`"
            :title="`${dayLabel(b.date)} — ${b.count} registrations`"
          >
            <span class="bar__val" v-if="b.count">{{ b.count }}</span>
            <span class="bar__fill" />
          </div>
        </div>
        <div class="bars-axis">
          <span v-for="(b, i) in dayBuckets" :key="i" class="bars-axis__tick">
            {{ i % 2 === 0 ? weekdayLabel(b.date) : '' }}
          </span>
        </div>
      </section>

      <!-- Donut: registration sources -->
      <section class="dash-card">
        <header class="dash-card__head">
          <div>
            <h3 class="dash-card__title">Registration source</h3>
            <p class="dash-card__sub">Where signups come from</p>
          </div>
        </header>
        <div class="donut-wrap">
          <svg class="donut" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" stroke="#EEF1F7" stroke-width="14" fill="none" />
            <g v-if="sourceTotal" transform="rotate(-90 50 50)">
              <circle
                v-for="(seg, i) in donutSegments"
                :key="i"
                cx="50" cy="50" r="40"
                :stroke="seg.color"
                stroke-width="14"
                fill="none"
                :stroke-dasharray="seg.dash"
                :stroke-dashoffset="seg.offset"
                class="donut-seg"
                :style="`--seg-i:${i}`"
              />
            </g>
            <text x="50" y="48" text-anchor="middle" class="donut__val">{{ sourceTotal }}</text>
            <text x="50" y="60" text-anchor="middle" class="donut__lbl">total</text>
          </svg>
          <ul class="donut-legend">
            <li v-for="s in sourceBreakdown" :key="s.label">
              <span class="donut-legend__dot" :style="`background:${s.color}`" />
              <span class="donut-legend__lbl">{{ s.label }}</span>
              <span class="donut-legend__val">{{ s.value }}</span>
              <span class="donut-legend__pct">{{ Math.round(s.pct) }}%</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- Content mix -->
      <section class="dash-card">
        <header class="dash-card__head">
          <div>
            <h3 class="dash-card__title">Content library</h3>
            <p class="dash-card__sub">Counts across the CMS</p>
          </div>
        </header>
        <ul class="hbars">
          <li v-for="(row, i) in contentMix" :key="row.key" :style="`--row-i:${i}`">
            <button class="hbar" type="button" @click="go(row.key)">
              <span class="hbar__lbl">{{ row.label }}</span>
              <span class="hbar__track">
                <span class="hbar__fill" :style="`--fill:${row.pct}%; background:${row.color}`" />
              </span>
              <span class="hbar__val">{{ row.value }}</span>
            </button>
          </li>
        </ul>
      </section>

      <!-- Rating distribution -->
      <section class="dash-card">
        <header class="dash-card__head">
          <div>
            <h3 class="dash-card__title">Testimonial ratings</h3>
            <p class="dash-card__sub">Star distribution across feedback</p>
          </div>
        </header>
        <ul class="hbars hbars--rating">
          <li v-for="(r, i) in ratingDist" :key="r.stars" :style="`--row-i:${i}`">
            <div class="hbar hbar--static">
              <span class="hbar__lbl">
                <v-icon size="12" color="#F59E0B">mdi-star</v-icon>
                {{ r.stars }}
              </span>
              <span class="hbar__track">
                <span class="hbar__fill" :style="`--fill:${r.pct}%; background:linear-gradient(90deg,#F59E0B,#F97316)`" />
              </span>
              <span class="hbar__val">{{ r.count }}</span>
            </div>
          </li>
        </ul>
      </section>

      <!-- Recent registrations feed -->
      <section class="dash-card dash-card--wide">
        <header class="dash-card__head">
          <div>
            <h3 class="dash-card__title">Recent registrations</h3>
            <p class="dash-card__sub">Latest {{ recentRegs.length }} submissions</p>
          </div>
          <button class="dash-link" type="button" @click="go('registrations')">
            View all
            <v-icon size="12">mdi-arrow-right</v-icon>
          </button>
        </header>
        <div v-if="!recentRegs.length" class="dash-empty">
          <v-icon size="22" color="#9AA4B2">mdi-inbox-outline</v-icon>
          <span>No registrations yet — submissions appear here in real time.</span>
        </div>
        <ul v-else class="feed">
          <li v-for="(r, i) in recentRegs" :key="r.id" :style="`--row-i:${i}`">
            <span class="feed__avatar">{{ (r.name || '?').charAt(0).toUpperCase() }}</span>
            <div class="feed__body">
              <div class="feed__title">{{ r.name || 'Anonymous' }}</div>
              <div class="feed__sub">
                <span v-if="r.workshopTitle">{{ r.workshopTitle }}</span>
                <span v-else>General interest</span>
                <span class="dot">·</span>
                <span>{{ r.source === 'dialog' ? 'Popup' : r.source === 'landing' ? 'Landing' : '—' }}</span>
              </div>
            </div>
            <time class="feed__time">{{ fmtShort(r.createdAt) }}</time>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<style scoped>
.dash {
  display: flex; flex-direction: column; gap: 20px;
  color: #0B1F4D;
}

/* ===== KPI tiles ===== */
.dash-kpis {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 14px;
}
.kpi {
  position: relative;
  background: #FFFFFF;
  border: 1px solid #E5E8F0;
  border-radius: 10px;
  padding: 16px 16px 14px;
  display: flex; flex-direction: column; gap: 6px;
  text-align: left;
  font: inherit;
  cursor: pointer;
  overflow: hidden;
  animation: kpiIn 0.4s ease both;
}
.kpi:nth-child(1) { animation-delay: 0.02s; }
.kpi:nth-child(2) { animation-delay: 0.08s; }
.kpi:nth-child(3) { animation-delay: 0.14s; }
.kpi:nth-child(4) { animation-delay: 0.20s; }

.kpi__row { display: flex; align-items: center; gap: 8px; }
.kpi__icon {
  width: 26px; height: 26px;
  border-radius: 6px;
  display: inline-flex; align-items: center; justify-content: center;
  background: color-mix(in srgb, var(--kpi-accent) 12%, transparent);
  color: var(--kpi-accent);
}
.kpi__label {
  font-size: 0.74rem; color: #6B7280; font-weight: 700;
  text-transform: uppercase; letter-spacing: 0.08em;
}
.kpi__value {
  font-size: 1.9rem; font-weight: 700; line-height: 1;
  letter-spacing: -0.02em; color: #0B1F4D;
  margin-top: 2px;
}
.kpi__foot {
  display: flex; align-items: center; justify-content: space-between; gap: 8px;
  margin-top: 2px;
}
.kpi__sub { font-size: 0.74rem; color: #6B7280; }
.kpi__delta {
  display: inline-flex; align-items: center; gap: 3px;
  font-size: 0.7rem; font-weight: 700;
  padding: 2px 6px;
  border-radius: 999px;
}
.kpi__delta[data-dir="up"]   { background: #ECFDF5; color: #047857; }
.kpi__delta[data-dir="down"] { background: #FEF2F2; color: #B91C1C; }

.kpi__spark {
  margin-top: 8px;
  width: 100%; height: 36px;
  display: block;
}
.spark-line {
  stroke-dasharray: 200;
  stroke-dashoffset: 200;
  animation: dashIn 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s forwards;
}

/* ===== Card grid ===== */
.dash-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 16px;
}
.dash-card {
  grid-column: span 6;
  background: #FFFFFF;
  border: 1px solid #E5E8F0;
  border-radius: 10px;
  padding: 18px 20px 16px;
  display: flex; flex-direction: column; gap: 14px;
  animation: kpiIn 0.4s ease both;
  animation-delay: 0.18s;
}
.dash-card--wide { grid-column: span 12; }
@media (min-width: 1100px) {
  .dash-card--wide { grid-column: span 8; }
  .dash-card { grid-column: span 4; }
}

.dash-card__head {
  display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
}
.dash-card__title {
  font-size: 0.95rem; font-weight: 700; color: #0B1F4D; margin: 0;
  letter-spacing: -0.005em;
}
.dash-card__sub {
  font-size: 0.78rem; color: #6B7280; margin: 4px 0 0;
}
.dash-legend {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 0.74rem; color: #6B7280;
}
.dash-legend__dot {
  width: 8px; height: 8px; border-radius: 2px; display: inline-block;
}
.dash-link {
  background: none; border: none; cursor: pointer; font: inherit;
  display: inline-flex; align-items: center; gap: 4px;
  color: #2563EB; font-size: 0.78rem; font-weight: 700;
  padding: 4px 6px; border-radius: 6px;
}
.dash-link:hover { background: #EFF6FF; }

/* ===== Bar chart ===== */
.bars {
  display: grid;
  grid-template-columns: repeat(14, 1fr);
  gap: 4px;
  align-items: end;
  height: 180px;
  padding-top: 18px;
}
.bar {
  position: relative;
  display: flex; align-items: flex-end; justify-content: center;
  height: 100%;
}
.bar__fill {
  display: block;
  width: 70%;
  max-width: 28px;
  height: var(--bar-h);
  min-height: 2px;
  background: linear-gradient(180deg, #3B82F6 0%, #2563EB 100%);
  border-radius: 4px 4px 0 0;
  transform-origin: bottom;
  animation: barRise 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--bar-i) * 0.04s);
  transition: filter 0.15s ease;
}
.bar:hover .bar__fill { filter: brightness(1.1); }
.bar__val {
  position: absolute;
  top: -2px;
  font-size: 0.66rem;
  color: #4B5563;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  opacity: 0;
  animation: fadeIn 0.4s ease forwards;
  animation-delay: calc(var(--bar-i) * 0.04s + 0.55s);
}
.bars-axis {
  display: grid;
  grid-template-columns: repeat(14, 1fr);
  gap: 4px;
  font-size: 0.66rem;
  color: #9AA4B2;
  text-align: center;
  font-weight: 500;
}

/* ===== Donut ===== */
.donut-wrap {
  display: grid;
  grid-template-columns: 140px 1fr;
  gap: 18px;
  align-items: center;
}
.donut { width: 140px; height: 140px; }
.donut-seg {
  transition: stroke-width 0.15s ease;
  stroke-dashoffset: var(--seg-init, 0);
  animation: donutIn 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--seg-i) * 0.1s + 0.1s);
}
.donut-seg:hover { stroke-width: 16; }
.donut__val {
  font-size: 1.3rem; font-weight: 700; fill: #0B1F4D;
  font-family: 'tenon';
}
.donut__lbl {
  font-size: 0.5rem; fill: #9AA4B2;
  text-transform: uppercase; letter-spacing: 0.08em; font-weight: 700;
}
.donut-legend {
  list-style: none; padding: 0; margin: 0;
  display: flex; flex-direction: column; gap: 8px;
}
.donut-legend li {
  display: grid;
  grid-template-columns: 10px 1fr auto auto;
  gap: 8px; align-items: center;
  font-size: 0.8rem;
}
.donut-legend__dot { width: 10px; height: 10px; border-radius: 3px; }
.donut-legend__lbl { color: #4B5563; }
.donut-legend__val { color: #0B1F4D; font-weight: 700; font-variant-numeric: tabular-nums; }
.donut-legend__pct { color: #9AA4B2; font-size: 0.74rem; font-variant-numeric: tabular-nums; }

/* ===== Horizontal bars ===== */
.hbars { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.hbar {
  display: grid;
  grid-template-columns: 96px 1fr 36px;
  gap: 10px;
  align-items: center;
  width: 100%;
  background: none; border: none; padding: 4px 0;
  font: inherit; text-align: left; cursor: pointer;
  border-radius: 4px;
}
.hbar--static { cursor: default; }
.hbar:not(.hbar--static):hover .hbar__lbl { color: #2563EB; }
.hbar__lbl {
  font-size: 0.8rem; color: #4B5563; font-weight: 500;
  display: inline-flex; align-items: center; gap: 4px;
  transition: color 0.12s ease;
}
.hbar__track {
  height: 8px; background: #EEF1F7; border-radius: 999px; overflow: hidden;
  position: relative;
}
.hbar__fill {
  position: absolute; left: 0; top: 0; bottom: 0;
  width: 0;
  border-radius: 999px;
  animation: hbarGrow 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--row-i, 0) * 0.06s + 0.1s);
}
.hbar__val {
  text-align: right;
  font-size: 0.84rem; color: #0B1F4D; font-weight: 700;
  font-variant-numeric: tabular-nums;
}

/* ===== Feed ===== */
.feed { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; }
.feed li {
  display: grid;
  grid-template-columns: 32px 1fr auto;
  gap: 12px; align-items: center;
  padding: 10px 0;
  border-top: 1px solid #F1F3F8;
  animation: rowIn 0.45s ease both;
  animation-delay: calc(var(--row-i) * 0.05s + 0.15s);
}
.feed li:first-child { border-top: none; }
.feed__avatar {
  width: 32px; height: 32px; border-radius: 50%;
  background: linear-gradient(135deg, #6366F1, #2563EB);
  color: #fff; font-weight: 700; font-size: 0.8rem;
  display: inline-flex; align-items: center; justify-content: center;
}
.feed__title { font-size: 0.86rem; font-weight: 500; color: #0B1F4D; }
.feed__sub {
  font-size: 0.74rem; color: #6B7280;
  display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-top: 2px;
}
.feed__sub .dot { color: #C9D2E5; }
.feed__time {
  font-size: 0.72rem; color: #9AA4B2;
  font-variant-numeric: tabular-nums; white-space: nowrap;
}

.dash-empty {
  display: flex; align-items: center; justify-content: center; gap: 10px;
  padding: 28px 16px;
  border: 1px dashed #E5E8F0;
  border-radius: 8px;
  color: #9AA4B2; font-size: 0.84rem;
}

/* ===== Animations ===== */
@keyframes kpiIn {
  from { opacity: 0; transform: translateY(8px); }
  to   { opacity: 1; transform: translateY(0); }
}
@keyframes barRise {
  from { transform: scaleY(0); }
  to   { transform: scaleY(1); }
}
@keyframes hbarGrow {
  from { width: 0; }
  to   { width: var(--fill); }
}
@keyframes donutIn {
  from { stroke-dasharray: 0 999; }
}
@keyframes dashIn {
  to { stroke-dashoffset: 0; }
}
@keyframes fadeIn {
  to { opacity: 1; }
}
@keyframes rowIn {
  from { opacity: 0; transform: translateY(4px); }
  to   { opacity: 1; transform: translateY(0); }
}

@media (max-width: 720px) {
  .donut-wrap { grid-template-columns: 1fr; }
  .donut { margin: 0 auto; }
  .hbar { grid-template-columns: 80px 1fr 36px; }
}
</style>
