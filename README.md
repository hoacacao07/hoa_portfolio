# Minh Hoa Vu · Portfolio

React + Vite portfolio, purple theme.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Pages

| Path | File |
| --- | --- |
| `/` | `src/pages/Main.jsx` |
| `/about` | `src/pages/About.jsx` |
| `/work` | `src/pages/Work.jsx` |
| `/journey` | `src/pages/Journey.jsx` |
| `/services` | `src/pages/Services.jsx` |
| `/contact` | `src/pages/Contact.jsx` |
| `/case-study` | `src/pages/CaseStudy.jsx` |
| `/landing` | `src/pages/Landing.jsx` |

Shared top menu lives in `src/pages/Nav.jsx`. Resume PDF is `public/Minh_Hoa_Vu_Resume.pdf`.

## Deploy

```bash
npm run build
```

Push to GitHub and import the repo on Vercel. `vercel.json` already routes every path to the app.
