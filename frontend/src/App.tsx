import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import DoctorLayout from './pages/DoctorLayout'
import PatientLayout from './pages/PatientLayout'

export default function App() {
  const [user, setUser] = useState<{ role: 'doctor' | 'patient' } | null>(null)

  if (!user) {
    return <Login onLogin={(role) => setUser({ role })} />
  }

  return (
    <Routes>
      {user.role === 'doctor' && (
        <Route path="/*" element={<DoctorLayout onLogout={() => setUser(null)} />} />
      )}
      {user.role === 'patient' && (
        <Route path="/*" element={<PatientLayout onLogout={() => setUser(null)} />} />
      )}
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}
