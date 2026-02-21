import React, { useState } from 'react'
import CommunityHeatmap from '../components/CommunityHeatmap'
import RegionalTrendChart from '../components/RegionalTrendChart'
import { communityRisk, patients } from '../mocks/data'

export default function Community(){
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null)

  const regionPatients = selectedRegion 
    ? patients.filter(p => p.region === selectedRegion)
    : patients

  const avgGlucose = Math.round(regionPatients.reduce((s, p) => s + p.latestGlucose, 0) / regionPatients.length)
  const percentDeteriorating = Math.round((regionPatients.filter(p => p.predictedTrend === 'DETERIORATING').length / regionPatients.length) * 100)

  const trendRegions = communityRisk.map(r => ({
    name: r.locationRegion,
    data: []
  }))

  return (
    <div>
      <h1>Community Risk Intelligence</h1>

      <div className="card p-12 mb-16">
        <CommunityHeatmap
          regions={communityRisk.map(r => ({ name: r.locationRegion, riskIndex: r.communityRiskIndex }))}
          onRegionClick={setSelectedRegion}
        />
      </div>

      {selectedRegion && (
        <div className="card p-12 mb-16">
          <h3>Risk Drivers – {selectedRegion}</h3>
          <div className="community-stats">
            <div>
              <div className="community-stat-label">Avg Glucose</div>
              <div className="community-stat-value">{avgGlucose}</div>
            </div>
            <div>
              <div className="community-stat-label">Deteriorating (%)</div>
              <div className="community-stat-value">{percentDeteriorating}%</div>
            </div>
            <div>
              <div className="community-stat-label">Patients</div>
              <div className="community-stat-value">{regionPatients.length}</div>
            </div>
          </div>
        </div>
      )}

      <div className="card p-12">
        <RegionalTrendChart regions={trendRegions} />
      </div>

      {communityRisk.filter(r => r.communityRiskIndex > 70).length > 0 && (
        <div className="card p-12 mb-16 emerging-risk">
          <h3 className="emerging-risk-title">⚠️ Emerging Risk Regions</h3>
          <div>
            {communityRisk.filter(r => r.communityRiskIndex > 70 || r.trend > 3).map(r => (
              <div key={r.locationRegion} className="emerging-risk-item">
                <span className="emerging-risk-region">{r.locationRegion}</span>
                <span className="emerging-risk-details">
                  Index: {r.communityRiskIndex} • Change: {r.trend > 0 ? '+' : ''}{r.trend}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
