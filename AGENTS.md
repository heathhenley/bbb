# Adding a restaurant review

- Read a score triplet as **Bread / Bath / Beyond**. Heath and Maddy each give 0–10 in half-point steps. Beyond means whatever each reviewer wants. Never infer a score from a comment.
- Collect the restaurant name, city and state, visit date, bread type, and both sets of ratings. Resolve “tonight” and similar dates in the diner's local time. Ask about missing or ambiguous details together. If bread was served and the message omits its price status, ask **“Was the bread free or paid?”** Never assume free.
- Use `null` for skipped scores, not zero. If no bread was served, set `bread: null` and both `Bread` scores to `null`. If bread was served but someone skipped it, keep its type and free flag. Comments are optional per person. Preserve the diner's wording and omit `comment` when absent.
- Find the restaurant by name and location in `reviews/`. For a new place, create `reviews/<restaurant>-<city>.md` using [the example](examples/little-sunday.md) as the format. Use a quoted `YYYY-MM-DD` date. Keep the whole entry in the YAML frontmatter. The site computes the averages.
- Save the restaurant's official URL as `website` beside `location`. Use the diner's link or keep the existing one. If neither is available, look up the restaurant by name and location. Omit `website` if you can't confirm a match. Never copy the example URL or substitute a directory listing.
- Add a revisit to the same file's `visits` list. Keep older visits; only the newest date appears on the site. For a correction edit the matching visit. Don't duplicate the visit if the message repeats an existing review.
- Run `npm ci` if dependencies are missing, then `npm run check` and `npm run build`. Confirm the correct restaurant, scores and comments appear in the built index. Keep unrelated changes out of the review.
- Push to `main` only with the user's approval. GitHub Actions updates `gh-pages` and refreshes the site if Pages is enabled. Never edit `gh-pages` directly.
