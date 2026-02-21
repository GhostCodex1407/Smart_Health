import React from 'react'

type Props = { status: 'stable' | 'elevated' | 'critical', message: string }

export default function SystemHealthIndicator({ status, message }: Props) {
  const statusLabels = {
    stable: 'System Stable',
    elevated: 'Elevated Regional Risk',
    critical: 'Active Critical Escalations'
  }

  return (
    <div className={`system-health ${status}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1 }}>
        <span className={`health-indicator ${status}`}></span>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 8 }}>
            {statusLabels[status]}
            {status === 'critical' && <span style={{ fontSize: 11, background: 'var(--critical)', color: '#fff', padding: '2px 6px', borderRadius: 4, textTransform: 'uppercase', letterSpacing: 0.5 }}>Action Required</span>}
          </span>
          <span style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{message}</span>
        </div>
      </div>
      <div style={{ fontSize: 12, color: 'var(--muted)', textAlign: 'right' }}>
        <div>Last updated: Just now</div>
        <div style={{ marginTop: 2, display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
          <span style={{ color: status === 'stable' ? 'var(--success)' : 'var(--high-risk)' }}>
            {status === 'stable' ? '↓ 2%' : '↑ 12%'}
          </span> vs last week
        </div>
      </div>
    </div>
  )
}
