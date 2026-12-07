# MotionLab — React UI Playground

An original React component showcase inspired by modern motion-focused UI libraries. It is not a copy of React Bits Pro or its proprietary assets.

## Features
- Responsive dark/light interface
- Component library with category filters and live search
- Live previews: Spotlight Card, Glow Button, Text Reveal, Floating Orb, Gradient Text
- Starter-code panel with copy action
- Framer Motion interactions
- Mobile navigation

## Requirements
- Node.js 18 or newer
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite, usually http://localhost:5173.

## Production build
```bash
npm run build
npm run preview
```

## Customize
- `src/App.jsx`: page content, navigation, library items and starter snippets
- `src/components/Effects.jsx`: reusable animated React components
- `src/styles.css`: theme, layout, responsive styles and animations

## Deploy
Push this project to GitHub, then import the repository into Vercel. Use the default Vite build command `npm run build` and output directory `dist`.
