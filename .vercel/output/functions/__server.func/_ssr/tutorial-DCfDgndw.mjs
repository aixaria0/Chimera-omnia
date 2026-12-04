import { i as __toESM } from "../_runtime.mjs";
import { t as cn } from "./cn-Ccejyh36.mjs";
import { J as require_jsx_runtime, Y as require_react } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as create, t as persist } from "../_libs/zustand.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/tutorial-DCfDgndw.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var variants = {
	primary: "bg-fg text-accent-fg hover:bg-fg/90 active:scale-[0.98]",
	secondary: "bg-elevated text-fg shadow-[var(--shadow-border)] hover:shadow-[var(--shadow-border-hover)]",
	ghost: "bg-transparent text-muted hover:text-fg hover:bg-elevated",
	danger: "bg-danger/15 text-danger hover:bg-danger/25"
};
var Button = (0, import_react.forwardRef)(function Button({ className, variant = "primary", type = "button", ...props }, ref) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
		ref,
		type,
		className: cn("inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] px-4 text-sm font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-40", variants[variant], className),
		...props
	});
});
var STEPS = [
	{
		id: "welcome",
		route: "/",
		title: "This lab runs the real procedures",
		body: "Nothing here is a cloud quantum chip. Grover uses the textbook iteration. The decoder clears a real parity-check syndrome. The vault is AES-256-GCM in this browser. The tour is six short actions.",
		action: "Begin"
	},
	{
		id: "memory",
		route: "/companion",
		title: "Write one note",
		body: "Type a sentence and press Commit. The graph stores it and links any earlier note that shares words. That link is a Jaccard score, not a metaphor.",
		signal: "note",
		action: "Waiting for a commit"
	},
	{
		id: "grover",
		route: "/photonic",
		title: "Step Grover once",
		body: "State 5 is already marked. Press Iterate. Probability should rise toward sin²((2k+1)θ), with θ = arcsin(1/√8). One step past the optimum, it falls. That drop is the algorithm.",
		signal: "grover",
		action: "Waiting for Iterate"
	},
	{
		id: "decode",
		route: "/decoder",
		title: "Break one qubit, then decode",
		body: "Tap any qubit so it shows X, then Run hybrid decode. Union-Find tries first. If the syndrome is still dirty, Min-Sum takes over. A cleared syndrome means Hx·(error ⊕ correction) = 0.",
		signal: "decode",
		action: "Waiting for a decode"
	},
	{
		id: "vault",
		route: "/vault",
		title: "Seal one note",
		body: "Set a passphrase, a title, and a body, then Seal note. The passphrase is not saved. Opening later checks the GCM authentication tag — a wrong passphrase fails closed.",
		signal: "seal",
		action: "Waiting for a seal"
	},
	{
		id: "tone",
		route: "/resonance",
		title: "Hear one frequency",
		body: "Tap any tone. You get a sine at that exact hertz, plus period and wavelength in air (343 m/s). The chakra labels are historical. The oscillator is not.",
		signal: "tone",
		action: "Waiting for a tone"
	},
	{
		id: "done",
		route: "/",
		title: "Tour complete",
		body: "You ran memory, Grover, a syndrome decode, a sealed note, and a real oscillator. Replay from Guide whenever you want the same path.",
		action: "Close"
	}
];
var useTutorial = create()(persist((set, get) => ({
	open: false,
	step: 0,
	seen: false,
	openGuide: () => set({
		open: true,
		step: 0,
		seen: true
	}),
	close: () => set({
		open: false,
		seen: true
	}),
	next: () => {
		const step = get().step;
		if (step >= STEPS.length - 1) {
			set({
				open: false,
				seen: true
			});
			return;
		}
		set({
			step: step + 1,
			seen: true
		});
	},
	signal: (id) => {
		const { open, step } = get();
		if (!open) return;
		if (STEPS[step]?.signal === id) set({ step: Math.min(step + 1, STEPS.length - 1) });
	}
}), {
	name: "chimera-omnia-tutorial",
	onRehydrateStorage: () => (state) => {
		if (state && !state.seen) state.open = true;
	}
}));
//#endregion
export { STEPS as n, useTutorial as r, Button as t };
