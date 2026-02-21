import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Dashboard from './Dashboard'
import Patients from './Patients'
import PatientDetail from './PatientDetail'
import Community from './Community'
import Alerts from './Alerts'

interface DoctorLayoutProps {
    onLogout: () => void
}

export default function DoctorLayout({ onLogout }: DoctorLayoutProps) {
    return (
        <div className="app-root">
            <Sidebar onLogout={onLogout} />
            <main className="content">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/patients" element={<Patients />} />
                    <Route path="/patients/:patientId" element={<PatientDetail />} />
                    <Route path="/community" element={<Community />} />
                    <Route path="/alerts" element={<Alerts />} />
                    <Route path="*" element={<Navigate to="/" />} />
                </Routes>
            </main>
        </div>
    )
}
