import React, { useState } from 'react'
import EnhancedKpiCard from '../components/EnhancedKpiCard'
import RiskDistributionChart from '../components/RiskDistributionChart'
import RichAlertItem from '../components/RichAlertItem'
import Watchlist from '../components/Watchlist'
import RegionalMiniStrip from '../components/RegionalMiniStrip'
import SystemHealthIndicator from '../components/SystemHealthIndicator'
import RecentActivityFeed from '../components/RecentActivityFeed'
import { patients, communityRisk, riskDistribution, recentActivity } from '../mocks/data'
import { Link } from 'react-router-dom'

type Patient = {
  id: string
  name: string
  region: string
  riskIndex: number
  predictedTrend: string
  riskTrendWeek: number
}

export default function Dashboard() {
  const [activeRegion, setActiveRegion] = useState<string | null>(null)
  const [activeRiskLevel, setActiveRiskLevel] = useState<string | null>(null)

  const criticalCount = patients.filter(p => p.alertStatus === 'CRITICAL').length
  const highRegionalRisk = communityRisk.filter(r => r.communityRiskIndex > 70).length
  let systemStatus: 'stable' | 'elevated' | 'critical' = 'stable'
  let systemMsg = 'All systems healthy'
  if (criticalCount > 1) {
    systemStatus = 'critical'
    systemMsg = `${criticalCount} critical alerts active`
  } else if (highRegionalRisk > 0 || criticalCount > 0) {
    systemStatus = 'elevated'
    systemMsg = highRegionalRisk > 0 ? `${highRegionalRisk} region(s) elevated` : '1 critical alert'
  }

  let filtered = patients
  if (activeRegion) filtered = filtered.filter(p => p.region === activeRegion)
  if (activeRiskLevel) {
    const bounds: Record<string, [number, number]> = {
      low: [0, 30], moderate: [31, 60], high: [61, 80], critical: [81, 100]
    }
    const [min, max] = bounds[activeRiskLevel]
    filtered = filtered.filter(p => p.individualRiskIndex >= min && p.individualRiskIndex <= max)
  }

  const watchlistPatients: Patient[] = filtered.map(p => ({
    id: p.id,
    name: p.name,
    region: p.region,
    riskIndex: p.individualRiskIndex,
    predictedTrend: p.predictedTrend,
    riskTrendWeek: p.riskTrendWeek
  }))

  const totalActive = filtered.length
  const highRisk = filtered.filter(p => p.individualRiskIndex > 75).length
  const criticalAlerts = filtered.filter(p => p.alertStatus === 'CRITICAL').length
  const regionAvg = communityRisk.length > 0 ? Math.round(communityRisk.reduce((s, r) => s + r.communityRiskIndex, 0) / communityRisk.length) : 0

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <h1 style={{ marginBottom: 0 }}>Mission Control</h1>
      </div>

      <SystemHealthIndicator status={systemStatus} message={systemMsg} />

      <div className="kpi-grid mb-16">
        <EnhancedKpiCard
          title="Total Active Patients"
          value={totalActive}
          onClick={() => { setActiveRegion(null); setActiveRiskLevel(null) }}
        />
        <EnhancedKpiCard
          title="High Risk Patients"
          value={highRisk}
          onClick={() => setActiveRiskLevel('high')}
        />
        <EnhancedKpiCard
          title="Critical Alerts"
          value={criticalAlerts}
          trend={criticalCount > 1 ? 2 : -1}
          onClick={() => { }}
        />
        <EnhancedKpiCard
          title="Community Risk Index"
          value={regionAvg}
          trend={highRegionalRisk}
        />
      </div>

      {/* Quick Access Panels */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 24, overflowX: 'auto', paddingBottom: 8 }}>
        <Link to="/patients" className="btn" style={{ background: 'var(--card)', borderColor: 'var(--card-border)', color: 'var(--text-main)', flexShrink: 0, padding: '12px 16px' }}>⚡ High Risk Today</Link>
        <Link to="/patients" className="btn" style={{ background: 'var(--card)', borderColor: 'var(--card-border)', color: 'var(--text-main)', flexShrink: 0, padding: '12px 16px' }}>🕒 No Check-in &gt; 3 days</Link>
        <Link to="/patients" className="btn" style={{ background: 'var(--card)', borderColor: 'var(--card-border)', color: 'var(--text-main)', flexShrink: 0, padding: '12px 16px' }}>🩸 Glucose &gt; 200 (24h)</Link>
        <Link to="/patients" className="btn" style={{ background: 'var(--critical-light)', borderColor: 'var(--critical)', color: '#fff', flexShrink: 0, padding: '12px 16px' }}>📉 Rapid Deterioration</Link>
        <Link to="/alerts" className="btn" style={{ background: 'var(--card)', borderColor: 'var(--card-border)', color: 'var(--text-main)', flexShrink: 0, padding: '12px 16px' }}>⚠️ Unresolved Alerts</Link>
      </div>

      <RegionalMiniStrip
        regions={communityRisk.map(r => ({ name: r.locationRegion, riskIndex: r.communityRiskIndex }))}
        activeRegion={activeRegion}
        onRegionClick={setActiveRegion}
      />

      <div className="dashboard-grid-2">
        <RiskDistributionChart data={riskDistribution} onRiskLevelClick={setActiveRiskLevel} />
        <Watchlist patients={watchlistPatients} />
      </div>

      <div className="dashboard-grid-2">
        <section className="card p-12">
          <h3>🚨 Recent Critical Alerts</h3>
          <div>
            {filtered.filter(p => p.alertStatus === 'CRITICAL').length === 0 ? (
              <div className="muted">No critical alerts for selected filter.</div>
            ) : (
              filtered.filter(p => p.alertStatus === 'CRITICAL').map(p => (
                <RichAlertItem
                  key={p.id}
                  id={p.id}
                  patientName={p.name}
                  region={p.region}
                  riskIndex={p.individualRiskIndex}
                  severity="CRITICAL"
                  reason={p.alertReason || 'Unknown'}
                  timeAgo={p.lastAlertTime || 0}
                  onAcknowledge={() => console.log('Acknowledged:', p.id)}
                  onResolve={() => console.log('Resolved:', p.id)}
                />
              ))
            )}
          </div>
        </section>

        <RecentActivityFeed activities={recentActivity as any} />
      </div>
    </div>
  )
}
