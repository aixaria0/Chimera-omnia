import { i as __toESM } from "./_runtime.mjs";
import { t as cn } from "./_ssr/cn-Ccejyh36.mjs";
import { J as require_jsx_runtime, Y as require_react } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as useTutorial, t as Button } from "./_ssr/tutorial-DCfDgndw.mjs";
import { n as CardMeta, r as CardTitle, t as Card } from "./_ssr/card-twvwChY-.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console.decoder-BsOev9G2.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var A = [
	[
		1,
		1,
		0,
		0
	],
	[
		1,
		0,
		1,
		0
	],
	[
		0,
		1,
		0,
		1
	],
	[
		0,
		0,
		1,
		1
	]
];
var B = [
	[
		0,
		1,
		1,
		0
	],
	[
		1,
		0,
		0,
		1
	],
	[
		1,
		0,
		1,
		0
	],
	[
		0,
		1,
		0,
		1
	]
];
function hstack(left, right) {
	return left.map((row, i) => [...row, ...right[i]]);
}
function transpose(m) {
	return m[0].map((_, j) => m.map((row) => row[j]));
}
var Hx = hstack(A, B);
var Hz = hstack(transpose(B), transpose(A).map((row) => row.map((v) => v % 2)));
var N_QUBITS = Hx[0].length;
function matVecMod2(H, e) {
	return H.map((row) => row.reduce((s, v, j) => (s + v * e[j]) % 2, 0));
}
function unionFindDecoder(syndrome, H) {
	const n = H[0].length;
	const parent = Array.from({ length: n }, (_, i) => i);
	const find = (x) => {
		if (parent[x] !== x) parent[x] = find(parent[x]);
		return parent[x];
	};
	const union = (x, y) => {
		const px = find(x);
		const py = find(y);
		if (px !== py) parent[px] = py;
	};
	for (let i = 0; i < H.length; i++) {
		if (!syndrome[i]) continue;
		const edges = [];
		for (let j = 0; j < n; j++) if (H[i][j]) edges.push(j);
		for (let k = 1; k < edges.length; k++) union(edges[0], edges[k]);
	}
	const estimated = Array(n).fill(0);
	const roots = /* @__PURE__ */ new Map();
	for (let i = 0; i < n; i++) {
		const r = find(i);
		const list = roots.get(r) ?? [];
		list.push(i);
		roots.set(r, list);
	}
	for (const group of roots.values()) if (group.length > 1 && group.length <= 3) estimated[group[0]] = 1;
	return estimated;
}
function minSumDecoder(syndrome, H, maxIter = 28, damping = .55) {
	const m = H.length;
	const n = H[0].length;
	const llr = Array(n).fill(Math.log(99));
	const v2c = Array.from({ length: n }, () => Array(m).fill(0));
	const c2v = Array.from({ length: m }, () => Array(n).fill(0));
	let estimated = Array(n).fill(0);
	for (let it = 0; it < maxIter; it++) {
		for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) {
			if (!H[i][j]) continue;
			let prod = 1;
			for (let k = 0; k < n; k++) if (k !== j && H[i][k]) prod *= Math.tanh(v2c[k][i] / 2);
			const clipped = Math.max(-.999, Math.min(.999, prod));
			c2v[i][j] = 2 * Math.atanh(clipped);
		}
		for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) {
			if (!H[i][j]) continue;
			let sum = llr[j];
			for (let k = 0; k < m; k++) if (k !== i && H[k][j]) sum += c2v[k][j];
			v2c[j][i] = (1 - damping) * sum + damping * v2c[j][i];
		}
		const total = llr.slice();
		for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) if (H[i][j]) total[j] += c2v[i][j];
		estimated = total.map((v) => v < 0 ? 1 : 0);
		if (matVecMod2(H, estimated).every((s, idx) => s === syndrome[idx])) return {
			estimated,
			iterations: it + 1,
			converged: true
		};
	}
	return {
		estimated,
		iterations: maxIter,
		converged: false
	};
}
function hybridDecode(syndrome, H) {
	const uf = unionFindDecoder(syndrome, H);
	if (matVecMod2(H, uf).every((s) => s === 0)) return {
		estimated: uf,
		stage: "union-find",
		iterations: 1,
		converged: true
	};
	return {
		...minSumDecoder(syndrome, H),
		stage: "min-sum"
	};
}
function randomError(weight = 1, n = N_QUBITS) {
	const e = Array(n).fill(0);
	const picks = /* @__PURE__ */ new Set();
	while (picks.size < Math.min(weight, n)) picks.add(Math.floor(Math.random() * n));
	for (const i of picks) e[i] = 1;
	return e;
}
/** Independent X flips at rate p. Success = residual syndrome is zero. */
function channelShots(p, trials = 200) {
	let cleared = 0;
	let unionFind = 0;
	for (let t = 0; t < trials; t++) {
		const error = Array.from({ length: N_QUBITS }, () => Math.random() < p ? 1 : 0);
		const decoded = hybridDecode(matVecMod2(Hx, error), Hx);
		if (decoded.stage === "union-find") unionFind += 1;
		if (matVecMod2(Hx, error.map((bit, i) => (bit + decoded.estimated[i]) % 2)).every((bit) => bit === 0)) cleared += 1;
	}
	return {
		trials,
		cleared,
		unionFind,
		rate: cleared / trials
	};
}
function Decoder() {
	const signal = useTutorial((s) => s.signal);
	const [errorX, setErrorX] = (0, import_react.useState)(() => Array(N_QUBITS).fill(0));
	const [log, setLog] = (0, import_react.useState)("Idle. Inject an X error, then decode.");
	const [corrected, setCorrected] = (0, import_react.useState)(null);
	const [stage, setStage] = (0, import_react.useState)("—");
	const [shotP, setShotP] = (0, import_react.useState)(.08);
	const [shots, setShots] = (0, import_react.useState)(null);
	const syndrome = (0, import_react.useMemo)(() => matVecMod2(Hx, errorX), [errorX]);
	const zSyndrome = (0, import_react.useMemo)(() => matVecMod2(Hz, errorX), [errorX]);
	function toggle(i) {
		setErrorX((e) => e.map((v, j) => j === i ? 1 - v : v));
		setCorrected(null);
		setStage("—");
		setLog("Error map updated.");
	}
	function decode() {
		const result = hybridDecode(syndrome, Hx);
		setCorrected(result.estimated);
		setStage(result.stage);
		setLog(result.converged ? `${result.stage} recovered a matching syndrome in ${result.iterations} pass(es).` : `${result.stage} reached the iteration cap. Treat as a teaching residual.`);
		signal("decode");
	}
	const leftover = corrected ? errorX.map((v, i) => (v + corrected[i]) % 2) : null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
		className: "p-5 sm:p-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "qLDPC Decoder Lab" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMeta, {
				className: "mt-2 max-w-2xl leading-relaxed",
				children: "8-qubit bivariate bicycle fragment (IBM-style Hx / Hz). Click qubits to inject X errors. Hybrid decoder: Union-Find first, Min-Sum if the syndrome remains. Classical simulation only."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-xs tracking-wide text-subtle uppercase",
				children: "Data qubits"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8",
				children: errorX.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => toggle(i),
					className: cn("flex min-h-14 flex-col items-center justify-center rounded-[var(--radius-md)] font-mono text-sm", v ? "bg-danger/20 text-danger" : "bg-elevated text-muted shadow-[var(--shadow-border)]"),
					children: [
						"q",
						i,
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[10px]",
							children: v ? "X" : "I"
						})
					]
				}, i))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 grid gap-3 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Syndrome, {
					label: "X syndrome (Hx e)",
					bits: syndrome
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Syndrome, {
					label: "Z checks on same vector",
					bits: zSyndrome
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-5 flex flex-wrap gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						onClick: decode,
						children: "Run hybrid decode"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "secondary",
						onClick: () => {
							setErrorX(randomError(1));
							setCorrected(null);
						},
						children: "Random weight-1"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						variant: "ghost",
						onClick: () => {
							setErrorX(Array(N_QUBITS).fill(0));
							setCorrected(null);
							setStage("—");
							setLog("Cleared.");
						},
						children: "Clear"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-sm text-muted",
				children: log
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-1 font-mono text-xs text-subtle",
				children: ["Stage: ", stage]
			}),
			corrected ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-wide text-subtle uppercase",
						children: "Correction estimate"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-2 flex flex-wrap gap-1.5",
						children: corrected.map((v, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: cn("min-w-10 rounded-full px-2 py-1 text-center font-mono text-xs", v ? "bg-ok/20 text-ok" : "bg-elevated text-subtle"),
							children: v ? `C${i}` : i
						}, i))
					}),
					leftover ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-mono text-xs text-subtle",
						children: [
							"Residual X: [",
							leftover.join(" "),
							"]"
						]
					}) : null
				]
			}) : null,
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-6 rounded-[var(--radius-lg)] bg-elevated p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs tracking-wide text-subtle uppercase",
						children: "Noise channel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: "200 independent shots. Each qubit flips with probability p. A shot counts only if the residual X-syndrome is the zero vector."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
						className: "mt-3 block font-mono text-sm tabular-nums",
						children: [
							"p = ",
							shotP.toFixed(2),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "range",
								min: 1,
								max: 25,
								value: Math.round(shotP * 100),
								onChange: (e) => setShotP(Number(e.target.value) / 100),
								className: "mt-2 block w-full"
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						className: "mt-3",
						variant: "secondary",
						onClick: () => setShots(channelShots(shotP, 200)),
						children: "Run 200 shots"
					}),
					shots ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-3 font-mono text-sm tabular-nums",
						children: [
							"Cleared ",
							shots.cleared,
							"/",
							shots.trials,
							" (",
							(shots.rate * 100).toFixed(1),
							"%). Union-Find finished ",
							shots.unionFind,
							"."
						]
					}) : null
				]
			})
		]
	});
}
function Syndrome({ label, bits }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-[var(--radius-lg)] bg-elevated p-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-xs text-subtle",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 font-mono text-sm tabular-nums",
			children: bits.join(" ")
		})]
	});
}
//#endregion
export { Decoder as component };
