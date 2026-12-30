import { useMemo, useState } from 'react';
import { BookMarked, Loader2, Search, Sparkles, X } from 'lucide-react';
import MarkdownView from '../components/MarkdownView.jsx';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { DICTIONARY_CATEGORIES, DICTIONARY_DATA } from '../data/dictionary.js';
import { explainConcept } from '../utils/api.js';

export default function Dictionary({ onRecheckHealth }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [activeTerm, setActiveTerm] = useState(null);
  const [aiExplanation, setAiExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DICTIONARY_DATA.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.expansion.toLowerCase().includes(q) ||
        item.definition.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  const handleExplain = async (item) => {
    setActiveTerm(item);
    setAiExplanation('');
    setError(null);
    setLoading(true);
    try {
      const data = await explainConcept({
        topic: `${item.term} (${item.expansion})`,
        contextType: 'term',
      });
      setAiExplanation(data.explanation);
    } catch (err) {
      setError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) onRecheckHealth();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0284C7] ring-1 ring-sky-100">
          <BookMarked className="h-3.5 w-3.5" />
          Terms &amp; Prescription Abbreviations
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Pharmacy Dictionary
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Instantly look up {DICTIONARY_DATA.length} essential abbreviations (BID, PRN, API, AUC)
          and core terms — or simplify any concept with AI.
        </p>
      </div>

      <SafetyBanner compact className="mt-4" />

      {/* Search & Filter */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search term or abbreviation (e.g., BID, PRN, API, AUC, Half-Life, GMP)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {DICTIONARY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs font-medium text-slate-500">
        Showing <strong className="text-[#0F172A]">{filtered.length}</strong> terms
      </p>

      {/* Term Cards */}
      <div key={category} className="page-enter mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((item) => (
          <div
            key={item.term}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-sky-200 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-2">
              <h2 className="font-display text-lg font-extrabold text-[#0284C7]">{item.term}</h2>
              <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">
                {item.category}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-[#0F172A]">{item.expansion}</p>
            <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600">
              {item.definition}
            </p>
            <p className="mt-2.5 rounded-xl bg-slate-50 px-3 py-2 text-[11px] leading-relaxed text-slate-600">
              <strong className="font-semibold text-slate-800">Example:</strong> {item.example}
            </p>

            <button
              type="button"
              onClick={() => handleExplain(item)}
              className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-xl border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-[#7C3AED] transition hover:bg-violet-100"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Explain Simply with AI
            </button>
          </div>
        ))}
      </div>

      {/* AI Explanation Modal */}
      {activeTerm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveTerm(null);
          }}
        >
          <div className="animate-fade-in relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl ring-1 ring-slate-200">
            <button
              type="button"
              onClick={() => setActiveTerm(null)}
              aria-label="Close explanation"
              className="absolute right-4 top-4 rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-flex items-center gap-1 rounded-full bg-violet-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#7C3AED]">
              <Sparkles className="h-3 w-3" />
              AI Simple Explanation
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0F172A]">
              {activeTerm.term}
            </h2>
            <p className="text-xs font-medium text-slate-500">{activeTerm.expansion}</p>

            <div className="mt-5">
              {loading && (
                <div className="flex items-center gap-2 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">
                  <Loader2 className="h-4 w-4 animate-spin text-[#7C3AED]" />
                  Simplifying this term with Gemini AI...
                </div>
              )}

              {error && (
                error.code === 'API_KEY_MISSING' ? (
                  <SetupBanner message={error.message} onRetry={onRecheckHealth} />
                ) : (
                  <p className="rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {error.message}
                  </p>
                )
              )}

              {aiExplanation && (
                <div className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5">
                  <MarkdownView content={aiExplanation} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
