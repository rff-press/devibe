// functions/api/messages.js
// Cloudflare Pages Function. Serves the route  POST /api/messages
// It forwards the browser's request to the Anthropic API, adding the
// secret API key on the server side so the key never appears in the page.

export async function onRequestPost({ request, env }) {
  if (!env.ANTHROPIC_API_KEY) {
    return json({ error: { message: "Server is missing ANTHROPIC_API_KEY. Set it in the Pages project settings and redeploy." } }, 500);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: { message: "Invalid JSON body." } }, 400);
  }

  // The server decides which model and how many output tokens — not the client.
  // Override whatever the page sent. Change these via environment variables.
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

  // Pass the Anthropic response straight back to the page.
  const text = await upstream.text();
  return new Response(text, {
    status: upstream.status,
    headers: { "content-type": "application/json" }
  });
}

// Reject anything that isn't POST, so the endpoint isn't pokeable.
export function onRequestGet() {
  return json({ error: { message: "Use POST." } }, 405);
}

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json" }
  });
}
