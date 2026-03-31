import { useStore } from '../store/useStore'

const STATUS_OPTIONS = ['ACTIVE', 'INACTIVE', 'ALL']
const MEDIA_OPTIONS = ['ALL', 'IMAGE', 'VIDEO', 'MEME']
const SORT_OPTIONS = [
  { value: 'total_impressions', label: 'Most Impressions' },
  { value: 'relevancy_monthly_grouped', label: 'Most Recent' },
]

function Select({ label, value, onChange, options }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand-500"
      >
        {options.map((opt) =>
          typeof opt === 'string' ? (
            <option key={opt} value={opt}>{opt}</option>
          ) : (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          )
        )}
      </select>
    </div>
  )
}

export default function Filters() {
  const filters = useStore((s) => s.filters)
  const setFilter = useStore((s) => s.setFilter)

  return (
    <div className="flex flex-wrap items-end gap-4">
      <Select label="Status" value={filters.status} onChange={(v) => setFilter('status', v)} options={STATUS_OPTIONS} />
      <Select label="Media" value={filters.mediaType} onChange={(v) => setFilter('mediaType', v)} options={MEDIA_OPTIONS} />
      <Select label="Sort" value={filters.sortBy} onChange={(v) => setFilter('sortBy', v)} options={SORT_OPTIONS} />
    </div>
  )
}
