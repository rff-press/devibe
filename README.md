# DEVIBE — single-file Worker (no folders)

Just two files, both at the repo ROOT:

    wrangler.toml     config (entry = index.js)
    index.js          the whole thing: serves the app + proxies /api/messages

The app's HTML is embedded inside index.js, so there is no public/ or src/ folder.

## Deploy (connected Git screen)
  Build command:  (leave empty)
  Deploy command: npx wrangler deploy
  -> Deploy

## API key (needed for the AI calls)
Project > Settings > Variables and Secrets > Add > Secret:
  ANTHROPIC_API_KEY = your sk-ant-... key
Then redeploy (Deployments > latest > Retry, or push a commit).
Optional plaintext vars: MODEL (default claude-sonnet-5), MAX_TOKENS (default 4096).

## Or deploy from your machine (no Git at all)
Run inside this folder:
  npx wrangler deploy
  npx wrangler secret put ANTHROPIC_API_KEY
  npx wrangler deploy
