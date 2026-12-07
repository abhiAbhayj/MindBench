# MindBench

Exam and interview preparation platform built with React, Vite, and Tailwind CSS.

**Live Deployment:** https://mind-bench.vercel.app/

## Features

- **Extensive Exam Explorer:** Search across 15,850+ indexed exam profiles spanning global, USA, and Indian companies, central/state government & PSU job roles, and targeted skill drills, alongside curated presets.
- **Role-Based Exam Patterns:** Tailored question counts, durations, and negative marking rules per role (for example, SBI and RRB exam patterns), with customizable question count, timer duration, and negative-marking options.
- **Official Brand & Exam Logos:** Brand SVG marks and domain-resolved icons for companies and government/PSU organizations.
- **Dynamic & Procedural Questions:** Combines a curated question bank with procedural parametric generators to produce randomized, non-repeating test sets.
- **Dual Modes & Wide Exam UI:** Timed Test and Practice modes, desktop-friendly wide exam workspace, question palette with quick scroll controls, and instant confirmation dialogs for restart, quit, and submit.
- **Resilient State & Review:** Preserves in-progress exam state and timer via `sessionStorage`, stores attempt history and full question-by-question review snapshots in `localStorage`, and supports light/dark themes.

## Tech Stack

- React 19
- Vite 7
- Tailwind CSS 3
- React Router DOM 7
- Lucide React

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
npm run preview
```

SPA routing for Vercel is configured in [`vercel.json`](./vercel.json).
