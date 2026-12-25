# Orbitly landing page

A responsive React + Vite landing page for a fictional team workspace.

## Run locally

Install Node.js 20.19+ or 22.12+ and open a terminal in this folder.

```bash
npm install
npm run dev
```

Open the URL printed by Vite. For a production build, run `npm run build`. The output is in `dist/`. Use `npm run preview` to preview that build locally.

## Customize

- Edit text and components in `src/main.jsx`.
- Edit colors, layout and responsive styles in `src/style.css`.
- Replace `public/mark.svg` with your own icon.

## Demo behavior

The dashboard demo has switchable views and task checkboxes. The signup form validates an email and stores it in browser local storage on that device. It has no backend or email service. Connect your own backend before collecting real signups.

## Deployment

Deploy the `dist` folder to a static host. The Vite configuration uses a relative base path for hosting in a repository subdirectory. For GitHub Pages, build first and publish the contents of `dist` using your chosen Pages deployment workflow.
