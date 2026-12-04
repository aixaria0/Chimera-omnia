import { t as cn } from "./_ssr/cn-Ccejyh36.mjs";
import { J as require_jsx_runtime, b as Link } from "./_libs/@tanstack/react-router+[...].mjs";
import { c as ArrowUpRight } from "./_libs/lucide-react.mjs";
import { n as CardMeta, r as CardTitle, t as Card } from "./_ssr/card-twvwChY-.mjs";
import { n as useMemory } from "./_ssr/memory-CiLJh1oH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console.index-0udrYzG3.js
var import_jsx_runtime = require_jsx_runtime();
function Badge({ className, ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: cn("inline-flex items-center rounded-full bg-elevated px-2.5 py-1 text-xs font-medium tracking-wide text-muted shadow-[var(--shadow-border)]", className),
		...props
	});
}
var LAYERS = [
	{
		to: "/companion",
		title: "Companion",
		meta: "Persistent graph memory. Recalls prior notes and answers in context."
	},
	{
		to: "/photonic",
		title: "Photonic Brain",
		meta: "Grover iteration on eight amplitudes. Watch the marked state amplify."
	},
	{
		to: "/decoder",
		title: "qLDPC Decoder",
		meta: "Hybrid Union-Find + Min-Sum on an IBM-style bicycle code."
	},
	{
		to: "/vault",
		title: "Quantum Vault",
		meta: "AES-GCM notes sealed in the browser. Passphrase never leaves the device."
	},
	{
		to: "/resonance",
		title: "Resonance",
		meta: "Solfeggio set as a listening lab — historical mapping, not medicine."
	}
];
function Core() {
	const nodes = useMemory((s) => s.nodes);
	const seed = (nodes.length + 1).toString(36).toUpperCase();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "space-y-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-[calc(var(--radius-xl)+12px)] bg-surface p-5 shadow-[var(--shadow-border)] sm:p-8",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Badge, { children: "lab" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 max-w-xl font-display text-4xl leading-tight tracking-tight sm:text-5xl",
					children: "One console. Five instruments."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-lg text-sm leading-relaxed text-muted",
					children: "Grover’s iteration, a parity-check decoder, AES-GCM notes, and a real oscillator. The Guide at the top right walks through one action on each instrument. Press it any time to start over."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("dl", {
					className: "mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Memory nodes",
							value: String(nodes.length)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Seed",
							value: seed
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
							label: "Mode",
							value: "Educational"
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-3 sm:grid-cols-2",
			children: LAYERS.map((layer) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: layer.to,
				className: "group block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
					className: "h-full p-5 transition-shadow duration-150 hover:shadow-[var(--shadow-border-hover)]",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
							className: "text-2xl",
							children: layer.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "size-4 text-subtle transition-colors group-hover:text-fg" })]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMeta, {
						className: "mt-2 leading-relaxed",
						children: layer.meta
					})]
				})
			}, layer.to))
		})]
	});
}
function Stat({ label, value }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("dt", {
		className: "text-xs tracking-wide text-subtle uppercase",
		children: label
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("dd", {
		className: "mt-1 font-mono text-lg tabular-nums",
		children: value
	})] });
}
//#endregion
export { Core as component };
