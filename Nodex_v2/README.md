# Nodex v2

Final integrated version of the Nodex AI-enabled ecosystem linkage platform.

## What this app does

Nodex treats startup ecosystem relationships as first-class programmable objects. It includes:

- Ecosystem Dashboard for node health, MBTI context, strategic reports, quick verification and grant deployment.
- Neural Matching for mentor recommendation based on domain fit, behavioral fit, success history and capacity.
- Behavioral Core with 12 MBTI-style questions.
- Node Registry for startups, mentors and relationship objects.
- Grant Workflow for Draft → Verified → Approved → Disbursed funding coordination.
- App Guide explaining terms, functions and full workflow.

## Run locally

```bash
npm install
npm run dev
```

Open: <http://localhost:3000>

The app runs in demo mode with local storage even without Firebase/Gemini setup. To use Gemini APIs, add your real key in `.env.local`:

```bash
GEMINI_API_KEY=your_key_here
```

## Notes

- `server.ts` includes API fallbacks so buttons remain functional even when the Gemini API key is missing.
- Firebase blueprint, config and rules are included for later deployment.
- Do not commit real `.env` files.
