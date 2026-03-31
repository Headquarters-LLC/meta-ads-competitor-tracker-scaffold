import { useStore } from '../store/useStore'

export default function CompetitorSelector() {
  const competitors = useStore((s) => s.competitors)
  const selectedIds = useStore((s) => s.selectedCompetitorIds)
  const toggleCompetitor = useStore((s) => s.toggleCompetitor)

  return (
    <div className="flex flex-wrap gap-2">
      {competitors.map((c) => {
        const selected = selectedIds.includes(c.id)
        return (
          <button
            key={c.id}
            onClick={() => toggleCompetitor(c.id)}
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border transition-all ${
              selected
                ? 'bg-white text-brand-600 border-brand-600'
                : 'bg-white text-gray-600 border-gray-300 hover:border-gray-400'
            }`}
          >
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: c.color }}
            />
            {c.name}
          </button>
        )
      })}
    </div>
  )
}
