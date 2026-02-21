import React from 'react'
import { NavLink } from 'react-router-dom'
import { patients } from '../mocks/data'

interface SidebarProps {
  onLogout?: () => void
}

export default function Sidebar({ onLogout }: SidebarProps) {
  const criticalCount = patients.filter(p => p.alertStatus === 'CRITICAL').length
  const highRiskCount = patients.filter(p => p.individualRiskIndex > 75).length

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">Cavista</h2>
      <nav style={{ flex: 1 }}>
        <ul className="sidebar-nav">
          <li>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </li>
          <li>
            <NavLink to="/patients">
              Patients
              {highRiskCount > 0 && <span className="sidebar-badge warning">{highRiskCount}</span>}
            </NavLink>
          </li>
          <li>
            <NavLink to="/community">Community</NavLink>
          </li>
          <li>
            <NavLink to="/alerts">
              Alerts
              {criticalCount > 0 && <span className="sidebar-badge critical">{criticalCount}</span>}
            </NavLink>
          </li>
        </ul>
      </nav>
      {onLogout && (
        <button className="btn logout-btn sidebar-settings" onClick={onLogout} style={{ border: 'none', textAlign: 'left', width: '100%', padding: '12px 16px', background: 'transparent' }}>
          Log Out
        </button>
      )}
    </aside>
  )
}
