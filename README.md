# Nizamuddin — Portfolio

My personal portfolio, built with [Next.js](https://nextjs.org) (App Router) and TypeScript.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All text is in [`src/data/resume.ts`](src/data/resume.ts): profile, Skilldeck modules, projects, skills,
experience and education. Update it there and every page follows.

- **Add a project:** add an entry to `projects` (pick two `colors` for its cover). Add `repo` / `demo` to show links.
- **Résumé button:** put the PDF in `public/` and set `profile.resume` to its path, e.g. `"/Nizamuddin_Resume.pdf"`.

## Structure

```
src/
  app/
    layout.tsx               # fonts, metadata, theme script, nav, footer, ⌘K menu
    page.tsx                 # home page
    work/skilldeck/page.tsx  # Skilldeck case study
    globals.css              # Tailwind v4 + light/dark theme tokens
  components/
    Hero.tsx                 # headline, code-editor card, tech marquee
    HomeSections.tsx         # About, Work, Projects, Stack, Experience, Contact
    SkilldeckExplorer.tsx    # interactive "follow a request" stack diagram
    LmsMockup.tsx            # drawn LMS illustration (no screenshots)
    CommandMenu.tsx          # ⌘K / Ctrl+K command palette
    Nav.tsx, Footer.tsx, theme.tsx, motion.tsx, ui.tsx, CopyEmail.tsx
  data/
    resume.ts                # all site content
```

Built with Next.js 16, React 19, Tailwind CSS 4 and Motion.

## Scripts

- `npm run dev`: start the dev server
- `npm run build`: production build
- `npm start`: serve the production build
- `npm run lint`: lint with ESLint

## Deploy

The easiest option is [Vercel](https://vercel.com/new): import this GitHub repo and deploy.
