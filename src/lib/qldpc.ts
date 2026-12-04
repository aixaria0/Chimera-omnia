export const A = [
  [1, 1, 0, 0],
  [1, 0, 1, 0],
  [0, 1, 0, 1],
  [0, 0, 1, 1],
];

export const B = [
  [0, 1, 1, 0],
  [1, 0, 0, 1],
  [1, 0, 1, 0],
  [0, 1, 0, 1],
];

function hstack(left: number[][], right: number[][]) {
  return left.map((row, i) => [...row, ...right[i]]);
}

function transpose(m: number[][]) {
  return m[0].map((_, j) => m.map((row) => row[j]));
}

export const Hx = hstack(A, B);
export const Hz = hstack(
  transpose(B),
  transpose(A).map((row) => row.map((v) => v % 2)),
);

export const N_QUBITS = Hx[0].length;

export function matVecMod2(H: number[][], e: number[]) {
  return H.map((row) => row.reduce((s, v, j) => (s + v * e[j]) % 2, 0));
}

export function unionFindDecoder(syndrome: number[], H: number[][]) {
  const n = H[0].length;
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  };
  const union = (x: number, y: number) => {
    const px = find(x);
    const py = find(y);
    if (px !== py) parent[px] = py;
  };

  for (let i = 0; i < H.length; i++) {
    if (!syndrome[i]) continue;
    const edges: number[] = [];
    for (let j = 0; j < n; j++) if (H[i][j]) edges.push(j);
    for (let k = 1; k < edges.length; k++) union(edges[0], edges[k]);
  }

  const estimated = Array(n).fill(0);
  const roots = new Map<number, number[]>();
  for (let i = 0; i < n; i++) {
    const r = find(i);
    const list = roots.get(r) ?? [];
    list.push(i);
    roots.set(r, list);
  }
  for (const group of roots.values()) {
    if (group.length > 1 && group.length <= 3) estimated[group[0]] = 1;
  }
  return estimated;
}

export function minSumDecoder(syndrome: number[], H: number[][], maxIter = 28, damping = 0.55) {
  const m = H.length;
  const n = H[0].length;
  const llr = Array(n).fill(Math.log(0.99 / 0.01));
  const v2c = Array.from({ length: n }, () => Array(m).fill(0));
  const c2v = Array.from({ length: m }, () => Array(n).fill(0));
  let estimated = Array(n).fill(0);

  for (let it = 0; it < maxIter; it++) {
    for (let i = 0; i < m; i++) {
      for (let j = 0; j < n; j++) {
        if (!H[i][j]) continue;
        let prod = 1;
        for (let k = 0; k < n; k++) {
          if (k !== j && H[i][k]) prod *= Math.tanh(v2c[k][i] / 2);
        }
        const clipped = Math.max(-0.999, Math.min(0.999, prod));
        c2v[i][j] = 2 * Math.atanh(clipped);
      }
    }
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < m; i++) {
        if (!H[i][j]) continue;
        let sum = llr[j];
        for (let k = 0; k < m; k++) if (k !== i && H[k][j]) sum += c2v[k][j];
        v2c[j][i] = (1 - damping) * sum + damping * v2c[j][i];
      }
    }
    const total = llr.slice();
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < m; i++) if (H[i][j]) total[j] += c2v[i][j];
    }
    estimated = total.map((v) => (v < 0 ? 1 : 0));
    const syn = matVecMod2(H, estimated);
    if (syn.every((s, idx) => s === syndrome[idx])) {
      return { estimated, iterations: it + 1, converged: true };
    }
  }
  return { estimated, iterations: maxIter, converged: false };
}

export function hybridDecode(syndrome: number[], H: number[][]) {
  const uf = unionFindDecoder(syndrome, H);
  const leftover = matVecMod2(H, uf);
  if (leftover.every((s) => s === 0)) {
    return { estimated: uf, stage: "union-find" as const, iterations: 1, converged: true };
  }
  const ms = minSumDecoder(syndrome, H);
  return { ...ms, stage: "min-sum" as const };
}

export function randomError(weight = 1, n = N_QUBITS) {
  const e = Array(n).fill(0);
  const picks = new Set<number>();
  while (picks.size < Math.min(weight, n)) picks.add(Math.floor(Math.random() * n));
  for (const i of picks) e[i] = 1;
  return e;
}

/** Independent X flips at rate p. Success = residual syndrome is zero. */
export function channelShots(p: number, trials = 200) {
  let cleared = 0;
  let unionFind = 0;
  for (let t = 0; t < trials; t++) {
    const error = Array.from({ length: N_QUBITS }, () => (Math.random() < p ? 1 : 0));
    const syndrome = matVecMod2(Hx, error);
    const decoded = hybridDecode(syndrome, Hx);
    if (decoded.stage === "union-find") unionFind += 1;
    const residual = error.map((bit, i) => (bit + decoded.estimated[i]) % 2);
    if (matVecMod2(Hx, residual).every((bit) => bit === 0)) cleared += 1;
  }
  return { trials, cleared, unionFind, rate: cleared / trials };
}
