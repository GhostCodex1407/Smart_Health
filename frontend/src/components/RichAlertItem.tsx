import React from 'react'
import { Link } from 'react-router-dom'

type Props = {
  id: string
  patientName: string
  region: string
  riskIndex: number
  severity: 'CRITICAL' | 'HIGH' | 'MODERATE'
  reason: string
  timeAgo: number
  onAcknowledge?: () => void
  onResolve?: () => void
}

export default function RichAlertItem({
  id, patientName, region, riskIndex, severity, reason, timeAgo, onAcknowledge, onResolve
}: Props) {
  return (
    <div className="alert-item">
      <div className="alert-header">
        <Link to={`/patients/${id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
          <span className="alert-name">{patientName}</span>
        </Link>
        <span className={`alert-severity ${severity.toLowerCase()}`}>{severity}</span>
      </div>
      <div className="alert-meta">
        {region} • Risk: {riskIndex}
      </div>
      <div className="alert-reason">
        {reason}
      </div>
      <div className="alert-actions">
        <button className="btn" onClick={onAcknowledge}>Acknowledge</button>
        <button className="btn" onClick={onResolve}>Resolve</button>
        <span className="alert-time">{timeAgo}h ago</span>
      </div>
    </div>
  )
}
