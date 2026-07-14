# Creative minds  -  Digital Marketing Website

Next.js marketing site for **Creative minds** (Meta Ads & lead generation).

## Tech stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Three.js (hero background)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this folder (`scalelogic-web`) to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. **Root Directory:** set to `scalelogic-web` if the repo contains the parent folder, otherwise leave as `.`
4. **Framework Preset:** Next.js (auto-detected)
5. Click **Deploy**  -  no environment variables required for the static home page.

### Vercel CLI (optional)

```bash
npm i -g vercel
cd scalelogic-web
vercel
```

Follow prompts for production deploy: `vercel --prod`

## Project structure

- `src/app/`  -  pages & layout
- `src/components/`  -  UI, sections, layout
- `public/images/hero/`  -  hero dashboard image

## Notes

- Home page is the main live site; other routes redirect to `/`.
- Update contact details in `src/lib/constants.ts`.
- Replace Formspree URL in `src/lib/constants.ts` before enabling the booking form.
