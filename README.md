## InstaMeme Pulse

Agentic Next.js dashboard that pulls Instagram viral hashtags via RapidAPI (or a local fallback) and fuses them with OpenAI-powered meme ideation + image generation.

### Getting Started

1. Install dependencies

```bash
npm install
```

2. Configure environment variables in `.env.local`

```bash
RAPIDAPI_KEY=your_rapidapi_key
OPENAI_API_KEY=your_openai_key
```

3. Run the dev server

```bash
npm run dev
```

### Deployment

This app targets Vercel. After building (`npm run build`), deploy via:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-47d49c1f
```

### Notes

- When API keys are absent, the app gracefully falls back to curated sample data and placeholder memes so the UX remains functional.
- Generated OpenAI memes are returned as base64 data URLs – no file persistence required before uploading to Instagram.
