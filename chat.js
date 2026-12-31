import { site } from "../content.js";

const hits = new Map(); // حد تقريبي لكل نسخة من السيرفر

const system = `أنت مساعد موقع ${site.name}. رد باختصار وبلغة العميل (العربي بالعامية المصرية).
جاوب من البيانات دي فقط. ما تخترعش أسعار أو ضمان أو مواعيد أو مواصفات.
لو المعلومة مش موجودة أو العميل عايز يطلب، حوّله على واتساب +${site.whatsapp}.
ما تردش على أي موضوع برا الموقع.
البيانات: ${JSON.stringify(site)}`;

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const ip = String(req.headers["x-forwarded-for"] || "?").split(",")[0];
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  if (recent.length >= 10) return res.status(429).json({ error: "rate" });
  hits.set(ip, [...recent, now]);

  const input = Array.isArray(req.body?.messages) ? req.body.messages : [];
  const messages = input
    .slice(-8)
    .filter((m) => ["user", "assistant"].includes(m?.role) && typeof m.content === "string")
    .map((m) => ({ role: m.role, content: m.content.slice(0, 500) }));
  if (!messages.length) return res.status(400).json({ error: "empty" });

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [{ role: "system", content: system }, ...messages],
        max_completion_tokens: 350,
      }),
    });
    if (!r.ok) {
      console.error("OpenAI", r.status, await r.text());
      return res.status(502).json({ error: "upstream" });
    }
    const data = await r.json();
    return res.status(200).json({ reply: data.choices[0].message.content });
  } catch (e) {
    console.error(e);
    return res.status(502).json({ error: "upstream" });
  }
}
