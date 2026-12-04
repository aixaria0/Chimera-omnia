import { useEffect, useRef } from "react";
import type { MemoryNode } from "@/lib/memory";

export function MemoryGraph({ nodes }: { nodes: MemoryNode[] }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const slice = nodes.slice(-36);
    if (slice.length === 0) return;

    const pos = slice.map((_, i) => {
      const t = (i / slice.length) * Math.PI * 2;
      const r = Math.min(w, h) * 0.32;
      return { x: w / 2 + Math.cos(t) * r, y: h / 2 + Math.sin(t) * r };
    });
    const index = new Map(slice.map((n, i) => [n.id, i]));

    ctx.strokeStyle = "rgba(236,236,232,0.12)";
    ctx.lineWidth = 1;
    for (const n of slice) {
      const i = index.get(n.id)!;
      for (const link of n.links) {
        const j = index.get(link.id);
        if (j == null) continue;
        ctx.beginPath();
        ctx.moveTo(pos[i].x, pos[i].y);
        ctx.lineTo(pos[j].x, pos[j].y);
        ctx.stroke();
      }
    }

    slice.forEach((n, i) => {
      ctx.beginPath();
      ctx.fillStyle = n.role === "user" ? "#8fa39a" : "#ecece8";
      ctx.arc(pos[i].x, pos[i].y, n.role === "user" ? 4 : 3.2, 0, Math.PI * 2);
      ctx.fill();
    });
  }, [nodes]);

  return (
    <canvas
      ref={ref}
      className="h-56 w-full rounded-[var(--radius-lg)] bg-elevated"
      aria-label="Entangled memory graph"
    />
  );
}
