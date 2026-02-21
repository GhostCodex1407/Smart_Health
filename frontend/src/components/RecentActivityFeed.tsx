import React from 'react'

type Activity = {
  id: string
  type: string
  patient: string
  message: string
  time: string
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW'
}

type Props = { activities: Activity[] }

export default function RecentActivityFeed({ activities }: Props) {
  const icons = {
    ALERT_CREATED: '🚨',
    RISK_CHANGED: '📈',
    ALERT_ACKNOWLEDGED: '✓',
    CHECKIN: '💬'
  }

  const colors = {
    CRITICAL: '#dc2626',
    HIGH: '#f97316',
    MODERATE: '#f59e0b',
    LOW: '#0ea5e9'
  }

  return (
    <div className="card p-12">
      <h3>📋 Recent Activity</h3>
      <div className="activity-feed">
        {activities.map(a => (
          <div key={a.id} className="activity-item">
            <div className="activity-icon">{icons[a.type as keyof typeof icons] || '•'}</div>
            <div className="activity-content">
              <div>
                <strong>{a.patient}</strong> — {a.message}
              </div>
              <div className="activity-meta">{a.time}</div>
            </div>
            <div className="activity-severity" style={{ background: colors[a.severity] }}></div>
          </div>
        ))}
      </div>
    </div>
  )
}
