import { createRouter, createWebHistory } from 'vue-router'
import LandingView from '@/views/LandingView.vue'
import WorkshopsView from '@/views/WorkshopsView.vue'
import WebinarsView from '@/views/WebinarsView.vue'
import WorkshopDetailView from '@/views/WorkshopDetailView.vue'
import WebinarDetailView from '@/views/WebinarDetailView.vue'
import AdminView from '@/views/admin/AdminView.vue'

const routes = [
  { path: '/', name: 'landing', component: LandingView, meta: { title: 'Zebu Workshops | Live Trading & Investing Workshops in India' } },
  { path: '/workshops', name: 'workshops', component: WorkshopsView, meta: { title: 'Explore Trading Workshops | Zebu' } },
  { path: '/webinars', name: 'webinars', component: WebinarsView, meta: { title: 'Free Live Webinars | Zebu' } },
  { path: '/workshops/:id', name: 'workshop-detail', component: WorkshopDetailView, meta: { title: 'Workshop | Zebu' } },
  { path: '/webinars/:id', name: 'webinar-detail', component: WebinarDetailView, meta: { title: 'Webinar | Zebu' } },
  { path: '/adminmk', name: 'admin', component: AdminView, meta: { title: 'Admin · Zebu Workshops', layout: 'admin' } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

router.afterEach((to) => {
  if (to.meta?.title) document.title = to.meta.title
})

export default router
