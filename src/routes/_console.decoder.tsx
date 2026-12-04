import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardMeta, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { Hx, Hz, N_QUBITS, channelShots, hybridDecode, matVecMod2, randomError } from "@/lib/qldpc";
import { useTutorial } from "@/lib/tutorial";

export const Route = createFileRoute("/_console/decoder")({
  component: Decoder,
});

function Decoder() {
  const signal = useTutorial((s) => s.signal);
  const [errorX, setErrorX] = useState(() => Array(N_QUBITS).fill(0));
  const [log, setLog] = useState("Idle. Inject an X error, then decode.");
  const [corrected, setCorrected] = useState<number[] | null>(null);
  const [stage, setStage] = useState("—");
  const [shotP, setShotP] = useState(0.08);
  const [shots, setShots] = useState<ReturnType<typeof channelShots> | null>(null);
  const syndrome = useMemo(() => matVecMod2(Hx, errorX), [errorX]);
  const zSyndrome = useMemo(() => matVecMod2(Hz, errorX), [errorX]);

  function toggle(i: number) {
    setErrorX((e) => e.map((v, j) => (j === i ? 1 - v : v)));
    setCorrected(null);
    setStage("—");
    setLog("Error map updated.");
  }

  function decode() {
    const result = hybridDecode(syndrome, Hx);
    setCorrected(result.estimated);
    setStage(result.stage);
    setLog(
      result.converged
        ? `${result.stage} recovered a matching syndrome in ${result.iterations} pass(es).`
        : `${result.stage} reached the iteration cap. Treat as a teaching residual.`,
    );
    signal("decode");
  }

  const leftover = corrected ? errorX.map((v, i) => (v + corrected[i]) % 2) : null;

  return (
    <Card className="p-5 sm:p-6">
      <CardTitle>qLDPC Decoder Lab</CardTitle>
      <CardMeta className="mt-2 max-w-2xl leading-relaxed">
        8-qubit bivariate bicycle fragment (IBM-style Hx / Hz). Click qubits to inject X errors.
        Hybrid decoder: Union-Find first, Min-Sum if the syndrome remains. Classical simulation only.
      </CardMeta>
      <p className="mt-6 text-xs tracking-wide text-subtle uppercase">Data qubits</p>
      <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {errorX.map((v, i) => (
          <button
            key={i}
            type="button"
            onClick={() => toggle(i)}
            className={cn(
              "flex min-h-14 flex-col items-center justify-center rounded-[var(--radius-md)] font-mono text-sm",
              v ? "bg-danger/20 text-danger" : "bg-elevated text-muted shadow-[var(--shadow-border)]",
            )}
          >
            q{i}
            <span className="text-[10px]">{v ? "X" : "I"}</span>
          </button>
        ))}
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <Syndrome label="X syndrome (Hx e)" bits={syndrome} />
        <Syndrome label="Z checks on same vector" bits={zSyndrome} />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={decode}>Run hybrid decode</Button>
        <Button
          variant="secondary"
          onClick={() => {
            setErrorX(randomError(1));
            setCorrected(null);
          }}
        >
          Random weight-1
        </Button>
        <Button
          variant="ghost"
          onClick={() => {
            setErrorX(Array(N_QUBITS).fill(0));
            setCorrected(null);
            setStage("—");
            setLog("Cleared.");
          }}
        >
          Clear
        </Button>
      </div>
      <p className="mt-4 text-sm text-muted">{log}</p>
      <p className="mt-1 font-mono text-xs text-subtle">Stage: {stage}</p>
      {corrected ? (
        <div className="mt-4">
          <p className="text-xs tracking-wide text-subtle uppercase">Correction estimate</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {corrected.map((v, i) => (
              <span
                key={i}
                className={cn(
                  "min-w-10 rounded-full px-2 py-1 text-center font-mono text-xs",
                  v ? "bg-ok/20 text-ok" : "bg-elevated text-subtle",
                )}
              >
                {v ? `C${i}` : i}
              </span>
            ))}
          </div>
          {leftover ? (
            <p className="mt-3 font-mono text-xs text-subtle">Residual X: [{leftover.join(" ")}]</p>
          ) : null}
        </div>
      ) : null}
      <div className="mt-6 rounded-[var(--radius-lg)] bg-elevated p-4">
        <p className="text-xs tracking-wide text-subtle uppercase">Noise channel</p>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          200 independent shots. Each qubit flips with probability p. A shot counts only if the
          residual X-syndrome is the zero vector.
        </p>
        <label className="mt-3 block font-mono text-sm tabular-nums">
          p = {shotP.toFixed(2)}
          <input
            type="range"
            min={1}
            max={25}
            value={Math.round(shotP * 100)}
            onChange={(e) => setShotP(Number(e.target.value) / 100)}
            className="mt-2 block w-full"
          />
        </label>
        <Button
          className="mt-3"
          variant="secondary"
          onClick={() => setShots(channelShots(shotP, 200))}
        >
          Run 200 shots
        </Button>
        {shots ? (
          <p className="mt-3 font-mono text-sm tabular-nums">
            Cleared {shots.cleared}/{shots.trials} ({(shots.rate * 100).toFixed(1)}%). Union-Find
            finished {shots.unionFind}.
          </p>
        ) : null}
      </div>
    </Card>
  );
}

function Syndrome({ label, bits }: { label: string; bits: number[] }) {
  return (
    <div className="rounded-[var(--radius-lg)] bg-elevated p-3">
      <p className="text-xs text-subtle">{label}</p>
      <p className="mt-1 font-mono text-sm tabular-nums">{bits.join(" ")}</p>
    </div>
  );
}
