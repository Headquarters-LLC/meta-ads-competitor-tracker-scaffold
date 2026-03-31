const BASE_URL = 'https://api.scrapecreators.com/v1/facebook/adLibrary'
const API_KEY = import.meta.env.VITE_SCRAPECREATORS_API_KEY

const headers = { 'x-api-key': API_KEY }

/**
 * Fetch ads for a specific company/page.
 */
export async function fetchCompanyAds({
  pageId,
  companyName,
  status = 'ACTIVE',
  country = 'US',
  mediaType,
  sortBy,
  startDate,
  endDate,
  cursor,
}) {
  const params = new URLSearchParams()
  if (pageId) params.set('pageId', pageId)
  if (companyName) params.set('companyName', companyName)
  if (status) params.set('status', status)
  if (country) params.set('country', country)
  if (mediaType) params.set('media_type', mediaType)
  if (sortBy) params.set('sort_by', sortBy)
  if (startDate) params.set('start_date', startDate)
  if (endDate) params.set('end_date', endDate)
  if (cursor) params.set('cursor', cursor)

  const res = await fetch(`${BASE_URL}/company/ads?${params}`, { headers })
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`)
  return res.json()
}

/**
 * Search ads by keyword across all advertisers.
 */
export async function searchAds({
  query,
  status = 'ACTIVE',
  country = 'US',
  mediaType,
  sortBy,
  searchType,
  startDate,
  endDate,
  cursor,
}) {
  const params = new URLSearchParams({ query })
  if (status) params.set('status', status)
  if (country) params.set('country', country)
  if (mediaType) params.set('media_type', mediaType)
  if (sortBy) params.set('sort_by', sortBy)
  if (searchType) params.set('search_type', searchType)
  if (startDate) params.set('start_date', startDate)
  if (endDate) params.set('end_date', endDate)
  if (cursor) params.set('cursor', cursor)

  const res = await fetch(`${BASE_URL}/search/ads?${params}`, { headers })
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`)
  return res.json()
}

/**
 * Search for companies/pages by name.
 */
export async function searchCompanies(query) {
  const params = new URLSearchParams({ query })
  const res = await fetch(`${BASE_URL}/search/companies?${params}`, { headers })
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`)
  return res.json()
}

/**
 * Get details for a single ad by ID.
 */
export async function getAdDetails(adId) {
  const params = new URLSearchParams({ id: adId })
  const res = await fetch(`${BASE_URL}/ad?${params}`, { headers })
  if (!res.ok) throw new Error(`API error: ${res.status} ${res.statusText}`)
  return res.json()
}
