# Aditya Kishor Dahal — Portfolio

Personal portfolio for adityadahal.com.np. Built with Vite, React, TypeScript, Tailwind CSS,
Framer Motion and lucide-react. Design influenced by sharadbhandari.com.np.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve dist/ on http://localhost:4173
npm run lint
```

## Editing content

All text, links, projects, experience and skills live in `src/data/profile.ts`.
Components only read from that file, so most updates never touch a component.

| What | Where |
|---|---|
| Name, title, pitch, email, rotating roles | `profile` |
| Social links | `socials` |
| Stats strip | `stats` |
| About text, highlights, capability cards | `about` |
| Skill groups and the scrolling tech strip | `toolkit`, `marquee` |
| Projects (set `featured: true` for the large card) | `projects` |
| Jobs and education | `experience`, `education` |

Colors, fonts and animations are in `tailwind.config.js`. Shared component classes
(`.chip`, `.btn-primary`, `.card`, `.bg-aurora` …) are in `src/index.css`.

## Assets in `public/`

- `profile.webp` (page) and `profile.jpg` (structured data).
- `projects/dashain.webp`: screenshot of dashain.live.
- `Aditya-Kishor-Dahal-Resume.pdf`: copy of the resume with the phone number removed.
  When replacing it, remove the phone number again before publishing.
- `og-image.png`: social share preview, 1200x630.
- `fonts/`: self-hosted Latin subsets of Inter, Space Grotesk and JetBrains Mono (SIL OFL).
- `robots.txt`, `sitemap.xml`, `favicon.svg`.

## Deploy

The site is a static build, so Vercel detects it automatically:
framework preset **Vite**, build command `npm run build`, output directory `dist`.
Then add `adityadahal.com.np` under the project's Domains settings.
