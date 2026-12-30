import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookMarked,
  Bot,
  Brain,
  CheckCircle2,
  FileText,
  FlaskConical,
  Layers,
  Leaf,
  Pill,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import SafetyBanner from '../components/SafetyBanner.jsx';
import Reveal from '../components/Reveal.jsx';
import CountUp from '../components/CountUp.jsx';

const FEATURED_TOOLS = [
  {
    to: '/assistant',
    title: 'AI Pharmacy Assistant',
    description:
      'Ask doubts on pharmacology, pharmaceutics, pharmacognosy, or medicinal chemistry and get clear, exam-ready Markdown answers.',
    icon: Bot,
    accent: 'bg-sky-50 text-[#0284C7] ring-sky-100',
    tag: 'Live Gemini AI',
  },
  {
    to: '/drug-explorer',
    title: 'Drug Explorer',
    description:
      'Search 18+ curated drug monographs covering brand names, mechanism of action, uses, side effects, precautions, and storage.',
    icon: Pill,
    accent: 'bg-violet-50 text-[#7C3AED] ring-violet-100',
    tag: 'Offline + AI Deep Dive',
  },
  {
    to: '/notes',
    title: 'Smart Notes Generator',
    description:
      'Paste any long textbook paragraph or topic to generate crisp summaries, bullet points, definitions, and downloadable notes.',
    icon: FileText,
    accent: 'bg-cyan-50 text-cyan-700 ring-cyan-100',
    tag: 'Copy & Export .md / .txt',
  },
  {
    to: '/quiz',
    title: 'AI Quiz Generator',
    description:
      'Practice subject-wise MCQs by difficulty with instant scoring, step-by-step explanations, and personalized topics to revise.',
    icon: Brain,
    accent: 'bg-indigo-50 text-indigo-700 ring-indigo-100',
    tag: 'Interactive MCQs',
  },
  {
    to: '/flashcards',
    title: '3D Flashcards',
    description:
      'Master 30 pre-loaded cards across 6 B.Pharmacy categories with smooth 3D flip animations — or generate custom AI decks.',
    icon: Layers,
    accent: 'bg-fuchsia-50 text-fuchsia-700 ring-fuchsia-100',
    tag: 'Mastery Tracking',
  },
  {
    to: '/pharmacognosy',
    title: 'Pharmacognosy Hub',
    description:
      'Explore 12 essential medicinal plants with biological source, family, constituents, identification tests, and quick AI Q&A.',
    icon: Leaf,
    accent: 'bg-emerald-50 text-emerald-700 ring-emerald-100',
    tag: 'Natural Drugs Library',
  },
];

const BENEFITS = [
  {
    icon: Zap,
    title: 'Built for 1–2 Click Learning',
    text: 'No cluttered menus or confusing jargon. Jump straight from a drug card or term into a clear AI explanation.',
  },
  {
    icon: ShieldCheck,
    title: 'Safety-First Guardrails',
    text: 'Every AI prompt is grounded in academic pharmacy education with reminders to verify IP, USP, BP, and standard textbooks.',
  },
  {
    icon: FlaskConical,
    title: 'Works Even Before AI Setup',
    text: 'Browse 18 drugs, 12 medicinal plants, 36 dictionary terms, and 30 flashcards offline immediately — zero database required.',
  },
  {
    icon: CheckCircle2,
    title: 'Progress Saved Locally',
    text: 'Your smart notes, mastered flashcards, chat history, and quiz scores stay right in your browser using localStorage.',
  },
];

