import { useStore } from '../store/useStore'
import AdCard from './AdCard'

export default function AdGallery() {
  const competitors = useStore((s) => s.competitors)
  const selectedIds = useStore((s) => s.selectedCompetitorIds)
  const adsByCompetitor = useStore((s) => s.adsByCompetitor)
  const loadingCompetitors = useStore((s) => s.loadingCompetitors)
  const errors = useStore((s) => s.errors)

  const selectedCompetitors = competitors.filter((c) => selectedIds.includes(c.id))

  // Merge and sort all ads from selected competitors
  const allAds = selectedCompetitors.flatMap((c) => {
    const ads = adsByCompetitor[c.id] || []
    return ads.map((ad) => ({
      ...ad,
      _competitorName: c.name,
      _competitorColor: c.color,
    }))
  })

  // Sort by start date descending
  allAds.sort((a, b) => {
    const dateA = a.start_date || 0
    const dateB = b.start_date || 0
    return dateB - dateA
  })

  const isLoading = selectedCompetitors.some((c) => loadingCompetitors[c.id])
  const hasErrors = selectedCompetitors.some((c) => errors[c.id])

  if (isLoading && allAds.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="flex items-center gap-3 text-gray-500">
          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <span>Fetching competitor ads...</span>
        </div>
      </div>
    )
  }

  if (allAds.length === 0 && !isLoading) {
    return (
      <div className="text-center py-20 text-gray-500">
        <p className="text-lg">No ads found</p>
        <p className="text-sm mt-1">Select competitors and click &ldquo;Fetch Ads&rdquo; to get started.</p>
        {hasErrors && (
          <div className="mt-4 space-y-1">
            {selectedCompetitors.map((c) =>
              errors[c.id] ? (
                <p key={c.id} className="text-sm text-red-500">{c.name}: {errors[c.id]}</p>
              ) : null
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      {hasErrors && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          {selectedCompetitors.map((c) =>
            errors[c.id] ? (
              <p key={c.id} className="text-sm text-red-600">{c.name}: {errors[c.id]}</p>
            ) : null
          )}
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {allAds.map((ad) => (
          <AdCard
            key={ad.ad_archive_id}
            ad={ad}
            competitorName={ad._competitorName}
            competitorColor={ad._competitorColor}
          />
        ))}
      </div>
      {isLoading && (
        <div className="flex justify-center py-6">
          <span className="text-sm text-gray-400">Loading more...</span>
        </div>
      )}
    </div>
  )
}
