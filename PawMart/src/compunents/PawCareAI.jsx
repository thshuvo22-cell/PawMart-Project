
import React, { useEffect, useRef, useState } from 'react';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? 'http://localhost:3000'
    : 'https://pawmart-backend-tav8.onrender.com');

const PawCareAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [petType, setPetType] = useState('Cat');
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [loading, setLoading] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hello! 🐾 I'm PawCare AI, your pet health and care assistant. Ask me anything about your cat or dog. How can I help your lovely pet today?"
    }
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth'
    });
  }, [messages, loading]);

  const sendMessage = async (customMessage) => {
    const message = (customMessage ?? input).trim();

    if (!message || loading) return;

    setIsOpen(true);
    setInput('');

    setMessages(prev => [
      ...prev,
      {
        role: 'user',
        text: message
      }
    ]);

    setLoading(true);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/pet-ai/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            message,
            petType,
            petName,
            petAge
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || `Request failed: ${response.status}`
        );
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.answer || 'Sorry, I could not generate an answer.'
        }
      ]);

    } catch (error) {
      console.error('PawCare AI Error:', error);

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: 'Sorry! PawCare AI is temporarily unavailable. Please try again later.'
        }
      ]);

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[9999]">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 flex h-[min(610px,calc(100vh-110px))] w-[min(390px,calc(100vw-40px))] flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-2xl">

          {/* Header */}
          <div className="flex items-center justify-between bg-gradient-to-r from-green-600 to-emerald-500 p-4 text-white">

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-2xl">
                🐾
              </div>

              <div>
                <h3 className="font-bold text-lg">
                  PawCare AI
                </h3>
                <p className="text-xs text-green-100">
                  Your Smart Pet Assistant
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full px-3 py-1 text-xl hover:bg-white/20"
              aria-label="Close chatbot"
            >
              ×
            </button>
          </div>

          {/* Pet Information */}
          <div className="grid grid-cols-3 gap-2 border-b bg-white p-3">

            <select
              value={petType}
              onChange={e => setPetType(e.target.value)}
              className="min-w-0 rounded-lg border p-2 text-sm outline-none focus:border-green-500"
              aria-label="Pet type"
            >
              <option value="Cat">🐱 Cat</option>
              <option value="Dog">🐶 Dog</option>
            </select>

            <input
              type="text"
              value={petName}
              onChange={e => setPetName(e.target.value)}
              placeholder="Pet name"
              maxLength={50}
              className="min-w-0 rounded-lg border p-2 text-sm outline-none focus:border-green-500"
            />

            <input
              type="text"
              value={petAge}
              onChange={e => setPetAge(e.target.value)}
              placeholder="Pet age"
              maxLength={50}
              className="min-w-0 rounded-lg border p-2 text-sm outline-none focus:border-green-500"
            />
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto bg-gray-50 p-4">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === 'user'
                    ? 'justify-end'
                    : 'justify-start'
                }`}
              >
                <div
                  className={`max-w-[88%] whitespace-pre-wrap break-words rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'rounded-br-sm bg-green-600 text-white'
                      : 'rounded-bl-sm border border-gray-200 bg-white text-gray-800 shadow-sm'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-2xl bg-white px-4 py-3 text-sm text-gray-500 shadow-sm">
                  PawCare AI is thinking...
                  <span className="ml-2 animate-pulse">🐾</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Questions */}
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 border-t bg-white p-3">
              {[
                'My cat is not eating.',
                'What food is healthy for my dog?',
                'How can I care for a new kitten?'
              ].map(question => (
                <button
                  key={question}
                  onClick={() => sendMessage(question)}
                  disabled={loading}
                  className="rounded-full border border-green-200 px-3 py-2 text-xs text-green-700 hover:bg-green-50 disabled:opacity-50"
                >
                  {question}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <form
            onSubmit={e => {
              e.preventDefault();
              sendMessage();
            }}
            className="flex items-center gap-2 border-t bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about your pet..."
              maxLength={2000}
              disabled={loading}
              className="min-w-0 flex-1 rounded-full border border-gray-300 px-4 py-3 text-sm outline-none focus:border-green-500 disabled:bg-gray-100"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-green-600 text-xl text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              ➤
            </button>
          </form>

          <div className="bg-gray-50 px-3 pb-2 text-center text-[10px] text-gray-500">
            AI guidance only. Not a substitute for veterinary diagnosis.
          </div>
        </div>
      )}

      {/* Floating Chat Button */}
      <div className="flex justify-end">
        <button
          onClick={() => setIsOpen(prev => !prev)}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-green-600 to-emerald-500 text-3xl text-white shadow-xl transition hover:scale-110 hover:shadow-2xl"
          aria-label="Open PawCare AI"
        >
          {isOpen ? '×' : '🐾'}
        </button>
      </div>

    </div>
  );
};

export default PawCareAI;
