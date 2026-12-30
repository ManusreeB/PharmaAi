export default function Logo({ compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0284C7] via-[#0369A1] to-[#7C3AED] text-white shadow-sm shadow-sky-200">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="text-white"
        >
          <path
            d="M10.5 20.5a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7l-7 7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m8.5 8.5 7 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="19" cy="5" r="2" fill="currentColor" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A]">
            Pharma<span className="text-[#0284C7]">AI</span>
          </span>
          <span className="text-[10px] font-medium tracking-wide text-slate-500 uppercase">
            Pharmacy Companion
          </span>
        </span>
      )}
    </span>
  );
}
