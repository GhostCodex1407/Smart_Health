import React, { useState, useEffect, useRef } from 'react'

type Message = {
    id: string
    role: 'user' | 'ai'
    content: string
    timestamp: string
}

export default function PatientAssistantChat() {
    const [messages, setMessages] = useState<Message[]>([
        {
            id: '1',
            role: 'ai',
            content: "Hello John! 👋 I'm your Cavista Health Guide. I'm here to help you understand your health trends, prepare for your next appointment, or suggest healthy recipes. What's on your mind today?",
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
    ])
    const [input, setInput] = useState('')
    const [loading, setLoading] = useState(false)
    const bottomRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages, loading])

    const generateFriendlyResponse = (question: string): string => {
        const lowerQuestion = question.toLowerCase()

        if (lowerQuestion.includes('glucose') || lowerQuestion.includes('sugar')) {
            return "Your recent glucose reading was 112 mg/dL. That's looking excellent! 🌟 Staying hydrated and getting a quick 15-minute walk after meals can help keep it right in this sweet spot. How are you feeling overall?"
        }

        if (lowerQuestion.includes('diet') || lowerQuestion.includes('food') || lowerQuestion.includes('recipe')) {
            return "Since you're managing your blood sugar, I highly recommend a Mediterranean-style dinner tonight. Maybe some grilled salmon with quinoa and roasted asparagus? 🥦 It's delicious, filling, and won't cause unexpected spikes."
        }

        if (lowerQuestion.includes('appointment') || lowerQuestion.includes('doctor')) {
            return "You don't have any appointments scheduled for this week. Would you like me to help you set up a quick virtual check-in with Dr. Smith?"
        }

        return "That's a great question! While I'm still learning, I want to make sure you get the best advice. Remember that I'm here to support you, but you should check with Dr. Smith for serious medical decisions. Could you tell me a little more about what's bothering you? 💙"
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
            const response = generateFriendlyResponse(text)
            const aiMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: 'ai',
                content: response,
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            }
            setMessages(prev => [...prev, aiMsg])
            setLoading(false)
        }, 1500) // Slightly longer to feel more "thoughtful" and conversational
    }

    return (
        <div style={{ maxWidth: 800, margin: '0 auto', display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)' }}>
            {/* Header */}
            <div style={{ padding: '32px 32px 24px', flexShrink: 0 }}>
                <h1 style={{ fontSize: 32, fontWeight: 700, color: '#0f172a', margin: 0, letterSpacing: '-0.5px' }}>Your AI Health Guide</h1>
                <p style={{ fontSize: 16, color: '#64748b', margin: '4px 0 0 0' }}>Ask me anything about your wellness plan, readings, or goals.</p>
            </div>

            {/* Chat Area */}
            <div className="card" style={{ flex: 1, margin: '0 32px 32px', background: '#ffffff', borderRadius: 24, boxShadow: '0 10px 40px -10px rgba(0,0,0,0.05)', border: 'none', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>

                {/* Messages */}
                <div style={{ flex: 1, overflowY: 'auto', padding: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
                    {messages.map(msg => (
                        <div key={msg.id} style={{ display: 'flex', gap: 16, flexDirection: msg.role === 'user' ? 'row-reverse' : 'row' }}>
                            {/* Avatar */}
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: msg.role === 'user' ? '#3b82f6' : 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
                                {msg.role === 'user' ? 'JH' : '✨'}
                            </div>

                            {/* Bubble */}
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: msg.role === 'user' ? 'flex-end' : 'flex-start', maxWidth: '75%' }}>
                                <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6, fontWeight: 600 }}>
                                    {msg.role === 'user' ? 'You' : 'Health Guide'} • {msg.timestamp}
                                </div>
                                <div style={{
                                    background: msg.role === 'user' ? '#3b82f6' : '#f8fafc',
                                    color: msg.role === 'user' ? '#fff' : '#0f172a',
                                    padding: '16px 20px',
                                    borderRadius: msg.role === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px',
                                    fontSize: 15,
                                    lineHeight: 1.6,
                                    boxShadow: msg.role === 'user' ? '0 4px 12px rgba(59, 130, 246, 0.2)' : '0 2px 4px rgba(0,0,0,0.02)',
                                    border: msg.role === 'user' ? 'none' : '1px solid #f1f5f9'
                                }}>
                                    {msg.content}
                                </div>
                            </div>
                        </div>
                    ))}

                    {loading && (
                        <div style={{ display: 'flex', gap: 16, flexDirection: 'row' }}>
                            <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, #10b981, #059669)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>✨</div>
                            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                                <div style={{ fontSize: 12, color: '#94a3b8', marginBottom: 6, fontWeight: 600 }}>Health Guide • Typing</div>
                                <div style={{ background: '#f8fafc', padding: '16px 20px', borderRadius: '20px 20px 20px 4px', display: 'flex', gap: 6, border: '1px solid #f1f5f9' }}>
                                    <span style={{ animation: 'bounce 1.4s infinite ease-in-out both', width: 6, height: 6, background: '#cbd5e1', borderRadius: '50%' }}></span>
                                    <span style={{ animation: 'bounce 1.4s infinite ease-in-out both', width: 6, height: 6, background: '#cbd5e1', borderRadius: '50%', animationDelay: '0.2s' }}></span>
                                    <span style={{ animation: 'bounce 1.4s infinite ease-in-out both', width: 6, height: 6, background: '#cbd5e1', borderRadius: '50%', animationDelay: '0.4s' }}></span>
                                </div>
                            </div>
                        </div>
                    )}
                    <div ref={bottomRef} />
                </div>

                {/* Suggested Prompts */}
                <div style={{ padding: '0 32px 16px', display: 'flex', gap: 12, overflowX: 'auto', borderTop: 'none' }}>
                    {['Review my glucose', 'Suggest a healthy dinner', 'Should I see Dr. Smith?'].map(prompt => (
                        <button
                            key={prompt}
                            onClick={() => handleSendMessage(prompt)}
                            disabled={loading}
                            style={{
                                whiteSpace: 'nowrap',
                                padding: '8px 16px',
                                background: '#f1f5f9',
                                color: '#475569',
                                border: 'none',
                                borderRadius: 100,
                                fontSize: 13,
                                fontWeight: 600,
                                cursor: 'pointer',
                                transition: 'all 0.2s',
                            }}
                        >
                            {prompt}
                        </button>
                    ))}
                </div>

                {/* Input Area */}
                <div style={{ padding: '0 32px 32px', display: 'flex', gap: 12 }}>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        placeholder="Ask your health guide a question..."
                        disabled={loading}
                        style={{
                            flex: 1,
                            padding: '16px 24px',
                            background: '#f8fafc',
                            border: '1px solid #e2e8f0',
                            borderRadius: 100,
                            color: '#0f172a',
                            fontSize: 15,
                            outline: 'none',
                            transition: 'border-color 0.2s'
                        }}
                    />
                    <button
                        onClick={() => handleSendMessage()}
                        disabled={loading || !input.trim()}
                        style={{
                            width: 56,
                            height: 56,
                            borderRadius: '50%',
                            background: '#3b82f6',
                            color: '#fff',
                            border: 'none',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            opacity: loading || !input.trim() ? 0.5 : 1,
                            transition: 'all 0.2s',
                            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)'
                        }}
                    >
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="22" y1="2" x2="11" y2="13"></line>
                            <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
