import { KeyRound, RefreshCw } from 'lucide-react';

export default function SetupBanner({ message, onRetry }) {
  return (
    <div
      role="status"
      className="flex flex-col gap-3 rounded-2xl border border-violet-200 bg-violet-50/90 px-4 py-3.5 text-sm text-violet-950 sm:flex-row sm:items-center sm:justify-between"
    >
      <div className="flex items-start gap-2.5">
        <KeyRound className="mt-0.5 h-4 w-4 shrink-0 text-[#7C3AED]" />
        <p className="leading-relaxed">
          <strong className="font-semibold">AI Setup Needed (1 Step):</strong>{' '}
          {message || (
            <>
              Copy <code className="rounded bg-white px-1.5 py-0.5 text-xs font-mono text-violet-800">.env.example</code>{' '}
              to <code className="rounded bg-white px-1.5 py-0.5 text-xs font-mono text-violet-800">.env</code>, paste
              your free key into{' '}
              <code className="rounded bg-white px-1.5 py-0.5 text-xs font-mono text-violet-800">GEMINI_API_KEY</code>, and
              restart <code className="rounded bg-white px-1.5 py-0.5 text-xs font-mono text-violet-800">npm run dev</code>.
            </>
          )}
        </p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#7C3AED] shadow-xs ring-1 ring-violet-200 transition hover:bg-violet-100"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Recheck
        </button>
      )}
    </div>
  );
}
