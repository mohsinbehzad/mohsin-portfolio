# mohsin-portfolio

My portfolio site. Next.js, TypeScript and Tailwind CSS, with no database.

**Live site:** https://mohsinbehzad.vercel.app

Every push to `main` updates the live site.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

- **Text, links and projects:** `src/data/content.ts`
- **Skill graph:** `src/data/graph.ts`
- **Screenshots:** put files in `public/`, then set `image` in `content.ts`
- **CV:** replace `public/Mohsin-Behzad-CV.pdf` (keep phone number and street address out of it)
