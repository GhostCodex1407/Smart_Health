import React, { useState } from 'react'

type Region = { name: string, riskIndex: number }

type Props = {
  regions: Region[]
  onRegionClick?: (region: string) => void
}

export default function CommunityHeatmap({ regions, onRegionClick }: Props) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)

  const getGradientForRisk = (risk: number) => {
    // Returns a linear gradient for a modern heatmap cell block
    if (risk > 75) return 'linear-gradient(135deg, rgba(239, 68, 68, 0.4), rgba(220, 38, 38, 0.7))'
    if (risk > 50) return 'linear-gradient(135deg, rgba(245, 158, 11, 0.4), rgba(217, 119, 6, 0.7))'
    if (risk > 30) return 'linear-gradient(135deg, rgba(56, 189, 248, 0.3), rgba(2, 132, 199, 0.5))'
    return 'linear-gradient(135deg, rgba(16, 185, 129, 0.3), rgba(5, 150, 105, 0.5))'
  }

  const getBorderForRisk = (risk: number) => {
    if (risk > 75) return 'border-red-500' // using inline style instead below
    return ''
  }

  return (
    <div>
      <h3 style={{ marginBottom: 16 }}>Community Health Risk Matrix</h3>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
        {regions.sort((a, b) => b.riskIndex - a.riskIndex).map(r => {
          const isHovered = hoveredRegion === r.name
          const borderColor = r.riskIndex > 75 ? 'var(--critical)' : r.riskIndex > 50 ? 'var(--warning)' : 'var(--card-border)'

          return (
            <div
              key={r.name}
              onMouseEnter={() => setHoveredRegion(r.name)}
              onMouseLeave={() => setHoveredRegion(null)}
              onClick={() => onRegionClick?.(r.name)}
              style={{
                position: 'relative',
                background: getGradientForRisk(r.riskIndex),
                border: `1px solid ${isHovered ? 'var(--text-main)' : borderColor}`,
                borderRadius: 'var(--radius-lg)',
                padding: '20px',
                cursor: 'pointer',
                transition: 'all 0.2s',
                transform: isHovered ? 'scale(1.02)' : 'scale(1)',
                boxShadow: isHovered ? '0 10px 15px -3px rgba(0, 0, 0, 0.3)' : 'var(--shadow-sm)'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ fontWeight: 600, fontSize: 15, color: '#fff', textShadow: '0 1px 2px rgba(0,0,0,0.5)' }}>{r.name}</div>
                <div style={{
                  background: 'rgba(0,0,0,0.5)',
                  color: '#fff',
                  backdropFilter: 'blur(4px)',
                  padding: '2px 8px',
                  borderRadius: 12,
                  fontWeight: 700,
                  fontSize: 13
                }}>
                  {r.riskIndex}
                </div>
              </div>

              {isHovered && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  marginTop: 8,
                  background: 'var(--card)',
                  border: '1px solid var(--card-border)',
                  padding: 12,
                  borderRadius: 'var(--radius-md)',
                  width: 200,
                  zIndex: 20,
                  boxShadow: 'var(--shadow-lg)'
                }}>
                  <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 4 }}>Risk Level: {r.riskIndex > 75 ? 'Critical' : r.riskIndex > 50 ? 'Elevated' : 'Stable'}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-main)' }}>Click to view all patients in {r.name}.</div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
