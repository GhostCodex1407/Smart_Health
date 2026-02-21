import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { patients } from '../mocks/data'

type AlertWithStatus = typeof patients[0] & { escalationStatus: 'NEW' | 'ACKNOWLEDGED' | 'ACTION_TAKEN' | 'RESOLVED' }

export default function Alerts() {
  const [alertStatuses, setAlertStatuses] = useState<Record<string, 'NEW' | 'ACKNOWLEDGED' | 'ACTION_TAKEN' | 'RESOLVED'>>({
    'p1': 'NEW',
    'p3': 'ACKNOWLEDGED'
  })

  const alertsWithStatus: AlertWithStatus[] = patients
    .filter(p => p.alertStatus === 'CRITICAL')
    .map(p => ({ ...p, escalationStatus: alertStatuses[p.id] || 'NEW' }))
    .sort((a, b) => (b.lastAlertTime || 0) - (a.lastAlertTime || 0))

  const handleStatusChange = (id: string, newStatus: 'NEW' | 'ACKNOWLEDGED' | 'ACTION_TAKEN' | 'RESOLVED') => {
    setAlertStatuses(prev => ({ ...prev, [id]: newStatus }))
  }

  const columns = [
    { id: 'NEW', title: '🔴 New Alerts', data: alertsWithStatus.filter(a => a.escalationStatus === 'NEW') },
    { id: 'ACKNOWLEDGED', title: '👀 Acknowledged', data: alertsWithStatus.filter(a => a.escalationStatus === 'ACKNOWLEDGED') },
    { id: 'ACTION_TAKEN', title: '⚡ Actioned', data: alertsWithStatus.filter(a => a.escalationStatus === 'ACTION_TAKEN') },
    { id: 'RESOLVED', title: '✅ Resolved', data: alertsWithStatus.filter(a => a.escalationStatus === 'RESOLVED') },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <h1 style={{ marginBottom: 0 }}>Alerts Board</h1>
        <div style={{ display: 'flex', gap: 12 }}>
          <div className="card" style={{ padding: '8px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
            <span style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 600 }}>Total Active</span>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-main)' }}>{alertsWithStatus.filter(a => a.escalationStatus !== 'RESOLVED').length}</span>
          </div>
          <div className="card" style={{ padding: '8px 16px', display: 'flex', gap: 12, alignItems: 'center', borderColor: 'var(--critical)' }}>
            <span style={{ fontSize: 12, color: 'var(--critical)', fontWeight: 600 }}>Aging (&gt;2h)</span>
            <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--critical)' }}>{alertsWithStatus.filter(a => (a.lastAlertTime || 0) >= 2 && a.escalationStatus !== 'RESOLVED').length}</span>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, flex: 1, overflow: 'hidden' }}>
        {columns.map(col => (
          <div key={col.id} style={{ display: 'flex', flexDirection: 'column', background: 'var(--bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--card-border)', overflow: 'hidden' }}>
            {/* Column Header */}
            <div style={{ padding: '16px', borderBottom: '1px solid var(--card-border)', background: 'var(--card)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-main)' }}>{col.title}</div>
              <div style={{ background: 'var(--primary)', color: '#fff', fontSize: 12, fontWeight: 700, padding: '2px 8px', borderRadius: 12 }}>{col.data.length}</div>
            </div>

            {/* Column Body */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {col.data.length === 0 && (
                <div style={{ textAlign: 'center', padding: '32px 0', color: 'var(--muted)', fontSize: 13, border: '2px dashed var(--card-border)', borderRadius: 'var(--radius-md)' }}>
                  Drop alerts here
                </div>
              )}
              {col.data.map(alert => (
                <div key={alert.id} className="card" style={{ padding: 16, cursor: 'grab', borderLeft: `4px solid ${alert.escalationStatus === 'NEW' ? 'var(--critical)' : alert.escalationStatus === 'RESOLVED' ? 'var(--success)' : 'var(--warning)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                    <div>
                      <Link to={`/patients/${alert.id}`} style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-main)', textDecoration: 'none' }}>{alert.name}</Link>
                      <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 4 }}>{alert.region} • ID {alert.id}</div>
                    </div>
                    {alert.escalationStatus === 'NEW' && alert.lastAlertTime && alert.lastAlertTime >= 2 && (
                      <span className="health-indicator critical" style={{ width: 8, height: 8 }}></span>
                    )}
                  </div>

                  <div style={{ fontSize: 13, color: 'var(--text-main)', background: 'rgba(0,0,0,0.1)', padding: 8, borderRadius: 6, marginBottom: 12 }}>
                    {alert.alertReason}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>
                      🕒 {alert.lastAlertTime}h ago
                    </div>
                    <div style={{ display: 'flex', gap: 6 }}>
                      {alert.escalationStatus === 'NEW' && <button className="btn" onClick={() => handleStatusChange(alert.id, 'ACKNOWLEDGED')} style={{ padding: '4px 8px', fontSize: 11, background: 'var(--primary)', color: '#fff', borderColor: 'var(--primary)' }}>Ack</button>}
                      {(alert.escalationStatus === 'NEW' || alert.escalationStatus === 'ACKNOWLEDGED') && <button className="btn" onClick={() => handleStatusChange(alert.id, 'ACTION_TAKEN')} style={{ padding: '4px 8px', fontSize: 11 }}>Action</button>}
                      {(alert.escalationStatus === 'ACKNOWLEDGED' || alert.escalationStatus === 'ACTION_TAKEN') && <button className="btn" onClick={() => handleStatusChange(alert.id, 'RESOLVED')} style={{ padding: '4px 8px', fontSize: 11, background: 'var(--success)', color: '#fff', borderColor: 'var(--success)' }}>Resolve</button>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
