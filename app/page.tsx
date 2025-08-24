'use client';

import { useState } from 'react';

export default function HomePage() {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Bonjour ! Posez-moi vos questions, je suis Grok 2.5, à votre service.' }
  ]);
  const [input, setInput] = useState('');

  async function sendMessage() {
    if (!input.trim()) return;
    // Appel API simplifié, à adapter selon votre api interne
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
    <main style={{ maxWidth: 640, margin: 'auto', padding: 20 }}>
      <h1>Chat Grok 2.5</h1>
      <div style={{ height: '60vh', overflowY: 'scroll', border: '1px solid #ddd', padding: 10 }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ textAlign: msg.role === 'user' ? 'right' : 'left' }}>
            <p>{msg.content}</p>
          </div>
        ))}
      </div>
      <textarea value={input} onChange={(e) => setInput(e.target.value)} rows={3} style={{ width: '100%' }} />
      <button onClick={sendMessage} style={{ marginTop: 10 }}>Envoyer</button>
    </main>
  );
}
