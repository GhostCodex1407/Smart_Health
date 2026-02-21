import React from 'react'
import { Link } from 'react-router-dom'

type Patient = {
  id: string
  name: string
  region: string
  riskIndex: number
  predictedTrend: string
  riskTrendWeek: number
}

type Props = {
  patients: Patient[]
}

export default function Watchlist({ patients }: Props) {
  const atRisk = patients.filter(p => p.predictedTrend === 'DETERIORATING').sort((a, b) => b.riskIndex - a.riskIndex)

  const getRiskColor = (index: number) => {
    if (index >= 81) return 'var(--critical)'
    if (index >= 61) return 'var(--high-risk)'
    if (index >= 31) return 'var(--warning)'
    return 'var(--success)'
  }

  return (
    <div className="card" style={{ padding: '24px 20px' }}>
      <h3 style={{ marginBottom: 16 }}>📋 Watchlist (72h Forecast)</h3>
      {atRisk.length === 0 ? (
        <div className="muted">All patients stable.</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {atRisk.map(p => (
            <div key={p.id} className="watchlist-item" style={{ display: 'flex', alignItems: 'center', gap: 16, padding: 12, borderLeft: `4px solid ${getRiskColor(p.riskIndex)}`, background: 'var(--kpi-bg)', border: '1px solid var(--card-border)' }}>

              {/* Avatar */}
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 14 }}>
                {p.name.split(' ').map(n => n[0]).join('')}
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                  <Link to={`/patients/${p.id}`} style={{ textDecoration: 'none', color: 'var(--text-main)', fontWeight: 700, fontSize: 15 }}>
                    {p.name}
                  </Link>
                  <span style={{ fontSize: 10, padding: '2px 6px', borderRadius: 12, background: getRiskColor(p.riskIndex), color: '#fff', fontWeight: 700 }}>
                    {p.riskIndex}
                  </span>
                  {p.riskIndex > 80 && (
                    <span className="health-indicator critical" style={{ width: 8, height: 8 }}></span>
                  )}
                </div>
                <div style={{ fontSize: 12, color: 'var(--muted)' }}>
                  {p.region} • Rate: +{p.riskTrendWeek}/wk
                </div>
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn" style={{ padding: '4px 8px', fontSize: 12 }} title="Message">💬</button>
                <button className="btn" style={{ padding: '4px 8px', fontSize: 12 }} title="Call">📞</button>
                <Link to={`/patients/${p.id}`} className="btn" style={{ padding: '4px 8px', fontSize: 12, textDecoration: 'none' }}>View</Link>
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  )
}
