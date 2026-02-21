import React from 'react'
import { LineChart, Line, ResponsiveContainer } from 'recharts'

type Props = {
  title: string
  value: number | string
  trend?: number
  sparkline?: number[]
  onClick?: () => void
}

export default function EnhancedKpiCard({ title, value, trend, sparkline, onClick }: Props) {
  const sparkData = sparkline?.map((v, i) => ({ x: i, y: v })) || []
  const trendDir = trend ? (trend > 0 ? 'up' : 'down') : null

  let borderColor = 'transparent'
  if (trendDir === 'up') borderColor = 'var(--high-risk)'
  if (trendDir === 'down') borderColor = 'var(--success)'
  if (trend === -1) borderColor = 'var(--primary)' // stable
  if (trend === 0) borderColor = 'var(--muted)'

  return (
    <div className="card kpi-card" onClick={onClick} style={{ borderLeft: `3px solid ${borderColor}` }}>
      <div className="kpi-inner">
        <div className="kpi-card-content">
          <div className="kpi-title">{title}</div>
          <div className="kpi-value" style={{ fontSize: 36, marginTop: 8 }}>{value}</div>
          {trend !== undefined && (
            <div className={`trend ${trendDir === 'up' ? 'up' : 'down'}`} style={{ marginTop: 12, fontSize: 14 }}>
              <span className="trend-icon" style={{ padding: '2px 6px', borderRadius: 4, background: trendDir === 'up' ? 'var(--high-risk-light)' : 'var(--success-light)', marginRight: 6 }}>
                {trendDir === 'up' ? '↗' : '↘'} {Math.abs(trend)}%
              </span>
              <span className="muted">vs last week</span>
            </div>
          )}
        </div>
      </div>
      {sparkData.length > 0 && (
        <ResponsiveContainer width="100%" height={40} className="sparkline">
          <LineChart data={sparkData}>
            <Line type="monotone" dataKey="y" stroke="var(--primary)" dot={false} strokeWidth={2} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
