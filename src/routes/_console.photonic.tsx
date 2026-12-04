import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { GroverBars } from "@/components/grover-bars";
import { Button } from "@/components/ui/button";
import { Card, CardMeta, CardTitle } from "@/components/ui/card";
import {
  groverAngle,
  groverIterate,
  optimalIterations,
  probabilities,
  theoryProbability,
  uniformState,
} from "@/lib/grover";
import { useTutorial } from "@/lib/tutorial";

export const Route = createFileRoute("/_console/photonic")({
  component: Photonic,
});

const SIZE = 8;

function Photonic() {
  const signal = useTutorial((s) => s.signal);
  const [marked, setMarked] = useState(5);
  const [amps, setAmps] = useState(() => uniformState(SIZE));
  const [step, setStep] = useState(0);
  const opt = optimalIterations(SIZE);
  const theta = groverAngle(SIZE);
  const measured = useMemo(() => probabilities(amps)[marked], [amps, marked]);
  const theory = theoryProbability(step, SIZE);
  const past = step > opt;

  function reset(nextMarked = marked) {
    setAmps(uniformState(SIZE));
    setStep(0);
    setMarked(nextMarked);
  }

  function iterate() {
    setAmps((a) => groverIterate(a, marked));
    setStep((s) => s + 1);
    signal("grover");
  }

  return (
    <Card className="p-5 sm:p-6">
      <CardTitle>Photonic Brain</CardTitle>
      <CardMeta className="mt-2 max-w-2xl leading-relaxed">
        Grover on N = 8. Each Iterate is one oracle (phase flip on the marked basis state) followed by
        the diffusion 2|s⟩⟨s| − I. θ = arcsin(1/√N) = {theta.toFixed(4)} rad. Predicted probability after
        k steps is sin²((2k+1)θ).
      </CardMeta>
      <div className="mt-6">
        <GroverBars amplitudes={amps} marked={marked} />
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {Array.from({ length: SIZE }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => reset(i)}
            className={
              i === marked
                ? "min-h-11 min-w-11 rounded-[var(--radius-sm)] bg-accent px-3 font-mono text-sm text-accent-fg"
                : "min-h-11 min-w-11 rounded-[var(--radius-sm)] bg-elevated px-3 font-mono text-sm text-muted shadow-[var(--shadow-border)]"
            }
          >
            {i}
          </button>
        ))}
      </div>
      <dl className="mt-6 grid grid-cols-2 gap-3 font-mono text-sm tabular-nums sm:grid-cols-4">
        <div>
          <dt className="text-xs text-subtle uppercase">Step k</dt>
          <dd>{step}</dd>
        </div>
        <div>
          <dt className="text-xs text-subtle uppercase">Measured</dt>
          <dd>{(measured * 100).toFixed(1)}%</dd>
        </div>
        <div>
          <dt className="text-xs text-subtle uppercase">Theory</dt>
          <dd>{(theory * 100).toFixed(1)}%</dd>
        </div>
        <div>
          <dt className="text-xs text-subtle uppercase">Optimum</dt>
          <dd>{opt}</dd>
        </div>
      </dl>
      {past ? (
        <p className="mt-3 text-sm text-muted">
          Past the optimum. Another iteration rotates past the marked state, so the probability falls.
          That is Grover, not a glitch.
        </p>
      ) : null}
      <div className="mt-5 flex flex-wrap gap-2">
        <Button onClick={iterate}>Iterate</Button>
        <Button
          variant="secondary"
          onClick={() => {
            let next = uniformState(SIZE);
            for (let k = 0; k < opt; k++) next = groverIterate(next, marked);
            setAmps(next);
            setStep(opt);
            signal("grover");
          }}
        >
          Run to optimum
        </Button>
        <Button variant="ghost" onClick={() => reset()}>
          Reset superposition
        </Button>
      </div>
    </Card>
  );
}
