// A tiny helper that sends messages to an AI model.
// It uses the OpenAI-style "chat completions" format, which Gemini and Groq both accept.
const URL = process.env.AI_URL || "https://generativelanguage.googleapis.com/v1beta/openai/chat/completions";
const MODEL = process.env.AI_MODEL || "gemini-flash-lite-latest";

export async function ask(messages) {
  if (!process.env.AI_KEY) throw new Error("Add your free API key to the .env file as AI_KEY=...");
  // Free models are sometimes busy (error 503) or rate limited (429). Wait and try again, up to 4 times.
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.AI_KEY}` },
      body: JSON.stringify({ model: MODEL, messages, temperature: 0 }),
    });
    const data = await res.json();
    if (res.ok) return data.choices[0].message.content.trim();
    const busy = res.status === 503 || res.status === 429;
    if (!busy || attempt === 4) throw new Error(JSON.stringify(data.error || data));
    await new Promise((r) => setTimeout(r, attempt * 3000));
  }
}
