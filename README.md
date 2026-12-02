# Jordan Frye — Portfolio

Personal portfolio site for [Jordan Frye](https://github.com/jor0x), an entry-level IT and cybersecurity professional training at Per Scholas (Cybersecurity with AI Tools). The site is static HTML and CSS, with a small script for the mobile menu. There is no build step and no third-party trackers or font CDNs.

Live URL after GitHub Pages is enabled: `https://jor0x.github.io/`

## Files

- `index.html` — page content
- `style.css` — layout and theme
- `script.js` — mobile navigation only
- `favicon.svg` — site icon
- `Jordan_Frye_Resume.pdf` — resume download

## Publish on GitHub Pages

This folder is meant to be the root of a repository named `jor0x.github.io`.

1. Create a new public repository on GitHub named `jor0x.github.io` (under the `jor0x` account).
2. Push these files to the `main` branch at the repository root. Do not nest them in a subfolder.
3. In the repository, open **Settings → Pages**. Set the source to **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Wait a minute, then open `https://jor0x.github.io/`.

To preview locally before publishing:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080` in a browser.

## Updating the resume

Replace `Jordan_Frye_Resume.pdf` with a new one-page PDF that uses the same file name. The Download resume links on the site will keep working.

## Editing content

All visible text lives in `index.html`. Colors, spacing, and layout live in `style.css`. After you change a file, commit and push; GitHub Pages will republish the site.
