const ALLOWED_GAMES = new Set(["snake", "breakout", "hextris"]);
const MAX_ENTRIES = 10;

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

async function readScores(kv, game) {
  const raw = await kv.get(`scores:${game}`, "json");
  return Array.isArray(raw) ? raw : [];
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const game = url.searchParams.get("game") || "all";

  if (!env.HIGHSCORE_KV) {
    return json({ configured: false, scores: game === "all" ? {} : [] });
  }

  if (game === "all") {
    const result = {};
    for (const g of ALLOWED_GAMES) {
      result[g] = await readScores(env.HIGHSCORE_KV, g);
    }
    return json({ configured: true, scores: result });
  }

  if (!ALLOWED_GAMES.has(game)) {
    return json({ error: "Unknown game" }, 400);
  }

  const scores = await readScores(env.HIGHSCORE_KV, game);
  return json({ configured: true, scores });
}

export async function onRequestPost({ request, env }) {
  if (!env.HIGHSCORE_KV) {
    return json({ configured: false, scores: [] });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const game = String(body?.game || "").trim();
  const name = String(body?.name || "Lernender").trim().slice(0, 24) || "Lernender";
  const avatar = String(body?.avatar || "nova").trim().slice(0, 16) || "nova";
  const score = Number(body?.score);

  if (!ALLOWED_GAMES.has(game)) {
    return json({ error: "Invalid game" }, 400);
  }
  if (!Number.isFinite(score) || score <= 0 || score > 1_000_000) {
    return json({ error: "Invalid score" }, 400);
  }

  const cleanScore = Math.floor(score);
  const current = await readScores(env.HIGHSCORE_KV, game);

  current.push({
    name,
    avatar,
    score: cleanScore,
    date: new Date().toISOString().slice(0, 10),
  });

  current.sort((a, b) => b.score - a.score);
  const top = current.slice(0, MAX_ENTRIES);

  await env.HIGHSCORE_KV.put(`scores:${game}`, JSON.stringify(top));
  return json({ configured: true, scores: top });
}
