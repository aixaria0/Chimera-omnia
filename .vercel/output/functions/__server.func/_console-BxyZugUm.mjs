import { i as __toESM } from "./_runtime.mjs";
import { t as cn } from "./_ssr/cn-Ccejyh36.mjs";
import { J as require_jsx_runtime, Y as require_react, b as Link, g as Outlet, p as useRouterState } from "./_libs/@tanstack/react-router+[...].mjs";
import { n as STEPS, r as useTutorial, t as Button } from "./_ssr/tutorial-DCfDgndw.mjs";
import { a as Lock, i as Radio, o as Brain, r as Sparkles, s as Atom, t as Waypoints } from "./_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console-BxyZugUm.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function TutorialCoach() {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const { open, step, next, close } = useTutorial();
	const [ready, setReady] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		setReady(true);
		const store = useTutorial;
		const openIfNew = () => {
			if (!store.getState().seen) store.setState({ open: true });
		};
		if (store.persist.hasHydrated()) openIfNew();
		return store.persist.onFinishHydration(openIfNew);
	}, []);
	if (!ready || !open) return null;
	const current = STEPS[step] ?? STEPS[0];
	const here = pathname === current.route;
	const last = step === STEPS.length - 1;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("aside", {
		className: "fixed inset-x-0 bottom-16 z-30 px-3 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto max-w-6xl rounded-[var(--radius-xl)] bg-surface p-4 shadow-[var(--shadow-border)] sm:p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "font-mono text-[10px] tracking-wide text-subtle uppercase",
						children: [
							"Guide ",
							step + 1,
							" / ",
							STEPS.length
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: close,
						className: "min-h-11 px-2 text-xs text-muted",
						children: "Skip"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-1 font-display text-xl tracking-tight",
					children: current.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 max-w-2xl text-sm leading-relaxed text-muted",
					children: current.body
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-4 flex flex-wrap items-center gap-2",
					children: [!here ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: current.route,
						className: "inline-flex min-h-11 items-center rounded-[var(--radius-sm)] bg-fg px-4 text-sm font-medium text-accent-fg",
						children: "Open this instrument"
					}) : current.signal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-fg",
						children: current.action
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: next,
						children: last ? "Close" : current.action
					}), here && current.signal ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: next,
						children: "Skip this step"
					}) : null]
				})
			]
		})
	});
}
var NAV = [
	{
		to: "/",
		label: "Core",
		icon: Sparkles
	},
	{
		to: "/companion",
		label: "Companion",
		icon: Brain
	},
	{
		to: "/photonic",
		label: "Photonic",
		icon: Atom
	},
	{
		to: "/decoder",
		label: "Decoder",
		icon: Waypoints
	},
	{
		to: "/vault",
		label: "Vault",
		icon: Lock
	},
	{
		to: "/resonance",
		label: "Resonance",
		icon: Radio
	}
];
function AppShell({ children }) {
	const pathname = useRouterState({ select: (s) => s.location.pathname });
	const open = useTutorial((s) => s.open);
	const openGuide = useTutorial((s) => s.openGuide);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-dvh bg-bg text-fg",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: open ? "mx-auto flex min-h-dvh max-w-6xl flex-col px-4 pb-72 pt-6 sm:px-6 lg:px-8" : "mx-auto flex min-h-dvh max-w-6xl flex-col px-4 pb-24 pt-6 sm:px-6 lg:px-8",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
					className: "mb-8 flex items-end justify-between gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-[0.22em] text-muted uppercase",
						children: "Laboratory"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-3xl tracking-tight sm:text-4xl",
						children: "CHIMERA OMNIA"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: openGuide,
						className: "min-h-11 rounded-[var(--radius-sm)] px-3 text-sm text-muted hover:text-fg",
						children: "Guide"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "flex-1",
					children
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TutorialCoach, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
				className: "fixed inset-x-0 bottom-0 z-20 border-t border-border bg-bg/95 backdrop-blur-sm",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mx-auto grid max-w-6xl grid-cols-6 gap-0 px-1 py-1 sm:px-4",
					children: NAV.map((item) => {
						const active = pathname === item.to;
						const Icon = item.icon;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: item.to,
							className: cn("flex min-h-12 flex-col items-center justify-center gap-1 rounded-[var(--radius-sm)] px-1 text-[10px] tracking-wide sm:text-xs", active ? "text-fg" : "text-muted hover:text-fg"),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
								className: "size-4",
								strokeWidth: 1.6
							}), item.label]
						}) }, item.to);
					})
				})
			})
		]
	});
}
var SplitComponent = () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) });
//#endregion
export { SplitComponent as component };
