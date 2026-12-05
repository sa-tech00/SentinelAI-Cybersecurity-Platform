import { useEffect, useState } from 'react'
import { Shield, Activity, AlertTriangle, Network, RefreshCw, Plus, LockKeyhole, Search, Bell } from 'lucide-react'
import { createEvent, getDashboardData } from './api'

const demoEvents = [
  { event_type: 'failed_login', source_ip: '192.0.2.25', severity: 'medium', description: 'Failed login attempt on lab workstation', is_demo: true },
  { event_type: 'failed_login', source_ip: '192.0.2.25', severity: 'medium', description: 'Second failed login attempt on lab workstation', is_demo: true },
  { event_type: 'failed_login', source_ip: '192.0.2.25', severity: 'medium', description: 'Third failed login attempt on lab workstation', is_demo: true },
  { event_type: 'failed_login', source_ip: '192.0.2.25', severity: 'medium', description: 'Fourth failed login attempt on lab workstation', is_demo: true },
  { event_type: 'failed_login', source_ip: '192.0.2.25', severity: 'medium', description: 'Fifth failed login attempt on lab workstation', is_demo: true },
  { event_type: 'system_event', source_ip: '192.0.2.40', severity: 'critical', description: 'Demo critical event for alert workflow testing', is_demo: true }
]

function Metric({ label, value, icon: Icon, tone }) {
  return <div className="metric"><div className={`metric-icon ${tone}`}><Icon size={19}/></div><div><p>{label}</p><strong>{value}</strong></div></div>
}

function time(value) {
  return new Date(value).toLocaleString()
}

export default function App() {
  const [data, setData] = useState({ events: [], alerts: [] })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function refresh() {
    try {
      setError('')
      setData(await getDashboardData())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { refresh() }, [])

  async function seedDemo() {
    setBusy(true)
    try {
      for (const event of demoEvents) await createEvent(event)
      await refresh()
    } catch (e) {
      setError(e.message)
    } finally {
      setBusy(false)
    }
  }

  const critical = data.alerts.filter(a => a.severity === 'critical').length
  const high = data.alerts.filter(a => a.severity === 'high').length

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Shield size={22}/></div><div><b>SentinelAI</b><small>SECURITY OPERATIONS</small></div></div>
        <div className="nav-label">WORKSPACE</div>
        <div className="nav-item active"><Activity size={17}/> Overview</div>
        <div className="nav-item"><AlertTriangle size={17}/> Threat alerts <span className="nav-count">{data.alerts.length}</span></div>
        <div className="nav-item"><Network size={17}/> Network monitoring</div>
        <div className="nav-item"><Search size={17}/> Investigation</div>
        <div className="nav-item"><LockKeyhole size={17}/> Vulnerabilities</div>
        <div className="sidebar-bottom"><div className="status-dot"/> API connection <span>Local</span></div>
      </aside>

      <main className="main">
        <header className="topbar"><div><span className="eyebrow">SECURITY CENTER / OVERVIEW</span><h1>Security overview</h1></div><div className="top-actions"><span className="environment">DEVELOPMENT</span><button className="icon-button" title="Notifications"><Bell size={18}/></button></div></header>

        <section className="welcome"><div><div className="welcome-tag"><span className="live-dot"/> MONITORING WORKSPACE</div><h2>Stay ahead of security threats.</h2><p>Monitor security events, review alerts, and investigate suspicious activity from one workspace.</p></div><div className="welcome-art"><Shield size={90} strokeWidth={1}/><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div></section>

        {error && <div className="error-banner">{error} <span>Check that the FastAPI backend is running.</span></div>}

        <section className="section-head"><div><h2>Security metrics</h2><p>Summary from events stored in your local database</p></div><button className="secondary-button" onClick={refresh}><RefreshCw size={15}/> Refresh</button></section>
        <section className="metrics">
          <Metric label="Total security events" value={data.events.length} icon={Activity} tone="blue"/>
          <Metric label="Open alerts" value={data.alerts.filter(a => a.status === 'open').length} icon={Bell} tone="purple"/>
          <Metric label="High severity alerts" value={high} icon={AlertTriangle} tone="orange"/>
          <Metric label="Critical alerts" value={critical} icon={Shield} tone="red"/>
        </section>

        <section className="section-head events-head"><div><h2>Recent security events</h2><p>Latest ingested events and detection results</p></div><button className="primary-button" onClick={seedDemo} disabled={busy}><Plus size={16}/>{busy ? 'Generating...' : 'Generate demo events'}</button></section>
        <section className="panel">
          <div className="table-wrap"><table><thead><tr><th>EVENT</th><th>SOURCE IP</th><th>SEVERITY</th><th>DATA TYPE</th><th>TIME</th></tr></thead>
            <tbody>{loading ? <tr><td colSpan="5" className="empty">Loading events...</td></tr> : data.events.length === 0 ? <tr><td colSpan="5" className="empty">No events yet. Generate demo events to explore the dashboard.</td></tr> : data.events.slice(0,10).map(event => <tr key={event.id}><td><b>{event.event_type.replaceAll('_',' ')}</b><small>{event.description}</small></td><td className="mono">{event.source_ip || '—'}</td><td><span className={`severity ${event.severity}`}>{event.severity}</span></td><td>{event.is_demo ? 'Demo' : 'Ingested'}</td><td>{time(event.created_at)}</td></tr>)}</tbody>
          </table></div>
        </section>

        <section className="section-head"><div><h2>Detection alerts</h2><p>Explainable starter rules requiring analyst review</p></div></section>
        <section className="alert-list">
          {data.alerts.length === 0 ? <div className="panel empty">No alerts generated yet.</div> : data.alerts.slice(0,6).map(alert => <article className="alert-row" key={alert.id}><div className="alert-symbol"><AlertTriangle size={18}/></div><div className="alert-copy"><b>{alert.title}</b><p>{alert.explanation}</p><small>{time(alert.created_at)}</small></div><span className={`severity ${alert.severity}`}>{alert.severity}</span></article>)}
        </section>
        <footer>SentinelAI <span>Starter build · Detection results are indicators, not confirmed incidents.</span></footer>
      </main>
    </div>
  )
}
