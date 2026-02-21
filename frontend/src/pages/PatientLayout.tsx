import React from 'react'
import { Routes, Route, Navigate, NavLink } from 'react-router-dom'
import PatientDashboard from './PatientDashboard'
import PatientAssistantChat from './PatientAssistantChat'

interface PatientLayoutProps {
    onLogout: () => void
}

export default function PatientLayout({ onLogout }: PatientLayoutProps) {
    return (
        <div className="app-root" style={{ background: '#f8fafc' }}>
            <aside className="sidebar patient-sidebar" style={{ background: '#ffffff', borderRight: '1px solid #f1f5f9', width: 260 }}>
                <div className="sidebar-header" style={{ padding: '32px 24px', borderBottom: 'none' }}>
                    <div className="avatar" style={{ width: 48, height: 48, background: '#3b82f6', color: '#fff', fontSize: 16 }}>JH</div>
                    <div style={{ marginLeft: 16 }}>
                        <h2 className="sidebar-title" style={{ marginBottom: 4, color: '#0f172a', fontSize: 18, fontWeight: 700 }}>John Doe</h2>
                        <p className="muted" style={{ fontSize: 13, marginTop: 0, color: '#64748b' }}>Patient Portal</p>
                    </div>
                </div>

                <nav style={{ padding: '0 16px' }}>
                    <ul className="sidebar-nav" style={{ gap: 8 }}>
                        <li>
                            <NavLink to="/my-health" style={({ isActive }) => ({ padding: '12px 16px', borderRadius: 12, background: isActive ? '#f1f5f9' : 'transparent', color: isActive ? '#3b82f6' : '#64748b', fontWeight: isActive ? 600 : 500, textDecoration: 'none', display: 'block' })}>My Health</NavLink>
                        </li>
                        <li>
                            <NavLink to="/appointments" style={({ isActive }) => ({ padding: '12px 16px', borderRadius: 12, background: isActive ? '#f1f5f9' : 'transparent', color: isActive ? '#3b82f6' : '#64748b', fontWeight: isActive ? 600 : 500, textDecoration: 'none', display: 'block' })}>Appointments</NavLink>
                        </li>
                        <li>
                            <NavLink to="/ai-guide" style={({ isActive }) => ({ padding: '12px 16px', borderRadius: 12, background: isActive ? '#f1f5f9' : 'transparent', color: isActive ? '#3b82f6' : '#64748b', fontWeight: isActive ? 600 : 500, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 })}>
                                <span style={{ fontSize: 16 }}>✨</span> AI Guide
                            </NavLink>
                        </li>
                    </ul>
                </nav>

                <button className="btn logout-btn sidebar-settings" onClick={onLogout} style={{ borderTop: 'none', color: '#ef4444', fontWeight: 600, background: 'transparent' }}>
                    Log Out
                </button>
            </aside>

            <main className="content" style={{ padding: 0, overflowY: 'auto' }}>
                <Routes>
                    <Route path="/" element={<Navigate to="/my-health" />} />
                    <Route path="/my-health" element={<PatientDashboard />} />
                    <Route path="/appointments" element={<div style={{ padding: 32 }}><h2>🗓️ Upcoming Appointments</h2><p>You have no upcoming appointments.</p></div>} />
                    <Route path="/ai-guide" element={<PatientAssistantChat />} />
                    <Route path="*" element={<Navigate to="/my-health" />} />
                </Routes>
            </main>
        </div>
    )
}
