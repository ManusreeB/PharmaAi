import { useEffect, useState } from 'react';
import {
  Check,
  Clock,
  Copy,
  Download,
  FileText,
  Loader2,
  Sparkles,
  Trash2,
} from 'lucide-react';
import MarkdownView from '../components/MarkdownView.jsx';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { generateSmartNotes } from '../utils/api.js';
import { copyText, downloadFile, slugify } from '../utils/export.js';
import { storage } from '../utils/storage.js';

const STYLES = ['Exam Revision', 'Ultra-Short Summary', 'Viva Quick Points', 'Beginner Friendly'];

const SAMPLE_TOPICS = [
  'Classification and mechanism of action of Beta-blockers',
  'Tablet coating defects and their remedies in Pharmaceutics',
  'Alkaloids: definition, classification, and chemical identification tests',
];

export default function SmartNotes({ aiConfigured, onRecheckHealth }) {
  const [input, setInput] = useState('');
  const [style, setStyle] = useState('Exam Revision');
  const [activeNote, setActiveNote] = useState(null);
  const [history, setHistory] = useState(() => storage.getNotes());
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    storage.saveNotes(history);
  }, [history]);

  const handleGenerate = async (e) => {
    e?.preventDefault();
    if (!input.trim() || loading) return;

    setLoading(true);
    setError(null);
    setCopied(false);

    try {
      const data = await generateSmartNotes(input.trim(), style);
      const newNote = {
        id: `note-${Date.now()}`,
        title: data.title || input.trim().slice(0, 50),
        style,
        content: data.notes,
        createdAt: new Date().toISOString(),
      };
      setActiveNote(newNote);
      setHistory((prev) => [newNote, ...prev].slice(0, 20));
    } catch (err) {
      setError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) onRecheckHealth();
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!activeNote?.content) return;
    if (await copyText(activeNote.content)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const handleDownload = (ext) => {
    if (!activeNote?.content) return;
    const filename = `${slugify(activeNote.title)}.${ext}`;
    const mime = ext === 'md' ? 'text/markdown;charset=utf-8' : 'text/plain;charset=utf-8';
    const text =
      ext === 'txt'
        ? activeNote.content.replace(/[#*`]/g, '')
        : activeNote.content;
    downloadFile(text, filename, mime);
  };

  const handleDeleteNote = (id) => {
    setHistory((prev) => prev.filter((n) => n.id !== id));
    if (activeNote?.id === id) setActiveNote(null);
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 ring-1 ring-cyan-100">
          <FileText className="h-3.5 w-3.5" />
          AI Study Note Summarizer
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Smart Notes
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Paste any long textbook paragraph or type a pharmacy topic to generate clean, exam-ready
          notes saved right in your browser.
        </p>
      </div>

      <SafetyBanner compact className="mt-4" />
      {!aiConfigured && (
        <div className="mt-3">
          <SetupBanner onRetry={onRecheckHealth} />
        </div>
      )}

      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        {/* Input Column */}
        <div className="space-y-5 lg:col-span-5">
          <form
            onSubmit={handleGenerate}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <label htmlFor="notes-input" className="block text-sm font-bold text-[#0F172A]">
              Topic or Textbook Paragraph
            </label>
            <textarea
              id="notes-input"
              rows={7}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Paste a lecture paragraph here, or simply type a topic like 'Sterilization methods in Pharmaceutics'..."
              className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm outline-none transition focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-sky-100"
            />

            <div className="mt-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Try a sample topic
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {SAMPLE_TOPICS.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setInput(topic)}
                    className="rounded-lg bg-slate-100 px-2.5 py-1 text-left text-[11px] font-medium text-slate-600 transition hover:bg-sky-50 hover:text-[#0369A1]"
                  >
                    {topic}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="notes-style" className="block text-xs font-semibold text-slate-700">
                Notes Style
              </label>
              <select
                id="notes-style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-[#0284C7] focus:bg-white"
              >
                {STYLES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-4 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating Smart Notes...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Smart Notes
                </>
              )}
            </button>

            {error && (
              <div className="mt-3">
                {error.code === 'API_KEY_MISSING' ? (
                  <SetupBanner message={error.message} onRetry={onRecheckHealth} />
                ) : (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 ring-1 ring-rose-200">
                    {error.message}
                  </p>
                )}
              </div>
            )}
          </form>

          {/* Saved History */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <h2 className="flex items-center gap-1.5 text-sm font-bold text-[#0F172A]">
                <Clock className="h-4 w-4 text-[#0284C7]" />
                Saved Notes History ({history.length})
              </h2>
            </div>

            {history.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">
                Generated notes are automatically saved locally in your browser.
              </p>
            ) : (
              <ul className="mt-3 max-h-72 space-y-2 overflow-y-auto pr-1">
                {history.map((note) => (
                  <li
                    key={note.id}
                    className={`flex items-start justify-between gap-2 rounded-xl border p-3 transition ${
                      activeNote?.id === note.id
                        ? 'border-sky-300 bg-sky-50/60'
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveNote(note)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-xs font-semibold text-[#0F172A]">{note.title}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500">
                        {note.style} · {new Date(note.createdAt).toLocaleDateString()}
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteNote(note.id)}
                      aria-label={`Delete ${note.title}`}
                      className="rounded-lg p-1 text-slate-400 hover:bg-white hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Output Column */}
        <div className="lg:col-span-7">
          <div className="flex min-h-[520px] flex-col rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
              <div className="min-w-0">
                <h2 className="truncate font-display text-base font-bold text-[#0F172A]">
                  {activeNote ? activeNote.title : 'Your Generated Notes'}
                </h2>
                {activeNote && (
                  <p className="text-[11px] text-slate-500">{activeNote.style}</p>
                )}
              </div>

              {activeNote && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {copied ? (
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
                  <button
                    type="button"
                    onClick={() => handleDownload('md')}
                    className="inline-flex items-center gap-1 rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1.5 text-xs font-semibold text-[#0369A1] hover:bg-sky-100"
                  >
                    <Download className="h-3.5 w-3.5" />
                    .md
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload('txt')}
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Download className="h-3.5 w-3.5" />
                    .txt
                  </button>
                </div>
              )}
            </div>

            <div className="flex-1 p-5 sm:p-6">
              {loading ? (
                <div className="flex h-64 flex-col items-center justify-center gap-3 text-slate-500">
                  <Loader2 className="h-7 w-7 animate-spin text-[#0284C7]" />
                  <p className="text-sm font-medium">Structuring key points &amp; exam summaries...</p>
                </div>
              ) : activeNote ? (
                <MarkdownView content={activeNote.content} />
              ) : (
                <div className="flex h-64 flex-col items-center justify-center text-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7]">
                    <FileText className="h-6 w-6" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    No notes selected yet
                  </p>
                  <p className="mt-1 max-w-sm text-xs text-slate-500">
                    Enter a topic or paste a lecture paragraph on the left and click Generate Smart Notes.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
