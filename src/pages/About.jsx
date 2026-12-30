import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Compass,
  GraduationCap,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react';

export default function About() {
  return (
    <div className="animate-fade-in mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mx-auto max-w-3xl text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0284C7] ring-1 ring-sky-100">
          <Sparkles className="h-3.5 w-3.5" />
          Our Mission &amp; Story
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
          About PharmaAI
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          PharmaAI is a student-first, AI-powered pharmacy education companion designed to help
          B.Pharmacy students and pharmaceutical science learners understand complex concepts
          faster, revise smarter, and explore science with confidence.
        </p>
      </div>

      {/* Dedicated "About the Creator" Card */}
      <section className="mt-10 overflow-hidden rounded-3xl border border-sky-200 bg-gradient-to-br from-white via-sky-50/60 to-violet-50/60 p-6 shadow-md sm:p-10">
        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#7C3AED] font-display text-3xl font-extrabold text-white shadow-lg shadow-sky-200">
            MB
          </div>

          <div className="flex-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7C3AED] shadow-xs ring-1 ring-violet-100">
              <GraduationCap className="h-3.5 w-3.5" />
              About the Creator
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Manusree Bandari
            </h2>
            <p className="mt-0.5 text-sm font-semibold text-[#0369A1]">
              First-Year Bachelor of Pharmacy (B.Pharmacy) Student · Bhaskar Pharmacy College
            </p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
              Created with a simple yet meaningful vision: to make pharmacy learning{' '}
              <strong>simple, smart, and accessible</strong> for every student. Starting from the
              challenges faced in the very first year of B.Pharmacy — memorizing drug
              classifications, botanical sources, prescription abbreviations, and mechanisms —
              Manusree conceptualized PharmaAI to unite clear pharmaceutical education with
              responsible Artificial Intelligence.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Objectives */}
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sky-50 text-[#0284C7]">
            <Compass className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">Our Mission</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            To bridge textbook pharmaceutical sciences with intuitive, modern AI tools — turning
            lengthy chapters into crisp study guides, interactive quizzes, 3D flashcards, and
            instant explanations that stay grounded in educational safety.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-[#7C3AED]">
            <Target className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-[#0F172A]">Core Objectives</h3>
          <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
            <li>• Simplify pharmacology, pharmaceutics, pharmacognosy &amp; chemistry concepts.</li>
            <li>• Provide zero-friction offline reference libraries for rapid everyday lookup.</li>
            <li>• Encourage active recall through flashcards and AI-generated practice MCQs.</li>
            <li>• Promote responsible learning with strict educational safety guardrails.</li>
          </ul>
        </div>
      </div>

      {/* Expected Outcomes */}
      <section className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
        <h2 className="font-display text-2xl font-bold text-[#0F172A]">Expected Outcomes</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: Lightbulb,
              title: 'Stronger Concept Clarity',
              desc: 'Students grasp mechanisms of action, dosage form differences, and pharmacognosy tests faster through plain-language breakdowns.',
            },
            {
              icon: BookOpen,
              title: 'Confident Exam Readiness',
              desc: 'Regular MCQ practice, downloadable smart notes, and mastered flashcard streaks turn overwhelming syllabi into manageable revision.',
            },
            {
              icon: ShieldCheck,
              title: 'Ethical AI Literacy',
              desc: 'Learners develop the habit of verifying AI summaries against official references like IP, USP, BP, and Goodman & Gilman.',
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-2xl bg-[#F8FAFC] p-5 ring-1 ring-slate-100">
                <Icon className="h-5 w-5 text-[#0284C7]" />
                <h3 className="mt-3 font-display text-base font-bold text-[#0F172A]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <HeartHandshake className="h-5 w-5 text-[#7C3AED]" />
            <span>Have ideas to improve PharmaAI for pharmacy students?</span>
          </div>
          <Link
            to="/contact"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0284C7] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#0369A1]"
          >
            Share Feedback
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
