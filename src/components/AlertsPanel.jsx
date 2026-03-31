import { useStore } from '../store/useStore'
import { format } from 'date-fns'

function txt(val) {
  if (!val) return ''
  if (typeof val === 'string') return val
  if (typeof val === 'object' && val.text) return val.text
  return ''
}

export default function AlertsPanel() {
  const alerts = useStore((s) => s.alerts)
  const lastChecked = useStore((s) => s.lastChecked)
  const clearAlerts = useStore((s) => s.clearAlerts)
  const dismissAlert = useStore((s) => s.dismissAlert)

  if (alerts.length === 0) {
    return (
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="text-sm font-semibold text-gray-900 mb-2">Alerts</h2>
        <p className="text-sm text-gray-500">
          No new ads detected yet. Alerts appear when competitors launch new ads between fetches.
        </p>
        {lastChecked && (
          <p className="text-xs text-gray-400 mt-2">
            Last checked: {format(new Date(lastChecked), 'MMM d, h:mm a')}
          </p>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-semibold text-gray-900">
          Alerts
          <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-700">
            {alerts.length}
          </span>
        </h2>
        <button
          onClick={clearAlerts}
          className="text-xs text-gray-500 hover:text-gray-700"
        >
          Clear all
        </button>
      </div>
      <div className="space-y-3 max-h-96 overflow-y-auto">
        {alerts.map((alert) => (
          <div
            key={alert.ad_archive_id}
            className="flex items-start gap-3 p-3 rounded-lg bg-red-50 border border-red-100"
          >
            <span
              className="mt-1 w-2 h-2 rounded-full flex-shrink-0"
              style={{ backgroundColor: alert._competitorColor }}
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-gray-900">
                {alert._competitorName}
              </p>
              <p className="text-xs text-gray-600 line-clamp-2 mt-0.5">
                {txt(alert.snapshot?.title) || txt(alert.snapshot?.body) || 'New ad detected'}
              </p>
              {alert.url && (
                <a
                  href={alert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-brand-500 hover:text-brand-700 mt-1 inline-block"
                >
                  View ad &rarr;
                </a>
              )}
            </div>
            <button
              onClick={() => dismissAlert(alert.ad_archive_id)}
              className="text-gray-400 hover:text-gray-600 text-xs"
            >
              Dismiss
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}
