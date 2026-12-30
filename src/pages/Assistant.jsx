import { useEffect, useRef, useState } from 'react';
import {
  Bot,
  Check,
  Copy,
  Loader2,
  Send,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import MarkdownView from '../components/MarkdownView.jsx';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { sendChat } from '../utils/api.js';
import { copyText } from '../utils/export.js';
import { storage } from '../utils/storage.js';

const STARTER_PROMPTS = [
  'Explain Beta-blockers simply with a mnemonic',
  'Tablet vs Capsule differences in pharmaceutics',
  'Explain First-Pass Metabolism with an example',
  'Difference between Agonist and Antagonist',
  'Summarize Pharmacognosy chemical tests for Alkaloids',
  'What is the difference between IP, BP, and USP?',
];

export default function Assistant({ aiConfigured, onRecheckHealth }) {
  const [messages, setMessages] = useState(() => storage.getChatHistory());
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  useEffect(() => {
    storage.saveChatHistory(messages);
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (promptOverride) => {
    const text = (promptOverride ?? input).trim();
    if (!text || loading) return;

    setError(null);
    setInput('');
    const nextMessages = [...messages, { role: 'user', content: text, at: new Date().toISOString() }];
    setMessages(nextMessages);
    setLoading(true);

    try {
      const data = await sendChat(
        nextMessages.map(({ role, content }) => ({ role, content }))
      );
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: data.reply, model: data.model, at: new Date().toISOString() },
      ]);
    } catch (err) {
      setError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) {
        onRecheckHealth();
      }
    } finally {
      setLoading(false);
      textareaRef.current?.focus();
    }
  };

  const handleCopy = async (content, idx) => {
    const ok = await copyText(content);
    if (ok) {
      setCopiedIdx(idx);
      setTimeout(() => setCopiedIdx(null), 1800);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
    storage.saveChatHistory([]);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0284C7] ring-1 ring-sky-100">
            <Sparkles className="h-3.5 w-3.5" />
            Real-Time Gemini AI Tutor
          </div>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
            AI Pharmacy Assistant
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Ask questions across pharmacology, pharmaceutics, pharmacognosy, and pharmaceutical chemistry.
          </p>
        </div>

        {messages.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-600 shadow-xs transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear Chat
          </button>
        )}
      </div>

      <SafetyBanner compact className="mt-4" />

      {!aiConfigured && (
        <div className="mt-3">
          <SetupBanner onRetry={onRecheckHealth} />
        </div>
      )}

      {/* Chat Workspace */}
      <div className="mt-5 flex min-h-[520px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {messages.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-8 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] to-[#7C3AED] text-white shadow-md shadow-sky-100">
                <Bot className="h-7 w-7" />
              </div>
              <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">
                What would you like to learn today?
              </h2>
              <p className="mt-1 max-w-md text-sm text-slate-500">
                Tap any starter prompt below or type your own B.Pharmacy question.
              </p>

              <div className="mt-6 grid w-full max-w-2xl gap-2.5 sm:grid-cols-2">
                {STARTER_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => handleSend(prompt)}
                    disabled={loading}
                    className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-left text-xs font-medium text-slate-700 transition hover:border-[#0284C7] hover:bg-sky-50 hover:text-[#0369A1] disabled:opacity-60"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg, idx) => (
              <div
                key={`${msg.role}-${idx}`}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#7C3AED] text-white">
                    <Bot className="h-4 w-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm sm:max-w-[78%] ${
                    msg.role === 'user'
                      ? 'bg-[#0284C7] text-white shadow-xs'
                      : 'border border-slate-200 bg-slate-50/70 text-[#0F172A]'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <>
                      <MarkdownView content={msg.content} />
                      <div className="mt-3 flex items-center justify-between gap-3 border-t border-slate-200/70 pt-2">
                        <span className="text-[11px] text-slate-400">
                          Educational reference · Verify with IP / USP / BP
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(msg.content, idx)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold text-slate-500 transition hover:bg-white hover:text-[#0284C7]"
                        >
                          {copiedIdx === idx ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-emerald-600" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                    </>
                  ) : (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.content}</p>
                  )}
                </div>

                {msg.role === 'user' && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-slate-200 text-slate-700">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))
          )}

          {loading && (
            <div className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] to-[#7C3AED] text-white">
                <Bot className="h-4 w-4" />
              </div>
              <div className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
                <Loader2 className="h-4 w-4 animate-spin text-[#0284C7]" />
                Thinking through pharmacy concepts...
              </div>
            </div>
          )}

          {error && (
            <div className="mt-2">
              {error.code === 'API_KEY_MISSING' ? (
                <SetupBanner message={error.message} onRetry={onRecheckHealth} />
              ) : (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error.message}
                </div>
              )}
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="border-t border-slate-200 bg-slate-50/70 p-3 sm:p-4"
        >
          <div className="flex items-end gap-2.5">
            <textarea
              ref={textareaRef}
              rows={2}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about drugs, mechanisms, dosage forms, plants, or exam topics... (Enter to send)"
              className="w-full resize-none rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-[#0F172A] outline-none transition placeholder:text-slate-400 focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
