# KINGVAN Technology Website

Static marketing website for **KINGVAN TECHNOLOGY CO., LTD.**, a manufacturer of automatic laser marking machines for thermal insulation strips.

- Production site: <https://kingvanlaser.com>
- Repository: <https://github.com/komalkenny-create/kingvanlaser-website>
- Hosting: GitHub Pages, publishing from the `master` branch root
- Custom domain: `kingvanlaser.com` (see `CNAME`)

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Homepage |
| `about.html`, `faq.html` | Company and FAQ pages |
| `product-1.html` to `product-4.html` | Product pages and spec-sheet downloads |
| `blog.html`, `news.html` | Article listing pages |
| `style.css`, `script.js` | Shared styles and interactions |
| `sitemap.xml`, `robots.txt` | SEO files |

There is no build step. Open the files directly or serve the repository root with any static file server.

## Local preview

```powershell
python -m http.server 8788
```

Then open <http://127.0.0.1:8788/>.

## Deployment

1. Commit and push to `master`.
2. GitHub Pages rebuilds automatically.
3. Verify <https://kingvanlaser.com> and <https://www.kingvanlaser.com> after the build completes.

## Changelog

### 2026-12-13

#### HTTPS and GitHub Pages

- Re-saved the `kingvanlaser.com` custom domain in Pages and requested a certificate covering both the apex domain and `www.kingvanlaser.com`.
- Enabled **Enforce HTTPS** after the new certificate was approved.
- `www.kingvanlaser.com` is configured as a Pages alias and redirects to the apex domain over HTTPS.

#### Product pages

- Fixed text corruption across the four product pages:
  - `U+5364` to `±` (6 occurrences)
  - the `U+9225 U+FFFD` sequence to `—` (18 occurrences)
  - the `U+922B U+FFFD` sequence to `→` (12 occurrences)
- Removed broken `??` / `???` icon placeholders and restored check-mark bullets.
- Repaired the four spec-sheet download links to point to the real `.doc` files.

#### Encoding

- Removed the BOM artifact from `index.html` and swept all HTML files for byte-order marks.
- All 48 HTML pages now start directly with `<!DOCTYPE html>` and contain no BOM or replacement characters.

#### SEO

- Expanded `sitemap.xml` from 10 to 28 URLs: the 8 newest existing blog posts, 9 news posts, and `faq.html`.
- Replaced placeholder `lastmod` values with actual publication or modification dates.
- Added `FAQPage` JSON-LD schema to `faq.html`.

#### Link maintenance

- Fixed 52 broken `../LOGO.png` paths on article pages.
- Updated 12 legacy news pages to use current navigation targets and removed a missing stylesheet reference.
- Removed or repointed links to unpublished articles and added noindex redirects for five retired article URLs; the internal link audit now reports zero dead targets.

#### Registration removal

- Deleted `signin.html`, `signup.html`, and `dashboard.html`.
- Removed the Sign In / Sign Up buttons from 34 pages.
- Removed the homepage Sign In / Sign Up modals and their JavaScript handlers.
- Removed unused authentication CSS and the Firebase setup documents.
- Removed the retired account URLs from `robots.txt`.
