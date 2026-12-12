# Ravindu Attanayake — Portfolio

![visitor badge](https://visitor-badge.laobi.icu/badge?page_id=rvinduattanayake.portfolio)

Personal portfolio of Ravindu Attanayake, a Computer Science undergraduate interested in full-stack web development. Built with Next.js 15, Tailwind CSS, Framer Motion and three.js.

**Live site:** https://portfolio-liart-six-63.vercel.app

![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E) ![Next JS](https://img.shields.io/badge/Next-black?style=for-the-badge&logo=next.js&logoColor=white) ![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white) ![Three.js](https://img.shields.io/badge/three.js-black?style=for-the-badge&logo=three.js&logoColor=white)

## Features

- **Light & dark theme** — Toggle in the navbar, remembers your choice and follows the system setting on first visit
- **3D icons** — Sidebar and contact links rendered as lit, extruded 3D models with three.js (loaded on demand)
- **Section navigation** — Full-height home sections with a sidebar that highlights the section in view
- **Projects from JSON** — Projects loaded from `json/data.json`, filterable by category, each with its own detail page and image gallery
- **Achievements & activities timeline** — Grouped by year on the About page, with a photo lightbox (keyboard navigable)
- **Downloadable CV** — One click from the home page
- **Motion that respects preferences** — Scroll and hover animations, toned down for visitors who prefer reduced motion
- **SEO** — Per-page metadata, OpenGraph tags, JSON-LD Person data and a generated sitemap
- **Responsive** — Works on phones, tablets and desktops

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **3D:** three.js
- **Icons:** Font Awesome, React Icons
- **Fonts:** Poppins, Jost (self-hosted via next/font)
- **Analytics:** Vercel Analytics
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/)

### Installation

```bash
git clone https://github.com/rvinduattanayake/portfolio.git
cd portfolio
pnpm install
```

### Development

```bash
pnpm dev
```

### Production Build

```bash
pnpm build   # also regenerates public/sitemap.xml and robots.txt
pnpm start
```

## Project Structure

```
app/
├── layout.jsx          # Root layout (Navbar, theme script, Analytics, JSON-LD)
├── globals.css         # Global styles, Tailwind and dark-theme colours
├── (root)/             # Home page with full-height sections
│   ├── layout.jsx      # Sidebar
│   └── page.jsx        # Hero, About, Projects and Contact sections
├── about/              # About page
│   └── components/     # About, Skills, Education & achievements, Quote
├── projects/           # Projects listing with category filter
│   ├── [slug]/         # Project detail pages
│   └── archive/        # All projects
components/             # Shared UI (Navbar, Sidebar, ThemeToggle, Icon3DModel, Footer ...)
json/data.json          # Project data
public/                 # Images, video, CV and generated sitemap
```

## Pages

### Home

Introduction with full-height sections: hero with CV download, About preview, Projects preview (with a looping video) and Get in Touch with 3D social links.

### About

Bio, skills and tools, education, achievements and extra-curricular activities.

### Projects

Project grid filtered by category (Web Development, Research & Data Analysis). Each project opens a detail page with description, tech stack, links and screenshots.

### Contact

Email, GitHub, LinkedIn and Discord.

## Editing Content

- **Projects:** add or edit entries in `json/data.json`. Set `"show": true` to list a project; put its images under `public/image/projects/`.
- **Education, achievements and activities:** edit `app/about/components/education.jsx`.
- **Skills:** edit `app/about/components/skills/skills.jsx`.
- **CV:** replace `public/docs/cv.pdf`.
- **Site URL:** update `app/layout.jsx` and `next-sitemap.config.js` (or set `NEXT_PUBLIC_SITE_URL`).

## Credits

Based on the open-source portfolio template [Alvalens-porto-2-nextJs](https://github.com/Alvalens/Alvalens-porto-2-nextJs) by Alvalen Shafelbilyunazra, which was inspired by [frans.my.id](https://www.frans.my.id/) and [kuon-yagi-portfolio](https://kuon-yagi-portfolio.netlify.app/).

## License

This project is licensed under the GPL-3.0 License — see the [LICENSE](LICENSE) file for details.

Copyright (C) 2025 Alvalen Shafelbilyunazra (original template)
Modifications copyright (C) 2026 Ravindu Attanayake
