import type { ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Atom, Brain, Lock, Radio, Sparkles, Waypoints } from "lucide-react";
import { TutorialCoach } from "@/components/tutorial-coach";
import { cn } from "@/lib/cn";
import { useTutorial } from "@/lib/tutorial";

const NAV = [
  { to: "/", label: "Core", icon: Sparkles },
  { to: "/companion", label: "Companion", icon: Brain },
  { to: "/photonic", label: "Photonic", icon: Atom },
  { to: "/decoder", label: "Decoder", icon: Waypoints },
  { to: "/vault", label: "Vault", icon: Lock },
  { to: "/resonance", label: "Resonance", icon: Radio },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const open = useTutorial((s) => s.open);
  const openGuide = useTutorial((s) => s.openGuide);

  return (
    <div className="min-h-dvh bg-bg text-fg">
      <div
        className={
          open
            ? "mx-auto flex min-h-dvh max-w-6xl flex-col px-4 pb-72 pt-6 sm:px-6 lg:px-8"
            : "mx-auto flex min-h-dvh max-w-6xl flex-col px-4 pb-24 pt-6 sm:px-6 lg:px-8"
        }
      >
        <header className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs tracking-[0.22em] text-muted uppercase">Laboratory</p>
            <h1 className="font-display text-3xl tracking-tight sm:text-4xl">CHIMERA OMNIA</h1>
          </div>
          <button
            type="button"
            onClick={openGuide}
            className="min-h-11 rounded-[var(--radius-sm)] px-3 text-sm text-muted hover:text-fg"
          >
            Guide
          </button>
        </header>
        <div className="flex-1">{children}</div>
      </div>
      <TutorialCoach />
      <nav className="fixed inset-x-0 bottom-0 z-20 border-t border-border bg-bg/95 backdrop-blur-sm">
        <ul className="mx-auto grid max-w-6xl grid-cols-6 gap-0 px-1 py-1 sm:px-4">
          {NAV.map((item) => {
            const active = pathname === item.to;
            const Icon = item.icon;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={cn(
                    "flex min-h-12 flex-col items-center justify-center gap-1 rounded-[var(--radius-sm)] px-1 text-[10px] tracking-wide sm:text-xs",
                    active ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  <Icon className="size-4" strokeWidth={1.6} />
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}
