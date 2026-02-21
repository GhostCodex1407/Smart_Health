import React, { useState } from 'react'
import { BarChart, Bar, PieChart, Pie, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend } from 'recharts'

type Props = {
  data: { low: number, moderate: number, high: number, critical: number }
  onRiskLevelClick?: (level: string) => void
}

export default function RiskDistributionChart({ data, onRiskLevelClick }: Props) {
  const [activeLevel, setActiveLevel] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<'bar' | 'donut'>('bar')

  const chartData = [
    { name: 'Low (0-30)', value: data.low, level: 'low' },
    { name: 'Moderate (31-60)', value: data.moderate, level: 'moderate' },
    { name: 'High (61-80)', value: data.high, level: 'high' },
    { name: 'Critical (81-100)', value: data.critical, level: 'critical' }
  ]

  const colors = { low: '#10b981', moderate: '#f59e0b', high: '#f97316', critical: '#ef4444' }

  const handleClick = (level: string) => {
    setActiveLevel(level)
    onRiskLevelClick?.(level)
  }

  return (
    <div className="card" style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h3 style={{ margin: 0 }}>Risk Distribution</h3>
        <div style={{ display: 'flex', gap: 4, background: 'var(--bg)', padding: 4, borderRadius: 6 }}>
          <button
            className="btn"
            style={{ padding: '4px 12px', fontSize: 12, borderColor: 'transparent', background: viewMode === 'bar' ? 'var(--card)' : 'transparent', color: viewMode === 'bar' ? 'var(--text-main)' : 'var(--muted)' }}
            onClick={() => setViewMode('bar')}
          >
            Bar
          </button>
          <button
            className="btn"
            style={{ padding: '4px 12px', fontSize: 12, borderColor: 'transparent', background: viewMode === 'donut' ? 'var(--card)' : 'transparent', color: viewMode === 'donut' ? 'var(--text-main)' : 'var(--muted)' }}
            onClick={() => setViewMode('donut')}
          >
            Donut
          </button>
        </div>
      </div>

      <div style={{ flex: 1, minHeight: 280 }}>
        <ResponsiveContainer width="100%" height="100%">
          {viewMode === 'bar' ? (
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" vertical={false} />
              <XAxis dataKey="name" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, color: '#fff' }} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} onClick={(e: any) => handleClick(e.level)} style={{ cursor: 'pointer' }}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[entry.level as keyof typeof colors]} opacity={activeLevel === null || activeLevel === entry.level ? 1 : 0.4} />
                ))}
              </Bar>
            </BarChart>
          ) : (
            <PieChart>
              <Tooltip contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, color: '#fff' }} />
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                onClick={(e: any) => handleClick(e.level)}
                style={{ cursor: 'pointer' }}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors[entry.level as keyof typeof colors]} opacity={activeLevel === null || activeLevel === entry.level ? 1 : 0.4} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ fontSize: 12, color: 'var(--text-main)' }} />
            </PieChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  )
}
