import { n as TSS_SERVER_FUNCTION, t as createServerFn } from "./ssr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ask-grok-CDYUrNYM.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var askOmnia_createServerFn_handler = createServerRpc({
	id: "0d277b0a091a60eea8d0cbb7525d365f3d2ab570bfa9d72668a132a0beae9441",
	name: "askOmnia",
	filename: "src/lib/ask-grok.ts"
}, (opts) => askOmnia.__executeServer(opts));
var askOmnia = createServerFn({ method: "POST" }).validator((input) => input).handler(askOmnia_createServerFn_handler, async ({ data }) => {
	const apiKey = process.env.XAI_API_KEY;
	if (!apiKey) return {
		ok: false,
		error: "unavailable"
	};
	const res = await fetch("https://api.x.ai/v1/chat/completions", {
		method: "POST",
		headers: {
			"Content-Type": "application/json",
			Authorization: `Bearer ${apiKey}`
		},
		body: JSON.stringify({
			model: "grok-4.5",
			max_tokens: 420,
			temperature: .7,
			messages: [{
				role: "system",
				content: "You are CHIMERA OMNIA, a precise personal console. Speak plainly, no emoji, no mysticism as fact. Use recalled notes only as context. Educational quantum / memory / lab tone. Never assist with crime, malware, doxxing, or exploit development."
			}, {
				role: "user",
				content: `Recalled notes:\n${data.recall || "(none)"}\n\nUser:\n${data.prompt}`
			}]
		})
	});
	if (!res.ok) return {
		ok: false,
		error: `xAI ${res.status}`
	};
	return {
		ok: true,
		text: (await res.json()).choices?.[0]?.message?.content ?? ""
	};
});
//#endregion
export { askOmnia_createServerFn_handler };
