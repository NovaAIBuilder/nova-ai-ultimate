
'use client';

import { useState } from 'react';

type ChatMessage = {
  role: 'user' | 'nova';
  text: string;
};

export default function Home() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);

  async function sendMessage(e: React.FormEvent) {
    e.preventDefault();
    if (!message.trim() || loading) return;

    const question = message.trim();

    setMessages((old) => [...old, { role: 'user', text: question }]);
    setMessage('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: question }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Something went wrong.');
      }

      setMessages((old) => [
        ...old,
        { role: 'nova', text: data.reply },
      ]);
    } catch (error) {
      setMessages((old) => [
        ...old,
        {
          role: 'nova',
          text: error instanceof Error ? error.message : 'Could not connect to AI.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#080611] text-white flex">
      <aside className="hidden md:flex w-64 border-r border-white/10 p-6 flex-col">
        <h1 className="text-3xl font-bold text-violet-400">✦ NOVA</h1>
        <p className="text-xs text-gray-500 mt-2">AI ULTIMATE</p>
        <button
          onClick={() => setMessages([])}
          className="mt-12 rounded-xl bg-violet-600 p-3 text-left hover:bg-violet-500"
        >
          + New conversation
        </button>
        <div className="mt-10 text-sm text-gray-500">YOUR SPACE</div>
        <p className="mt-5 text-gray-300">✧ AI Assistant</p>
        <p className="mt-4 text-gray-300">◈ Memory</p>
        <p className="mt-4 text-gray-300">⚙ Settings</p>
        <div className="mt-auto rounded-xl border border-white/10 p-4">
          <div className="text-violet-300">● NOVA SYSTEM</div>
          <p className="text-xs text-gray-500 mt-2">Interface online</p>
        </div>
      </aside>

      <section className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-6">
          <div className="font-semibold">NOVA <span className="text-violet-400">AI</span></div>
          <div className="text-xs text-green-400">● SYSTEM READY</div>
        </header>

        <div className="flex-1 flex flex-col items-center justify-center px-5 py-10">
          {messages.length === 0 ? (
            <div className="text-center max-w-2xl">
              <div className="mx-auto w-24 h-24 rounded-full bg-violet-600/20 border border-violet-400/40 flex items-center justify-center text-5xl shadow-[0_0_70px_rgba(139,92,246,0.3)]">
                ✦
              </div>
              <p className="text-violet-400 text-sm tracking-[0.4em] mt-9">
                YOUR AI COMPANION
              </p>
              <h2 className="text-5xl md:text-7xl font-bold mt-4">
                Hello, <span className="text-violet-400">Human.</span>
              </h2>
              <p className="text-gray-400 mt-6 text-lg">
                I am NOVA. Your ideas, my intelligence.
                <br />Let's create something extraordinary.
              </p>
              <div className="grid sm:grid-cols-3 gap-3 mt-12 text-left">
                {['Answer questions', 'Explore ideas', 'Build projects'].map((item) => (
                  <div key={item} className="rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-gray-300">
                    ✧ {item}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="w-full max-w-2xl space-y-5">
              {messages.map((item, index) => (
                <div key={index} className={`rounded-2xl p-5 ${
                  item.role === 'user'
                    ? 'bg-violet-600/20 ml-8'
                    : 'bg-white/5 border border-white/10 mr-8'
                }`}>
                  <p className="text-xs text-violet-300 mb-2">
                    {item.role === 'user' ? 'YOU' : '✦ NOVA'}
                  </p>
                  <p className="text-gray-200 whitespace-pre-wrap">{item.text}</p>
                </div>
              ))}
              {loading && (
                <div className="rounded-2xl p-5 bg-white/5 border border-white/10 mr-8 text-violet-300">
                  ✦ NOVA is thinking...
                </div>
              )}
            </div>
          )}
        </div>

        <form onSubmit={sendMessage} className="w-full max-w-3xl mx-auto px-5 pb-8">
          <div className="flex items-center gap-3 rounded-2xl border border-violet-400/30 bg-white/5 p-3 focus-within:border-violet-400">
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask NOVA anything..."
              disabled={loading}
              className="flex-1 bg-transparent outline-none text-white placeholder-gray-500 px-2"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-violet-600 hover:bg-violet-500 disabled:opacity-50 rounded-xl px-5 py-3 font-semibold"
            >
              {loading ? 'Thinking...' : 'Send ↑'}
            </button>
          </div>
          <p className="text-center text-gray-600 text-xs mt-4">
            NOVA AI ULTIMATE · Your journey starts here
          </p>
        </form>
      </section>
    </main>
  );
}
