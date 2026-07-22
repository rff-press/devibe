# DEVIBE — deploy bundle

Free public hosting via Cloudflare Pages, with a serverless proxy that keeps
your Anthropic API key off the page.

## Folder layout (keep it exactly like this)

```
devibe-deploy/
  index.html                 <- the app (calls /api/messages)
  functions/
    api/
      messages.js            <- proxy: adds your API key, calls Anthropic
```

The path `functions/api/messages.js` is what makes the route `/api/messages`
exist on Cloudflare Pages. Don't rename these folders.

## Environment variables (set in the Pages project settings)

| name                | required | default            | notes                               |
|---------------------|----------|--------------------|-------------------------------------|
| `ANTHROPIC_API_KEY` | yes      | —                  | from console.anthropic.com          |
| `MODEL`             | no       | `claude-sonnet-5`  | verify current id at docs.anthropic.com |
| `MAX_TOKENS`        | no       | `4096`             | raise for very large chunks         |

After adding or changing an env var you must trigger a new deployment for it
to take effect.

## Cost / privacy

Hosting is free. API calls bill against YOUR key. Chunking means a big page
makes many calls. Only the code you submit for a rewrite is sent to Anthropic
(through your proxy); zip unpacking happens entirely in the browser.

Full step-by-step guide is in the chat message that produced this bundle.
