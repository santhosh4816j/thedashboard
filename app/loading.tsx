import SkeletonCard from "./components/SkeletonCard";

export default function Loading() {
  return (
    <main className="min-h-screen p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 bg-bg">
      <div className="md:col-span-2 rounded-2xl bg-panel border border-white/5 p-5 animate-pulse h-32" />
      <SkeletonCard />
      <SkeletonCard />
      <SkeletonCard />
      <div className="md:col-span-2 rounded-2xl bg-panel border border-white/5 p-5 animate-pulse h-32" />
    </main>
  );
}
