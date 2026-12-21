# Plot Launcher website — GitHub Pages

Upload the **contents** of this ZIP (not an enclosing folder) to your existing Plot Launcher repository root. In Settings → Pages, keep the existing main branch / root and domain plot.globin.dev. No DNS changes are needed. If your old website contains support.html, manually delete it in GitHub. If the previous website included changelog.html, delete that file too. This package contains no support/donation page or links.

## Add the Google Play link
Open **assets/config.js**. Paste your exact Google Play listing URL as the value of playStoreUrl, between the quotes, e.g. https://play.google.com/store/apps/details?id=YOUR_CONFIRMED_PACKAGE. Every download CTA automatically links there after you commit. Until then the CTAs say "Google Play · link pending" and do not link to an incorrect app. Add a real privacy contact email in the same file.

## Before publishing the policy
The latest accessible application source was build 14_49 (lib/main.dart and tests only, not the full Android or plugin implementation). The policy draft describes the code we could verify, including Open-Meteo weather requests and backup/export. Review the complete Android manifest, native methods, SDKs, dependency graph, telemetry, purchases, retention/deletion and data safety disclosures. Verify developer name and privacy contact. Replace the draft notices and unverified sections, add a final effective date, remove the noindex meta from privacy.html and terms.html after finalizing and include them in sitemap.xml. Do not submit draft legal pages to Play Console. All site previews are illustrations with sample data, not screenshots. Logo uses the supplied Plot logo design; swap assets/plot-icon.png if your final icon differs. The social preview uses the supplied Plot logo.

## Deploy
1. Extract the ZIP on your computer.
2. GitHub repository → Add file → Upload files.
3. Drag the root files and assets folder into the upload area. Check index.html is at the repository root. If you already set the Play Store link or contact, retain your existing assets/config.js.
4. Commit to the Pages publishing branch.
5. Verify the Actions deployment and visit https://plot.globin.dev/. Refresh with Ctrl+F5 if an older design is cached.
6. After privacy review, use https://plot.globin.dev/privacy.html in Play Console and in the app.

## Customize
- assets/config.js: Google Play URL and privacy contact.
- assets/style.css: design system and responsive layout.
- assets/themes.js: 20 palettes derived from the reviewed app source.
- widgets.html: searchable widget gallery.
- themes.html: interactive palette demo; index.html: compact theme and arrangement demo.
- privacy.html / terms.html: review and finalize.
- assets/plot-icon.png: icon and social preview.
- 404.html: error page.

No build step, external scripts, analytics, account forms, support page or package dependencies. The app itself is not included.

## Navigation
The main links are always visible on all pages, including narrow screens. The navigation uses HTML and CSS only and does not need a menu toggle or JavaScript.
