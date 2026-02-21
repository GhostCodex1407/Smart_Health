import React from 'react'

type Props = { status: 'NEW' | 'ACKNOWLEDGED' | 'ACTION_TAKEN' | 'RESOLVED' }

export default function EscalationStatus({ status }: Props) {
  const config = {
    NEW: { className: 'escalation-new', label: 'New' },
    ACKNOWLEDGED: { className: 'escalation-acknowledged', label: 'Acknowledged' },
    ACTION_TAKEN: { className: 'escalation-action', label: 'Action Taken' },
    RESOLVED: { className: 'escalation-resolved', label: 'Resolved' }
  }
  const c = config[status]
  return <span className={`escalation-badge ${c.className}`}>{c.label}</span>
}
