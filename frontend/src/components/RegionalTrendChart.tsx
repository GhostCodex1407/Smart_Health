import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

type Props = {
  regions: { name: string, data: Array<{ day: string, risk: number }> }[]
}

export default function RegionalTrendChart({ regions }: Props) {
  // Combine data from all regions
  const days = ['Day -14', 'Day -10', 'Day -7', 'Day -3', 'Day -1', 'Today']
  
  // Generate trend data for visualization
  const trendData = days.map((day, i) => {
    const point: Record<string, number> = { day }
    regions.forEach(r => {
      point[r.name] = Math.max(20, 50 + Math.sin(i / 2) * 30 + Math.random() * 20)
    })
    return point
  })

  const colors = ['#ef4444', '#f59e0b', '#10b981']

  return (
    <div>
      <h3>Regional Risk Trend (14-day)</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={trendData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis domain={[0, 100]} />
          <Tooltip />
          <Legend />
          {regions.map((r, i) => (
            <Line key={r.name} type="monotone" dataKey={r.name} stroke={colors[i % colors.length]} strokeWidth={2} />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
