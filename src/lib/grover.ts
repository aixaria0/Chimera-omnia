/** Real-amplitude Grover on a uniform superposition. Oracle then diffusion. */

export function applyOracle(amplitudes: number[], marked: number) {
  const next = amplitudes.slice();
  next[marked] *= -1;
  return next;
}

export function applyDiffusion(amplitudes: number[]) {
  const mean = amplitudes.reduce((a, b) => a + b, 0) / amplitudes.length;
  return amplitudes.map((a) => 2 * mean - a);
}

export function groverIterate(amplitudes: number[], marked: number) {
  return applyDiffusion(applyOracle(amplitudes, marked));
}

export function uniformState(size: number) {
  const a = 1 / Math.sqrt(size);
  return Array(size).fill(a);
}

export function groverAngle(size: number) {
  return Math.asin(1 / Math.sqrt(size));
}

/** P(marked) after k full iterations, starting from the uniform state. */
export function theoryProbability(step: number, size: number) {
  const theta = groverAngle(size);
  return Math.sin((2 * step + 1) * theta) ** 2;
}

export function optimalIterations(size: number, markedCount = 1) {
  return Math.max(1, Math.round((Math.PI / 4) * Math.sqrt(size / markedCount) - 0.5));
}

export function probabilities(amplitudes: number[]) {
  return amplitudes.map((a) => a * a);
}
