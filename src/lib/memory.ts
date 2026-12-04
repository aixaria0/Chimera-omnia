import { create } from "zustand";
import { persist } from "zustand/middleware";

export type MemoryNode = {
  id: string;
  time: number;
  message: string;
  role: "user" | "omnia";
  links: { id: string; strength: number }[];
};

function tokens(s: string) {
  return new Set(
    s
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, " ")
      .split(/\s+/)
      .filter((w) => w.length > 1),
  );
}

export function similarity(a: string, b: string) {
  const sa = tokens(a);
  const sb = tokens(b);
  if (sa.size === 0 || sb.size === 0) return 0;
  let inter = 0;
  for (const t of sa) if (sb.has(t)) inter += 1;
  return inter / Math.max(sa.size, sb.size);
}

type MemoryState = {
  nodes: MemoryNode[];
  store: (message: string, role: MemoryNode["role"]) => MemoryNode;
  recall: (query: string, limit?: number) => MemoryNode[];
  clear: () => void;
};

export const useMemory = create<MemoryState>()(
  persist(
    (set, get) => ({
      nodes: [],
      store: (message, role) => {
        const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
        const existing = get().nodes.map((n) => ({ ...n, links: n.links.slice() }));
        const links: MemoryNode["links"] = [];
        for (const n of existing) {
          const s = similarity(message, n.message);
          if (s > 0.28) {
            links.push({ id: n.id, strength: s });
            n.links = [...n.links, { id, strength: s }];
          }
        }
        const node: MemoryNode = { id, time: Date.now(), message, role, links };
        set({ nodes: [...existing, node].slice(-240) });
        return node;
      },
      recall: (query, limit = 6) =>
        get()
          .nodes.map((n) => ({ n, s: similarity(query, n.message) }))
          .filter((x) => x.s > 0.22)
          .sort((a, b) => b.s - a.s)
          .slice(0, limit)
          .map((x) => x.n),
      clear: () => set({ nodes: [] }),
    }),
    { name: "chimera-omnia-memory" },
  ),
);
