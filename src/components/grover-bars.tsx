import { probabilities } from "@/lib/grover";

export function GroverBars({ amplitudes, marked }: { amplitudes: number[]; marked: number }) {
  const probs = probabilities(amplitudes);
  const max = Math.max(...probs, 0.01);

  return (
    <div className="grid h-56 grid-cols-8 items-end gap-1.5 rounded-[var(--radius-lg)] bg-elevated p-3">
      {probs.map((p, i) => (
        <div key={i} className="flex h-full flex-col items-center justify-end gap-1">
          <div
            className={i === marked ? "w-full rounded-sm bg-accent" : "w-full rounded-sm bg-fg/35"}
            style={{ height: `${Math.max(4, (p / max) * 100)}%` }}
          />
          <span className="font-mono text-[10px] text-subtle tabular-nums">{i}</span>
        </div>
      ))}
    </div>
  );
}
