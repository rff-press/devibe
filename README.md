[README.md](https://github.com/user-attachments/files/30262902/README.md)
# DEVIBE — Cloudflare Worker deploy bundle

Use this version when Cloudflare shows the "Set up your application" screen with
a `npx wrangler deploy` command (the Workers Git-build flow). The older
Pages `functions/` layout does NOT work in that flow — this one does.

## Folder layout (put these at the ROOT of the repo)

```
wrangler.toml          <- tells wrangler what to deploy
src/index.js           <- Worker: serves the app + proxies /api/messages
public/index.html      <- the app (calls /api/messages)
```

## Deploy via connected Git (the screen you're on)
- Build command: leave EMPTY
- Deploy command: `npx wrangler deploy`  (the default is correct)
- Click Deploy.

## Set the API key (required for the AI calls)
After the first deploy: project > Settings > Variables and Secrets >
Add > type = Secret, name = `ANTHROPIC_API_KEY`, value = your sk-ant-... key.
Then redeploy (Deployments > latest > Retry, or push a commit).

Optional plaintext variables:
- MODEL       default claude-sonnet-5   (verify current id at docs.anthropic.com)
- MAX_TOKENS  default 4096

## Deploy from your machine instead (no Git build)
```
npm i -g wrangler          # or use npx
wrangler deploy            # run from this folder
wrangler secret put ANTHROPIC_API_KEY
wrangler deploy            # redeploy so the secret applies
```

## Cost / privacy
Hosting is free. API calls bill your Anthropic key; chunking = many calls.
Zip unpacking happens in the browser; only submitted code is sent to Anthropic.
