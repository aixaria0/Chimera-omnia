import { i as __toESM } from "./_runtime.mjs";
import { t as cn } from "./_ssr/cn-Ccejyh36.mjs";
import { J as require_jsx_runtime, Y as require_react } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as useTutorial, t as Button } from "./_ssr/tutorial-DCfDgndw.mjs";
import { n as CardMeta, r as CardTitle, t as Card } from "./_ssr/card-twvwChY-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console.resonance-BW6deTd2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var SOLFEGGIO = [
	{
		hz: 174,
		name: "Foundation",
		note: "Grounding pulse. Often mapped to the base of the body — stability, recovery."
	},
	{
		hz: 285,
		name: "Field",
		note: "Tissue-field metaphor in vibrational literature — repair and continuity."
	},
	{
		hz: 396,
		name: "Release",
		note: "Associated with letting go of fear; first of the classic six Solfeggio tones."
	},
	{
		hz: 417,
		name: "Change",
		note: "Facilitation of change and undoing of stuck patterns."
	},
	{
		hz: 528,
		name: "Repair",
		note: "The most cited tone — transformation in popular writing, not a medical claim."
	},
	{
		hz: 639,
		name: "Relation",
		note: "Connection, listening, and harmony between people."
	},
	{
		hz: 741,
		name: "Expression",
		note: "Clarity of signal — expression and problem-solving."
	},
	{
		hz: 852,
		name: "Insight",
		note: "Returning to inner order; intuition in the chakra mapping literature."
	},
	{
		hz: 963,
		name: "Crown",
		note: "Highest of the set — unity metaphor in the source monograph."
	}
];
var AIR_MPS = 343;
function Resonance() {
	const signal = useTutorial((s) => s.signal);
	const ctxRef = (0, import_react.useRef)(null);
	const oscRef = (0, import_react.useRef)(null);
	const analyserRef = (0, import_react.useRef)(null);
	const canvasRef = (0, import_react.useRef)(null);
	const [active, setActive] = (0, import_react.useState)(null);
	function stop() {
		try {
			oscRef.current?.stop();
		} catch {}
		oscRef.current = null;
		setActive(null);
	}
	function play(hz) {
		if (!ctxRef.current) {
			const Ctx = window.AudioContext || window.webkitAudioContext;
			ctxRef.current = new Ctx();
		}
		const ctx = ctxRef.current;
		ctx.resume();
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
		gain.gain.value = .12;
		osc.connect(gain);
		gain.connect(analyserRef.current);
		osc.start();
		oscRef.current = osc;
		setActive(hz);
		signal("tone");
	}
	(0, import_react.useEffect)(() => {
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
				const x = i / (data.length - 1) * w;
				const y = data[i] / 255 * h;
				if (i === 0) ctx2.moveTo(x, y);
				else ctx2.lineTo(x, y);
			}
			ctx2.stroke();
		};
		frame = requestAnimationFrame(draw);
		return () => cancelAnimationFrame(frame);
	}, [active]);
	const period = active ? 1e3 / active : null;
	const wavelength = active ? AIR_MPS / active : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Resonance" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMeta, {
				className: "mt-2 max-w-2xl leading-relaxed",
				children: "A sine oscillator at the listed frequency. Period is 1/f. Wavelength assumes 343 m/s in dry air. Names come from the Solfeggio literature and are not medical claims."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
				ref: canvasRef,
				className: "mt-6 h-28 w-full rounded-[var(--radius-lg)] bg-elevated",
				"aria-label": "Live waveform"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 font-mono text-xs text-subtle tabular-nums",
				children: active ? `${active} Hz · period ${period?.toFixed(2)} ms · λ ${wavelength?.toFixed(2)} m` : "Silent · tap a tone"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid gap-2 sm:grid-cols-2",
				children: SOLFEGGIO.map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => active === t.hz ? stop() : play(t.hz),
					className: cn("rounded-[var(--radius-lg)] p-4 text-left shadow-[var(--shadow-border)]", active === t.hz ? "bg-accent text-accent-fg" : "bg-elevated text-fg"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "font-mono text-sm tabular-nums",
							children: [t.hz, " Hz"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 font-display text-xl",
							children: t.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: cn("mt-2 text-sm leading-relaxed", active === t.hz ? "text-accent-fg/80" : "text-muted"),
							children: t.note
						})
					]
				}, t.hz))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-5",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "secondary",
					onClick: stop,
					disabled: active == null,
					children: "Silence"
				})
			})
		]
	});
}
//#endregion
export { Resonance as component };
