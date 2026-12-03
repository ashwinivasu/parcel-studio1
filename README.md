# Parcel Studio

Homepage for a fictional design agency, built for the Next.js Developer Internship task.
Sections: Hero, Services, Portfolio, Contact.

## Setup

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

Requires Node 18.17 or newer.

## Tech stack

- Next.js 14 (App Router), React 18, functional components only
- Tailwind CSS 3, colours driven by CSS variables so dark mode is a single class swap
- `next/font` (Bricolage Grotesque, Instrument Sans), `next/image`, `lucide-react` icons

## Structure

```
app/             layout (fonts, SEO metadata, theme script), page, global styles
components/      Navbar, Hero, Services, Portfolio, Contact, Footer, ThemeToggle, Reveal
data/content.js  copy for services and projects, kept out of the JSX
public/projects  thumbnails
```

## Decisions and assumptions

- "Parcel Studio" and all project names are made up. Thumbnails are simple SVGs drawn for this project.
- The contact form validates on submit (name, email format, message length) and shows a success message.
  It does not send anywhere yet; the `setTimeout` in `Contact.jsx` marks where a real API call would go.
- Dark mode follows the system setting on first visit and remembers the choice. A small inline script
  applies it before paint to avoid a flash.
- Motion is limited to one load animation in the hero and a scroll fade-in. Both respect `prefers-reduced-motion`.
- SEO: page title, description and Open Graph tags are set in `app/layout.js`.

## Deploy

Push to GitHub, import the repo in Vercel and keep the default settings.
# Parcel_Studio
