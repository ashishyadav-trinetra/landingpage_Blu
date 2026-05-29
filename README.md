# Blu Hands — Landing Page

Static landing page for **Blu Hands**, built for Bharat.

## Project structure

```
bluhands-landing/
├── public/
│   └── index.html       ← source HTML (uses https://bluhands.dev as placeholder)
├── dist/                ← generated at build time (gitignored)
│   └── index.html
├── build.js             ← injects BLUHANDS_URL env variable
├── vercel.json          ← Vercel config
├── package.json
├── .env.example
└── .gitignore
```

## Deploy to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "init: blu hands landing"
gh repo create bluhands-landing --public --push
```

### 2. Import on Vercel
- Go to [vercel.com/new](https://vercel.com/new)
- Import your GitHub repo
- Vercel auto-detects `vercel.json` — no framework config needed

### 3. Set the environment variable
In **Vercel Dashboard → Project → Settings → Environment Variables** add:

| Name           | Value                        |
|----------------|------------------------------|
| `BLUHANDS_URL` | `https://your-actual-url.com` |

Then **Redeploy** — all links in the page will point to your URL.

## Local dev

```bash
# install serve (one-time)
npm install -g serve

# build + preview
BLUHANDS_URL=https://bluhands.dev node build.js && serve dist
```
