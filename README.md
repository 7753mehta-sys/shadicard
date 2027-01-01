# Pastel Royal Indian Wedding Invitation

An ultra-animated, luxury pastel-silk digital wedding invitation built with **Next.js App Router, TypeScript, Tailwind CSS, and Framer Motion**.

## Customize Details

Edit a single file to customize names, parents, dates, events, venue, images, and music:

`src/data/weddingData.ts`

- `couple`: Bride, groom, parents, and monogram
- `weddingDate`: Wedding date, calendar month, and countdown target
- `celebrations.events`: Mehendi, Sangeet, Haldi, and Pheras details
- `moments.items`: Replace image paths with your own photos inside `public/images/`
- `audio.backgroundMusicUrl`: Optional MP3 URL (leave blank for built-in instrumental music)

## Run Locally

If you ever see a stale `.next` webpack cache error, stop any running server first, delete `.next`, and run:

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.
