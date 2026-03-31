import { useAds } from '../hooks/useAds'

export default function Header() {
  const { fetchAll } = useAds()

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-xl">📡</span>
          <h1 className="text-sm font-semibold text-gray-900">Meta Ads Tracker</h1>
        </div>
        <button
          onClick={fetchAll}
          className="px-3 py-1.5 text-sm font-medium text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors"
        >
          Fetch Ads
        </button>
      </div>
    </header>
  )
}
