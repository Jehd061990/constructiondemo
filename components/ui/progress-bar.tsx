export function ProgressBar({
  label,
  progress,
  accent,
}: {
  label: string;
  progress: number;
  accent?: string;
}) {
  return (
    <div>
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-slate-700">
        <span>{label}</span>
        <span>{progress}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-100">
        <div
          className={`h-full rounded-full ${accent ?? "bg-sky-500"}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
