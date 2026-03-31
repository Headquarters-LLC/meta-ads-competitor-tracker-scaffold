import { create } from 'zustand'
import { COMPETITORS } from '../data/competitors'

export const useStore = create((set, get) => ({
  // Competitors
  competitors: COMPETITORS,
  selectedCompetitorIds: COMPETITORS.map((c) => c.id),

  toggleCompetitor(id) {
    set((s) => {
      const selected = s.selectedCompetitorIds.includes(id)
        ? s.selectedCompetitorIds.filter((cid) => cid !== id)
        : [...s.selectedCompetitorIds, id]
      return { selectedCompetitorIds: selected }
    })
  },

  // Filters
  filters: {
    status: 'ACTIVE',
    mediaType: 'ALL',
    country: 'US',
    sortBy: 'total_impressions',
  },

  setFilter(key, value) {
    set((s) => ({ filters: { ...s.filters, [key]: value } }))
  },

  // Ads data keyed by competitor id
  adsByCompetitor: {},
  loadingCompetitors: {},
  errors: {},

  setAds(competitorId, ads) {
    set((s) => ({
      adsByCompetitor: { ...s.adsByCompetitor, [competitorId]: ads },
    }))
  },

  setLoading(competitorId, isLoading) {
    set((s) => ({
      loadingCompetitors: { ...s.loadingCompetitors, [competitorId]: isLoading },
    }))
  },

  setError(competitorId, error) {
    set((s) => ({
      errors: { ...s.errors, [competitorId]: error },
    }))
  },

  // Alerts — new ads detected since last check
  alerts: [],
  lastChecked: null,

  addAlerts(newAlerts) {
    set((s) => ({
      alerts: [...newAlerts, ...s.alerts].slice(0, 100),
      lastChecked: new Date().toISOString(),
    }))
  },

  clearAlerts() {
    set({ alerts: [] })
  },

  dismissAlert(adId) {
    set((s) => ({
      alerts: s.alerts.filter((a) => a.ad_archive_id !== adId),
    }))
  },
}))
