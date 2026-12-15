# Deployment

## GitHub

1. Sign in to GitHub as `sdeystack`.
2. Create an empty public repository named `cleartext` (do not pre-create a README).
3. From the project directory, run:

```bash
git remote add origin https://github.com/sdeystack/cleartext.git
git branch -M main
git push -u origin main
```

GitHub authentication is required; never paste a personal access token into a chat or commit it.

## Cloudflare Pages

Connect the GitHub repository to Cloudflare Pages. Select the `main` branch, no build command, and `/` as the output directory. Confirm that `index.html` and `cleaner.mjs` are both served. A custom domain is optional.

## GitHub Pages alternative

In the repository Settings > Pages, choose Deploy from a branch, `main`, root (`/`). JavaScript ES modules must be served over HTTP(S); opening `index.html` directly with a `file://` URL may not work.

## Release gate

Run automated tests, complete browser acceptance checklist, verify accessibility and Unicode edge cases, then enable public distribution.
