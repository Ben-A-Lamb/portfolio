# Portfolio

Personal portfolio site built with [Astro](https://astro.build) and deployed to Cloudflare.

## Structure

```text
src/
├── components/   Header, Footer, ProjectCard
├── data/site.ts  Portfolio content (name, bio, links, projects)
├── layouts/      Base page layout
├── pages/        Routes (index.astro is the home page)
└── styles/       Global CSS and theme variables
```

Most content changes only need edits to `src/data/site.ts`.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the site to `./dist/`                 |
| `npm run preview` | Build and preview locally                   |
| `npm run deploy`  | Build and deploy to Cloudflare via Wrangler |
