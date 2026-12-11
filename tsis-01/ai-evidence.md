# TSIS #01 — AI Evidence

At least **six** meaningful exchanges, together covering **planning, implementation, testing,
debugging, refactoring and review**. For each: the exact prompt and the **complete** response, pasted
unedited (a very long response may be cut only where you write `[... N lines of code omitted: the
file site/… as committed in <hash>]`), and your own evaluation.

Copy the block below for every further exchange: `## Exchange 7`, `## Exchange 8`, …

---

## Exchange 1

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | implementation |
| Tool and model | GitHub Copilot in VS Code, Agent mode. Model: not displayed. |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | Sections 2–4 of report.md and the four files in design/. The prompt required four pages in Kazakh, Russian and English, a language switch that preserves the current page, and a local project filter. Copilot was asked to edit only site/ and leave Git commits to me. |

### Prompt

```text
Build the first working version of my TSIS 01 portfolio in tsis-01/site/. Read sections 2–4 of tsis-01/report.md and the four design files in tsis-01/design/ first. Only edit site/. Leave Git commits and the report to me.

I am Daryn, an Information Systems student at KBTU. Create four pages: Home, Projects, Exploring IT and Beyond Coding. Home is a short introduction and menu with the heading “Daryn, so far.” Use a warm white background, graphite text, and orange and apricot waves along the bottom. On the Projects page, repeat the wave as a small accent under the heading. Use a horizontal layout on desktop and stack the section links on mobile.

Projects should introduce MatchUp, a coursework project with a sports venue directory, and StrikeZone, a 2D Unity prototype. Include a local title filter, a translated no-results message, and a way to restore the full list. Use original project screenshots if available. If they are missing, use text-only cards. Do not invent screenshots, features, personal contributions or test results.

Exploring IT should present business analysis as one of my interests. I am still exploring my career options. Beyond Coding should mention my interest in football. Link to my public GitHub profile at https://github.com/KabylDaryn and include a short privacy statement describing the actual behavior of the site.

Generate static HTML from shared templates and separate Kazakh, Russian and English translation files. Every page must work in all three languages. The language switch must preserve the current page. Translate the navigation, controls, feedback, page titles and descriptions. Set the correct HTML lang attribute and UTF-8 encoding. Navigation must work with JavaScript disabled.

Use semantic HTML, responsive CSS, visible keyboard focus and vanilla JavaScript for the filter. Use no paid services, trackers, external fonts, credentials or private information. Include site/README.md and site/AGENTS.md with build and preview commands, conventions and acceptance criteria. Generate the ready-to-serve pages as part of this first output. In your response, list the files created, the exact preview command, and any known limitations.
```

### Response

```text
Built the portfolio under tsis-01/site/ with shared templates, three translation files, responsive styling, a browser-local project filter, and 12 generated HTML pages.

Created files

Build and docs: build.py, README.md, AGENTS.md
Templates: layout.html, home.html, projects.html, text.html
Translations: en.json, kk.json, ru.json
Assets: site.css, projects.js
Generated English
```

### My evaluation

<!-- What was right, what was wrong, what you used, what you changed, how you verified it. Write below this line -->

---

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 5

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->

---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | |
| Tool and model | |
| Date | |
| Context given (files, requirements, constraints) | |

### Prompt

```text
(paste here)
```

### Response

```text
(paste here)
```

### My evaluation

<!-- Write below this line -->
