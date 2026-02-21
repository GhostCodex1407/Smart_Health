import React, { useState } from 'react'

type PatientProfile = {
  age: number
  glucoseLevels: number[]
  symptoms: string[]
  medications: string[]
  dietaryHabits: string
  exerciseFrequency: string
  comorbidities: string[]
}

type Props = {
  patientId: string
  profile: PatientProfile
  onProfileUpdate: (updates: Partial<PatientProfile>) => void
}

export default function PatientQuestionnaire({ patientId, profile, onProfileUpdate }: Props) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null)
  const [symptoms, setSymptomsInput] = useState('')
  const [dietInput, setDietInput] = useState(profile.dietaryHabits || '')
  const [exerciseInput, setExerciseInput] = useState(profile.exerciseFrequency || '')

  const handleAddSymptom = () => {
    if (symptoms.trim()) {
      onProfileUpdate({ symptoms: [...profile.symptoms, symptoms] })
      setSymptomsInput('')
    }
  }

  const handleRemoveSymptom = (idx: number) => {
    onProfileUpdate({ symptoms: profile.symptoms.filter((_, i) => i !== idx) })
  }

  return (
    <div className="card p-12" style={{ marginBottom: 16, background: '#f9fafb' }}>
      <h3 style={{ marginTop: 0 }}>📋 Patient Profile (AI Learning)</h3>
      <p style={{ fontSize: 12, color: '#6b7280', marginBottom: 12 }}>
        This information personalizes AI responses. Updates auto-save.
      </p>

      {/* Symptoms */}
      <div style={{ marginBottom: 12 }}>
        <button
          onClick={() => setExpandedSection(expandedSection === 'symptoms' ? null : 'symptoms')}
          style={{
            width: '100%',
            padding: 12,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 6,
            textAlign: 'left',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>Reported Symptoms ({profile.symptoms.length})</span>
          <span>{expandedSection === 'symptoms' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'symptoms' && (
          <div style={{ padding: 12, background: '#fff', borderBottom: '1px solid #e5e7eb', borderLeft: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb' }}>
            <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
              <input
                type="text"
                placeholder="e.g., fatigue, blurred vision"
                value={symptoms}
                onChange={(e) => setSymptomsInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddSymptom()}
                style={{ flex: 1, padding: '6px 10px', border: '1px solid #d1d5db', borderRadius: 4 }}
              />
              <button onClick={handleAddSymptom} style={{ padding: '6px 12px', background: '#dbeafe', color: '#2563eb', border: 'none', borderRadius: 4, cursor: 'pointer', fontWeight: 600 }}>
                Add
              </button>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {profile.symptoms.map((s, i) => (
                <span key={i} style={{ background: '#dbeafe', color: '#2563eb', padding: '4px 8px', borderRadius: 4, fontSize: 12, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {s}
                  <button onClick={() => handleRemoveSymptom(i)} style={{ all: 'unset', cursor: 'pointer', fontWeight: 700 }}>×</button>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Diet */}
      <div style={{ marginBottom: 12 }}>
        <button
          onClick={() => setExpandedSection(expandedSection === 'diet' ? null : 'diet')}
          style={{
            width: '100%',
            padding: 12,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 6,
            textAlign: 'left',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>Dietary Habits</span>
          <span>{expandedSection === 'diet' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'diet' && (
          <div style={{ padding: 12, background: '#fff', borderBottom: '1px solid #e5e7eb', borderLeft: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb' }}>
            <textarea
              value={dietInput}
              onChange={(e) => setDietInput(e.target.value)}
              onBlur={() => onProfileUpdate({ dietaryHabits: dietInput })}
              placeholder="Describe typical daily diet..."
              style={{ width: '100%', padding: 10, border: '1px solid #d1d5db', borderRadius: 4, minHeight: 80, fontFamily: 'inherit' }}
            />
          </div>
        )}
      </div>

      {/* Exercise */}
      <div>
        <button
          onClick={() => setExpandedSection(expandedSection === 'exercise' ? null : 'exercise')}
          style={{
            width: '100%',
            padding: 12,
            background: '#fff',
            border: '1px solid #e5e7eb',
            borderRadius: 6,
            textAlign: 'left',
            fontWeight: 600,
            cursor: 'pointer',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}
        >
          <span>Exercise Frequency</span>
          <span>{expandedSection === 'exercise' ? '▼' : '▶'}</span>
        </button>
        {expandedSection === 'exercise' && (
          <div style={{ padding: 12, background: '#fff', borderBottom: '1px solid #e5e7eb', borderLeft: '1px solid #e5e7eb', borderRight: '1px solid #e5e7eb' }}>
            <select
              value={exerciseInput}
              onChange={(e) => {
                setExerciseInput(e.target.value)
                onProfileUpdate({ exerciseFrequency: e.target.value })
              }}
              style={{ width: '100%', padding: '6px 10px', border: '1px solid #d1d5db', borderRadius: 4 }}
            >
              <option value="">Select frequency</option>
              <option value="none">None</option>
              <option value="1-2x per week">1–2x per week</option>
              <option value="3-4x per week">3–4x per week</option>
              <option value="daily">Daily</option>
            </select>
          </div>
        )}
      </div>
    </div>
  )
}
