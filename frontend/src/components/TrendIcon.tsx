import React from 'react'

type Props = { trend: 'DETERIORATING' | 'STABLE' | 'IMPROVING' }

export default function TrendIcon({ trend }: Props) {
  const icons = { DETERIORATING: '↑', STABLE: '→', IMPROVING: '↓' }
  return (
    <span className={`trend-icon trend-${trend.toLowerCase()}`}>
      {icons[trend]}
    </span>
  )
}
