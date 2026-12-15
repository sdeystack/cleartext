# Architecture

ClearText is a static, client-side website. `index.html` provides the interface, while `cleaner.mjs` exports pure `clean()` and `inspect()` functions. No backend, authentication, database, third-party script, or external API is required.

## Data flow

1. The user pastes text into a textarea.
2. `inspect()` counts selected Unicode format and whitespace code points in the original text.
3. `clean()` normalizes text according to the selected mode and optional Markdown setting.
4. The result remains in the browser and may be copied or downloaded.

## Cleaning behavior

- Safe mode removes U+200B and U+FEFF, normalizes nonbreaking spaces, Windows line endings, and redundant whitespace outside fenced code blocks.
- Safe mode preserves joiners, direction controls, and Markdown unless the user selects Markdown stripping.
- Aggressive mode removes additional format characters; it is potentially destructive for complex scripts and emoji.
- The inspector is diagnostic, not a security scanner. It does not enumerate every possible suspicious Unicode character.

## Known limitations

- The optional Markdown stripper handles only common headings, emphasis, and inline code. It is not a full CommonMark parser.
- Fence handling is approximate; nested or mismatched fences may be treated imperfectly.
- Whitespace normalization can alter intentional spacing in prose, tables, or aligned content.
- Bidirectional controls may be meaningful in right-to-left languages.
- No guarantee is made that cleaned text is undetectable as AI-generated or safe from every Unicode spoofing technique.

## Ten-option control panel

The UI exposes ten independently configurable transformations. All ten are initially checked to match the reference design. Lookalike conversion intentionally covers only a limited set of Greek and Cyrillic confusables, not the complete Unicode confusables database. NFC normalization preserves canonical equivalence; it does not perform compatibility folding (NFKC). For multilingual documents, uncheck lookalikes and review results carefully.
