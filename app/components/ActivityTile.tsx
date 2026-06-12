import BentoTile from "./BentoTile";

const days = Array.from({ length: 28 }, () => Math.floor(Math.random() * 4));

export default function ActivityTile() {
  return (
    <BentoTile className="md:col-span-2">
      <h3 className="font-medium">Activity</h3>
      <p className="text-xs text-zinc-400 mb-3">Last 4 weeks</p>
      <div className="grid grid-cols-7 gap-1.5">
        {days.map((level, i) => (
          <div
            key={i}
            className="aspect-square rounded-sm"
            style={{
              backgroundColor: [
                "rgba(255,255,255,0.06)",
                "rgba(124,92,255,0.3)",
                "rgba(124,92,255,0.6)",
                "rgba(124,92,255,1)",
              ][level],
            }}
          />
        ))}
      </div>
    </BentoTile>
  );
}
