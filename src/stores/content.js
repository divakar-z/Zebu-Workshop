import { defineStore } from 'pinia'
import { contentApi } from '@/services/content'

export const useContentStore = defineStore('content', {
  state: () => ({
    site: null,
    workshops: [],
    webinars: [],
    speakers: [],
    whyZebu: [],
    faqs: [],
    testimonials: [],
    updates: [],
    modules: [],
    loaded: false,
    loading: false,
  }),
  actions: {
    async loadAll() {
      if (this.loaded || this.loading) return
      this.loading = true
      try {
        const [site, workshops, webinars, speakers, whyZebu, faqs, testimonials, updates, modules] = await Promise.all([
          contentApi.getSite(),
          contentApi.getUpcomingWorkshops(),
          contentApi.getWebinars(),
          contentApi.getSpeakers(),
          contentApi.getWhyZebu(),
          contentApi.getFaqs(),
          contentApi.getTestimonials(),
          contentApi.getMarketingUpdates(),
          contentApi.getModules(),
        ])
        this.site = site
        this.workshops = workshops
        this.webinars = webinars
        this.speakers = speakers
        this.whyZebu = whyZebu
        this.faqs = faqs
        this.testimonials = testimonials
        this.updates = updates
        this.modules = modules
        this.loaded = true
      } finally {
        this.loading = false
      }
    },
    addItem(collection, item) {
      if (!Array.isArray(this[collection])) return
      this[collection] = [item, ...this[collection]]
    },
    updateItem(collection, key, patch) {
      if (!Array.isArray(this[collection])) return
      this[collection] = this[collection].map((it) =>
        it[key.field] === key.value ? { ...it, ...patch } : it
      )
    },
    removeItem(collection, key) {
      if (!Array.isArray(this[collection])) return
      this[collection] = this[collection].filter((it) => it[key.field] !== key.value)
    },
  },
})
