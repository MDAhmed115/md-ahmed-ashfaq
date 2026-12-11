# Updating the portfolio

Everything shown on the site comes from `src/data/portfolioData.json`. You rarely need to touch the components.

## Add a new project (easiest)
    npm run add-project -- https://github.com/MDAhmed115/Your-Repo
This creates the project at the top of the list, downloads a logo and up to two screenshots from the repo's README into `public/projects/<id>/`, and fills in the stack and description. Then open `src/data/portfolioData.json` and replace the `TODO` fields (category, problem, architecture, impact).

Optional flags: `--id my-id` and `--title "My Title"`.

## Add a project by hand
Copy any object in `projects` and edit it. Useful fields:
- `logo`: path such as `/projects/<id>/logo.png` (omit for an automatic monogram)
- `images`: up to two screenshots, e.g. `["/projects/<id>/1.png"]` (put the files in `public/projects/<id>/`)
- `flow`: list of steps shown instead of a screenshot (good for workflows)
- `liveUrl`: set to `null` if there is no deployment (the Live build button hides)
- `featured`: `false` keeps it out of the Work section but still lists it in the CV

## Keep the Work section to your best
The Work section shows featured projects in file order, up to `site.maxFeatured` (default 6). New projects go to the top. When it gets long, set `featured: false` on older ones.

## Experience, skills, links
Edit `experience`, `skills` and `profile` in the same file. The CV page uses the same data.

## Deploy
Push to GitHub and import the repo in Vercel (framework: Vite). `vercel.json` already handles page refreshes.

## Education, leadership and the CV
`education`, `activities` (leadership), `certifications` (workshops and courses) and `hobbies` in the same JSON file feed both the Stack & Experience page and the CV. Add a new object to either list and it appears in both. The CV is not limited to one page.
When a semester ends, update the "Undergraduate Student" entry in `experience` (courses completed and current).

## Cursor
Cursor images (Simplify Dot 2 by dpcdpc11) are PNGs in `public/cursors/dark` and `public/cursors/light`, each in 32px and 64px (`@2x`). They are wired up at the top of `src/index.css`. The dark dot is used on light surfaces; add the class `dk-link` or `dk-move` to any new black element so it gets the light dot. Touch screens have no cursor.
