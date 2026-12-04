import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { STEPS, useTutorial } from "@/lib/tutorial";

export function TutorialCoach() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { open, step, next, close } = useTutorial();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    const store = useTutorial;
    const openIfNew = () => {
      const state = store.getState();
      if (!state.seen) store.setState({ open: true });
    };
    if (store.persist.hasHydrated()) openIfNew();
    return store.persist.onFinishHydration(openIfNew);
  }, []);
  if (!ready || !open) return null;

  const current = STEPS[step] ?? STEPS[0];
  const here = pathname === current.route;
  const last = step === STEPS.length - 1;

  return (
    <aside className="fixed inset-x-0 bottom-16 z-30 px-3 sm:px-6">
      <div className="mx-auto max-w-6xl rounded-[var(--radius-xl)] bg-surface p-4 shadow-[var(--shadow-border)] sm:p-5">
        <div className="flex items-baseline justify-between gap-3">
          <p className="font-mono text-[10px] tracking-wide text-subtle uppercase">
            Guide {step + 1} / {STEPS.length}
          </p>
          <button type="button" onClick={close} className="min-h-11 px-2 text-xs text-muted">
            Skip
          </button>
        </div>
        <h2 className="mt-1 font-display text-xl tracking-tight">{current.title}</h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{current.body}</p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {!here ? (
            <Link
              to={current.route}
              className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] bg-fg px-4 text-sm font-medium text-accent-fg"
            >
              Open this instrument
            </Link>
          ) : current.signal ? (
            <p className="text-sm text-fg">{current.action}</p>
          ) : (
            <Button onClick={next}>{last ? "Close" : current.action}</Button>
          )}
          {here && current.signal ? (
            <Button variant="ghost" onClick={next}>
              Skip this step
            </Button>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
