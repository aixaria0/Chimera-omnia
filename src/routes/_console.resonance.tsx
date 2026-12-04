import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardMeta, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/cn";
import { SOLFEGGIO } from "@/lib/solfeggio";
import { useTutorial } from "@/lib/tutorial";

export const Route = createFileRoute("/_console/resonance")({
  component: Resonance,
});

const AIR_MPS = 343;

function Resonance() {
  const signal = useTutorial((s) => s.signal);
  const ctxRef = useRef<AudioContext | null>(null);
  const oscRef = useRef<OscillatorNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState<number | null>(null);

  function stop() {
    try {
      oscRef.current?.stop();
    } catch {
      /* already stopped */
    }
    oscRef.current = null;
    setActive(null);
  }

  function play(hz: number) {
    if (!ctxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      ctxRef.current = new Ctx();
    }
    const ctx = ctxRef.current;
    void ctx.resume();
    stop();
    if (!analyserRef.current) {
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 1024;
      analyser.connect(ctx.destination);
      analyserRef.current = analyser;
    }
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = hz;
    gain.gain.value = 0.12;
    osc.connect(gain);
    gain.connect(analyserRef.current);
    osc.start();
    oscRef.current = osc;
    setActive(hz);
    signal("tone");
  }

  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      const canvas = canvasRef.current;
      const analyser = analyserRef.current;
      if (!canvas) return;
      const ctx2 = canvas.getContext("2d");
      if (!ctx2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (canvas.width !== Math.floor(w * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx2.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx2.clearRect(0, 0, w, h);
      ctx2.strokeStyle = "#8fa39a";
      ctx2.lineWidth = 1.5;
      ctx2.beginPath();
      if (!analyser || active == null) {
        ctx2.moveTo(0, h / 2);
        ctx2.lineTo(w, h / 2);
        ctx2.stroke();
        return;
      }
      const data = new Uint8Array(analyser.fftSize);
      analyser.getByteTimeDomainData(data);
      for (let i = 0; i < data.length; i++) {
        const x = (i / (data.length - 1)) * w;
        const y = (data[i] / 255) * h;
        if (i === 0) ctx2.moveTo(x, y);
        else ctx2.lineTo(x, y);
      }
      ctx2.stroke();
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  const period = active ? 1000 / active : null;
  const wavelength = active ? AIR_MPS / active : null;

  return (
    <Card className="p-5 sm:p-6">
      <CardTitle>Resonance</CardTitle>
      <CardMeta className="mt-2 max-w-2xl leading-relaxed">
        A sine oscillator at the listed frequency. Period is 1/f. Wavelength assumes 343 m/s in
        dry air. Names come from the Solfeggio literature and are not medical claims.
      </CardMeta>
      <canvas
        ref={canvasRef}
        className="mt-6 h-28 w-full rounded-[var(--radius-lg)] bg-elevated"
        aria-label="Live waveform"
      />
      <p className="mt-3 font-mono text-xs text-subtle tabular-nums">
        {active
          ? `${active} Hz · period ${period?.toFixed(2)} ms · λ ${wavelength?.toFixed(2)} m`
          : "Silent · tap a tone"}
      </p>
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {SOLFEGGIO.map((t) => (
          <button
            key={t.hz}
            type="button"
            onClick={() => (active === t.hz ? stop() : play(t.hz))}
            className={cn(
              "rounded-[var(--radius-lg)] p-4 text-left shadow-[var(--shadow-border)]",
              active === t.hz ? "bg-accent text-accent-fg" : "bg-elevated text-fg",
            )}
          >
            <p className="font-mono text-sm tabular-nums">{t.hz} Hz</p>
            <p className="mt-1 font-display text-xl">{t.name}</p>
            <p
              className={cn(
                "mt-2 text-sm leading-relaxed",
                active === t.hz ? "text-accent-fg/80" : "text-muted",
              )}
            >
              {t.note}
            </p>
          </button>
        ))}
      </div>
      <div className="mt-5">
        <Button variant="secondary" onClick={stop} disabled={active == null}>
          Silence
        </Button>
      </div>
    </Card>
  );
}
