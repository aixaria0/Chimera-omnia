import { create } from "zustand";
import { persist } from "zustand/middleware";

export type TutorialStep = {
  id: string;
  route: string;
  title: string;
  body: string;
  signal?: string;
  action: string;
};

export const STEPS: TutorialStep[] = [
  {
    id: "welcome",
    route: "/",
    title: "This lab runs the real procedures",
    body: "Nothing here is a cloud quantum chip. Grover uses the textbook iteration. The decoder clears a real parity-check syndrome. The vault is AES-256-GCM in this browser. The tour is six short actions.",
    action: "Begin",
  },
  {
    id: "memory",
    route: "/companion",
    title: "Write one note",
    body: "Type a sentence and press Commit. The graph stores it and links any earlier note that shares words. That link is a Jaccard score, not a metaphor.",
    signal: "note",
    action: "Waiting for a commit",
  },
  {
    id: "grover",
    route: "/photonic",
    title: "Step Grover once",
    body: "State 5 is already marked. Press Iterate. Probability should rise toward sin²((2k+1)θ), with θ = arcsin(1/√8). One step past the optimum, it falls. That drop is the algorithm.",
    signal: "grover",
    action: "Waiting for Iterate",
  },
  {
    id: "decode",
    route: "/decoder",
    title: "Break one qubit, then decode",
    body: "Tap any qubit so it shows X, then Run hybrid decode. Union-Find tries first. If the syndrome is still dirty, Min-Sum takes over. A cleared syndrome means Hx·(error ⊕ correction) = 0.",
    signal: "decode",
    action: "Waiting for a decode",
  },
  {
    id: "vault",
    route: "/vault",
    title: "Seal one note",
    body: "Set a passphrase, a title, and a body, then Seal note. The passphrase is not saved. Opening later checks the GCM authentication tag — a wrong passphrase fails closed.",
    signal: "seal",
    action: "Waiting for a seal",
  },
  {
    id: "tone",
    route: "/resonance",
    title: "Hear one frequency",
    body: "Tap any tone. You get a sine at that exact hertz, plus period and wavelength in air (343 m/s). The chakra labels are historical. The oscillator is not.",
    signal: "tone",
    action: "Waiting for a tone",
  },
  {
    id: "done",
    route: "/",
    title: "Tour complete",
    body: "You ran memory, Grover, a syndrome decode, a sealed note, and a real oscillator. Replay from Guide whenever you want the same path.",
    action: "Close",
  },
];

type TutorialState = {
  open: boolean;
  step: number;
  seen: boolean;
  openGuide: () => void;
  close: () => void;
  next: () => void;
  signal: (id: string) => void;
};

export const useTutorial = create<TutorialState>()(
  persist(
    (set, get) => ({
      open: false,
      step: 0,
      seen: false,
      openGuide: () => set({ open: true, step: 0, seen: true }),
      close: () => set({ open: false, seen: true }),
      next: () => {
        const step = get().step;
        if (step >= STEPS.length - 1) {
          set({ open: false, seen: true });
          return;
        }
        set({ step: step + 1, seen: true });
      },
      signal: (id) => {
        const { open, step } = get();
        if (!open) return;
        if (STEPS[step]?.signal === id) set({ step: Math.min(step + 1, STEPS.length - 1) });
      },
    }),
    {
      name: "chimera-omnia-tutorial",
      onRehydrateStorage: () => (state) => {
        if (state && !state.seen) state.open = true;
      },
    },
  ),
);