export default function Home() {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-medical-grid relative overflow-hidden border-b border-slate-200/70 bg-gradient-to-b from-white via-sky-50/40 to-[#F8FAFC]">
        {/* Soft Floating Molecular Rings (decorative only) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="animate-float-slow pointer-events-none absolute -left-10 top-14 hidden h-48 w-48 text-[#0284C7]/15 lg:block"
          fill="none"
        >
          <polygon points="100,20 165,58 165,132 100,170 35,132 35,58" stroke="currentColor" strokeWidth="2.5" />
          <polygon points="100,40 148,68 148,122 100,150 52,122 52,68" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 5" />
          <circle cx="100" cy="20" r="6" fill="currentColor" />
          <circle cx="165" cy="58" r="6" fill="currentColor" />
          <circle cx="165" cy="132" r="5" fill="#7C3AED" opacity="0.7" />
          <circle cx="35" cy="132" r="6" fill="currentColor" />
        </svg>

        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="animate-float-slow pointer-events-none absolute -right-8 bottom-10 hidden h-52 w-52 text-[#7C3AED]/15 lg:block"
          style={{ animationDelay: '-4s' }}
          fill="none"
        >
          <polygon points="100,22 162,58 162,130 100,166 38,130 38,58" stroke="currentColor" strokeWidth="2.5" />
          <line x1="162" y1="58" x2="195" y2="38" stroke="currentColor" strokeWidth="2" />
          <line x1="38" y1="130" x2="8" y2="148" stroke="#0284C7" strokeWidth="2" opacity="0.7" />
          <circle cx="195" cy="38" r="5" fill="currentColor" />
          <circle cx="8" cy="148" r="5" fill="#0284C7" opacity="0.8" />
          <circle cx="100" cy="166" r="6" fill="currentColor" />
        </svg>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[900px] -translate-x-1/2 rounded-full bg-gradient-to-r from-sky-200/30 via-violet-200/20 to-cyan-200/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            {/* Subtle Creator Badge */}
            <div className="hero-reveal stagger-1 mb-6 inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/90 px-4 py-1.5 text-xs font-medium text-slate-700 shadow-xs">
              <Sparkles className="h-3.5 w-3.5 text-[#7C3AED]" />
              <span>
                Created by <strong className="font-semibold text-[#0F172A]">Manusree Bandari</strong> • 1st Year B.Pharmacy, Bhaskar Pharmacy College
              </span>
            </div>

            <h1 className="hero-reveal stagger-2 font-display text-4xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-6xl">
              Your Intelligent{' '}
              <span className="bg-gradient-to-r from-[#0284C7] via-[#0369A1] to-[#7C3AED] bg-clip-text text-transparent">
                Pharmacy Companion
              </span>
            </h1>

            <p className="hero-reveal stagger-3 mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Explore pharmaceutical knowledge, simplify learning and discover the power of
              Artificial Intelligence.
            </p>

            <p className="hero-reveal stagger-3 mt-2 text-xs font-semibold uppercase tracking-widest text-[#0369A1]">
              Learn Pharmacy Smarter · Explore Science Better · Powered by AI
            </p>

            {/* Primary CTAs */}
            <div className="hero-reveal stagger-4 mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href="#featured-tools"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0284C7] px-7 py-3.5 text-sm font-semibold text-white shadow-md shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-[#0369A1] active:scale-[0.98] sm:w-auto"
              >
                Explore PharmaAI
                <ArrowRight className="h-4 w-4" />
              </a>
              <Link
                to="/assistant"
                className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-violet-200 bg-white px-7 py-3.5 text-sm font-semibold text-[#7C3AED] shadow-xs transition hover:-translate-y-0.5 hover:border-violet-300 hover:bg-violet-50 active:scale-[0.98] sm:w-auto"
              >
                <Bot className="h-4 w-4" />
                Ask AI Assistant
              </Link>
            </div>

            {/* Quick Stat Strip */}
            <div className="hero-reveal stagger-5 mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { target: 18, suffix: '+', label: 'Drug Monographs' },
                { target: 12, suffix: '', label: 'Medicinal Plants' },
                { target: 36, suffix: '+', label: 'Dictionary Terms' },
                { target: 30, suffix: '', label: 'Starter Flashcards' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3.5 shadow-xs backdrop-blur-xs transition hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="font-display text-2xl font-extrabold text-[#0284C7]">
                    <CountUp target={stat.target} suffix={stat.suffix} />
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tools Grid */}
      <section id="featured-tools" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
              Featured Study Tools
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Everything you need for B.Pharmacy revision
            </h2>
          </div>
          <Link
            to="/dictionary"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition hover:border-[#0284C7] hover:text-[#0284C7]"
          >
            <BookMarked className="h-4 w-4 text-[#0284C7]" />
            Open Pharmacy Dictionary
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TOOLS.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <Reveal key={tool.to} delay={(idx % 3) * 70} className="h-full">
                <Link
                  to={tool.to}
                  className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition duration-200 hover:-translate-y-1 hover:border-sky-200 hover:shadow-lg hover:shadow-sky-100/60 active:scale-[0.99]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ring-1 transition-transform duration-200 group-hover:scale-105 ${tool.accent}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[11px] font-semibold text-slate-600">
                      {tool.tag}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#0F172A] group-hover:text-[#0284C7]">
                    {tool.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {tool.description}
                  </p>

                  <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0284C7]">
                    Open Tool
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Why Choose PharmaAI */}
      <section className="border-y border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Why Choose PharmaAI?
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Designed for calm, student-first learning
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Built from a first-year B.Pharmacy student’s perspective to make dense textbooks,
              drug classifications, and viva revisions easier to understand.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 65}>
                  <div className="h-full rounded-2xl border border-slate-100 bg-[#F8FAFC] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-sky-200 hover:shadow-sm">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0284C7] shadow-xs ring-1 ring-slate-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-bold text-[#0F172A]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Safety Reminder CTA */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <SafetyBanner />
      </section>
    </div>
  );
}
