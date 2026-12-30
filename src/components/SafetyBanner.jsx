import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SafetyBanner({ compact = false, className = '' }) {
  if (compact) {
    return (
      <div
        className={`flex items-start gap-2 rounded-xl border border-sky-100 bg-sky-50/80 px-3.5 py-2.5 text-xs text-slate-700 ${className}`}
      >
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" />
        <p className="leading-relaxed">
          <strong className="font-semibold text-[#0F172A]">Educational use only:</strong> Not medical
          advice or dosing guidance. Verify exam facts with IP, USP, BP, or Goodman &amp; Gilman.{' '}
          <Link to="/disclaimer" className="font-medium text-[#0369A1] underline hover:text-[#0284C7]">
            Disclaimer
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-sky-200/80 bg-gradient-to-r from-sky-50 via-white to-violet-50/60 p-4 shadow-sm ${className}`}
    >
      <div className="flex items-start gap-3">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-[#0284C7]">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <div className="text-sm leading-relaxed text-slate-700">
          <p className="font-semibold text-[#0F172A]">Educational Learning Guardrail</p>
          <p className="mt-0.5 text-xs sm:text-sm text-slate-600">
            All content on PharmaAI is strictly for <strong>educational purposes</strong> and is{' '}
            <strong>not medical advice</strong>. Never use this tool for self-medication or
            personalized dosing. Consult a qualified doctor or registered pharmacist for health
            decisions, and cross-check academic details against standard references (
            <strong>Indian Pharmacopoeia, USP, BP, Goodman &amp; Gilman</strong>).
          </p>
        </div>
      </div>
    </div>
  );
}
