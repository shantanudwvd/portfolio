# Shantanu Dwivedi - Portfolio

A professional portfolio website built with Next.js 16, React 19, TypeScript, and Tailwind CSS. Content is sourced from my resume and GitHub profile.

## Features

- **Hero** - Introduction with avatar, title, and social links
- **About** - Education, bio, and highlights
- **Experience** - Work history (Induced, Unolo, Tracxn, Thoughts2Binary)
- **Projects** - GitHub projects with live demos and tech stacks
- **Skills** - Technical skills by category
- **Contact** - Email and social links
- **Resume** - Downloadable PDF

## Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS v4

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the portfolio.

## Customization

Edit `src/data/portfolio.ts` to update your information. The resume PDF is served from `public/resume.pdf`—replace it with your latest resume when needed.

## Deploy

Deploy to Vercel, Netlify, or any static hosting:

```bash
npm run build
```

The output is in the `.next` folder for production deployment.
