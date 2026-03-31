import { useCallback, useEffect, useRef } from 'react'
import { useStore } from '../store/useStore'
import { fetchCompanyAds } from '../api/scrapecreators'

export function useAds() {
  const competitors = useStore((s) => s.competitors)
  const selectedIds = useStore((s) => s.selectedCompetitorIds)
  const filters = useStore((s) => s.filters)
  const setAds = useStore((s) => s.setAds)
  const setLoading = useStore((s) => s.setLoading)
  const setError = useStore((s) => s.setError)
  const addAlerts = useStore((s) => s.addAlerts)
  const adsByCompetitor = useStore((s) => s.adsByCompetitor)
  const prevAdsRef = useRef({})

  const fetchAll = useCallback(async () => {
    const selected = competitors.filter((c) => selectedIds.includes(c.id))

    await Promise.allSettled(
      selected.map(async (competitor) => {
        setLoading(competitor.id, true)
        setError(competitor.id, null)
        try {
          const data = await fetchCompanyAds({
            pageId: competitor.pageId,
            status: filters.status,
            country: filters.country,
            mediaType: filters.mediaType !== 'ALL' ? filters.mediaType : undefined,
            sortBy: filters.sortBy,
          })
          const ads = data.results || []
          setAds(competitor.id, ads)

          // Detect new ads for alerts
          const prevIds = new Set(
            (prevAdsRef.current[competitor.id] || []).map((a) => a.ad_archive_id)
          )
          if (prevIds.size > 0) {
            const newAds = ads
              .filter((a) => !prevIds.has(a.ad_archive_id))
              .map((a) => ({ ...a, _competitorName: competitor.name, _competitorColor: competitor.color }))
            if (newAds.length > 0) addAlerts(newAds)
          }
          prevAdsRef.current[competitor.id] = ads
        } catch (err) {
          setError(competitor.id, err.message)
        } finally {
          setLoading(competitor.id, false)
        }
      })
    )
  }, [competitors, selectedIds, filters, setAds, setLoading, setError, addAlerts])

  return { fetchAll, adsByCompetitor }
}
