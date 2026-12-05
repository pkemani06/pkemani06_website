# Prince · The Journey

Personal portfolio told in chapters: Cameroon → Maryland → San Francisco.

React 19 + TypeScript + Vite, deployed on Vercel.

## Run it
```
cd web
npm install
npm run dev     # localhost:5173
```

## Edit content
Everything (jobs, projects, food, tracks, links) is in `web/src/data.ts`.
- Music: paste an Apple Music playlist embed URL into `appleMusicEmbed`
  (Apple Music → playlist → Share → Embed, copy the `src` URL).
- Resume: drop `resume.pdf` into `web/public/`.

## Deploy
vercel.com → Add New Project → import this repo → set **Root Directory** to `web` → Deploy.

Easter egg: tap the star next to the name 5 times.

## TODO
- [ ] Record a live walkthrough (screen recording, ~15-30s, muted) for each project and save as
      `web/public/walkthroughs/<project-name>.mp4`, then set `walkthrough` in `data.ts`.
      The deck auto-cycles every 8s and the Live tab plays the video on loop.
- [ ] Live URLs for AtlasPrep and Gigi Psychiatric
- [ ] Photos for the brain map nodes (pitch, Browns, anime, Wolves) and UMBC photo on the Arrival page
- [ ] Apple Music: your link is a *library* link (opens in Apple Music, can't embed). For an in-page player,
      make the playlist public, copy its share link, convert to `https://embed.music.apple.com/...`, set `appleMusicEmbed`.
- [ ] Revoke the Apple key in `music-transfer` (auth-server/apple-private_key.p8), delete it, add `*.p8` to .gitignore
- [ ] resume.pdf in `web/public/` is the Fintech version and has your phone number in it. Swap if you don't want that public.
