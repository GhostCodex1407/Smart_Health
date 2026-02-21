import React, { useState, useEffect, useRef } from 'react'

type Message = {
  id: string
  role: 'user' | 'ai'
  content: string
  timestamp: string
  context?: string
}

type PatientData = {
  name: string
  age: number
  latestGlucose: number
  riskIndex: number
  symptoms: string[]
  dietaryHabits: string
  exerciseFrequency: string
}

type Props = {
  patientData: PatientData
}

export default function AssistantChat({ patientData }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: `Hi! I'm the clinical AI assistant for ${patientData.name}.\nHow can I assist your triage today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      context: 'Based on last 14 days clinical logs'
    }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const generatePersonalizedResponse = (question: string): { response: string; context: string } => {
    const lowerQuestion = question.toLowerCase()
    if (lowerQuestion.includes('diet') || lowerQuestion.includes('eat') || lowerQuestion.includes('food')) {
      return {
        response: `Based on ${patientData.name}'s stated diet: "${patientData.dietaryHabits || 'Not reported'}".\n\n• Recommend increased fiber to slow postprandial spikes\n• Protein incorporation with meals\n• Minimize fast-carb intake.\nGiven risk index ${patientData.riskIndex}, strict adherence is advised.`,
        context: `Data source: Patient Health Questionnaire`
      }
    }
    if (lowerQuestion.includes('exercise') || lowerQuestion.includes('activity')) {
      return {
        response: `${patientData.name}'s current activity: "${patientData.exerciseFrequency || 'None'}".\n\n• Begin with a 30-min daily walk\n• Monitor glucose pre/post exertion.\nConsistent activity lowers long-term risk by ~15%.`,
        context: `Data source: Apple Health / FitBit logs`
      }
    }
    return {
      response: `Synthesizing ${patientData.name}'s logs...\n\n• Latest Glucose: ${patientData.latestGlucose} mg/dL\n• Computed Risk: ${patientData.riskIndex}\n• Reported Symptoms: ${patientData.symptoms.join(', ') || 'None'}\n\nPlease specify if you'd like an intervention plan for these metrics.`,
      context: 'Live Data Stream Aggregation'
    }
  }

  const handleSendMessage = (text: string = input) => {
    if (!text.trim()) return
    setLoading(true)
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
    setInput('')
    setMessages(prev => [...prev, userMsg])

    setTimeout(() => {
      const { response, context } = generatePersonalizedResponse(text)
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        context
      }
      setMessages(prev => [...prev, aiMsg])
      setLoading(false)
    }, 1200)
  }

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: 600, padding: 0, overflow: 'hidden', border: '1px solid var(--card-border)' }}>
      {/* Header */}
      <div style={{ padding: '20px 24px', background: 'rgba(15, 23, 42, 0.8)', borderBottom: '1px solid var(--card-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, var(--ai-accent), var(--primary))', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 10px rgba(168, 85, 247, 0.4)' }}>
            <span style={{ fontSize: 16 }}>🤖</span>
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: 16, color: '#fff' }}>Copilot</h3>
            <div style={{ fontSize: 11, color: 'var(--success)', display: 'flex', alignItems: 'center', gap: 4, marginTop: 4 }}>
              <span className="health-indicator stable" style={{ width: 6, height: 6 }}></span>
              Context: Meds + Diet + EHR Loaded
            </div>
          </div>
        </div>
      </div>

      {/* Chat messages */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: 20 }}>
        {messages.map(msg => (
          <div key={msg.id} style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6, fontWeight: 500 }}>
              {msg.role === 'user' ? 'You' : 'Copilot'} • {msg.timestamp}
            </div>
            <div
              style={{
                background: msg.role === 'user' ? 'var(--primary)' : 'rgba(30, 41, 59, 0.7)',
                color: msg.role === 'user' ? '#fff' : 'var(--text-main)',
                padding: '12px 16px',
                borderRadius: msg.role === 'user' ? '12px 12px 0 12px' : '12px 12px 12px 0',
                maxWidth: '85%',
                whiteSpace: 'pre-wrap',
                lineHeight: 1.5,
                fontSize: 14,
                border: msg.role === 'ai' ? '1px solid rgba(255,255,255,0.05)' : 'none',
                boxShadow: 'var(--shadow-sm)'
              }}
            >
              {msg.content}
            </div>
            {msg.context && (
              <div style={{ fontSize: 10, color: 'var(--muted)', fontStyle: 'italic', marginTop: 8, display: 'flex', alignItems: 'center', gap: 4, background: 'rgba(255,255,255,0.05)', padding: '4px 8px', borderRadius: 4 }}>
                <span style={{ color: 'var(--ai-accent)' }}>✦</span> {msg.context}
              </div>
            )}
          </div>
        ))}
        {loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', marginBottom: 6, fontWeight: 500 }}>Copilot • Generating</div>
            <div style={{ background: 'rgba(30, 41, 59, 0.7)', padding: '12px 16px', borderRadius: '12px 12px 12px 0', display: 'flex', gap: 4 }}>
              <span style={{ animation: 'pulse 1s infinite', width: 6, height: 6, background: 'var(--muted)', borderRadius: '50%' }}></span>
              <span style={{ animation: 'pulse 1s infinite 0.2s', width: 6, height: 6, background: 'var(--muted)', borderRadius: '50%' }}></span>
              <span style={{ animation: 'pulse 1s infinite 0.4s', width: 6, height: 6, background: 'var(--muted)', borderRadius: '50%' }}></span>
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggested Prompts & Input */}
      <div style={{ padding: '16px 20px', background: 'rgba(15, 23, 42, 0.5)', borderTop: '1px solid var(--card-border)' }}>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, overflowX: 'auto', paddingBottom: 4 }}>
          {['Summarize Diet', 'Suggest Exercise', 'Review Symptoms'].map(prompt => (
            <button
              key={prompt}
              onClick={() => handleSendMessage(prompt)}
              disabled={loading}
              style={{ whiteSpace: 'nowrap', padding: '6px 12px', background: 'rgba(56, 189, 248, 0.1)', border: '1px solid rgba(56, 189, 248, 0.2)', color: 'var(--primary)', borderRadius: 'var(--radius-full)', fontSize: 12, cursor: 'pointer', transition: 'all 0.2s' }}
            >
              {prompt}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Ask Copilot..."
            disabled={loading}
            style={{
              flex: 1,
              padding: '12px 16px',
              background: 'rgba(0,0,0,0.2)',
              border: '1px solid var(--card-border)',
              borderRadius: 'var(--radius-md)',
              color: 'var(--text-main)',
              fontFamily: 'inherit',
              fontSize: 14,
              outline: 'none',
            }}
          />
          <button
            onClick={() => handleSendMessage()}
            disabled={loading || !input.trim()}
            style={{
              padding: '0 20px',
              background: 'var(--primary)',
              color: '#fff',
              border: 'none',
              borderRadius: 'var(--radius-md)',
              cursor: 'pointer',
              fontWeight: 600,
              opacity: loading || !input.trim() ? 0.5 : 1,
              transition: 'background 0.2s'
            }}
          >
            {loading ? '...' : 'Send'}
          </button>
        </div>
      </div>
    </div>
  )
}
