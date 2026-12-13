# Repository Guidelines

## Project Structure

NexTech Academy is a bilingual static site. Edit the root HTML file for the page you are changing, such as `programs.html` for course descriptions or `join.html` for applications. Shared navigation and footer markup live in `js/layout.js`. Check `js/config.js` when updating course or enquiry settings.

Use `css/styles.css` for design tokens and components and `css/fonts.css` for font declarations. Site images, logos, fonts, and social artwork live under `assets/`. Consult `docs/Brand-Design.md` for brand guidance and `NexTech Plans/` for original design and launch materials.

## Local Development and Deployment

Run `npx serve .` from the repository root and open the URL it prints. Alternatively, run `python -m http.server 8080` and visit `http://localhost:8080`. Use HTTP when testing Social Studio PNG exports. The site needs no compilation. Pushes to `main` trigger the GitHub Pages deployment in `.github/workflows/static.yml`.

## Coding Style and Localization

Match the existing two-space indentation and use lowercase, hyphenated CSS class names such as `site-header`. Reuse the custom properties in `css/styles.css` for colors, fonts, and spacing where available. The repository has no configured formatter or linter.

Write English source text in the markup. For translatable copy, add a scoped `data-i18n` key such as `nav.programs` and its Arabic translation in `js/i18n.js`.

## Testing

The repository has no automated test suite or coverage threshold. Preview each changed page at desktop and mobile widths. Toggle Arabic and check right-to-left navigation, text alignment, and wrapping. Exercise the affected interaction, such as opening the mobile menu, checking required form fields, or exporting a PNG from `studio.html`.

## Commits and Pull Requests

Follow the history’s usual pattern of a short, action-led subject, such as `Add`, `Update`, or `Rename` followed by the affected feature. In a pull request, identify the pages changed and the manual checks performed. Link a related issue when available and include screenshots for visible layout changes.
