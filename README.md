# Who gets the warning: wildfire alerts in Los Angeles

CWP 295 final project site. Plain HTML, CSS and a little JavaScript, with no build step.

- `index.html`: all the text. Each section starts with an `EDIT:` comment.
- `style.css`: the only stylesheet.
- `map.js`: the map in Figure 1 (marker text is near the bottom).

Search `index.html` and `map.js` for `[` to find every placeholder (`[TODO]`, `[ADD SOURCE]`, `[REPLACE WITH REAL ALERT TEXT]`, ...).
They're highlighted yellow on the page. When they're all filled in, delete the `.todo` rule in `style.css`.

## Preview

```bash
cd ~/Fires-In-LA
python3 -m http.server 8000
```
Then open http://localhost:8000. You can also double-click `index.html`.

## Publish

**GitHub Pages:** push this folder to a public repo named `Fires-In-LA`. Then go to Settings → Pages,
choose "Deploy from a branch", pick `main` and `/ (root)`, and save. The site appears at
`https://<username>.github.io/Fires-In-LA/` in a minute or two.

**Netlify Drop (no account setup needed to try):** go to https://app.netlify.com/drop and drag the
`Fires-In-LA` folder onto the page. It gives you a public link right away. Create a free account to keep it.
