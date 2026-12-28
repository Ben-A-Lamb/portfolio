# Portfolio

Personal portfolio site built with [Astro](https://astro.build) and deployed to Cloudflare.

## Structure

```text
src/
├── components/   Header, Footer, Timeline, ProjectGallery, Creature (the animals)
├── content/pages Extra pages, one Markdown file each (freelance, photography...)
├── data/site.ts  Portfolio content (name, bio, links, projects)
├── layouts/      Base page layout
├── pages/        Routes (index.astro is the home page)
└── styles/       Global CSS and theme variables
```

Most content changes only need edits to `src/data/site.ts`.

### Adding a page

Copy `src/content/pages/_template.md`, rename it without the underscore and write in it.
It gets its own address and a folder under "More to explore" automatically.
`items` picks the three things that pop out of the folder; they're drawn in `src/data/items.ts`.
Pages with `draft: true` only show on the dev server; remove that line to publish.

## Commands

| Command           | Action                                      |
| :---------------- | :------------------------------------------ |
| `npm install`     | Install dependencies                        |
| `npm run dev`     | Start the dev server at `localhost:4321`    |
| `npm run build`   | Build the site to `./dist/`                 |
| `npm run preview` | Build and preview locally                   |
| `npm run deploy`  | Build and deploy to Cloudflare via Wrangler |
