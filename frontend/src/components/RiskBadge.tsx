import React from 'react'

type Props = { level: number }

export default function RiskBadge({ level }: Props) {
  let className = 'risk-low', text = 'Low'
  if (level >= 71) { className = 'risk-critical'; text = 'Critical' }
  else if (level >= 61) { className = 'risk-high'; text = 'High' }
  else if (level >= 41) { className = 'risk-moderate'; text = 'Moderate' }
  
  return (
    <span className={`risk-badge ${className}`}>
      {text}
    </span>
  )
}
