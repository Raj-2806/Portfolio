# Rajganesh B — Portfolio

Plain HTML + CSS + JavaScript. No build step, no dependencies, no paid services.

## Structure
index.html        page shell (hero + empty containers)
css/style.css     all styling (colors are CSS variables at the top)
js/data.js        ALL your content: name, links, skills, projects, etc.
js/main.js        rendering, hero intro animation, particle portrait
assets/           put profile.jpg here (optional)

## Run locally
Open index.html in a browser, or run `python3 -m http.server 8000` and visit http://localhost:8000

## Customize
1. Open js/data.js and replace email, linkedin, github (marked "<-- change"). Add repo URLs to each project.
2. Optional: save a photo as assets/profile.jpg (dark/plain background gives the best particle portrait). Without it, a built-in silhouette is used.
3. Optional contact form delivery: create a free form at formspree.io, paste its URL in `formEndpoint`. Left empty, the form opens the visitor's mail app.
4. Colors/fonts: edit the `:root` variables in css/style.css.

## Deploy free (pick one)
GitHub Pages -> yourname.github.io/repo
 1. Create a GitHub repo, upload all files (index.html at the root).
 2. Settings > Pages > Deploy from a branch > main / (root) > Save.
 3. Live in ~1 minute at https://<username>.github.io/<repo>/ (name the repo <username>.github.io for a clean URL).
Netlify Drop -> yourname.netlify.app: drag the unzipped folder onto app.netlify.com/drop, then rename the site in Site settings.
Cloudflare Pages -> yourname.pages.dev: Workers & Pages > Create > Upload assets, drop the folder.
