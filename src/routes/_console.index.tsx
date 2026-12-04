import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardMeta, CardTitle } from "@/components/ui/card";
import { useMemory } from "@/lib/memory";

export const Route = createFileRoute("/_console/")({
  component: Core,
});

const LAYERS = [
  { to: "/companion", title: "Companion", meta: "Persistent graph memory. Recalls prior notes and answers in context." },
  { to: "/photonic", title: "Photonic Brain", meta: "Grover iteration on eight amplitudes. Watch the marked state amplify." },
  { to: "/decoder", title: "qLDPC Decoder", meta: "Hybrid Union-Find + Min-Sum on an IBM-style bicycle code." },
  { to: "/vault", title: "Quantum Vault", meta: "AES-GCM notes sealed in the browser. Passphrase never leaves the device." },
  { to: "/resonance", title: "Resonance", meta: "Solfeggio set as a listening lab — historical mapping, not medicine." },
] as const;

function Core() {
  const nodes = useMemory((s) => s.nodes);
  const seed = (nodes.length + 1).toString(36).toUpperCase();

  return (
    <div className="space-y-8">
      <section className="rounded-[calc(var(--radius-xl)+12px)] bg-surface p-5 shadow-[var(--shadow-border)] sm:p-8">
        <Badge>lab</Badge>
        <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight tracking-tight sm:text-5xl">
          One console. Five instruments.
        </h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">
          Grover’s iteration, a parity-check decoder, AES-GCM notes, and a real oscillator. The
          Guide at the top right walks through one action on each instrument. Press it any time to
          start over.
        </p>
        <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          <Stat label="Memory nodes" value={String(nodes.length)} />
          <Stat label="Seed" value={seed} />
          <Stat label="Mode" value="Educational" />
        </dl>
      </section>
      <div className="grid gap-3 sm:grid-cols-2">
        {LAYERS.map((layer) => (
          <Link key={layer.to} to={layer.to} className="group block">
            <Card className="h-full p-5 transition-shadow duration-150 hover:shadow-[var(--shadow-border-hover)]">
              <div className="flex items-start justify-between gap-3">
                <CardTitle className="text-2xl">{layer.title}</CardTitle>
                <ArrowUpRight className="size-4 text-subtle transition-colors group-hover:text-fg" />
              </div>
              <CardMeta className="mt-2 leading-relaxed">{layer.meta}</CardMeta>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-xs tracking-wide text-subtle uppercase">{label}</dt>
      <dd className="mt-1 font-mono text-lg tabular-nums">{value}</dd>
    </div>
  );
}
