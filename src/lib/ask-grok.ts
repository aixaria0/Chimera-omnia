import { createServerFn } from "@tanstack/react-start";

export const askOmnia = createServerFn({ method: "POST" })
  .validator((input: { prompt: string; recall: string }) => input)
  .handler(async ({ data }) => {
    const apiKey = process.env.XAI_API_KEY;
    if (!apiKey) return { ok: false as const, error: "unavailable" };

    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "grok-4.5",
        max_tokens: 420,
        temperature: 0.7,
        messages: [
          {
            role: "system",
            content:
              "You are CHIMERA OMNIA, a precise personal console. Speak plainly, no emoji, no mysticism as fact. Use recalled notes only as context. Educational quantum / memory / lab tone. Never assist with crime, malware, doxxing, or exploit development.",
          },
          {
            role: "user",
            content: `Recalled notes:\n${data.recall || "(none)"}\n\nUser:\n${data.prompt}`,
          },
        ],
      }),
    });

    if (!res.ok) return { ok: false as const, error: `xAI ${res.status}` };
    const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
    return { ok: true as const, text: body.choices?.[0]?.message?.content ?? "" };
  });
