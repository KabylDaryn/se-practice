# Site contribution guide

## Scope

This directory contains the source and generated HTML for Daryn's KBTU portfolio.
It includes Home, Projects, Exploring IT and Beyond Coding in Kazakh, Russian
and English. Edit shared layouts in templates/, localized text in translations/
and styles in assets/css/. Run build.py to regenerate the published pages.

## Build and preview

Run these commands from the repository root:

```powershell
python tsis-01\site\build.py
python -m http.server 8000 --directory tsis-01\site
```

Preview at <http://localhost:8000/>. The generated pages are committed as site
outputs; rebuild after editing a translation or template.

## Conventions

- Keep all changes for this site inside `tsis-01/site/`.
- Treat `templates/` and `translations/` as source; generated root and locale
  HTML files are outputs of `build.py`.
- Every translation file must have the same keys. Translate browser titles,
  descriptions, navigation, controls, feedback and page copy.
- Use only verified personal and project information. Do not invent project
  contributions, features, screenshots or test results.
- Keep navigation functional without JavaScript and keep filter behavior
  local to the browser.
- Use semantic HTML, responsive CSS, visible keyboard focus and no trackers,
  external fonts, paid services or private details.

## Acceptance criteria

- All four pages build in Kazakh, Russian and English with the correct
  document language and UTF-8 encoding.
- Language switching preserves the current page; regular page links work in
  every language.
- The title filter has localized no-results feedback and can restore the full
  list.
- Home has the full orange/apricot wave treatment; Projects has the small
  matching accent. Section links stack on mobile.
- The public GitHub link and privacy statement are present, and no
  unverified project material is added.
- The README build and preview commands work from the repository root.
