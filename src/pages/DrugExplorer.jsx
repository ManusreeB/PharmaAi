import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  Check,
  Copy,
  Loader2,
  Pill,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import MarkdownView from '../components/MarkdownView.jsx';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { DRUG_CATEGORIES, DRUGS_DATA } from '../data/drugs.js';
import { explainConcept } from '../utils/api.js';
import { copyText } from '../utils/export.js';

export default function DrugExplorer({ onRecheckHealth }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedDrug, setSelectedDrug] = useState(null);
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [copied, setCopied] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DRUGS_DATA.filter((drug) => {
      const matchesCategory = category === 'All' || drug.category === category;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        drug.genericName.toLowerCase().includes(q) ||
        drug.brandNames.some((b) => b.toLowerCase().includes(q)) ||
        drug.classification.toLowerCase().includes(q) ||
        drug.uses.some((u) => u.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  useEffect(() => {
    if (!selectedDrug) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedDrug(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedDrug]);

  const openDrug = (drug) => {
    setSelectedDrug(drug);
    setAiResponse('');
    setAiError(null);
    setCopied(false);
  };

  const handleAskAi = async (drug) => {
    setAiLoading(true);
    setAiError(null);
    setAiResponse('');
    try {
      const data = await explainConcept({
        topic: `${drug.genericName} (${drug.classification})`,
        contextType: 'drug',
      });
      setAiResponse(data.explanation);
    } catch (err) {
      setAiError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) onRecheckHealth();
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyDrug = async (drug) => {
    const summary = `${drug.genericName}
Brands: ${drug.brandNames.join(', ')}
Class: ${drug.classification}
Mechanism: ${drug.mechanism}
Uses: ${drug.uses.join('; ')}
Side Effects: ${drug.sideEffects.join('; ')}
Precautions: ${drug.precautions.join('; ')}
Dosage Forms: ${drug.dosageForms.join(', ')}
Storage: ${drug.storage}
Ref: ${drug.pharmacopoeiaRef} (Educational only — verify with IP/USP/BP)`;
    if (await copyText(summary)) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="animate-fade-in mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-[#7C3AED] ring-1 ring-violet-100">
          <Pill className="h-3.5 w-3.5" />
          Curated Offline Baseline + AI Deep Dive
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Drug Explorer
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Instantly search {DRUGS_DATA.length} common medicines by generic name, brand name,
          drug class, or therapeutic use.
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
            placeholder="Search generic name (e.g., Metformin), brand (e.g., Dolo-650), or class (e.g., Beta-1, PPI)..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-[#0284C7] focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {DRUG_CATEGORIES.map((cat) => (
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

      {/* Results Count */}
      <p className="mt-4 text-xs font-medium text-slate-500">
        Showing <strong className="text-[#0F172A]">{filtered.length}</strong> of {DRUGS_DATA.length} drugs
      </p>

      {/* Drug Grid */}
      {filtered.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <p className="text-sm font-semibold text-slate-700">No drugs matched “{query}”.</p>
          <p className="mt-1 text-xs text-slate-500">
            Try clearing your filter or ask the AI Assistant about this drug directly.
          </p>
        </div>
      ) : (
        <div key={category} className="page-enter mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((drug) => (
            <button
              key={drug.id}
              type="button"
              onClick={() => openDrug(drug)}
              className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-sky-300 hover:shadow-md"
            >
              <div className="flex w-full items-start justify-between gap-2">
                <span className="rounded-lg bg-sky-50 px-2.5 py-1 text-[11px] font-semibold text-[#0369A1] ring-1 ring-sky-100">
                  {drug.category}
                </span>
                <span className="text-[11px] font-medium text-slate-400">
                  {drug.pharmacopoeiaRef}
                </span>
              </div>

              <h2 className="mt-3 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#0284C7]">
                {drug.genericName}
              </h2>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                Brands: {drug.brandNames.join(', ')}
              </p>
              <p className="mt-3 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-600">
                {drug.mechanism}
              </p>

              <div className="mt-4 flex w-full items-center justify-between border-t border-slate-100 pt-3 text-xs font-semibold text-[#0284C7]">
                <span>View Monograph</span>
                <span className="text-slate-400 group-hover:text-[#7C3AED]">+ AI Details</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Detail Modal */}
      {selectedDrug && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 sm:p-6 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drug-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedDrug(null);
          }}
        >
          <div className="animate-fade-in relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200">
            {/* Sticky Header */}
            <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-200 bg-white/95 px-6 py-4 backdrop-blur-sm">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#0369A1]">
                    {selectedDrug.category}
                  </span>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                    Ref: {selectedDrug.pharmacopoeiaRef}
                  </span>
                </div>
                <h2
                  id="drug-modal-title"
                  className="mt-1.5 font-display text-2xl font-extrabold text-[#0F172A]"
                >
                  {selectedDrug.genericName}
                </h2>
                <p className="text-xs font-medium text-slate-500">
                  {selectedDrug.classification}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleCopyDrug(selectedDrug)}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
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
                  onClick={() => setSelectedDrug(null)}
                  aria-label="Close monograph"
                  className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-5 p-6 text-sm">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Verified Brand Names
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedDrug.brandNames.map((b) => (
                      <span
                        key={b}
                        className="rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-[#0F172A] ring-1 ring-slate-200"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Common Dosage Forms
                  </h3>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selectedDrug.dosageForms.map((f) => (
                      <span
                        key={f}
                        className="rounded-lg bg-sky-50 px-2.5 py-1 text-xs font-medium text-[#0369A1]"
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Mechanism of Action
                </h3>
                <p className="mt-1.5 leading-relaxed text-slate-700">{selectedDrug.mechanism}</p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                    Therapeutic Uses
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                    {selectedDrug.uses.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-amber-700">
                    Common Side Effects
                  </h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700">
                    {selectedDrug.sideEffects.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-rose-100 bg-rose-50/70 p-4">
                <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-rose-800">
                  <AlertTriangle className="h-4 w-4" />
                  Precautions &amp; Contraindications
                </h3>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-xs leading-relaxed text-rose-900 sm:text-sm">
                  {selectedDrug.precautions.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-4">
                <Archive className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Storage Info
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {selectedDrug.storage}
                  </p>
                </div>
              </div>

              {/* AI Deep Dive Section */}
              <div className="rounded-2xl border border-violet-200 bg-violet-50/40 p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#0F172A]">
                      Want exam pearls, ADME &amp; interactions?
                    </h3>
                    <p className="text-xs text-slate-600">
                      Always cross-check details with IP, USP, BP, or Goodman &amp; Gilman.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAskAi(selectedDrug)}
                    disabled={aiLoading}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#7C3AED] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-violet-700 disabled:opacity-60"
                  >
                    {aiLoading ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        Generating...
                      </>
                    ) : (
                      <>
                        <Sparkles className="h-3.5 w-3.5" />
                        Ask AI for More Details
                      </>
                    )}
                  </button>
                </div>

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

                {aiResponse && (
                  <div className="mt-4 rounded-xl border border-violet-100 bg-white p-4">
                    <MarkdownView content={aiResponse} />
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
