import { format } from 'date-fns'

// API fields can be plain strings OR {text: "..."} objects
function txt(val) {
  if (!val) return ''
  if (typeof val === 'string') return val
  if (typeof val === 'object' && val.text) return val.text
  return ''
}

export default function AdCard({ ad, competitorName, competitorColor }) {
  const snapshot = ad.snapshot || {}
  const imageUrl =
    snapshot.images?.[0]?.resized_image_url ||
    snapshot.images?.[0]?.original_image_url ||
    snapshot.videos?.[0]?.video_preview_image_url ||
    null
  const body = txt(snapshot.body)
  const title = txt(snapshot.title)
  const ctaText = txt(snapshot.cta_text)
  const displayFormat = txt(snapshot.display_format) || 'UNKNOWN'
  const startDate = ad.start_date_string
    ? format(new Date(ad.start_date_string), 'MMM d, yyyy')
    : 'Unknown'

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition-shadow">
      {/* Competitor badge */}
      <div className="flex items-center gap-2 px-4 pt-3">
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: competitorColor }} />
        <span className="text-xs font-medium text-gray-500">{competitorName}</span>
        <span className="ml-auto text-xs text-gray-400">{startDate}</span>
      </div>

      {/* Image */}
      {imageUrl ? (
        <div className="mt-3 px-4">
          <img
            src={imageUrl}
            alt={title || 'Ad creative'}
            className="w-full h-48 object-cover rounded-lg bg-gray-100"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="mt-3 px-4">
          <div className="w-full h-48 rounded-lg bg-gray-100 flex items-center justify-center text-gray-400 text-sm">
            {displayFormat === 'VIDEO' ? 'Video Ad' : 'No Preview'}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="p-4 space-y-2">
        {title && (
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-1">{title}</h3>
        )}
        {body && (
          <p className="text-sm text-gray-600 line-clamp-3">{body}</p>
        )}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
              ad.is_active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
            }`}>
              {ad.is_active ? 'Active' : 'Inactive'}
            </span>
            <span className="text-xs text-gray-400 uppercase">{displayFormat}</span>
          </div>
          {ctaText && (
            <span className="text-xs text-brand-600 font-medium">{ctaText}</span>
          )}
        </div>
        {ad.url && (
          <a
            href={ad.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block text-xs text-brand-500 hover:text-brand-700 mt-1"
          >
            View in Ad Library &rarr;
          </a>
        )}
      </div>
    </div>
  )
}
