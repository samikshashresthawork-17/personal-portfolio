# Samiksha Shrestha — Personal Portfolio

A responsive one-page portfolio built with plain **HTML, CSS and JavaScript** — no build step, no installs.
Design: *Skills 5 — Overlapping bubbles* (cream, charcoal and gold theme), with interactive hero, chat, project pages and a skills mini-game.

## Run it in VS Code

1. Open this folder in VS Code (**File → Open Folder… → Personal Portfolio**).
2. Install the **Live Server** extension (Extensions panel → search “Live Server” by Ritwick Dey).
3. Right-click `index.html` → **Open with Live Server**. The site opens at `http://127.0.0.1:5500` and reloads on every save.

You can also just double-click `index.html` to open it in a browser.

## Project structure

```
Personal Portfolio/
├── index.html          ← the main page (sections in order)
├── projects/           ← one case-study page per project (6 placeholders)
├── css/style.css       ← design tokens (colours, fonts) at the top, then each section
├── css/project.css     ← extra styles for the project pages
├── js/main.js          ← typewriter, colour-reveal photo, chat, projects, skills game, form
└── assets/
    ├── favicon.svg
    └── images/         ← profile.jpg (hero photo) + project screenshots
```

## Sections & interactions

- **Hero** — "I design…" types four endings; hover the black-and-white photo to paint colour back in, click to show it all.
- **About**
- **Experience** — "Ask me questions": click a question and the answer appears in the chat.
- **My work** — filter by Games / Apps / Web; 3 shown, "View more" reveals the rest; each card opens a page in `/projects`.
- **Education & Certification** (incl. Nepal Engineer’s License)
- **Skills** — 20-second "catch my skills" game; 20 skills, each falls once; ends with "You found X of Samiksha’s skills!".
- **Contact** + footer (Behance, LinkedIn, Pinterest)

## To do

- [ ] Replace the 6 placeholder projects (cards in `index.html` + pages in `/projects`) with your real work and screenshots
- [ ] Add the year of your Nepal Engineer’s License (search for `[YEAR]` in `index.html`)
- [ ] Add LinkedIn and Pinterest URLs in the footer (`index.html`, search for `TODO`)
- [ ] Optional: connect the contact form to a form service (it currently opens the visitor's email app)

## Editing tips

- **Colours & fonts:** change the variables in `:root` at the top of `css/style.css`.
- **Email address:** `index.html` (contact links) and `CONTACT_EMAIL` in `js/main.js`.
- **Add a project:** copy one `<a class="project-card">…</a>` block in `index.html` (set `data-category` to `games`, `apps` or `web`), then copy a page in `/projects` and point the card's `href` at it.
- **Game skills:** edit the `SKILLS` list in `js/main.js`.
- **Chat answers:** edit the `data-a` text on each question button in `index.html`.
