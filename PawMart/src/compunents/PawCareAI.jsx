import React, { useEffect, useRef, useState } from 'react';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' &&
  ['localhost', '127.0.0.1'].includes(window.location.hostname)
    ? 'http://localhost:3000'
    : 'https://pawmart-backend-tav8.onrender.com');

const INITIAL_MESSAGE = {
  role: 'assistant',
  text: "Hello! I'm PawCare AI, your pet health and care assistant. Tell me what's happening with your pet, and I'll help you understand the next steps. 🐾",
};

const SUGGESTED_QUESTIONS = [
  'My cat is not eating properly.',
  'What food is healthy for my dog?',
  'How do I care for a new kitten?',
];

const PawMark = ({ className = 'h-6 w-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <ellipse cx="12" cy="15.6" rx="5.2" ry="4.1" />
    <ellipse cx="5.2" cy="9.1" rx="2.1" ry="2.8" transform="rotate(-25 5.2 9.1)" />
    <ellipse cx="10" cy="5.9" rx="2.1" ry="2.7" transform="rotate(-8 10 5.9)" />
    <ellipse cx="15.4" cy="6.1" rx="2.1" ry="2.7" transform="rotate(10 15.4 6.1)" />
    <ellipse cx="19.1" cy="9.8" rx="2.1" ry="2.7" transform="rotate(28 19.1 9.8)" />
  </svg>
);

const SendIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="M21 3 10.8 13.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m21 3-6.5 18-3.7-7.8L3 9.5 21 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
    <rect x="8" y="8" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.7" />
    <path d="M16 8V5.5A1.5 1.5 0 0 0 14.5 4h-9A1.5 1.5 0 0 0 4 5.5v9A1.5 1.5 0 0 0 5.5 16H8" stroke="currentColor" strokeWidth="1.7" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
    <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

const CloseIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
    <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
  </svg>
);

const PawCareAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [petType, setPetType] = useState('Cat');
  const [petName, setPetName] = useState('');
  const [petAge, setPetAge] = useState('');
  const [petAgeUnit, setPetAgeUnit] = useState('months');
  const [loading, setLoading] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState(null);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages, loading]);

  const startNewChat = () => {
    if (loading) return;
    setMessages([INITIAL_MESSAGE]);
    setInput('');
    setCopiedIndex(null);
    inputRef.current?.focus();
  };

  const copyMessage = async (text, index) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedIndex(index);
      window.setTimeout(() => setCopiedIndex(null), 1600);
    } catch (error) {
      console.error('Could not copy message:', error);
    }
  };

  const sendMessage = async (customMessage) => {
    const message = (customMessage ?? input).trim();
    if (!message || loading) return;

    setIsOpen(true);
    setInput('');
    setMessages((previous) => [...previous, { role: 'user', text: message }]);
    setLoading(true);

    // Keep the API's existing petAge field as a readable string, e.g. "8 months".
    const formattedPetAge = petAge.trim()
      ? `${petAge.trim()} ${petAgeUnit}`
      : '';

    try {
      const response = await fetch(`${API_BASE_URL}/api/pet-ai/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message,
          petType,
          petName: petName.trim(),
          petAge: formattedPetAge,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.message || `Request failed: ${response.status}`);
      }

      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: data.answer || 'Sorry, I could not generate an answer. Please try again.',
        },
      ]);
    } catch (error) {
      console.error('PawCare AI Error:', error);
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'I’m having trouble connecting right now. Please try again in a moment.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 z-[9999] flex flex-col items-end sm:bottom-5 sm:right-5">
      {isOpen && (
        <section
          className="mb-3 flex h-[min(720px,calc(100dvh-100px))] w-[min(430px,calc(100vw-24px))] flex-col overflow-hidden rounded-[26px] border border-base-300 bg-base-100 text-base-content shadow-[0_24px_80px_rgba(0,0,0,0.24)] sm:mb-4"
          aria-label="PawCare AI chat"
        >
          {/* Premium header */}
          <header className="relative overflow-hidden bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-500 px-4 py-4 text-white">
            <div className="pointer-events-none absolute -right-8 -top-12 h-36 w-36 rounded-full border-[24px] border-white/10" />
            <div className="relative flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-white text-emerald-700 shadow-lg">
                  <PawMark className="h-7 w-7" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate text-lg font-bold tracking-tight">PawCare AI</h2>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs text-emerald-50">
                    <span className="h-2 w-2 rounded-full bg-lime-300 shadow-[0_0_0_3px_rgba(190,242,100,0.16)]" />
                    Your smart pet care assistant
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={startNewChat}
                  disabled={loading}
                  className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-2.5 text-xs font-medium text-white transition hover:bg-white/20 disabled:opacity-50"
                  aria-label="Start a new chat"
                  title="New chat"
                >
                  <PlusIcon />
                  <span className="hidden min-[380px]:inline">New chat</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-xl text-white/90 transition hover:bg-white/15 hover:text-white"
                  aria-label="Close PawCare AI"
                >
                  <CloseIcon />
                </button>
              </div>
            </div>
          </header>

          {/* Pet profile: theme-aware surfaces and readable text in both modes */}
          <div className="border-b border-base-300 bg-base-100 px-4 py-3">
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-base-content/65">
                <span className="text-emerald-600">✦</span>
                Pet profile
              </div>
              <span className="text-[10px] text-base-content/50">Optional details</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="block min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-base-content/65">Pet type</span>
                <select
                  value={petType}
                  onChange={(event) => setPetType(event.target.value)}
                  className="h-10 w-full min-w-0 rounded-xl border border-base-300 bg-base-100 px-3 text-sm text-base-content outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  aria-label="Pet type"
                >
                  <option value="Cat">🐱 Cat</option>
                  <option value="Dog">🐶 Dog</option>
                </select>
              </label>

              <label className="block min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-base-content/65">Pet name</span>
                <input
                  type="text"
                  value={petName}
                  onChange={(event) => setPetName(event.target.value)}
                  placeholder="e.g. Kitty"
                  maxLength={50}
                  className="h-10 w-full min-w-0 rounded-xl border border-base-300 bg-base-100 px-3 text-sm text-base-content placeholder:text-base-content/40 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  aria-label="Pet name"
                />
              </label>

              <label className="block min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-base-content/65">Pet age</span>
                <input
                  type="number"
                  min="0"
                  max="9999"
                  step="1"
                  inputMode="numeric"
                  value={petAge}
                  onChange={(event) => setPetAge(event.target.value)}
                  placeholder="Enter age"
                  className="h-10 w-full min-w-0 rounded-xl border border-base-300 bg-base-100 px-3 text-sm text-base-content placeholder:text-base-content/40 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  aria-label="Pet age number"
                />
              </label>

              <label className="block min-w-0">
                <span className="mb-1 block text-[11px] font-medium text-base-content/65">Age unit</span>
                <select
                  value={petAgeUnit}
                  onChange={(event) => setPetAgeUnit(event.target.value)}
                  className="h-10 w-full min-w-0 rounded-xl border border-base-300 bg-base-100 px-3 text-sm text-base-content outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20"
                  aria-label="Pet age unit"
                >
                  <option value="days">Days</option>
                  <option value="months">Months</option>
                  <option value="years">Years</option>
                </select>
              </label>
            </div>
            <p className="mt-2 text-[10px] leading-relaxed text-base-content/50">
              Example: 45 days · 8 months · 2 years
            </p>
          </div>

          {/* Conversation */}
          <div
            className="flex-1 space-y-4 overflow-y-auto bg-base-200/60 px-4 py-4"
            aria-live="polite"
            aria-relevant="additions"
          >
            {messages.map((message, index) => (
              <div
                key={`${index}-${message.role}`}
                className={`flex items-end gap-2 ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {message.role === 'assistant' && (
                  <div className="mb-5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200">
                    <PawMark className="h-4 w-4" />
                  </div>
                )}

                <div className={`group flex max-w-[86%] flex-col ${message.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={
                      message.role === 'user'
                        ? 'whitespace-pre-wrap break-words rounded-2xl rounded-br-md bg-gradient-to-br from-emerald-600 to-teal-600 px-4 py-3 text-sm leading-relaxed text-white shadow-md shadow-emerald-900/10'
                        : 'whitespace-pre-wrap break-words rounded-2xl rounded-bl-md border border-base-300 bg-base-100 px-4 py-3 text-sm leading-relaxed text-base-content shadow-sm'
                    }
                  >
                    {message.text}
                  </div>
                  {message.role === 'assistant' && (
                    <button
                      type="button"
                      onClick={() => copyMessage(message.text, index)}
                      className="mt-1.5 inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] text-base-content/55 transition hover:bg-base-300/70 hover:text-base-content"
                      aria-label="Copy AI response"
                    >
                      <CopyIcon />
                      {copiedIndex === index ? 'Copied' : 'Copy response'}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex items-end gap-2">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-200">
                  <PawMark className="h-4 w-4" />
                </div>
                <div className="rounded-2xl rounded-bl-md border border-base-300 bg-base-100 px-4 py-3 shadow-sm">
                  <div className="mb-1 text-xs font-semibold text-base-content">PawCare AI is thinking</div>
                  <div className="flex items-center gap-1.5" aria-label="AI is typing">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.25s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500 [animation-delay:-0.12s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-emerald-500" />
                  </div>
                </div>
              </div>
            )}

            {messages.length === 1 && !loading && (
              <div className="pl-9">
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-base-content/55">
                  Try asking
                </p>
                <div className="flex flex-wrap gap-2">
                  {SUGGESTED_QUESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => sendMessage(question)}
                      className="rounded-full border border-emerald-500/30 bg-base-100 px-3 py-2 text-left text-xs font-medium text-emerald-700 shadow-sm transition hover:border-emerald-500 hover:bg-emerald-500/10 dark:text-emerald-300"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Composer */}
          <form
            onSubmit={(event) => {
              event.preventDefault();
              sendMessage();
            }}
            className="border-t border-base-300 bg-base-100 p-3"
          >
            <div className="flex items-end gap-2 rounded-2xl border border-base-300 bg-base-100 p-1.5 shadow-sm transition focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/15">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(event) => setInput(event.target.value)}
                placeholder="Ask anything about your pet..."
                maxLength={2000}
                disabled={loading}
                className="min-w-0 flex-1 bg-transparent px-3 py-2.5 text-sm text-base-content placeholder:text-base-content/40 outline-none disabled:opacity-60"
                aria-label="Message PawCare AI"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-900/15 transition hover:scale-[1.03] hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:scale-100"
                aria-label="Send message"
              >
                <SendIcon />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] leading-relaxed text-base-content/50">
              AI guidance only. Not a substitute for veterinary diagnosis.
            </p>
          </form>
        </section>
      )}

      {/* Floating launcher */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-500 text-white shadow-[0_10px_30px_rgba(5,150,105,0.38)] transition duration-200 hover:-translate-y-1 hover:scale-105 hover:shadow-[0_14px_36px_rgba(5,150,105,0.45)] focus:outline-none focus:ring-4 focus:ring-emerald-500/30 sm:h-16 sm:w-16"
          aria-label="Open PawCare AI"
        >
          <PawMark className="h-8 w-8" />
        </button>
      )}
    </div>
  );
};

export default PawCareAI;
