# ClearText

Free, privacy-first browser text cleaner and Unicode inspector. No external services, accounts, or uploads.

## Run locally

Because the app uses JavaScript modules, serve it over HTTP instead of double-clicking the HTML file:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Automated tests

```bash
npm test
```

GitHub Actions runs the same tests on pushes and pull requests.

## Features
- Safe and aggressive cleaning
- Unicode inspector with code point counts
- Optional basic Markdown stripping
- Copy and TXT download
- Responsive UI and dark mode

## Deployment
Deploy the repository as a static site using GitHub Pages or Cloudflare Pages. No build step is needed; the root directory is the publish directory.

## Limitations
- Safe mode preserves joiners, directional marks, and other meaningful characters; it does not remove every possible invisible character.
- Aggressive mode can alter multilingual text and emoji.
- Markdown stripping is deliberately basic, not a complete Markdown-to-plain-text converter.
- Code-fence detection is basic and does not implement every Markdown fence edge case.
- Automated engine tests do not replace real browser testing.

## Documentation

- [Architecture and limitations](docs/ARCHITECTURE.md)
- [Testing and browser acceptance checklist](docs/TESTING.md)
- [GitHub and hosting deployment](docs/DEPLOYMENT.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)

## License

MIT. See [LICENSE](LICENSE).

## Cleaning options

All ten independently selectable checkboxes are included: hidden characters, non-breaking spaces, dashes, quotes, ellipsis, trailing whitespace, asterisks, Markdown headings, lookalike characters, and Unicode NFC normalization. The initial UI selection matches the supplied reference image (all checked). Disable lookalike conversion for Greek/Cyrillic content, and disable dash/quote normalization when typography matters. Safe mode preserves meaningful emoji joiners.

## Search visibility

See [SEO setup and Search Console checklist](docs/SEO.md). Search ranking and indexing are not guaranteed.
