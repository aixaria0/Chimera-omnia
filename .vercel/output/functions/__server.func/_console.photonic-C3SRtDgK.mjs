import { i as __toESM } from "./_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as useTutorial, t as Button } from "./_ssr/tutorial-DCfDgndw.mjs";
import { n as CardMeta, r as CardTitle, t as Card } from "./_ssr/card-twvwChY-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console.photonic-C3SRtDgK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
/** Real-amplitude Grover on a uniform superposition. Oracle then diffusion. */
function applyOracle(amplitudes, marked) {
	const next = amplitudes.slice();
	next[marked] *= -1;
	return next;
}
function applyDiffusion(amplitudes) {
	const mean = amplitudes.reduce((a, b) => a + b, 0) / amplitudes.length;
	return amplitudes.map((a) => 2 * mean - a);
}
function groverIterate(amplitudes, marked) {
	return applyDiffusion(applyOracle(amplitudes, marked));
}
function uniformState(size) {
	const a = 1 / Math.sqrt(size);
	return Array(size).fill(a);
}
function groverAngle(size) {
	return Math.asin(1 / Math.sqrt(size));
}
/** P(marked) after k full iterations, starting from the uniform state. */
function theoryProbability(step, size) {
	const theta = groverAngle(size);
	return Math.sin((2 * step + 1) * theta) ** 2;
}
function optimalIterations(size, markedCount = 1) {
	return Math.max(1, Math.round(Math.PI / 4 * Math.sqrt(size / markedCount) - .5));
}
function probabilities(amplitudes) {
	return amplitudes.map((a) => a * a);
}
function GroverBars({ amplitudes, marked }) {
	const probs = probabilities(amplitudes);
	const max = Math.max(...probs, .01);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "grid h-56 grid-cols-8 items-end gap-1.5 rounded-[var(--radius-lg)] bg-elevated p-3",
		children: probs.map((p, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex h-full flex-col items-center justify-end gap-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: i === marked ? "w-full rounded-sm bg-accent" : "w-full rounded-sm bg-fg/35",
				style: { height: `${Math.max(4, p / max * 100)}%` }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-mono text-[10px] text-subtle tabular-nums",
				children: i
			})]
		}, i))
	});
}
var SIZE = 8;
function Photonic() {
	const signal = useTutorial((s) => s.signal);
	const [marked, setMarked] = (0, import_react.useState)(5);
	const [amps, setAmps] = (0, import_react.useState)(() => uniformState(SIZE));
	const [step, setStep] = (0, import_react.useState)(0);
	const opt = optimalIterations(SIZE);
	const theta = groverAngle(SIZE);
	const measured = (0, import_react.useMemo)(() => probabilities(amps)[marked], [amps, marked]);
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Photonic Brain" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CardMeta, {
				className: "mt-2 max-w-2xl leading-relaxed",
				children: [
					"Grover on N = 8. Each Iterate is one oracle (phase flip on the marked basis state) followed by the diffusion 2|s⟩⟨s| − I. θ = arcsin(1/√N) = ",
					theta.toFixed(4),
					" rad. Predicted probability after k steps is sin²((2k+1)θ)."
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GroverBars, {
					amplitudes: amps,
					marked
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-4 flex flex-wrap gap-2",
				children: Array.from({ length: SIZE }, (_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => reset(i),
					className: i === marked ? "min-h-11 min-w-11 rounded-[var(--radius-sm)] bg-accent px-3 font-mono text-sm text-accent-fg" : "min-h-11 min-w-11 rounded-[var(--radius-sm)] bg-elevated px-3 font-mono text-sm text-muted shadow-[var(--shadow-border)]",
					children: i
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
				className: "mt-6 grid grid-cols-2 gap-3 font-mono text-sm tabular-nums sm:grid-cols-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-subtle uppercase",
						children: "Step k"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: step })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-subtle uppercase",
						children: "Measured"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [(measured * 100).toFixed(1), "%"] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-subtle uppercase",
						children: "Theory"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dd", { children: [(theory * 100).toFixed(1), "%"] })] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
						className: "text-xs text-subtle uppercase",
						children: "Optimum"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", { children: opt })] })
				]
			}),
			past ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-sm text-muted",
				children: "Past the optimum. Another iteration rotates past the marked state, so the probability falls. That is Grover, not a glitch."
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: iterate,
						children: "Iterate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => {
							let next = uniformState(SIZE);
							for (let k = 0; k < opt; k++) next = groverIterate(next, marked);
							setAmps(next);
							setStep(opt);
							signal("grover");
						},
						children: "Run to optimum"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => reset(),
						children: "Reset superposition"
					})
				]
			})
		]
	});
}
//#endregion
export { Photonic as component };
