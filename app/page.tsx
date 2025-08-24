'use client';

import { useState } from 'react';

export default function HomePage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Bonjour ! Posez-moi vos questions, je suis Grok 2.5, à votre service.' }
  ]);
  const [input, setInput] = useState('');

  async function sendMessage() {
    if (!input.trim()) return;
    // Appel API simplifié
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: input }),
    });
    const data = await response.json();
    setMessages([...messages, { role: 'user', content: input }, { role: 'assistant', content: data.content }]);
    setInput('');
  }

  return (
    <main style={{ maxWidth: 640, margin: 'auto', padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Chat Grok 2.5</h1>
      <div style={{ height: '60vh', overflowY: 'auto', border: '1px solid #ddd', padding: 10, marginBottom: 10 }}>
        {messages.map((msg, index) => (
          <div key={index} style={{ textAlign: msg.role === 'user' ? 'right' : 'left', margin: '8px 0' }}>
            <p style={{ display: 'inline-block', padding: '10px 15px', borderRadius: 20, backgroundColor: msg.role === 'user' ? '#0b93f6' : '#e5e5ea', color: msg.role === 'user' ? 'white' : 'black', maxWidth: '80%', wordBreak: 'break-word' }}>
              {msg.content}
            </p>
          </div>
        ))}
      </div>
      <textarea
        rows={3}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Tapez votre message ici..."
        style={{ width: '100%', padding: 10, borderRadius: 8, border: '1px solid #ccc', resize: 'none' }}
        onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
      />
      <button onClick={sendMessage} style={{ marginTop: 10, padding: 12, width: '100%', backgroundColor: '#0b93f6', color: 'white', border: 'none', borderRadius: 8 }}>
        Envoyer
      </button>
    </main>
  );
}
