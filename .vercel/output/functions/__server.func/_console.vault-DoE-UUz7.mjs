import { i as __toESM } from "./_runtime.mjs";
import { t as cn } from "./_ssr/cn-Ccejyh36.mjs";
import { J as require_jsx_runtime, Y as require_react } from "./_libs/@tanstack/react-router+[...].mjs";
import { r as useTutorial, t as Button } from "./_ssr/tutorial-DCfDgndw.mjs";
import { n as CardMeta, r as CardTitle, t as Card } from "./_ssr/card-twvwChY-.mjs";
import { t as Textarea } from "./_ssr/textarea-B9u3SJtN.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/_console.vault-DoE-UUz7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var Input = (0, import_react.forwardRef)(function Input({ className, ...props }, ref) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		ref,
		className: cn("h-11 w-full rounded-[var(--radius-sm)] bg-elevated px-3 text-sm text-fg shadow-[var(--shadow-border)] outline-none placeholder:text-subtle focus:shadow-[var(--shadow-border-hover)]", className),
		...props
	});
});
var VAULT_KEY = "chimera-omnia-vault";
async function deriveKey(passphrase, salt) {
	const base = await crypto.subtle.importKey("raw", new TextEncoder().encode(passphrase), "PBKDF2", false, ["deriveKey"]);
	return crypto.subtle.deriveKey({
		name: "PBKDF2",
		salt,
		iterations: 12e4,
		hash: "SHA-256"
	}, base, {
		name: "AES-GCM",
		length: 256
	}, false, ["encrypt", "decrypt"]);
}
function b64(bytes) {
	let s = "";
	bytes.forEach((b) => {
		s += String.fromCharCode(b);
	});
	return btoa(s);
}
function fromB64(s) {
	const bin = atob(s);
	const out = new Uint8Array(bin.length);
	for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
	return out;
}
function listVault() {
	try {
		return JSON.parse(localStorage.getItem(VAULT_KEY) ?? "[]");
	} catch {
		return [];
	}
}
async function sealNote(passphrase, title, body) {
	const salt = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(16));
	const iv = crypto.getRandomValues(/* @__PURE__ */ new Uint8Array(12));
	const key = await deriveKey(passphrase, salt);
	const cipher = await crypto.subtle.encrypt({
		name: "AES-GCM",
		iv
	}, key, new TextEncoder().encode(body));
	const packed = new Uint8Array(salt.length + iv.length + cipher.byteLength);
	packed.set(salt, 0);
	packed.set(iv, salt.length);
	packed.set(new Uint8Array(cipher), salt.length + iv.length);
	const rec = {
		id: Date.now().toString(36),
		title,
		blob: b64(packed),
		time: Date.now()
	};
	localStorage.setItem(VAULT_KEY, JSON.stringify([rec, ...listVault()].slice(0, 80)));
	return rec;
}
async function openNote(passphrase, rec) {
	const packed = fromB64(rec.blob);
	const salt = packed.slice(0, 16);
	const iv = packed.slice(16, 28);
	const data = packed.slice(28);
	const key = await deriveKey(passphrase, salt);
	const plain = await crypto.subtle.decrypt({
		name: "AES-GCM",
		iv
	}, key, data);
	return new TextDecoder().decode(plain);
}
function dropNote(id) {
	localStorage.setItem(VAULT_KEY, JSON.stringify(listVault().filter((r) => r.id !== id)));
}
function Vault() {
	const signal = useTutorial((s) => s.signal);
	const [pass, setPass] = (0, import_react.useState)("");
	const [title, setTitle] = (0, import_react.useState)("");
	const [body, setBody] = (0, import_react.useState)("");
	const [items, setItems] = (0, import_react.useState)(() => typeof window === "undefined" ? [] : listVault());
	const [opened, setOpened] = (0, import_react.useState)(null);
	const [error, setError] = (0, import_react.useState)(null);
	async function seal() {
		if (!pass || !title.trim() || !body.trim()) return;
		setError(null);
		await sealNote(pass, title.trim(), body);
		signal("seal");
		setBody("");
		setTitle("");
		setItems(listVault());
	}
	async function unlock(rec) {
		setError(null);
		try {
			const text = await openNote(pass, rec);
			setOpened(`${rec.title}\n\n${text}`);
		} catch {
			setError("Wrong passphrase or corrupted blob.");
			setOpened(null);
		}
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-4 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, { children: "Quantum Vault" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardMeta, {
					className: "mt-2 leading-relaxed",
					children: "AES-256-GCM. A fresh 96-bit IV and 128-bit salt every seal. The key is PBKDF2-SHA-256, 120,000 rounds, and it is discarded. A wrong passphrase fails the authentication tag."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 space-y-3",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							type: "password",
							autoComplete: "off",
							placeholder: "Passphrase",
							value: pass,
							onChange: (e) => setPass(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							placeholder: "Title",
							value: title,
							onChange: (e) => setTitle(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
							placeholder: "Body to seal",
							value: body,
							onChange: (e) => setBody(e.target.value)
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							onClick: () => void seal(),
							disabled: !pass || !title.trim() || !body.trim(),
							children: "Seal note"
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, {
			className: "p-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CardTitle, {
					className: "text-lg",
					children: "Sealed stack"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-4 space-y-2",
					children: items.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
						className: "text-sm text-muted",
						children: "Empty."
					}) : items.map((rec) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-center justify-between gap-2 rounded-[var(--radius-md)] bg-elevated px-3 py-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-sm",
							children: rec.title
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-mono text-[10px] text-subtle",
							children: new Date(rec.time).toLocaleString()
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "secondary",
								className: "min-h-10 px-3",
								onClick: () => void unlock(rec),
								children: "Open"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "ghost",
								className: "min-h-10 px-3",
								onClick: () => {
									dropNote(rec.id);
									setItems(listVault());
								},
								children: "Drop"
							})]
						})]
					}, rec.id))
				}),
				error ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-sm text-danger",
					children: error
				}) : null,
				opened ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
					className: "mt-4 whitespace-pre-wrap rounded-[var(--radius-md)] bg-elevated p-3 text-sm leading-relaxed",
					children: opened
				}) : null
			]
		})]
	});
}
//#endregion
export { Vault as component };
