# Tendd Main Marketing Site

This is the central marketing landing page for the Tendd platform (tenddapp.uk).

## Overview
The site is a high-performance, mobile-first SaaS landing page designed to explain the Tendd value proposition to tradespeople.

## Tech Stack
- **React (TypeScript)**
- **Vite**
- **Tailwind CSS v4**
- **Framer Motion** (for animations)
- **Lucide React** (for icons)

## Key Sections
- **Hero**: Value proposition and call to action.
- **How It Works**: 3-tier explanation of the automation process.
- **Features**: Grid detailing SEO websites, chatbots, AI receptionists, etc.
- **Testimonials**: Success stories from tradespeople.
- **Pricing**: Transparent subscription tiers (Starter, Growth, Pro).
- **CTA**: Final conversion points for free trials and sales.

## Development

### Install Dependencies
```bash
npm install
```

### Run Local Development Server
```bash
npm run dev
```

## Production Build

To generate the static assets for production:
```bash
npm run build
```
The output will be in the `dist/` directory.

## Deployment
The `dist/` folder contains static assets that can be hosted on any static web server (Nginx, Vercel, Netlify, etc.). 

For the Tendd ecosystem, the deployment is managed via Nginx as documented in the `/home/team/shared/tendd-website-generator/SUBDOMAIN_HOSTING.md` file.
