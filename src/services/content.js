/**
 * Content service. Single seam between the UI and the data source.
 *
 * Today: reads from local JSON files bundled with the app.
 * Tomorrow: swap any function below for a fetch() to Firestore / Strapi /
 *   Contentful — components stay untouched.
 */

import workshops from '@/content/workshops.json'
import speakers from '@/content/speakers.json'
import whyZebu from '@/content/whyZebu.json'
import faqs from '@/content/faqs.json'
import testimonials from '@/content/testimonials.json'
import site from '@/content/site.json'
import marketingUpdates from '@/content/marketingUpdates.json'
import modules from '@/content/modules.json'

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export const contentApi = {
  async getSite() {
    await delay(0)
    return site
  },
  async getUpcomingWorkshops() {
    const today = new Date().toISOString().slice(0, 10)
    return workshops
      .filter((w) => (w.type || 'workshop') === 'workshop' && w.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
  },
  async getWebinars() {
    const today = new Date().toISOString().slice(0, 10)
    return workshops
      .filter((w) => w.type === 'webinar' && w.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))
  },
  async getSpeakers() {
    return speakers
  },
  async getWhyZebu() {
    return whyZebu
  },
  async getFaqs() {
    return faqs
  },
  async getTestimonials() {
    return testimonials
  },
  // Marketing updates — published by the marketing team via the CMS.
  // Local JSON today; swap to WordPress fetch (/wp-json/wp/v2/marketing_update)
  // without touching consumers.
  async getMarketingUpdates() {
    const now = Date.now()
    return marketingUpdates
      .filter((u) => {
        if (!u.is_active) return false
        const starts = u.starts_at ? Date.parse(u.starts_at) : -Infinity
        const ends = u.ends_at ? Date.parse(u.ends_at) : Infinity
        return now >= starts && now <= ends
      })
      .sort((a, b) => Date.parse(b.starts_at || 0) - Date.parse(a.starts_at || 0))
  },
  async getModules() {
    return [...modules].sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''))
  },
}
