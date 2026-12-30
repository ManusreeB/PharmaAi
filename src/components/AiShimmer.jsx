export default function AiShimmer({ label = 'Thinking through pharmacy concepts...' }) {
  return (
    <div className="space-y-3" role="status" aria-live="polite">
      <p className="text-xs font-medium text-slate-500">{label}</p>
      <div className="space-y-2.5">
        <div className="ai-shimmer h-3.5 w-11/12 rounded-full" />
        <div className="ai-shimmer h-3.5 w-full rounded-full" />
        <div className="ai-shimmer h-3.5 w-4/5 rounded-full" />
        <div className="ai-shimmer h-3.5 w-2/3 rounded-full" />
      </div>
    </div>
  );
}
