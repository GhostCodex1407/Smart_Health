import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import PatientQuestionnaire from '../components/PatientQuestionnaire'
import AssistantChat from '../components/AssistantChat'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine } from 'recharts'
import { patients } from '../mocks/data'

type PatientProfile = {
  age: number
  glucoseLevels: number[]
  symptoms: string[]
  medications: string[]
  dietaryHabits: string
  exerciseFrequency: string
  comorbidities: string[]
}

const CircularProgress = ({ value, color }: { value: number, color: string }) => {
  const radius = 30
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - (value / 100) * circumference

  return (
    <div style={{ position: 'relative', width: 80, height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width="80" height="80" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="40" cy="40" r={radius} stroke="var(--card-border)" strokeWidth="6" fill="transparent" />
        <circle cx="40" cy="40" r={radius} stroke={color} strokeWidth="6" fill="transparent" strokeDasharray={circumference} strokeDashoffset={strokeDashoffset} style={{ transition: 'stroke-dashoffset 1s ease-in-out' }} strokeLinecap="round" />
      </svg>
      <div style={{ position: 'absolute', fontSize: 22, fontWeight: 700, color: 'var(--text-main)' }}>{value}</div>
    </div>
  )
}

export default function PatientDetail() {
  const { patientId } = useParams()
  const patient = patients.find(p => p.id === patientId)

  const [patientProfile, setPatientProfile] = useState<PatientProfile>({
    age: patient?.age || 0,
    glucoseLevels: patient?.recentGlucose || [],
    symptoms: patient?.symptoms || [],
    medications: [],
    dietaryHabits: '',
    exerciseFrequency: '',
    comorbidities: []
  })

  if (!patient) return <div className="card p-12">Patient not found</div>

  const handleProfileUpdate = (updates: Partial<PatientProfile>) => {
    setPatientProfile(prev => ({ ...prev, ...updates }))
  }

  const getRiskColor = (index: number) => {
    if (index >= 81) return 'var(--critical)'
    if (index >= 61) return 'var(--high-risk)'
    if (index >= 31) return 'var(--warning)'
    return 'var(--success)'
  }

  const glucoseData = patient.recentGlucose.map((g, i) => ({ day: `Day ${i + 1}`, val: g }))

  return (
    <div>
      {/* Header & Quick Actions */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
        <div>
          <h1 style={{ marginBottom: 4 }}>{patient.name}</h1>
          <div style={{ color: 'var(--muted)', fontSize: 16 }}>{patient.age} yrs • Region: {patient.region} • ID: {patient.id}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn" style={{ background: 'var(--primary)', color: '#fff', borderColor: 'var(--primary)' }}>💬 Send Message</button>
          <button className="btn">📅 Schedule Visit</button>
          <button className="btn">📝 Add Note</button>
          <button className="btn" style={{ background: 'var(--critical-light)', color: 'var(--critical)', borderColor: 'var(--critical)' }}>⚡ Trigger Intervention</button>
        </div>
      </div>

      {/* Hero Section */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: 16, marginBottom: 24 }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: 24, padding: 32 }}>
          <CircularProgress value={patient.individualRiskIndex} color={getRiskColor(patient.individualRiskIndex)} />
          <div>
            <div style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Risk Index</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: patient.predictedTrend === 'DETERIORATING' ? 'var(--critical)' : 'var(--success)', marginTop: 8 }}>
              {patient.predictedTrend === 'DETERIORATING' ? '↗ Deteriorating' : '↘ Improving'}
            </div>
            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 2 }}>{Math.abs(patient.riskTrendWeek)} pts / week</div>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '24px 32px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 14, color: 'var(--muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>Latest Glucose</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: 'var(--text-main)', marginTop: 4 }}>{patient.latestGlucose} <span style={{ fontSize: 16, color: 'var(--muted)', fontWeight: 500 }}>mg/dL</span></div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>Target Range: 80 - 130</div>
              <div style={{ fontSize: 12, color: 'var(--muted)' }}>Last Reading: {patient.lastCheckIn}</div>
            </div>
          </div>
          <div style={{ height: 60, width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={glucoseData}>
                <Line type="monotone" dataKey="val" stroke="var(--primary)" strokeWidth={3} dot={{ r: 4, fill: 'var(--primary)' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 2-Column Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 380px', gap: 16, marginBottom: 24 }}>

        {/* Left: Vitals Chart & Alert Timeline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ marginBottom: 24 }}>14-Day Glucose Trend</h3>
            <div style={{ height: 260, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={glucoseData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: 'var(--muted)', fontSize: 12 }} axisLine={false} tickLine={false} domain={['dataMin - 20', 'dataMax + 20']} />
                  <Tooltip cursor={{ stroke: 'rgba(255,255,255,0.1)' }} contentStyle={{ background: 'var(--card)', border: '1px solid var(--card-border)', borderRadius: 8, color: '#fff' }} />
                  <ReferenceLine y={130} stroke="var(--success)" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'Target Max', fill: 'var(--success)', fontSize: 12 }} />
                  <ReferenceLine y={80} stroke="var(--success)" strokeDasharray="3 3" label={{ position: 'insideBottomLeft', value: 'Target Min', fill: 'var(--success)', fontSize: 12 }} />
                  <Line type="monotone" dataKey="val" stroke="var(--primary)" strokeWidth={3} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card" style={{ padding: 24 }}>
            <h3 style={{ marginBottom: 24 }}>Alert History</h3>
            {patient.alertStatus === 'CRITICAL' ? (
              <div style={{ display: 'flex', gap: 16, position: 'relative' }}>
                <div style={{ width: 2, background: 'var(--critical)', position: 'absolute', top: 16, bottom: 0, left: 7 }}></div>
                <div style={{ width: 16, height: 16, borderRadius: '50%', background: 'var(--critical)', border: '4px solid var(--card)', position: 'relative', zIndex: 2, flexShrink: 0, marginTop: 4 }}></div>
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: 15 }}>Critical Escalation Triggered</div>
                  <div style={{ fontSize: 14, color: 'var(--muted)', margin: '4px 0 8px' }}>{patient.alertReason}</div>
                  <div style={{ fontSize: 12, color: 'var(--critical)', fontWeight: 600 }}>{patient.lastAlertTime} hours ago</div>
                </div>
              </div>
            ) : (
              <div className="muted">No active historical alerts in the last 30 days.</div>
            )}
          </div>
        </div>

        {/* Right: AI Assistant */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <AssistantChat
            patientData={{
              name: patient.name,
              age: patient.age,
              latestGlucose: patient.latestGlucose,
              riskIndex: patient.individualRiskIndex,
              symptoms: patientProfile.symptoms,
              dietaryHabits: patientProfile.dietaryHabits,
              exerciseFrequency: patientProfile.exerciseFrequency
            }}
          />
        </div>
      </div>

      <PatientQuestionnaire
        patientId={patient.id}
        profile={patientProfile}
        onProfileUpdate={handleProfileUpdate}
      />
    </div>
  )
}
