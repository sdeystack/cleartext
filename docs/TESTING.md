# Testing and quality assurance

## Automated regression tests

Run `npm test` (Node.js 22+ recommended). The Node built-in test runner executes `tests/cleaner.test.mjs`. GitHub Actions runs this command on pushes and pull requests.

Coverage includes zero-width spaces, BOM, nonbreaking spaces, line endings, repeated spaces, emoji and Indic joiner preservation, aggressive controls removal, inspector counts, Markdown handling, fenced code preservation, empty input, invalid options, literal HTML and idempotence.

## Manual browser acceptance checklist

Serve the project with `npm run serve`, then open `http://localhost:8000` in Chrome, Edge, Firefox and Safari where available.

- [ ] Paste sample text and confirm inspector counts and cleaned output.
- [ ] Toggle Safe/Aggressive and verify emoji preservation vs removal of joiners.
- [ ] Toggle Markdown stripping and verify headings and emphasis.
- [ ] Copy the output and paste into another application.
- [ ] Download the TXT file and verify UTF-8 content.
- [ ] Clear and re-enter text; check status updates.
- [ ] Test narrow mobile widths, keyboard focus, and dark mode.
- [ ] Verify no requests transmit the pasted text in browser network tools.

Automated unit tests are not a substitute for this manual verification. Browser checks have not yet been certified as complete.
