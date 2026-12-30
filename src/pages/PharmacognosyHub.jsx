import { useEffect, useMemo, useState } from 'react';
import {
  Globe,
  Leaf,
  Loader2,
  Microscope,
  Search,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import MarkdownView from '../components/MarkdownView.jsx';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { PLANT_CATEGORIES, PLANTS_DATA } from '../data/plants.js';
import { explainConcept } from '../utils/api.js';

export default function PharmacognosyHub({ onRecheckHealth }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [question, setQuestion] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PLANTS_DATA.filter((plant) => {
      if (category !== 'All' && plant.category !== category) return false;
      if (!q) return true;
      return (
        plant.commonName.toLowerCase().includes(q) ||
        plant.botanicalName.toLowerCase().includes(q) ||
        plant.family.toLowerCase().includes(q) ||
        plant.chemicalConstituents.some((c) => c.toLowerCase().includes(q)) ||
        plant.medicinalUses.some((u) => u.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  useEffect(() => {
    if (!selected) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const openPlant = (plant) => {
    setSelected(plant);
    setQuestion('');
    setAiReply('');
    setAiError(null);
  };

  const askPlantAi = async (customPrompt) => {
    if (!selected) return;
    const text = (customPrompt ?? question).trim();
    if (!text) return;

    setAiLoading(true);
    setAiError(null);
    setAiReply('');
    try {
      const data = await explainConcept({
        topic: `${selected.commonName} (${selected.botanicalName}, family ${selected.family})`,
        contextType: 'plant',
        prompt: text,
      });
      setAiReply(data.explanation);
    } catch (err) {
      setAiError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) onRecheckHealth();
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-100">
          <Leaf className="h-3.5 w-3.5" />
          Natural Drugs &amp; Crude Drug Library
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Pharmacognosy Hub
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Study {PLANTS_DATA.length} essential medicinal plants with biological source, family,
          constituents, geographical source, identification tests, and quick AI Q&amp;A.
        </p>
      </div>

      <SafetyBanner compact className="mt-4" />

      {/* Search & Category */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search plant name, botanical name, family (e.g., Apocynaceae), or constituent (e.g., Quinine)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {PLANT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Visual Plant Cards */}
      <div key={category} className="page-enter mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((plant) => (
          <button
            key={plant.id}
            type="button"
            onClick={() => openPlant(plant)}
            className={`group flex flex-col overflow-hidden rounded-2xl border bg-white text-left shadow-xs transition hover:-translate-y-0.5 hover:shadow-md ${plant.accentColor.split(' ').pop()}`}
          >
            <div className={`bg-gradient-to-br p-5 ${plant.accentColor}`}>
              <div className="flex items-start justify-between gap-2">
                <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${plant.badgeColor}`}>
                  {plant.category}
                </span>
                <Leaf className="h-5 w-5 text-emerald-700/70" />
              </div>
              <h2 className="mt-3 font-display text-xl font-extrabold text-[#0F172A] group-hover:text-emerald-800">
                {plant.commonName}
              </h2>
              <p className="mt-0.5 text-xs italic text-slate-600">{plant.botanicalName}</p>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="text-xs text-slate-600">
                <strong className="font-semibold text-[#0F172A]">Family:</strong> {plant.family}
              </div>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-600">
                <strong className="font-semibold text-[#0F172A]">Key Constituents:</strong>{' '}
                {plant.chemicalConstituents.slice(0, 3).join(', ')}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-emerald-700">
                <span>View Crude Drug Profile</span>
                <span className="text-slate-400 group-hover:text-[#7C3AED]">+ Ask AI</span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Plant Detail Modal + AI Q&A */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-6 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="animate-fade-in relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
            <div className="sticky top-0 z-10 border-b border-slate-200 bg-white">
              <div className={`flex items-start justify-between gap-4 bg-gradient-to-r px-6 py-4 ${selected.accentColor}`}>
                <div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${selected.badgeColor}`}>
                    {selected.category} · Family: {selected.family}
                  </span>
                  <h2 className="mt-1.5 font-display text-2xl font-extrabold text-[#0F172A]">
                    {selected.commonName}
                  </h2>
                  <p className="text-xs italic text-slate-700">{selected.botanicalName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Close plant profile"
                  className="rounded-xl bg-white/80 p-1.5 text-slate-500 hover:bg-white hover:text-slate-900"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            <div className="space-y-5 p-6 text-sm">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                  Biological Source
                </h3>
                <p className="mt-1 leading-relaxed text-slate-700">{selected.biologicalSource}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Chemical Constituents
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.chemicalConstituents.map((c) => (
                      <span
                        key={c}
                        className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] ring-1 ring-slate-200"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Medicinal Uses
                  </h3>
                  <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-slate-700">
                    {selected.medicinalUses.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl bg-sky-50/70 p-4">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#0369A1]">
                      Geographical Source
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {selected.geographicalSource}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-xl bg-amber-50/70 p-4">
                  <Microscope className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-800">
                      Identification &amp; Tests
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-700">
                      {selected.identification}
                    </p>
                  </div>
                </div>
              </div>

              {/* Built-in AI Quick Q&A */}
              <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-4">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[#7C3AED]" />
                  <h3 className="font-display text-sm font-bold text-[#0F172A]">
                    Ask AI about {selected.commonName}
                  </h3>
                </div>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {[
                    'Common adulterants & substitutes?',
                    'Explain its chemical identification test step-by-step',
                    'Give 3 high-yield viva exam points',
                  ].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => {
                        setQuestion(q);
                        askPlantAi(q);
                      }}
                      disabled={aiLoading}
                      className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7C3AED] ring-1 ring-violet-200 hover:bg-violet-100"
                    >
                      {q}
                    </button>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    askPlantAi();
                  }}
                  className="mt-3 flex gap-2"
                >
                  <input
                    type="text"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder={`Ask a question about ${selected.commonName}...`}
                    className="w-full rounded-xl border border-violet-200 bg-white px-3 py-2 text-xs outline-none focus:border-[#7C3AED]"
                  />
                  <button
                    type="submit"
                    disabled={aiLoading || !question.trim()}
                    className="inline-flex shrink-0 items-center gap-1 rounded-xl bg-[#7C3AED] px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-700 disabled:opacity-50"
                  >
                    {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Send className="h-3.5 w-3.5" />}
                    Ask
                  </button>
                </form>

                {aiError && (
                  <div className="mt-3">
                    {aiError.code === 'API_KEY_MISSING' ? (
                      <SetupBanner message={aiError.message} onRetry={onRecheckHealth} />
                    ) : (
                      <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
                        {aiError.message}
                      </p>
                    )}
                  </div>
                )}

                {aiReply && (
                  <div className="mt-3 rounded-xl border border-violet-100 bg-white p-4">
                    <MarkdownView content={aiReply} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
