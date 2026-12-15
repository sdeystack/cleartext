# SEO implementation and launch checklist

Canonical public URL: https://sdeystack.github.io/cleartext/

## Included

- Descriptive HTML title and meta description
- Canonical URL and robots meta tag
- Open Graph and Twitter summary metadata
- JSON-LD `WebApplication` structured data with free pricing
- Visible explanatory content and FAQ answers (not fabricated review snippets)
- `robots.txt` and `sitemap.xml`

## Important GitHub Pages caveat

GitHub Pages project sites are served under `/cleartext/`. The repository's `robots.txt` at `/cleartext/robots.txt` is **not** the domain-root `https://sdeystack.github.io/robots.txt` used by standard crawlers. Treat it as documentation, not as an effective root robots policy. The sitemap is reachable at `/cleartext/sitemap.xml` and should be submitted directly in Google Search Console.

## Manual Google Search Console authorization

1. Sign into https://search.google.com/search-console/ with your own Google account.
2. Add a **URL-prefix** property: `https://sdeystack.github.io/cleartext/` (not a domain property for `github.io`).
3. Complete Google's offered verification method. If HTML tag verification is offered, insert the exact Google-provided token in the page head, commit and push, and then click Verify. Never invent a verification token.
4. Submit `https://sdeystack.github.io/cleartext/sitemap.xml` in Sitemaps.
5. Use URL Inspection on the canonical homepage and request indexing if appropriate.
6. Monitor indexed pages, queries, impressions, CTR, and average position. Indexing and first-page ranking are not guaranteed.

## Validation before publishing

- Run `npm test`.
- Check live HTTP status, canonical URL, sitemap XML and structured data after deployment.
- Run Lighthouse/PageSpeed Insights and Google Rich Results Test where applicable.
- Verify the visible FAQ matches real product behavior and does not promise comprehensive confusable detection.
- Do not add fake reviews, ratings, traffic claims or AI-detector promises.
