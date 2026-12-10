# TSIS 01 portfolio site

Static, three-language portfolio pages generated from shared HTML templates and
Kazakh, Russian and English translation files. The generated HTML is included
in this directory and is ready to serve.

## Build

From the repository root, run:

```powershell
python tsis-01\site\build.py
```

The standard-library Python build script checks that all translations have the
same keys and writes the English pages at the site root and Kazakh and Russian
pages in `kk/` and `ru/`.

## Preview

From the repository root, run:

```powershell
python -m http.server 8000 --directory tsis-01\site
```

Open <http://localhost:8000/>. Stop the server with Ctrl+C.

## Conventions

- Edit `translations/kk.json`, `translations/ru.json` and
  `translations/en.json` for user-facing copy; keep their keys and shapes in
  sync.
- Edit the shared files in `templates/`, `assets/css/site.css` and
  `assets/js/projects.js` for layout, styling and filtering.
- Do not edit generated HTML by hand. Re-run the build after changing sources.
- Keep project claims limited to confirmed information; add images only when
  original project screenshots are available and reviewed.
- Use semantic HTML, keyboard-visible focus, responsive layouts and no
  third-party trackers, fonts or services.

## Acceptance criteria

- There are Home, Projects, Exploring IT and Beyond Coding pages in all three
  languages, with correct UTF-8 and `lang` attributes.
- Language links open the same page in the selected language; page navigation
  and content remain usable with JavaScript disabled.
- Projects can be filtered by title; an unmatched query shows localized
  feedback and the clear control restores both cards.
- The Home and Projects page decorations use the orange and apricot waves.
- Layout fits narrow mobile screens without horizontal overflow, and links,
  language controls and filter controls are keyboard operable with visible
  focus.
- The GitHub destination and privacy statement match the site's behavior.
- `python tsis-01\site\build.py` succeeds and the generated pages are ready to
  serve.
