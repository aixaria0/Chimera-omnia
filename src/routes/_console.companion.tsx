import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MemoryGraph } from "@/components/memory-graph";
import { Button } from "@/components/ui/button";
import { Card, CardMeta, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { askOmnia } from "@/lib/ask-grok";
import { similarity, useMemory } from "@/lib/memory";
import { useTutorial } from "@/lib/tutorial";

export const Route = createFileRoute("/_console/companion")({
  component: Companion,
});

function Companion() {
  const { nodes, store, recall, clear } = useMemory();
  const signal = useTutorial((s) => s.signal);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [hint, setHint] = useState<string | null>(null);
  const recent = useMemo(() => nodes.slice(-18).reverse(), [nodes]);
  const lastUser = useMemo(() => [...nodes].reverse().find((n) => n.role === "user"), [nodes]);
  const linked = useMemo(() => {
    if (!lastUser) return [];
    return nodes
      .filter((n) => n.id !== lastUser.id)
      .map((n) => ({ n, score: similarity(lastUser.message, n.message) }))
      .filter((x) => x.score > 0.22)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4);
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
      const result = await askOmnia({
        data: { prompt: text, recall: related.map((n) => n.message).join("\n---\n") },
      });
      if (result.ok && result.text) {
        store(result.text, "omnia");
      } else {
        const local = related.length
          ? `Stored. Related notes (${related.length}): ${related[0].message.slice(0, 140)}…`
          : "Stored in the graph. The model is offline here — memory still holds the note.";
        store(local, "omnia");
        if (!result.ok) setHint("Live model is unavailable here; memory still records.");
      }
    } catch {
      store("Could not reach the model. The note is still in the graph.", "omnia");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
      <Card className="flex min-h-[28rem] flex-col p-5">
        <CardTitle>Companion</CardTitle>
        <CardMeta className="mt-1">
          Each line is a node. Similar notes form edges. Replies use recalled context when the model
          is available.
        </CardMeta>
        <div className="mt-4 flex-1 space-y-3 overflow-y-auto pr-1">
          {recent.length === 0 ? (
            <p className="text-sm text-muted">No nodes yet. Write something to seed the graph.</p>
          ) : (
            recent.map((n) => (
              <div key={n.id} className={n.role === "user" ? "text-fg" : "text-muted"}>
                <p className="text-[10px] tracking-wide text-subtle uppercase">
                  {n.role === "user" ? "You" : "Omnia"}
                </p>
                <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">{n.message}</p>
              </div>
            ))
          )}
        </div>
        <div className="mt-4 space-y-2">
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Leave a note for the graph…"
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) void send();
            }}
          />
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => void send()} disabled={busy || !draft.trim()}>
              {busy ? "Thinking…" : "Commit"}
            </Button>
            <Button variant="ghost" onClick={clear}>
              Clear graph
            </Button>
          </div>
          {hint ? <p className="text-xs text-muted">{hint}</p> : null}
        </div>
      </Card>
      <Card className="p-5">
        <CardTitle className="text-lg">Entangled graph</CardTitle>
        <CardMeta className="mb-3 mt-1">Last 36 nodes</CardMeta>
        <MemoryGraph nodes={nodes} />
        <p className="mt-3 font-mono text-xs text-subtle tabular-nums">{nodes.length} stored</p>
        {linked.length > 0 ? (
          <ul className="mt-4 space-y-2">
            {linked.map(({ n, score }) => (
              <li key={n.id} className="text-sm text-muted">
                <span className="font-mono text-fg tabular-nums">{score.toFixed(2)}</span>
                <span className="ml-2">{n.message.slice(0, 80)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-muted">
            Links appear when two notes share words. Score is overlap divided by the longer note.
          </p>
        )}
      </Card>
    </div>
  );
}
