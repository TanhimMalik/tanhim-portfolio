# Tanhim Malik — Portfolio

My personal portfolio, live at **[tanhimmalik.vercel.app](https://tanhimmalik.vercel.app)**.

The homepage has my work, experience, the tools I use and how to reach me. Callback, Shipyard and Soldra each have a case study with a diagram, the main decisions and the current limits. Small demos let you undo an event, fail a deployment or change a sale price. It's dark by default, with a light theme.

## Built with

- React + TypeScript
- Vite
- Tailwind CSS v4
- Phosphor icons
- Deployed on Vercel

## Running locally

```bash
npm install
npm run dev
```

`npm run build` also writes each page's HTML into its file, so the content shows before the script loads.

Most of the content (projects, experience, stack) lives in `src/data.ts`. The case studies are in `src/work`.
