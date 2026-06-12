export default function SkeletonCard() {
  return (
    <div className="rounded-2xl bg-panel border border-white/5 p-5 animate-pulse">
      <div className="h-5 w-5 rounded bg-white/10" />
      <div className="mt-3 h-4 w-2/3 rounded bg-white/10" />
      <div className="mt-2 h-3 w-1/3 rounded bg-white/10" />
      <div className="mt-3 h-2 w-full rounded-full bg-white/10" />
    </div>
  );
}
