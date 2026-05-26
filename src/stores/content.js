import { defineStore } from 'pinia'
import { contentApi } from '@/services/content'

export const useContentStore = defineStore('content', {
  state: () => ({
    site: null,
    workshops: [],
    speakers: [],
    whyZebu: [],
    faqs: [],
    testimonials: [],
    loaded: false,
    loading: false,
  }),
  actions: {
    async loadAll() {
      if (this.loaded || this.loading) return
      this.loading = true
      try {
        const [site, workshops, speakers, whyZebu, faqs, testimonials] = await Promise.all([
          contentApi.getSite(),
          contentApi.getUpcomingWorkshops(),
          contentApi.getSpeakers(),
          contentApi.getWhyZebu(),
          contentApi.getFaqs(),
          contentApi.getTestimonials(),
        ])
        this.site = site
        this.workshops = workshops
        this.speakers = speakers
        this.whyZebu = whyZebu
        this.faqs = faqs
        this.testimonials = testimonials
        this.loaded = true
      } finally {
        this.loading = false
      }
    },
  },
})
