# Meeting Recap Assistant (Upgraded Vercel-ready Next.js app)

This is an upgraded Next.js 14 app that exposes an API route backed by your OpenAI Assistant
and a richer UI for users to paste or upload meeting transcripts and choose:

- Notes only
- Notes + audio file

Features:
- Uses an OpenAI Assistant (via `OPENAI_ASSISTANT_ID`) to generate structured JSON
- Optional audio recap using `gpt-4o-mini-tts` (voice "alloy")
- File upload for plain text files (`.txt`, `.md`)
- Light / dark mode toggle
- Local history stored in the browser (no backend persistence)
- "Download ZIP" button to download notes (`meeting_notes.md`) and audio (`meeting_recap.mp3`) as a single archive

## Environment variables

Set these in Vercel (Project Settings → Environment Variables):

- `OPENAI_API_KEY` – your OpenAI API key
- `OPENAI_ASSISTANT_ID` – the ID of your Assistant
  (for example: asst_13JyEdidVQ3kDqrldYHU2559)

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in your browser.
