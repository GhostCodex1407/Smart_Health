import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CircularProgress = ({ value, label, color }: { value: number, label: string, color: string }) => {
    const radius = 24
    const circumference = 2 * Math.PI * radius
    const strokeDashoffset = circumference - (value / 100) * circumference

    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <div style={{ position: 'relative', width: 56, height: 56, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="56" height="56" style={{ transform: 'rotate(-90deg)' }}>
                    <circle cx="28" cy="28" r={radius} stroke="var(--card-border)" strokeWidth="5" fill="transparent" />
                    <circle cx="28" cy="28" r={radius} stroke={color} strokeWidth="5" fill="transparent" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} style={{ transition: 'stroke-dashoffset 1s ease-in-out' }} strokeLinecap="round" />
                </svg>
                <div style={{ position: 'absolute', fontSize: 13, fontWeight: 700, color: 'var(--text-main)' }}>{value}%</div>
            </div>
            <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: 15 }}>{label}</div>
        </div>
    )
}

const EmpatheticKpi = ({ title, value, statusText, statusColor, trend }: { title: string, value: string, statusText: string, statusColor: string, trend: 'up' | 'down' | 'stable' }) => (
    <div className="card" style={{ padding: 24, borderRadius: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: '1px solid rgba(0,0,0,0.05)' }}>
        <div style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>{title}</div>
        <div style={{ fontSize: 32, fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: 12 }}>
            {value}
            {trend === 'up' && <span style={{ fontSize: 20, color: 'var(--critical)' }}>↑</span>}
            {trend === 'down' && <span style={{ fontSize: 20, color: 'var(--success)' }}>↓</span>}
            {trend === 'stable' && <span style={{ fontSize: 20, color: 'var(--primary)' }}>→</span>}
        </div>
        <div style={{ fontSize: 14, color: statusColor, fontWeight: 600, marginTop: 8 }}>
            {statusText}
        </div>
    </div>
)

export default function PatientDashboard() {
    const [tasksCompleted, setTasksCompleted] = useState(1)
    const navigate = useNavigate()

    const handleTaskComplete = () => {
        if (tasksCompleted < 3) setTasksCompleted(prev => prev + 1)
    }

    return (
        <div className="patient-dashboard" style={{ background: '#f8fafc', minHeight: '100vh', padding: 32 }}>
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
                <div>
                    <h1 style={{ fontSize: 32, fontWeight: 700, color: '#0f172a', margin: 0, letterSpacing: '-0.5px' }}>Good morning, John.</h1>
                    <p style={{ fontSize: 16, color: '#64748b', margin: '4px 0 0 0' }}>Here's your health summary for today.</p>
                </div>
            </div>

            {/* Actionable Tasks */}
            <div className="card" style={{ background: '#fff', padding: 32, borderRadius: 24, marginBottom: 32, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.05)', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <h2 style={{ fontSize: 22, margin: '0 0 8px 0', color: '#0f172a' }}>Today's Goals</h2>
                    <p style={{ color: '#64748b', margin: 0, fontSize: 15 }}>You're doing great! Just a few things left to complete.</p>

                    <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                        <button className="btn" onClick={handleTaskComplete} disabled={tasksCompleted >= 3} style={{ background: '#3b82f6', color: '#fff', padding: '10px 20px', borderRadius: 100, fontWeight: 600, border: 'none' }}>
                            ✓ Log Morning Glucose
                        </button>
                        <button className="btn" style={{ background: '#f1f5f9', color: '#334155', padding: '10px 20px', borderRadius: 100, fontWeight: 600, border: 'none' }}>
                            Review Diet Plan
                        </button>
                    </div>
                </div>
                <div>
                    <CircularProgress value={Math.round((tasksCompleted / 3) * 100)} label="Daily Progress" color="#3b82f6" />
                </div>
            </div>

            {/* Quick Access Panels */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 32, overflowX: 'auto', paddingBottom: 8 }}>
                <button className="btn" style={{ background: '#fff', color: '#0f172a', padding: '16px 24px', borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span style={{ fontSize: 20 }}>🩸</span> Log Glucose
                </button>
                <button className="btn" style={{ background: '#fff', color: '#0f172a', padding: '16px 24px', borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span style={{ fontSize: 20 }}>💊</span> Refill Meds
                </button>
                <button onClick={() => navigate('/ai-guide')} className="btn" style={{ background: '#fff', color: '#0f172a', padding: '16px 24px', borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span style={{ fontSize: 20 }}>✨</span> Ask AI Guide
                </button>
                <button className="btn" style={{ background: '#fff', color: '#0f172a', padding: '16px 24px', borderRadius: 16, border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.02)', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    <span style={{ fontSize: 20 }}>📅</span> Book Visit
                </button>
            </div>

            {/* KPIs */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, marginBottom: 32 }}>
                <EmpatheticKpi
                    title="Latest Glucose"
                    value="112 mg/dL"
                    trend="stable"
                    statusText="Looking excellent! Keep it up."
                    statusColor="#10b981"
                />
                <EmpatheticKpi
                    title="Blood Pressure"
                    value="122/81"
                    trend="down"
                    statusText="Trending towards your target."
                    statusColor="#3b82f6"
                />
                <EmpatheticKpi
                    title="Active Minutes"
                    value="45 min"
                    trend="up"
                    statusText="Great job staying active today!"
                    statusColor="#8b5cf6"
                />
            </div>

            {/* Activity Timeline */}
            <div className="card" style={{ background: '#fff', padding: 32, borderRadius: 24, boxShadow: '0 4px 20px rgba(0,0,0,0.03)', border: 'none' }}>
                <h2 style={{ fontSize: 20, margin: '0 0 24px 0', color: '#0f172a' }}>Recent Activity</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 0, position: 'relative' }}>
                    <div style={{ position: 'absolute', left: 24, top: 24, bottom: 24, width: 2, background: '#f1f5f9' }}></div>

                    {[
                        { id: 1, icon: '🏃', title: '30 min walk recorded', time: 'Today, 8:45 AM', source: 'Apple Health', color: '#8b5cf6' },
                        { id: 2, icon: '🩸', title: 'Glucose logged: 112 mg/dL', time: 'Today, 7:30 AM', source: 'Manual Entry', color: '#3b82f6' },
                        { id: 3, icon: '💊', title: 'Medication reminder completed', time: 'Today, 7:00 AM', source: 'System', color: '#10b981' },
                        { id: 4, icon: '✉️', title: 'Message received from Dr. Smith', time: 'Yesterday, 4:15 PM', source: 'Care Team', color: '#f59e0b' },
                    ].map((activity) => (
                        <div key={activity.id} style={{ display: 'flex', gap: 24, position: 'relative', padding: '16px 0' }}>
                            <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#fff', border: `2px solid ${activity.color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, zIndex: 2, flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}>
                                {activity.icon}
                            </div>
                            <div style={{ paddingTop: 4 }}>
                                <div style={{ fontSize: 16, fontWeight: 600, color: '#0f172a' }}>{activity.title}</div>
                                <div style={{ fontSize: 14, color: '#64748b', marginTop: 4 }}>{activity.time} <span style={{ opacity: 0.5 }}>•</span> {activity.source}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
