import { i as __toESM } from "./_runtime.mjs";
import { J as require_jsx_runtime, Y as require_react } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as useTutorial, t as Button } from "./_ssr/tutorial-DCfDgndw.mjs";
import { n as TSS_SERVER_FUNCTION, r as getServerFnById, t as createServerFn } from "./_ssr/ssr.mjs";
import { n as CardMeta, r as CardTitle, t as Card } from "./_ssr/card-twvwChY-.mjs";
import { t as Textarea } from "./_ssr/textarea-B9u3SJtN.mjs";
import { n as useMemory, t as similarity } from "./_ssr/memory-CiLJh1oH.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console.companion-LcrB9aTm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function MemoryGraph({ nodes }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const canvas = ref.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		const w = canvas.clientWidth;
		const h = canvas.clientHeight;
		canvas.width = w * dpr;
		canvas.height = h * dpr;
		ctx.scale(dpr, dpr);
		ctx.clearRect(0, 0, w, h);
		const slice = nodes.slice(-36);
		if (slice.length === 0) return;
		const pos = slice.map((_, i) => {
			const t = i / slice.length * Math.PI * 2;
			const r = Math.min(w, h) * .32;
			return {
				x: w / 2 + Math.cos(t) * r,
				y: h / 2 + Math.sin(t) * r
			};
		});
		const index = new Map(slice.map((n, i) => [n.id, i]));
		ctx.strokeStyle = "rgba(236,236,232,0.12)";
		ctx.lineWidth = 1;
		for (const n of slice) {
			const i = index.get(n.id);
			for (const link of n.links) {
				const j = index.get(link.id);
				if (j == null) continue;
				ctx.beginPath();
				ctx.moveTo(pos[i].x, pos[i].y);
				ctx.lineTo(pos[j].x, pos[j].y);
				ctx.stroke();
			}
		}
		slice.forEach((n, i) => {
			ctx.beginPath();
			ctx.fillStyle = n.role === "user" ? "#8fa39a" : "#ecece8";
			ctx.arc(pos[i].x, pos[i].y, n.role === "user" ? 4 : 3.2, 0, Math.PI * 2);
			ctx.fill();
		});
	}, [nodes]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
		ref,
		className: "h-56 w-full rounded-[var(--radius-lg)] bg-elevated",
		"aria-label": "Entangled memory graph"
	});
}
var createSsrRpc = (functionId) => {
	const url = "/_serverFn/" + functionId;
	const serverFnMeta = { id: functionId };
	const fn = async (...args) => {
		return (await getServerFnById(functionId, { origin: "server" }))(...args);
	};
	return Object.assign(fn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var askOmnia = createServerFn({ method: "POST" }).validator((input) => input).handler(createSsrRpc("0d277b0a091a60eea8d0cbb7525d365f3d2ab570bfa9d72668a132a0beae9441"));
function Companion() {
	const { nodes, store, recall, clear } = useMemory();
	const signal = useTutorial((s) => s.signal);
	const [draft, setDraft] = (0, import_react.useState)("");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [hint, setHint] = (0, import_react.useState)(null);
	const recent = (0, import_react.useMemo)(() => nodes.slice(-18).reverse(), [nodes]);
	const lastUser = (0, import_react.useMemo)(() => [...nodes].reverse().find((n) => n.role === "user"), [nodes]);
	const linked = (0, import_react.useMemo)(() => {
		if (!lastUser) return [];
		return nodes.filter((n) => n.id !== lastUser.id).map((n) => ({
			n,
			score: similarity(lastUser.message, n.message)
		})).filter((x) => x.score > .22).sort((a, b) => b.score - a.score).slice(0, 4);
	}, [nodes, lastUser]);
	async function send() {
		const text = draft.trim();
		if (!text || busy) return;
		setDraft("");
		store(text, "user");
		signal("note");
		const related = recall(text, 5);
		setBusy(true);
		setHint(null);
		try {
			const result = await askOmnia({ data: {
				prompt: text,
				recall: related.map((n) => n.message).join("\n---\n")
			} });
			if (result.ok && result.text) store(result.text, "omnia");
			else {
				const local = related.length ? `Stored. Related notes (${related.length}): ${related[0].message.slice(0, 140)}…` : "Stored in the graph. The model is offline here — memory still holds the note.";
				store(local, "omnia");
				if (!result.ok) setHint("Live model is unavailable here; memory still records.");
			}
		} catch {
			store("Could not reach the model. The note is still in the graph.", "omnia");
		} finally {
			setBusy(false);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-[1.1fr_0.9fr]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "flex min-h-[28rem] flex-col p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Companion" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMeta, {
					className: "mt-1",
					children: "Each line is a node. Similar notes form edges. Replies use recalled context when the model is available."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-4 flex-1 space-y-3 overflow-y-auto pr-1",
					children: recent.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: "No nodes yet. Write something to seed the graph."
					}) : recent.map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: n.role === "user" ? "text-fg" : "text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-[10px] tracking-wide text-subtle uppercase",
							children: n.role === "user" ? "You" : "Omnia"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 whitespace-pre-wrap text-sm leading-relaxed",
							children: n.message
						})]
					}, n.id))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 space-y-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							value: draft,
							onChange: (e) => setDraft(e.target.value),
							placeholder: "Leave a note for the graph…",
							onKeyDown: (e) => {
								if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) send();
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								onClick: () => void send(),
								disabled: busy || !draft.trim(),
								children: busy ? "Thinking…" : "Commit"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								onClick: clear,
								children: "Clear graph"
							})]
						}),
						hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs text-muted",
							children: hint
						}) : null
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-lg",
					children: "Entangled graph"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMeta, {
					className: "mb-3 mt-1",
					children: "Last 36 nodes"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MemoryGraph, { nodes }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-3 font-mono text-xs text-subtle tabular-nums",
					children: [nodes.length, " stored"]
				}),
				linked.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: linked.map(({ n, score }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "text-sm text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-mono text-fg tabular-nums",
							children: score.toFixed(2)
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "ml-2",
							children: n.message.slice(0, 80)
						})]
					}, n.id))
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-muted",
					children: "Links appear when two notes share words. Score is overlap divided by the longer note."
				})
			]
		})]
	});
}
//#endregion
export { Companion as component };
