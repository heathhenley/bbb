# Bread, Bath & Beyond

Heath and Maddy's restaurant index. Astro builds the static index from the latest visit in each `reviews/*.md` file. The browser handles sorting and filtering.

## Add a review

Tell the agent about dinner, for example:

> We went to Little Sunday in Portland, ME tonight. Free focaccia. Heath 9/7.5/10, Maddy 10/8.5/6. Heath: “They let me pick the next three songs.” Maddy: “They let Heath pick the next three songs.”

Or follow [the entry format](examples/little-sunday.md) and [review instructions](AGENTS.md) directly. Missing ratings don't count. The BBB score averages the rated categories equally, even when only one person rated a category. Biggest disagreement averages the absolute differences where both people gave a score.

Attach any photos you want included with the review. The agent saves resized WebP copies without location metadata in `reviews/photos/`. Each visit can list `photos` in display order with a `file`, a descriptive `caption`, and an optional short `label` for the thumbnail. Only the latest visit's photos appear, and visits without photos have no drawer.

## Run locally

Use Node 24.12 or newer and `npm ci`. `npm run dev` shows the fictional `examples/` when `reviews/` is empty. Adding the first real restaurant replaces the demo automatically.

`npm run check` runs Astro's checks and the scoring tests. `npm run build` validates restaurant files and writes the production site to `dist/` without demo entries. Use `npm run preview` to view the build at `/bbb/`.

Amp orbs install dependencies during setup. Open **Bread, Bath & Beyond** in the Portals tab or run `amp orb services ensure` to start the development preview.

## Publish

Every push to `main` checks the reviews, builds the site and updates the root of `gh-pages` with the contents of `dist/`. You can also run **Build the BBB Index** manually from `main`. The workflow does not enable Pages or change repository visibility.

When ready to launch, make the repository public. Under **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **gh-pages** and **/ (root)**, then save. Future builds will refresh `https://heathhenley.github.io/bbb/` automatically.
