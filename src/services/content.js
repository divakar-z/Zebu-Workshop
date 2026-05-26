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

const delay = (ms) => new Promise((r) => setTimeout(r, ms))

export const contentApi = {
  async getSite() {
    await delay(0)
    return site
  },
  async getUpcomingWorkshops() {
    const today = new Date().toISOString().slice(0, 10)
    return workshops
      .filter((w) => w.date >= today)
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
}
