import { Lock, Database, KeyRound } from 'lucide-react';

export default function Privacy() {
  return (
    <div className="animate-fade-in mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-[#7C3AED]">
            <Lock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#7C3AED]">
              Data &amp; Browser Privacy
            </p>
            <h1 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Privacy Policy
            </h1>
          </div>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            PharmaAI is designed to be simple, private, and student-friendly — requiring zero cloud
            databases or personal tracking to use.
          </p>

          <section className="rounded-2xl bg-slate-50 p-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A]">
              <Database className="h-4 w-4 text-[#0284C7]" />
              1. Local Browser Storage (localStorage)
            </h2>
            <p className="mt-1.5">
              Your saved Smart Notes, mastered Flashcard IDs, custom AI flashcards, chat history,
              and Quiz scores are stored locally inside your own browser using{' '}
              <code>localStorage</code> — no login or account required. Clearing your browser site
              data removes them completely.
            </p>
          </section>

          <section className="rounded-2xl bg-slate-50 p-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#0F172A]">
              <KeyRound className="h-4 w-4 text-[#7C3AED]" />
              2. AI API Requests &amp; Key Security
            </h2>
            <p className="mt-1.5">
              When you use live AI features (AI Assistant, Smart Notes, Quiz Generator, AI
              Flashcards, or Explain Simply), your prompt text is sent through PharmaAI’s local
              Express backend to the configured Gemini API using your server-side{' '}
              <code>GEMINI_API_KEY</code> stored in <code>.env</code>. Your API key is never exposed
              to frontend browser code.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              3. Do Not Enter Sensitive Personal Health Data
            </h2>
            <p className="mt-1.5">
              Because PharmaAI is an educational tool, please avoid typing real patient names,
              medical records, prescriptions containing personal identifiers, or sensitive private
              information into AI prompts.
            </p>
          </section>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              4. Analytics &amp; Advertising
            </h2>
            <p className="mt-1.5">
              PharmaAI does not include third-party advertising trackers or sell user data.
            </p>
          </section>

          <p className="border-t border-slate-100 pt-4 text-xs text-slate-500">
            Last updated: 2026 · PharmaAI educational project by Manusree Bandari, Bhaskar Pharmacy
            College.
          </p>
        </div>
      </div>
    </div>
  );
}
