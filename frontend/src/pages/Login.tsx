import React, { useState } from 'react'

interface LoginProps {
  onLogin: (role: 'doctor' | 'patient') => void
}

export default function Login({ onLogin }: LoginProps) {
  return (
    <div className="login-container">
      <div className="login-card card">
        <h1>Cavista Health Portal</h1>
        <p className="login-subtitle muted">Please select your portal to continue.</p>
        
        <div className="login-actions">
          <button 
            className="btn btn-doctor" 
            onClick={() => onLogin('doctor')}
          >
            <div className="btn-icon">🧑‍⚕️</div>
            <div className="btn-text">
              <h3>Doctor Portal</h3>
              <p>Manage patients & clinic operations</p>
            </div>
          </button>

          <button 
            className="btn btn-patient" 
            onClick={() => onLogin('patient')}
          >
            <div className="btn-icon">🤒</div>
            <div className="btn-text">
              <h3>Patient Portal</h3>
              <p>View health insights & appointments</p>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
