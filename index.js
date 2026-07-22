// src/index.js — Cloudflare Worker
// Serves the static app (from ./public via the ASSETS binding) and proxies
// POST /api/messages to the Anthropic API, adding the secret key server-side
// so it never appears in the page.

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/api/messages") {
      if (request.method !== "POST") return json({ error: { message: "Use POST." } }, 405);
      return handleMessages(request, env);
    }

    // Not the API route -> serve a static file (index.html at "/").
    return env.ASSETS.fetch(request);
  }
};

async function handleMessages(request, env) {
  if (!env.ANTHROPIC_API_KEY) {
    return json({ error: { message: "Server is missing ANTHROPIC_API_KEY. Add it in Settings > Variables and Secrets, then redeploy." } }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: { message: "Invalid JSON body." } }, 400);
  }

  // Server decides model + output length, not the client. Override via env vars.
  body.model = env.MODEL || "claude-sonnet-5";
  body.max_tokens = Number(env.MAX_TOKENS || 4096);

  let upstream;
  try {
    upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-api-key": env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify(body)
    });
  } catch (err) {
    return json({ error: { message: "Upstream request failed: " + err.message } }, 502);
  }

  const text = await upstream.text();
  return new Response(text, { status: upstream.status, headers: { "content-type": "application/json" } });
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), { status, headers: { "content-type": "application/json" } });
}
