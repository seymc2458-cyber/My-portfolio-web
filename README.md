# [Insert Name Here] — Portfolio Website

A modern, responsive personal portfolio built with plain HTML5, CSS3, and a
small vanilla JS file. No build step, no framework — just three files.

```
portfolio/
├── index.html      All content & structure, organized into commented modules
├── style.css       All styling, theming, and responsive rules
├── script.js       Mobile nav, theme toggle, active-link highlight, form
└── assets/         Put your resume.pdf, favicon.png, and photos here
```

## 1. Edit your content

Every section in `index.html` is wrapped in a comment block like:

```html
<!-- ============================================================
     MODULE: HERO SECTION
============================================================ -->
```

Search for any text inside `[square brackets]` — that's a placeholder for
you to replace (name, job title, bio, project details, contact info, etc).

## 2. Swap the images

Every image currently points to a `placehold.co` placeholder URL so the
page renders correctly out of the box. Look for the comments above each
`<img>` tag, e.g.:

```html
<!-- IMAGE PLACEHOLDER — HERO / PROFILE PHOTO
     Replace src below with your own photo.
     Recommended: square image, at least 800x800px. -->
<img src="https://placehold.co/640x640/..." ...>
```

To use your own photo:
1. Drop your image file into the `assets/` folder (e.g. `assets/profile.jpg`).
2. Change the `src` attribute to `assets/profile.jpg`.

Do this for: hero photo, About photo, company logos in the timeline,
project screenshots (3), and certification/education badges.

Also add:
- `assets/favicon.png` — the small tab icon
- `assets/resume.pdf` — the file behind the "Download Résumé" button

## 3. Customize the theme

All colors, fonts, spacing, and radii live as CSS variables at the top of
`style.css`, under `:root`. Change `--accent`, `--accent-2`, fonts, etc. and
the whole site updates. Dark/light mode overrides live in the
`[data-theme="dark"]` / `[data-theme="light"]` blocks right below.

## 4. Wire up the contact form

The form in `index.html` (`#contact-form`) is functional in the browser
(validates fields, shows a confirmation message) but does **not** send
email yet — that requires a backend. Once deployed on Vercel, pick one:

- **Formspree / Getform** (easiest): sign up, get a form endpoint URL, and
  point the form's `fetch()` call in `script.js` at that endpoint.
- **Vercel Serverless Function**: create `api/contact.js` in your project
  root, use an email API like Resend or SendGrid inside it, and call it
  from `script.js` with `fetch('/api/contact', { method: 'POST', ... })`.

## 5. Run it locally in VS Code

No build tools needed:

1. Open the `portfolio/` folder in VS Code.
2. Install the **Live Server** extension (by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**.
4. The site opens at `http://127.0.0.1:5500` and hot-reloads on save.

(Alternatively, just double-click `index.html` to open it directly in a
browser — everything here is static, no server required.)

## 6. Deploy to Vercel

**Option A — Vercel CLI**
```bash
npm install -g vercel
cd portfolio
vercel        # follow the prompts (first deploy = preview)
vercel --prod # promote to your production URL
```

**Option B — GitHub + Vercel dashboard (recommended for ongoing edits)**
1. Push this folder to a new GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. Go to [vercel.com/new](https://vercel.com/new) and import that repo.
3. Framework Preset: choose **Other** (this is a static site — no build
   command or output directory needed).
4. Click **Deploy**. Vercel will give you a live `*.vercel.app` URL.
5. Every future `git push` to `main` auto-deploys a new version.

**Custom domain:** In the Vercel dashboard → your project → **Settings →
Domains** → add your domain and follow the DNS instructions shown there.

## Accessibility & performance notes already built in
- Semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`)
- Visible keyboard focus states (`:focus-visible`)
- `prefers-reduced-motion` respected (animations disabled if the OS asks)
- Responsive down to small mobile (breakpoints at 1024px / 768px / 480px)
- `loading="lazy"` on below-the-fold images
