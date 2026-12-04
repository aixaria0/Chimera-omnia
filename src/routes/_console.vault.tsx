import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardMeta, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { dropNote, listVault, openNote, sealNote, type VaultRecord } from "@/lib/vault";
import { useTutorial } from "@/lib/tutorial";

export const Route = createFileRoute("/_console/vault")({
  component: Vault,
});

function Vault() {
  const signal = useTutorial((s) => s.signal);
  const [pass, setPass] = useState("");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [items, setItems] = useState<VaultRecord[]>(() =>
    typeof window === "undefined" ? [] : listVault(),
  );
  const [opened, setOpened] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function seal() {
    if (!pass || !title.trim() || !body.trim()) return;
    setError(null);
    await sealNote(pass, title.trim(), body);
    signal("seal");
    setBody("");
    setTitle("");
    setItems(listVault());
  }

  async function unlock(rec: VaultRecord) {
    setError(null);
    try {
      const text = await openNote(pass, rec);
      setOpened(`${rec.title}\n\n${text}`);
    } catch {
      setError("Wrong passphrase or corrupted blob.");
      setOpened(null);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-5">
        <CardTitle>Quantum Vault</CardTitle>
        <CardMeta className="mt-2 leading-relaxed">
          AES-256-GCM. A fresh 96-bit IV and 128-bit salt every seal. The key is PBKDF2-SHA-256,
          120,000 rounds, and it is discarded. A wrong passphrase fails the authentication tag.
        </CardMeta>
        <div className="mt-5 space-y-3">
          <Input
            type="password"
            autoComplete="off"
            placeholder="Passphrase"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
          <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <Textarea placeholder="Body to seal" value={body} onChange={(e) => setBody(e.target.value)} />
          <Button onClick={() => void seal()} disabled={!pass || !title.trim() || !body.trim()}>
            Seal note
          </Button>
        </div>
      </Card>
      <Card className="p-5">
        <CardTitle className="text-lg">Sealed stack</CardTitle>
        <ul className="mt-4 space-y-2">
          {items.length === 0 ? (
            <li className="text-sm text-muted">Empty.</li>
          ) : (
            items.map((rec) => (
              <li
                key={rec.id}
                className="flex items-center justify-between gap-2 rounded-[var(--radius-md)] bg-elevated px-3 py-2"
              >
                <div>
                  <p className="text-sm">{rec.title}</p>
                  <p className="font-mono text-[10px] text-subtle">
                    {new Date(rec.time).toLocaleString()}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button variant="secondary" className="min-h-10 px-3" onClick={() => void unlock(rec)}>
                    Open
                  </Button>
                  <Button
                    variant="ghost"
                    className="min-h-10 px-3"
                    onClick={() => {
                      dropNote(rec.id);
                      setItems(listVault());
                    }}
                  >
                    Drop
                  </Button>
                </div>
              </li>
            ))
          )}
        </ul>
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
        {opened ? (
          <pre className="mt-4 whitespace-pre-wrap rounded-[var(--radius-md)] bg-elevated p-3 text-sm leading-relaxed">
            {opened}
          </pre>
        ) : null}
      </Card>
    </div>
  );
}
