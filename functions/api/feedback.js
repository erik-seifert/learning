const ALLOWED_CATEGORIES = new Set([
  "Neuer Kurswunsch",
  "Fehler melden",
  "Verbesserungsvorschlag",
  "Sonstiges",
]);

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Ungültige Anfrage." }, 400);
  }

  // 1. Honeypot check: silently accept bots without storing
  if (String(body?.website || "").trim() !== "") {
    return json({ ok: true, stored: false });
  }

  // 2. Minimum form fill time check (2 seconds)
  const startedAt = Number(body?.startedAt || 0);
  if (!Number.isFinite(startedAt) || Date.now() - startedAt < 2000) {
    return json({ error: "Bitte nimm dir kurz Zeit zum Ausfüllen." }, 400);
  }

  // 3. Simple math challenge check
  const a = Number(body?.mathA);
  const b = Number(body?.mathB);
  const ans = Number(body?.mathAnswer);
  if (
    !Number.isInteger(a) ||
    !Number.isInteger(b) ||
    a < 1 ||
    a > 20 ||
    b < 1 ||
    b > 20 ||
    ans !== a + b
  ) {
    return json({ error: "Die Rechen-Prüfaufgabe ist leider nicht korrekt." }, 400);
  }

  const category = ALLOWED_CATEGORIES.has(body?.category)
    ? body.category
    : "Sonstiges";
  const message = String(body?.message || "").trim().slice(0, 1000);
  const sender = String(body?.sender || "Anonym").trim().slice(0, 40) || "Anonym";
  const pageUrl = String(body?.pageUrl || "").trim().slice(0, 200);

  if (message.length < 5) {
    return json({ error: "Bitte schreibe mindestens 5 Zeichen." }, 400);
  }

  const kv = env.FEEDBACK_KV || env.HIGHSCORE_KV;
  if (!kv) {
    return json({ ok: true, configured: false });
  }

  // 4. Per-IP rate limit (max 5 submissions / hour)
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const rlKey = `rl:feedback:${ip}`;
  const count = Number((await kv.get(rlKey)) || 0);
  if (count >= 5) {
    return json({ error: "Zu viele Anfragen. Bitte versuche es später erneut." }, 429);
  }
  await kv.put(rlKey, String(count + 1), { expirationTtl: 3600 });

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const record = {
    id,
    category,
    message,
    sender,
    pageUrl,
    createdAt: new Date().toISOString(),
  };

  await kv.put(`feedback:${id}`, JSON.stringify(record));
  return json({ ok: true, configured: true });
}
