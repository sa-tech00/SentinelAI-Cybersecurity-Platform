const API = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api/v1'

export async function getDashboardData() {
  const [eventsRes, alertsRes] = await Promise.all([
    fetch(`${API}/events`),
    fetch(`${API}/alerts`)
  ])
  if (!eventsRes.ok || !alertsRes.ok) {
    throw new Error('Could not load backend data. Is FastAPI running?')
  }
  return { events: await eventsRes.json(), alerts: await alertsRes.json() }
}

export async function createEvent(event) {
  const response = await fetch(`${API}/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(event)
  })
  if (!response.ok) throw new Error('Could not create security event')
  return response.json()
}
