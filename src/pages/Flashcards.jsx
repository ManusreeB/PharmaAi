import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Loader2,
  RotateCw,
  Shuffle,
  Sparkles,
  Trash2,
} from 'lucide-react';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { FLASHCARD_CATEGORIES, INITIAL_FLASHCARDS } from '../data/flashcards.js';
import { generateFlashcards } from '../utils/api.js';
import { storage } from '../utils/storage.js';

export default function Flashcards({ aiConfigured, onRecheckHealth }) {
  const [customCards, setCustomCards] = useState(() => storage.getCustomCards());
  const [masteredIds, setMasteredIds] = useState(() => storage.getMasteredCards());
  const [category, setCategory] = useState('All');
  const [hideMastered, setHideMastered] = useState(false);
  const [deckOrder, setDeckOrder] = useState([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);

  // AI generator state
  const [topic, setTopic] = useState('');
  const [aiCount, setAiCount] = useState(6);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState(null);
  const [genSuccess, setGenSuccess] = useState('');

  useEffect(() => {
    storage.saveCustomCards(customCards);
  }, [customCards]);

  useEffect(() => {
    storage.saveMasteredCards(masteredIds);
  }, [masteredIds]);

  const allCards = useMemo(() => [...customCards, ...INITIAL_FLASHCARDS], [customCards]);

  const categories = useMemo(() => {
    const customCats = [...new Set(customCards.map((c) => c.category))];
    return [...new Set([...FLASHCARD_CATEGORIES, ...customCats])];
  }, [customCards]);

  const filteredCards = useMemo(() => {
    return allCards.filter((card) => {
      if (category !== 'All' && card.category !== category) return false;
      if (hideMastered && masteredIds.includes(card.id)) return false;
      return true;
    });
  }, [allCards, category, hideMastered, masteredIds]);

  useEffect(() => {
    setDeckOrder(filteredCards.map((c) => c.id));
    setIndex(0);
    setFlipped(false);
    setShowHint(false);
  }, [category, hideMastered, allCards.length]);

  const orderedDeck = useMemo(() => {
    const map = new Map(filteredCards.map((c) => [c.id, c]));
    const ordered = deckOrder.map((id) => map.get(id)).filter(Boolean);
    return ordered.length > 0 ? ordered : filteredCards;
  }, [deckOrder, filteredCards]);

  const safeIdx = orderedDeck.length > 0 ? Math.min(index, orderedDeck.length - 1) : 0;
  const activeCard = orderedDeck[safeIdx];
  const isMastered = activeCard ? masteredIds.includes(activeCard.id) : false;

  const masteredTotal = allCards.filter((c) => masteredIds.includes(c.id)).length;
  const progressPct = allCards.length ? Math.round((masteredTotal / allCards.length) * 100) : 0;

  const handleShuffle = () => {
    const ids = filteredCards.map((c) => c.id);
    for (let i = ids.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [ids[i], ids[j]] = [ids[j], ids[i]];
    }
    setDeckOrder(ids);
    setIndex(0);
    setFlipped(false);
    setShowHint(false);
  };

  const toggleMastered = (id) => {
    setMasteredIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim() || generating) return;
    setGenerating(true);
    setGenError(null);
    setGenSuccess('');

    try {
      const data = await generateFlashcards({
        topic: topic.trim(),
        category: `AI: ${topic.trim().slice(0, 24)}`,
        count: aiCount,
      });
      setCustomCards((prev) => [...data.cards, ...prev]);
      setCategory(data.category);
      setTopic('');
      setGenSuccess(`Added ${data.cards.length} AI flashcards for "${data.topic}"!`);
    } catch (err) {
      setGenError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) onRecheckHealth();
    } finally {
      setGenerating(false);
    }
  };

  const handleDeleteCustomCard = (id) => {
    setCustomCards((prev) => prev.filter((c) => c.id !== id));
    setMasteredIds((prev) => prev.filter((item) => item !== id));
  };

  return (
    <div className="animate-fade-in mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-fuchsia-50 px-3 py-1 text-xs font-semibold text-fuchsia-700 ring-1 ring-fuchsia-100">
            <Layers className="h-3.5 w-3.5" />
            Active Recall · 3D Flip Deck
          </span>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Flashcards
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Flip through {allCards.length} pharmacy flashcards across 6 core categories, or generate
            custom decks with AI.
          </p>
        </div>

        {/* Mastery Pill */}
        <div className="min-w-[200px] rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold">
            <span className="text-slate-600">Mastered Progress</span>
            <span className="text-emerald-700">
              {masteredTotal}/{allCards.length} ({progressPct}%)
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0284C7] to-emerald-500 transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      <SafetyBanner compact className="mt-4" />

      {/* Category Filter */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                category === cat
                  ? 'bg-[#0284C7] text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-600">
          <input
            type="checkbox"
            checked={hideMastered}
            onChange={(e) => setHideMastered(e.target.checked)}
            className="h-4 w-4 rounded accent-[#0284C7]"
          />
          Hide mastered
        </label>
      </div>

      {/* Main Flashcard Stage */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {activeCard ? (
            <>
              <div className="mb-3 flex items-center justify-between text-xs font-semibold text-slate-500">
                <span>
                  Card {safeIdx + 1} of {orderedDeck.length} ·{' '}
                  <span className="text-[#0284C7]">{activeCard.category}</span>
                </span>
                <button
                  type="button"
                  onClick={handleShuffle}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 hover:bg-slate-50"
                >
                  <Shuffle className="h-3.5 w-3.5" />
                  Shuffle
                </button>
              </div>

              {/* 3D Flip Card */}
              <div
                className="perspective-1000 h-72 w-full cursor-pointer sm:h-80"
                onClick={() => setFlipped((f) => !f)}
                role="button"
                tabIndex={0}
                aria-label={flipped ? 'Flashcard answer side. Press to flip.' : 'Flashcard question side. Press to flip.'}
                onKeyDown={(e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
              >
                <div
                  className={`transform-style-3d relative h-full w-full ${
                    flipped ? 'rotate-y-180' : ''
                  }`}
                >
                  {/* Front */}
                  <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-md sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                        Question
                      </span>
                      <div className="flex items-center gap-2">
                        {isMastered && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Mastered
                          </span>
                        )}
                        {activeCard.isAiGenerated && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteCustomCard(activeCard.id);
                            }}
                            title="Delete AI card"
                            className="rounded-lg p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="my-auto text-center font-display text-xl font-bold leading-snug text-[#0F172A] sm:text-2xl">
                      {activeCard.front}
                    </p>

                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <RotateCw className="h-3.5 w-3.5" />
                        Tap card to flip
                      </span>
                      {activeCard.hint && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setShowHint((h) => !h);
                          }}
                          className="font-semibold text-[#7C3AED] hover:underline"
                        >
                          {showHint ? `Hint: ${activeCard.hint}` : 'Show Hint'}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Back */}
                  <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-sky-200 bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#7C3AED] p-6 text-white shadow-lg sm:p-8">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                        Answer
                      </span>
                      <span className="text-[11px] font-medium text-sky-100">
                        {activeCard.category}
                      </span>
                    </div>

                    <p className="my-auto text-center text-base font-medium leading-relaxed sm:text-lg">
                      {activeCard.back}
                    </p>

                    <div className="text-center text-xs text-sky-100">Tap card to see question</div>
                  </div>
                </div>
              </div>

              {/* Card Controls */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIndex((i) => (i - 1 + orderedDeck.length) % orderedDeck.length);
                    setFlipped(false);
                    setShowHint(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs hover:bg-slate-50"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => toggleMastered(activeCard.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-semibold shadow-xs transition ${
                    isMastered
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  {isMastered ? 'Mastered ✓' : 'Mark as Mastered'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIndex((i) => (i + 1) % orderedDeck.length);
                    setFlipped(false);
                    setShowHint(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#0369A1]"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </>
          ) : (
            <div className="flex h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center">
              <CheckCircle2 className="h-10 w-10 text-emerald-500" />
              <p className="mt-3 font-display text-lg font-bold text-[#0F172A]">
                All cards in this view are mastered!
              </p>
              <button
                type="button"
                onClick={() => setHideMastered(false)}
                className="mt-3 rounded-xl bg-[#0284C7] px-4 py-2 text-xs font-semibold text-white"
              >
                Show All Cards
              </button>
            </div>
          )}
        </div>

        {/* AI Flashcard Generator Sidebar */}
        <div className="lg:col-span-4">
          <div className="rounded-2xl border border-violet-200 bg-white p-5 shadow-xs">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED]">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-[#0F172A]">
                  AI Flashcard Generator
                </h2>
                <p className="text-[11px] text-slate-500">Create a custom deck on any topic</p>
              </div>
            </div>

            {!aiConfigured && (
              <div className="mt-3">
                <SetupBanner onRetry={onRecheckHealth} />
              </div>
            )}

            <form onSubmit={handleGenerate} className="mt-4 space-y-3">
              <div>
                <label htmlFor="fc-topic" className="block text-xs font-semibold text-slate-700">
                  Custom Topic
                </label>
                <input
                  id="fc-topic"
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., Antihypertensive drugs, Tablet defects..."
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-[#7C3AED] focus:bg-white"
                />
              </div>

              <div>
                <label htmlFor="fc-count" className="block text-xs font-semibold text-slate-700">
                  Number of Cards
                </label>
                <select
                  id="fc-count"
                  value={aiCount}
                  onChange={(e) => setAiCount(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm outline-none focus:border-[#7C3AED] focus:bg-white"
                >
                  <option value={4}>4 cards</option>
                  <option value={6}>6 cards</option>
                  <option value={8}>8 cards</option>
                  <option value={10}>10 cards</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={generating || !topic.trim()}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C3AED] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-violet-700 disabled:opacity-50"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Creating Deck...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    Generate Flashcards
                  </>
                )}
              </button>
            </form>

            {genSuccess && (
              <p className="mt-3 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 ring-1 ring-emerald-200">
                {genSuccess}
              </p>
            )}

            {genError && (
              <div className="mt-3">
                {genError.code === 'API_KEY_MISSING' ? (
                  <SetupBanner message={genError.message} onRetry={onRecheckHealth} />
                ) : (
                  <p className="rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700 ring-1 ring-rose-200">
                    {genError.message}
                  </p>
                )}
              </div>
            )}

            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              AI-generated cards and mastered status are saved automatically in your browser’s
              local storage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
