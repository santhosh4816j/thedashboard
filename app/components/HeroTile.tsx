import BentoTile from "./BentoTile";
import { Flame } from "lucide-react";

export default function HeroTile({ name, streak }: { name: string; streak: number }) {
  return (
    <BentoTile className="md:col-span-2">
      <h1 className="text-2xl font-semibold">Welcome back, {name} 👋</h1>
      <p className="mt-1 text-zinc-400 text-sm">
        Keep going — you&apos;re doing great this week.
      </p>
      <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-accent/15 px-3 py-1 text-sm text-accent">
        <Flame size={16} />
        {streak} day streak
      </div>
    </BentoTile>
  );
}
