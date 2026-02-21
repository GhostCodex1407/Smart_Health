import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { LineChart, Line, ResponsiveContainer } from 'recharts'
import { patients } from '../mocks/data'

export default function Patients() {
  const [search, setSearch] = useState('')
  const [filterRiskHigh, setFilterRiskHigh] = useState(false)
  const [filterDeteriorating, setFilterDeteriorating] = useState(false)
  const [filterRegion, setFilterRegion] = useState<string | null>(null)
  const [filterHasAlert, setFilterHasAlert] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())

  let filtered = patients
  if (search.trim()) {
    const q = search.toLowerCase()
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q))
  }
  if (filterRiskHigh) filtered = filtered.filter(p => p.individualRiskIndex > 75)
  if (filterDeteriorating) filtered = filtered.filter(p => p.predictedTrend === 'DETERIORATING')
  if (filterRegion) filtered = filtered.filter(p => p.region === filterRegion)
  if (filterHasAlert) filtered = filtered.filter(p => p.alertStatus === 'CRITICAL')

  filtered = [...filtered].sort((a, b) => b.individualRiskIndex - a.individualRiskIndex)

  const regions = [...new Set(patients.map(p => p.region))]

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.checked) setSelectedIds(new Set(filtered.map(p => p.id)))
    else setSelectedIds(new Set())
  }

  const handleSelect = (id: string, checked: boolean) => {
    const next = new Set(selectedIds)
    if (checked) next.add(id)
    else next.delete(id)
    setSelectedIds(next)
  }

  const getRiskColor = (index: number) => {
    if (index >= 81) return 'var(--critical)'
    if (index >= 61) return 'var(--high-risk)'
    if (index >= 31) return 'var(--warning)'
    return 'var(--success)'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <h1 style={{ marginBottom: 0 }}>Patients Directory</h1>

        {/* Search */}
        <div style={{ position: 'relative' }}>
          <span style={{ position: 'absolute', left: 12, top: 10, color: 'var(--muted)' }}>🔍</span>
          <input
            type="text"
            placeholder="Search patients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: '10px 16px 10px 36px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)', background: 'var(--card)', color: 'var(--text-main)', width: 280, outline: 'none' }}
          />
        </div>
      </div>

      {/* Filters & Bulk Actions */}
      <div className="card" style={{ padding: '16px 24px', marginBottom: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', alignItems: 'center' }}>
          <label className="patients-filter-label" style={{ color: 'var(--text-main)' }}>
            <input type="checkbox" checked={filterRiskHigh} onChange={(e) => setFilterRiskHigh(e.target.checked)} />
            Risk ≥ 75
          </label>
          <label className="patients-filter-label" style={{ color: 'var(--text-main)' }}>
            <input type="checkbox" checked={filterDeteriorating} onChange={(e) => setFilterDeteriorating(e.target.checked)} />
            Deteriorating
          </label>
          <label className="patients-filter-label" style={{ color: 'var(--text-main)' }}>
            <input type="checkbox" checked={filterHasAlert} onChange={(e) => setFilterHasAlert(e.target.checked)} />
            Active Alert
          </label>
          <select
            value={filterRegion || ''}
            onChange={(e) => setFilterRegion(e.target.value || null)}
            style={{ padding: '6px 10px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--card-border)', background: 'var(--bg)', color: 'var(--text-main)', outline: 'none' }}
          >
            <option value="">All Regions</option>
            {regions.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          {(filterRiskHigh || filterDeteriorating || filterHasAlert || filterRegion || search) && (
            <button className="btn" onClick={() => { setFilterRiskHigh(false); setFilterDeteriorating(false); setFilterRegion(null); setFilterHasAlert(false); setSearch('') }} style={{ background: 'transparent', padding: '6px 12px' }}>Clear</button>
          )}
        </div>

        {selectedIds.size > 0 && (
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', background: 'var(--primary)', padding: '6px 16px', borderRadius: 'var(--radius-full)', color: '#fff' }}>
            <span style={{ fontSize: 13, fontWeight: 700, marginRight: 8 }}>{selectedIds.size} selected</span>
            <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 4, padding: '4px 8px', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>Message</button>
            <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: '#fff', borderRadius: 4, padding: '4px 8px', fontSize: 12, cursor: 'pointer', fontWeight: 600 }}>Assign to Nurse</button>
          </div>
        )}
      </div>

      {/* Table Container with Sticky Header */}
      <div className="card" style={{ padding: 0, overflow: 'hidden', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ overflowY: 'auto', flex: 1, maxHeight: '60vh' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ position: 'sticky', top: 0, background: 'var(--bg)', zIndex: 10, boxShadow: '0 1px 2px rgba(0,0,0,0.3)' }}>
              <tr>
                <th style={{ padding: '16px 24px', fontWeight: 600, fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid var(--card-border)', width: 40 }}>
                  <input type="checkbox" checked={selectedIds.size === filtered.length && filtered.length > 0} onChange={handleSelectAll} />
                </th>
                <th style={{ padding: '16px 24px', fontWeight: 600, fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid var(--card-border)' }}>Patient</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid var(--card-border)' }}>Region</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid var(--card-border)' }}>Risk Score</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid var(--card-border)' }}>Forecast</th>
                <th style={{ padding: '16px 24px', fontWeight: 600, fontSize: 12, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 0.5, borderBottom: '1px solid var(--card-border)' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <React.Fragment key={p.id}>
                  <tr
                    onClick={() => setExpandedId(expandedId === p.id ? null : p.id)}
                    style={{
                      cursor: 'pointer',
                      background: selectedIds.has(p.id) ? 'rgba(56, 189, 248, 0.05)' : (p.individualRiskIndex > 75 || p.alertStatus === 'CRITICAL' ? 'rgba(239, 68, 68, 0.05)' : 'transparent'),
                      borderBottom: '1px solid var(--card-border)'
                    }}
                  >
                    <td style={{ padding: '16px 24px', width: 40 }} onClick={e => e.stopPropagation()}>
                      <input type="checkbox" checked={selectedIds.has(p.id)} onChange={(e) => handleSelect(p.id, e.target.checked)} />
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        {/* Avatar */}
                        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--kpi-bg)', border: '1px solid var(--card-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12 }}>
                          {p.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: 15 }}>{p.name}</div>
                          <div style={{ fontSize: 12, color: 'var(--muted)' }}>{p.age} yrs • ID: {p.id}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px', color: 'var(--muted)', fontSize: 14 }}>{p.region}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '4px 10px', borderRadius: 12, background: getRiskColor(p.individualRiskIndex), color: '#fff', fontWeight: 700, fontSize: 13, minWidth: 44 }}>
                        {p.individualRiskIndex}
                      </span>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14, color: p.predictedTrend === 'DETERIORATING' ? 'var(--critical)' : 'var(--success)' }}>
                        <span style={{ fontWeight: 700 }}>{p.predictedTrend === 'DETERIORATING' ? '↗' : '↘'}</span>
                        <span style={{ fontWeight: 600 }}>{Math.abs(p.riskTrendWeek)} pts/wk</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <Link to={`/patients/${p.id}`} className="btn" style={{ background: 'var(--primary)', color: '#fff', borderColor: 'var(--primary)', textDecoration: 'none' }} onClick={e => e.stopPropagation()}>View Profile</Link>
                    </td>
                  </tr>
                  {/* Expanded Row Content */}
                  {expandedId === p.id && (
                    <tr style={{ background: 'rgba(0,0,0,0.2)' }}>
                      <td colSpan={6} style={{ padding: 0, borderBottom: '1px solid var(--card-border)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', padding: '24px', gap: 32 }}>
                          <div style={{ flex: 1, minWidth: 200 }}>
                            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>7-Day Risk Trajectory</div>
                            <div style={{ height: 40, width: '100%' }}>
                              <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={p.riskSparkline?.map((v, i) => ({ x: i, y: v })) || []}>
                                  <Line type="monotone" dataKey="y" stroke={p.riskTrendWeek > 0 ? 'var(--critical)' : 'var(--success)'} strokeWidth={2} dot={true} />
                                </LineChart>
                              </ResponsiveContainer>
                            </div>
                          </div>

                          <div>
                            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Last 3 Glucose Readings</div>
                            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)' }}>{p.recentGlucose.join(' → ')}</div>
                          </div>

                          <div>
                            <div style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>AI Risk Inference</div>
                            <div style={{ fontSize: 14, color: 'var(--text-main)', maxWidth: 200 }}>{p.alertReason || (p.predictedTrend === 'DETERIORATING' ? 'Slight steady elevation observed' : 'Stable patterns recognized')}</div>
                          </div>

                          <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
                            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>Last Check-in</div>
                            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-main)' }}>{p.lastCheckIn}</div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: 40, textAlign: 'center', color: 'var(--muted)' }}>No patients found matching criteria.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--card-border)', background: 'var(--bg)', fontSize: 13, color: 'var(--muted)', fontWeight: 500 }}>
          Showing {filtered.length} of {patients.length} patients
        </div>
      </div>
    </div>
  )
}
