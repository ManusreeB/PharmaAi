import { ShieldAlert, BookOpen, Stethoscope } from 'lucide-react';

export default function Disclaimer() {
  return (
    <div className="animate-fade-in mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-[#0284C7]">
            <ShieldAlert className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              Safety &amp; Legal Notice
            </p>
            <h1 className="font-display text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
              Medical Disclaimer
            </h1>
          </div>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-700">
          <p>
            <strong>Effective Year:</strong> 2026 · <strong>PharmaAI</strong> is strictly an
            educational and academic learning platform developed for Bachelor of Pharmacy
            (B.Pharmacy) students and pharmaceutical science learners.
          </p>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950">
            <h2 className="flex items-center gap-2 font-display text-base font-bold">
              <Stethoscope className="h-5 w-5 text-amber-700" />
              Not Medical Advice
            </h2>
            <p className="mt-1.5 text-sm">
              Nothing on PharmaAI — including AI Assistant replies, Drug Explorer entries, Smart
              Notes, Quiz explanations, Flashcards, Pharmacognosy profiles, or Dictionary
              definitions — constitutes medical advice, clinical diagnosis, a prescription, or
              personalized dosage instructions.
            </p>
          </div>

          <section>
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              No Self-Medication or Prescribing
            </h2>
            <p className="mt-1.5">
              Never start, stop, or alter any medication based on information generated or displayed
              by PharmaAI. Always consult a qualified physician, licensed healthcare practitioner,
              or registered pharmacist for personal health concerns, symptoms, or treatment plans.
            </p>
          </section>

          <section>
            <h2 className="flex items-center gap-2 font-display text-lg font-bold text-[#0F172A]">
              <BookOpen className="h-5 w-5 text-[#0284C7]" />
              Verify Academic &amp; Exam Information
            </h2>
            <p className="mt-1.5">
              AI-generated responses can occasionally contain simplifications, omissions, or errors.
              Students must always verify pharmacological classifications, chemical structures,
              tests, and clinical facts against authoritative references including:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li><strong>Indian Pharmacopoeia (IP)</strong></li>
              <li><strong>United States Pharmacopeia (USP)</strong></li>
              <li><strong>British Pharmacopoeia (BP)</strong></li>
              <li><strong>Goodman &amp; Gilman’s The Pharmacological Basis of Therapeutics</strong></li>
              <li>Standard university-prescribed textbooks and faculty guidance</li>
            </ul>
          </section>

          <p className="border-t border-slate-100 pt-4 text-xs text-slate-500">
            PharmaAI is created for educational empowerment by Manusree Bandari, First-Year
            B.Pharmacy student at Bhaskar Pharmacy College.
          </p>
        </div>
      </div>
    </div>
  );
}
