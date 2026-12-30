import { useEffect, useState } from 'react';
import {
  Award,
  Brain,
  CheckCircle2,
  Loader2,
  RotateCcw,
  Sparkles,
  XCircle,
} from 'lucide-react';
import SafetyBanner from '../components/SafetyBanner.jsx';
import SetupBanner from '../components/SetupBanner.jsx';
import { generateQuiz } from '../utils/api.js';
import { storage } from '../utils/storage.js';

const SUBJECTS = [
  'Mixed',
  'Pharmacology',
  'Pharmaceutics',
  'Pharmacognosy',
  'Pharmaceutical Chemistry',
];
const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const COUNTS = [3, 5, 8, 10];

export default function QuizGenerator({ aiConfigured, onRecheckHealth }) {
  const [subject, setSubject] = useState('Pharmacology');
  const [difficulty, setDifficulty] = useState('Easy');
  const [count, setCount] = useState(5);

  const [quiz, setQuiz] = useState(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [history, setHistory] = useState(() => storage.getQuizHistory());

  useEffect(() => {
    storage.saveQuizHistory(history);
  }, [history]);

  const handleStart = async (e) => {
    e?.preventDefault();
    setLoading(true);
    setError(null);
    setQuiz(null);
    setAnswers({});
    setCurrentIdx(0);
    setSubmitted(false);

    try {
      const data = await generateQuiz({ subject, difficulty, count });
      setQuiz(data);
    } catch (err) {
      setError({ code: err.code, message: err.message });
      if (err.code === 'API_KEY_MISSING' && onRecheckHealth) onRecheckHealth();
    } finally {
      setLoading(false);
    }
  };

  const handleSelectOption = (questionId, optionIdx) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleFinish = () => {
    if (!quiz) return;
    const score = quiz.questions.reduce(
      (acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0),
      0
    );
    setSubmitted(true);

    const record = {
      id: `quiz-${Date.now()}`,
      subject: quiz.subject,
      difficulty: quiz.difficulty,
      score,
      total: quiz.questions.length,
      percent: Math.round((score / quiz.questions.length) * 100),
      date: new Date().toISOString(),
    };
    setHistory((prev) => [record, ...prev].slice(0, 12));
  };

  const currentQ = quiz?.questions[currentIdx];
  const answeredCount = quiz ? Object.keys(answers).length : 0;
  const totalQ = quiz?.questions.length || 0;
  const progressPct = totalQ ? Math.round(((currentIdx + 1) / totalQ) * 100) : 0;

  const finalScore =
    submitted && quiz
      ? quiz.questions.reduce((acc, q) => acc + (answers[q.id] === q.correctIndex ? 1 : 0), 0)
      : 0;

  const reviseTopics =
    submitted && quiz
      ? [
          ...new Set(
            quiz.questions
              .filter((q) => answers[q.id] !== q.correctIndex)
              .map((q) => q.topic || quiz.subject)
          ),
        ]
      : [];

  return (
    <div className="animate-fade-in mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100">
          <Brain className="h-3.5 w-3.5" />
          AI-Powered Exam Practice
        </span>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0F172A]">
          Quiz Generator
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Generate custom B.Pharmacy MCQs with structured explanations, scoring, and topics to
          revise.
        </p>
      </div>

      <SafetyBanner compact className="mt-4" />
      {!aiConfigured && (
        <div className="mt-3">
          <SetupBanner onRetry={onRecheckHealth} />
        </div>
      )}

      {/* Setup Card */}
      {!quiz && (
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleStart}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-7"
          >
            <h2 className="font-display text-lg font-bold text-[#0F172A]">Configure Your Quiz</h2>

            <div className="mt-4 space-y-4">
              <div>
                <label htmlFor="quiz-subject" className="block text-xs font-semibold text-slate-700">
                  Subject
                </label>
                <div className="mt-1.5 flex flex-wrap gap-2">
                  {SUBJECTS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setSubject(s)}
                      className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                        subject === s
                          ? 'bg-[#0284C7] text-white shadow-xs'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <span className="block text-xs font-semibold text-slate-700">Difficulty</span>
                  <div className="mt-1.5 grid grid-cols-3 gap-1.5">
                    {DIFFICULTIES.map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDifficulty(d)}
                        className={`rounded-xl py-2 text-xs font-semibold transition ${
                          difficulty === d
                            ? 'bg-[#7C3AED] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-700">
                    Number of Questions
                  </span>
                  <div className="mt-1.5 grid grid-cols-4 gap-1.5">
                    {COUNTS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCount(c)}
                        className={`rounded-xl py-2 text-xs font-semibold transition ${
                          count === c
                            ? 'bg-[#0F172A] text-white shadow-xs'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#0284C7] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0369A1] disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Generating {count} {difficulty} MCQs...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Quiz
                </>
              )}
            </button>

            {error && (
              <div className="mt-4">
                {error.code === 'API_KEY_MISSING' ? (
                  <SetupBanner message={error.message} onRetry={onRecheckHealth} />
                ) : (
                  <p className="rounded-xl bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 ring-1 ring-rose-200">
                    {error.message}
                  </p>
                )}
              </div>
            )}
          </form>

          {/* Past Scores */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:col-span-5">
            <h2 className="flex items-center gap-1.5 font-display text-base font-bold text-[#0F172A]">
              <Award className="h-4 w-4 text-[#7C3AED]" />
              Recent Quiz Scores
            </h2>
            {history.length === 0 ? (
              <p className="mt-3 text-xs text-slate-500">
                Complete a quiz to track your progress locally in your browser.
              </p>
            ) : (
              <ul className="mt-3 space-y-2">
                {history.map((h) => (
                  <li
                    key={h.id}
                    className="flex items-center justify-between rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs"
                  >
                    <div>
                      <p className="font-semibold text-[#0F172A]">{h.subject}</p>
                      <p className="text-[11px] text-slate-500">
                        {h.difficulty} · {new Date(h.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-1 font-bold ${
                        h.percent >= 70
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      {h.score}/{h.total} ({h.percent}%)
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Active Quiz */}
      {quiz && !submitted && currentQ && (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
            <span className="text-[#0284C7]">
              Question {currentIdx + 1} of {totalQ}
            </span>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-slate-600">
              {quiz.subject} · {quiz.difficulty}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0284C7] to-[#7C3AED] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <p className="mt-6 font-display text-lg font-bold leading-snug text-[#0F172A] sm:text-xl">
            {currentQ.question}
          </p>

          <div className="mt-5 space-y-2.5">
            {currentQ.options.map((opt, idx) => {
              const selected = answers[currentQ.id] === idx;
              const letter = String.fromCharCode(65 + idx);
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectOption(currentQ.id, idx)}
                  className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left text-sm transition ${
                    selected
                      ? 'border-[#0284C7] bg-sky-50 font-medium text-[#0369A1] ring-1 ring-sky-200'
                      : 'border-slate-200 bg-slate-50/50 text-slate-700 hover:border-sky-200 hover:bg-white'
                  }`}
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-bold ${
                      selected ? 'bg-[#0284C7] text-white' : 'bg-white text-slate-500 ring-1 ring-slate-200'
                    }`}
                  >
                    {letter}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              disabled={currentIdx === 0}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              Previous
            </button>

            <span className="text-xs text-slate-500">
              {answeredCount} of {totalQ} answered
            </span>

            {currentIdx < totalQ - 1 ? (
              <button
                type="button"
                onClick={() => setCurrentIdx((i) => Math.min(totalQ - 1, i + 1))}
                className="rounded-xl bg-[#0284C7] px-5 py-2 text-xs font-semibold text-white hover:bg-[#0369A1]"
              >
                Next Question
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="rounded-xl bg-[#7C3AED] px-5 py-2 text-xs font-semibold text-white hover:bg-violet-700"
              >
                Submit &amp; Review Quiz
              </button>
            )}
          </div>
        </div>
      )}

      {/* Results & Review */}
      {quiz && submitted && (
        <div className="mt-6 space-y-5">
          <div className="rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50 via-white to-violet-50 p-6 shadow-xs">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Quiz Complete
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold text-[#0F172A]">
                  You scored {finalScore} / {totalQ} ({Math.round((finalScore / totalQ) * 100)}%)
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  {finalScore === totalQ
                    ? 'Outstanding work! You nailed every single concept.'
                    : finalScore / totalQ >= 0.7
                    ? 'Great job! Review the highlighted explanations below to lock in 100%.'
                    : 'Good practice run! Check the revision topics below and try again.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuiz(null);
                  setSubmitted(false);
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#0284C7] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                New Quiz
              </button>
            </div>

            {reviseTopics.length > 0 && (
              <div className="mt-4 border-t border-slate-200/70 pt-4">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-600">
                  Topics to Revise
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {reviseTopics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Question-by-Question Review */}
          <div className="space-y-3">
            {quiz.questions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border bg-white p-5 ${
                    isCorrect ? 'border-emerald-200' : 'border-rose-200'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                    )}
                    <div className="flex-1">
                      <p className="text-xs font-semibold text-slate-400">
                        Q{idx + 1} · {q.topic}
                      </p>
                      <p className="mt-0.5 font-display text-sm font-bold text-[#0F172A]">
                        {q.question}
                      </p>

                      <div className="mt-3 space-y-1.5 text-xs">
                        {q.options.map((opt, optIdx) => {
                          const isRight = optIdx === q.correctIndex;
                          const isUserPick = optIdx === userAns;
                          return (
                            <div
                              key={optIdx}
                              className={`rounded-lg px-3 py-2 ${
                                isRight
                                  ? 'bg-emerald-50 font-semibold text-emerald-800 ring-1 ring-emerald-200'
                                  : isUserPick
                                  ? 'bg-rose-50 text-rose-800 ring-1 ring-rose-200'
                                  : 'bg-slate-50 text-slate-600'
                              }`}
                            >
                              {String.fromCharCode(65 + optIdx)}. {opt}
                              {isRight && ' ✓ (Correct)'}
                              {!isRight && isUserPick && ' ✗ (Your answer)'}
                            </div>
                          );
                        })}
                      </div>

                      <p className="mt-3 rounded-xl bg-sky-50 px-3.5 py-2.5 text-xs leading-relaxed text-slate-700">
                        <strong className="text-[#0369A1]">Explanation:</strong> {q.explanation}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
