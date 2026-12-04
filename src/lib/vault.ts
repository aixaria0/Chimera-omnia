const VAULT_KEY = "chimera-omnia-vault";

async function deriveKey(passphrase: string, salt: Uint8Array) {
  const base = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(passphrase),
    "PBKDF2",
    false,
    ["deriveKey"],
  );
  return crypto.subtle.deriveKey(
    { name: "PBKDF2", salt: salt as BufferSource, iterations: 120_000, hash: "SHA-256" },
    base,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"],
  );
}

function b64(bytes: Uint8Array) {
  let s = "";
  bytes.forEach((b) => {
    s += String.fromCharCode(b);
  });
  return btoa(s);
}

function fromB64(s: string) {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export type VaultRecord = { id: string; title: string; blob: string; time: number };

export function listVault(): VaultRecord[] {
  try {
    return JSON.parse(localStorage.getItem(VAULT_KEY) ?? "[]") as VaultRecord[];
  } catch {
    return [];
  }
}

export async function sealNote(passphrase: string, title: string, body: string) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveKey(passphrase, salt);
  const cipher = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    new TextEncoder().encode(body),
  );
  const packed = new Uint8Array(salt.length + iv.length + cipher.byteLength);
  packed.set(salt, 0);
  packed.set(iv, salt.length);
  packed.set(new Uint8Array(cipher), salt.length + iv.length);
  const rec: VaultRecord = {
    id: Date.now().toString(36),
    title,
    blob: b64(packed),
    time: Date.now(),
  };
  localStorage.setItem(VAULT_KEY, JSON.stringify([rec, ...listVault()].slice(0, 80)));
  return rec;
}

export async function openNote(passphrase: string, rec: VaultRecord) {
  const packed = fromB64(rec.blob);
  const salt = packed.slice(0, 16);
  const iv = packed.slice(16, 28);
  const data = packed.slice(28);
  const key = await deriveKey(passphrase, salt);
  const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
  return new TextDecoder().decode(plain);
}

export function dropNote(id: string) {
  localStorage.setItem(VAULT_KEY, JSON.stringify(listVault().filter((r) => r.id !== id)));
}
