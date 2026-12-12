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
### My Evaluation

The implementation was successful overall. GitHub Copilot created the first working version of my portfolio with four pages, three language versions (Kazakh, Russian and English), shared HTML templates, responsive CSS and a JavaScript-based project filter.

The agent correctly followed most of my requirements. It used semantic HTML, vanilla JavaScript, separate translation files and a shared template structure. It also respected the instruction to edit only the `site/` directory and left Git commits and the report under my control.

I used the generated website as the starting point for further testing and review. The implementation provided the required structure and functionality, including MatchUp and StrikeZone project sections, business analysis interests, football interests and my GitHub link.

However, the initial response did not provide enough evidence to confirm that every acceptance criterion was satisfied. In particular, the language switching, translation accuracy, mobile layout and filter behavior still needed browser verification.

Overall, I accepted the implementation as a first working version, but not as a fully verified final product. Further testing was necessary before considering all requirements complete.
---

## Exchange 2

## Exchange 2

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | testing |
| Tool and model | GitHub Copilot in VS Code with Playwright. Model: not displayed. |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | The current build at http://localhost:8000, the en/kk/ru translation files, AC-04 for language switching and AC-05 for responsive layout. The agent was asked to run browser checks, report measured results and leave source files unchanged. |

### Prompt

```text
Run a local browser verification for AC-04 and AC-05 against http://localhost:8000. Use the current built site and the existing browser automation available in this workspace. Leave the source files unchanged.

AC-04: Start from each of the four pages in each language (en, kk, ru). Click each of the two other language links and verify that the destination is the same logical page in the selected language. Compare the rendered html lang, h1, document title, meta description and navigation labels against that language's JSON file. This gives 24 language transitions.

AC-05: Open all 12 pages at viewport widths 320, 390 and 1440 CSS pixels. For each of the 36 cases, measure scrollWidth and clientWidth. Check that every main navigation link and language switch is visible, fits horizontally and can be reached and activated.

Return separate results for AC-04 and AC-05: cases executed, cases passed, exact failing URLs and observations. Include the actual browser output or a compact results table. Mark anything you could not execute as NOT RUN. Do not edit the report or commit.
```

### Response

```text
## AC-04 — Language-preserving navigation

**Executed: 24 transitions; passed: 24; failed: 0.** From each page in each source language, I clicked both other language links. At each destination I checked the URL, rendered `html lang`, `h1`, document title, meta description, and all four main-navigation labels against that locale’s JSON translation file.

| Starting locale/page | Clicked destinations | Result |
|---|---|---|
| en / Home | kk, ru | 2/2 PASS |
| en / Projects | kk, ru | 2/2 PASS |
| en / Exploring IT | kk, ru | 2/2 PASS |
| en / Beyond Coding | kk, ru | 2/2 PASS |
| kk / Home | en, ru | 2/2 PASS |
| kk / Projects | en, ru | 2/2 PASS |
| kk / Exploring IT | en, ru | 2/2 PASS |
| kk / Beyond Coding | en, ru | 2/2 PASS |
| ru / Home | en, kk | 2/2 PASS |
| ru / Projects | en, kk | 2/2 PASS |
| ru / Exploring IT | en, kk | 2/2 PASS |
| ru / Beyond Coding | en, kk | 2/2 PASS |

**Failing URLs and observations:** None. **NOT RUN:** None.  
**Compared against:** `en.json`, `kk.json`, `ru.json`.

## AC-05 — Responsive layout and navigation controls

**Executed: 36 page/viewport cases; passed: 36; failed: 0.** For every case, the browser measured document `scrollWidth` and `clientWidth`, checked all 7 language/main-navigation links were visible and fit horizontally, then used Tab and Enter to reach and activate each link. All 252 link activations reached the expected destination.

| Locale/page | 320 px scroll/client | 390 px scroll/client | 1440 px scroll/client |
|---|---:|---:|---:|
| en / Home | 305/305 | 375/375 | 1425/1425 |
| en / Projects | 305/305 | 375/375 | 1425/1425 |
| en / Exploring IT | 305/305 | 375/375 | 1440/1440 |
| en / Beyond Coding | 305/305 | 375/375 | 1440/1440 |
| kk / Home | 305/305 | 375/375 | 1425/1425 |
| kk / Projects | 305/305 | 375/375 | 1425/1425 |
| kk / Exploring IT | 305/305 | 375/375 | 1440/1440 |
| kk / Beyond Coding | 305/305 | 375/375 | 1440/1440 |
| ru / Home | 305/305 | 375/375 | 1425/1425 |
| ru / Projects | 305/305 | 375/375 | 1425/1425 |
| ru / Exploring IT | 305/305 | 375/375 | 1440/1440 |
| ru / Beyond Coding | 305/305 | 375/375 | 1440/1440 |

At 320 and 390 px, the browser’s `clientWidth` was 15 px less than the requested viewport width; in every case `scrollWidth` equaled `clientWidth`, and navigation controls fit within the requested viewport.

**Failing URLs and observations:** None. **NOT RUN:** None.

Browser output summary: `AC-04 executed=24 passed=24 failed=0`; `AC-05 executed=36 passed=36 failed=0`. No source files were edited.
```

### My evaluation

<!-- Write below this line -->
### My Evaluation

The testing phase was completed successfully. The AI agent executed all 24 language-switching tests for AC-04 and all 36 responsive layout tests for AC-05. All test cases passed with zero failures.

I consider the results reliable because the agent checked actual browser behavior rather than relying only on source code inspection. It verified language consistency, translated content, page navigation, responsive widths, horizontal overflow, and keyboard accessibility using Tab and Enter.

One positive aspect was that the agent initially encountered a technical error with the `URL` object but adjusted the Playwright script and successfully completed the tests. It also respected the requirement to leave source files unchanged.

However, the evaluation could be improved by including screenshots or saved browser logs as additional evidence. Overall, I consider the testing successful, and both acceptance criteria (AC-04 and AC-05) can be marked as PASS.
These tests ran on localhost. After deployment, I still need to verify HTTPS, asset loading and language switching on the public InfinityFree site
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
