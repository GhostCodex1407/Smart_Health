import React from 'react'

type Props = {
  regions: { name: string, riskIndex: number }[]
  activeRegion: string | null
  onRegionClick: (region: string | null) => void
}

export default function RegionalMiniStrip({ regions, activeRegion, onRegionClick }: Props) {
  return (
    <div>
      <div className="region-filter-label">Filter by Region</div>
      <div className="region-strip">
        <button
          className={`region-badge ${activeRegion === null ? 'active' : ''}`}
          onClick={() => onRegionClick(null)}
        >
          All
        </button>
        {regions.map(r => (
          <button
            key={r.name}
            className={`region-badge ${r.name.toLowerCase()} ${activeRegion === r.name ? 'active' : ''}`}
            onClick={() => onRegionClick(r.name)}
          >
            {r.name} {r.riskIndex > 70 ? '🔴' : r.riskIndex > 40 ? '🟡' : '🟢'} {r.riskIndex}
          </button>
        ))}
      </div>
    </div>
  )
}
