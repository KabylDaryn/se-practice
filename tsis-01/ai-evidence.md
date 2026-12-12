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
The implementation was successful overall. GitHub Copilot created the first working version of my portfolio with four pages, three language versions (Kazakh, Russian and English), shared HTML templates, responsive CSS and a JavaScript-based project filter.

The agent correctly followed most of my requirements. It used semantic HTML, vanilla JavaScript, separate translation files and a shared template structure. It also respected the instruction to edit only the `site/` directory and left Git commits and the report under my control.

I used the generated website as the starting point for further testing and review. The implementation provided the required structure and functionality, including MatchUp and StrikeZone project sections, business analysis interests, football interests and my GitHub link.

However, the initial response did not provide enough evidence to confirm that every acceptance criterion was satisfied. In particular, the language switching, translation accuracy, mobile layout and filter behavior still needed browser verification.

Overall, I accepted the implementation as a first working version, but not as a fully verified final product. Further testing was necessary before considering all requirements complete.
---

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
The testing phase was completed successfully. The AI agent executed all 24 language-switching tests for AC-04 and all 36 responsive layout tests for AC-05. All test cases passed with zero failures.

I consider the results reliable because the agent checked actual browser behavior rather than relying only on source code inspection. It verified language consistency, translated content, page navigation, responsive widths, horizontal overflow, and keyboard accessibility using Tab and Enter.

One positive aspect was that the agent initially encountered a technical error with the `URL` object but adjusted the Playwright script and successfully completed the tests. It also respected the requirement to leave source files unchanged.

However, the evaluation could be improved by including screenshots or saved browser logs as additional evidence. Overall, I consider the testing successful, and both acceptance criteria (AC-04 and AC-05) can be marked as PASS.
These tests ran on localhost. After deployment, I still need to verify HTTPS, asset loading and language switching on the public InfinityFree site
---

## Exchange 3

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | review |
| Tool and model | GitHub Copilot in VS Code, Agent mode. Model: not displayed. |
| Date | 2026-12-11 |
| Context given (files, requirements, constraints) | I gave Copilot sections 2.2, 2.3 and 7 of report.md, site/AGENTS.md and the current CP4 changes. I asked it to review the portfolio against the acceptance criteria, explain the evidence for each finding and leave all files unchanged. |


### Prompt

```text
Review my current TSIS 01 portfolio as a code reviewer. Read tsis-01/report.md sections 2.2, 2.3 and 7, plus site/AGENTS.md. Inspect the local working tree, including the current CP4 changes in site/build.py, templates, translations, CSS, JavaScript and generated HTML.

Check the implementation against the actual requirements and acceptance criteria. Focus on language-preserving navigation, translated metadata and image alt text, keyboard accessibility, responsive layout, project filtering, security and maintainability.

Return a numbered list of findings. For each finding, give the relevant requirement or AC, the file or page, the evidence you observed, a suggested action and a verification step I can repeat. Distinguish checks you ran from conclusions based on reading the source. If you cannot verify something locally, say so. Leave all files unchanged.
```

### Response

```text
I’ve completed the local runtime pass; I’m stopping the preview server and consolidating only reproducible findings.


## Findings

1. **Project requirement not implemented completely — FR-02 / AC-02**
   - **Page:** `Projects`
   - **Evidence observed:** Both project cards describe the projects, but neither describes the author’s individual contribution or this portfolio’s implementation and test process. The project data in `en.json`, `kk.json`, and `ru.json` contains only descriptions and alt text. `build.py` renders only those fields.
   - **Evidence type:** Source conclusion.
   - **Action:** Add and translate verified contribution text for MatchUp and StrikeZone, plus a short portfolio build/testing note.
   - **Verification:** Search every project card for contribution, build, and test information. Repeat in `kk`, `ru`, and `en`.

2. **Public HTTPS and asset-loading requirements remain unverified — NFR-05 / FR-01–FR-08**
   - **Page:** All published pages
   - **Evidence observed:** `report.md` explicitly lists public HTTPS verification as pending. No public URL or deployed evidence is present.
   - **Evidence type:** Source conclusion; deployment could not be run locally.
   - **Action:** Deploy a final commit, then test every page and asset over HTTPS, checking the browser Network and Console panels for mixed-content errors.
   - **Verification:** Open each of the 12 pages by HTTPS and confirm HTTP 200 responses and zero mixed-content or failed-asset messages.

3. **Acceptance and launch traceability is incomplete — AC-01–AC-08 / section 7**
   - **File:** `report.md`
   - **Evidence observed:** The acceptance table leaves AC-01, AC-04, AC-05, AC-06, and AC-08 without complete traceability or results. The report has no peer test, deployed-site test, launch record, or agentic-review decisions. The local course checker confirmed these omissions.
   - **Evidence type:** Check executed locally.
   - **Action:** Complete the matrix with actual test IDs and PASS/FAIL results, add peer-test evidence, and record the deployed release fields.
   - **Verification:** Run `python tsis-01/tests/check_tsis.py --json` and confirm the L4, L9–L15 failures are resolved.

4. **Submission metadata is not launch-ready — report §§7.5, 9**
   - **File:** `submission.yml`
   - **Evidence observed:** Student identity, GitHub identity, assistant model, HTTPS URL, commit, release tag, launch date, honesty answers, and review findings are incomplete or absent. The validator reported 13 failures.
   - **Evidence type:** Check executed locally.
   - **Action:** Complete only verified deployment and identity information; do not invent a commit, URL, or test result.
   - **Verification:** Run `cd tsis-01; python tests/validate_submission.py` and require all D1–D14 checks to pass.

## Checks that passed locally

- **Ran:** The build command successfully regenerated all 12 pages.
- **Ran:** Translation key validation passed.
- **Ran:** The course checker passed W1–W6, D1–D2, and W3 privacy scanning.
- **Ran:** Playwright-style local checks found no horizontal overflow at 320, 390, or 1440 px across all 12 pages.
- **Ran:** English, Kazakh, and Russian filters passed basic matching, no-results, reset, and localized metadata checks.
- **Ran:** Tab traversal exposed visible focus indicators on links and the filter input.
- **Ran:** Browser snapshot confirmed each image has localized alt text and the GitHub link has the expected destination.
- **Source conclusion:** Navigation and language URLs appear to preserve the current page for all 12 routes.
- **Not verified:** Public HTTPS, InfinityFree behavior, cache-disabled byte transfer, real mobile devices, Edge/Firefox compatibility, and independent peer testing.
```

### My evaluation

<!-- Write below this line -->
The most useful finding was that the project cards described MatchUp and StrikeZone but gave little detail about my own work. I revised them to explain the Add Field feature I built and the character and weapon animations I worked on in Unity.
---

## Exchange 4

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | debugging |
| Tool and model | GitHub Copilot in VS Code, Agent mode. Model: not displayed. |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | I provided the translation error from site/build.py and the Beyond Coding paragraph counts: six in English, five in Kazakh and six in Russian. I asked Copilot to inspect load_translations and give me a command that identifies the mismatched JSON path without editing files. |

### Prompt

```text
Review the earlier portfolio build failure: ValueError: Translation keys in kk.json do not match en.json. Inspect the current load_translations function in tsis-01/site/build.py. At the time of the failure, Beyond Coding had six paragraphs in English and Russian but five in Kazakh. Explain whether that difference alone could trigger the error in this implementation. Give me a PowerShell or Python command that identifies the exact mismatched JSON path if the error happens again. Leave the files unchanged.
```

### Response

```text
Yes. In the current `load_translations`, `keys()` recursively processes **every** list item (`return [keys(item) for item in value]`). So six paragraph strings become six `None` entries and five become five; those structures differ. With English as the reference and Kazakh checked first, that alone would raise the reported `ValueError` for `kk.json`.

I ran the current loader: it passes now, and the current English, Kazakh, and Russian Beyond Coding pages each have five paragraphs. I also tested the six-versus-five case in memory; its key structures compare unequal.

From the repository root, run this PowerShell command to report mismatched paths. It compares structure like `keys()` does, ignoring scalar text differences:

``powershell
@'
import json
from pathlib import Path

root = Path.cwd() / "tsis-01" / "site" / "translations"

def kind(value):
    if isinstance(value, dict):
        return "object"
    if isinstance(value, list):
        return "array"
    return "scalar"

def differences(reference, candidate, locale, path="$", out=None):
    if out is None:
        out = []
    if isinstance(reference, dict):
        if not isinstance(candidate, dict):
            out.append(f"{path}: en.json is object, {locale}.json is {kind(candidate)}")
            return out
        for key in sorted(reference.keys() | candidate.keys()):
            child = f"{path}.{key}"
            if key not in reference:
                out.append(f"{child}: only in {locale}.json")
            elif key not in candidate:
                out.append(f"{child}: missing from {locale}.json")
            else:
                differences(reference[key], candidate[key], locale, child, out)
    elif isinstance(reference, list):
        if not isinstance(candidate, list):
            out.append(f"{path}: en.json is array, {locale}.json is {kind(candidate)}")
            return out
        if len(reference) != len(candidate):
            out.append(f"{path}: array length en.json={len(reference)}, {locale}.json={len(candidate)}")
        for index in range(max(len(reference), len(candidate))):
            child = f"{path}[{index}]"
            if index >= len(reference):
                out.append(f"{child}: only in {locale}.json")
            elif index >= len(candidate):
                out.append(f"{child}: missing from {locale}.json")
            else:
                differences(reference[index], candidate[index], locale, child, out)
    elif isinstance(candidate, (dict, list)):
        out.append(f"{path}: en.json is scalar, {locale}.json is {kind(candidate)}")
    return out

en = json.loads((root / "en.json").read_text(encoding="utf-8"))
for locale in ("kk", "ru"):
    other = json.loads((root / f"{locale}.json").read_text(encoding="utf-8"))
    found = differences(en, other, locale)
    if found:
        print(f"{locale}.json:")
        print("\n".join(f"  {line}" for line in found))
    else:
        print(f"{locale}.json: structure matches en.json")
'@ | python -
``

For the described mismatch, it would report `$.pages.beyond.paragraphs` with lengths 6 and 5, plus `$.pages.beyond.paragraphs[5]` as missing from `kk.json`. I ran the command against the current files; both locales report that their structure matches English. No files were changed.
```

### My evaluation

<!-- Write below this line -->
I understood why the build reported a translation-key error even though the paragraph keys had the same name. The validator also compares list lengths. Seeing the exact path, $.pages.beyond.paragraphs, made it clear where to look in the Kazakh translation.
---

## Exchange 5
| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | refactoring |
| Tool and model | GitHub Copilot in VS Code, Agent mode. Model: not displayed. |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | I asked Copilot to inspect render_projects in site/build.py and propose a small change to improve readability. The generated HTML, screenshot paths, translated alt text and project filter had to keep working in all three languages. I requested a before-and-after example and verification steps without applying the change. |

### Prompt

```text
Inspect render_projects in tsis-01/site/build.py and propose one small refactor that improves readability while preserving the generated HTML. Show the exact before-and-after code for the part you would change. Explain how I can verify that image paths, translated alt text and project filtering still work in all three languages. Leave the files unchanged so I can evaluate the proposal first.
```

### Response

```text
A small readability refactor would move the optional screenshot markup into a helper, keeping `render_projects` focused on building project cards. In the current `build.py`, escaping and the image markup can stay exactly the same.

**Before** — the image-rendering part of `render_projects`:

``python
        filename = PROJECT_SCREENSHOTS.get(name)

        image = ""
        if filename:
            src = escape(f"{asset_prefix}assets/images/{filename}")
            alt = escape(project["imageAlt"])
            image = (
                f'<img class="project-screenshot" '
                f'src="{src}" alt="{alt}">'
            )
``

**Proposed after** — add this helper, then replace that block with one call:

``python
def render_project_image(project, asset_prefix):
    filename = PROJECT_SCREENSHOTS.get(project["title"])
    if not filename:
        return ""

    src = escape(f"{asset_prefix}assets/images/{filename}")
    alt = escape(project["imageAlt"])
    return (
        f'<img class="project-screenshot" '
        f'src="{src}" alt="{alt}">'
    )


def render_projects(content, asset_prefix):
    cards = []

    for project in content["projects"]:
        name = project["title"]
        title = escape(name)
        description = escape(project["description"])
        image = render_project_image(project, asset_prefix)
``

The helper uses the same screenshot mapping, escaping, and image markup; the card’s title and `data-project-title` remain unchanged. So the generated HTML should be identical.

To verify after applying it, record hashes for the three generated Projects pages, rebuild, and compare the hashes:

``powershell
Get-FileHash tsis-01\site\projects.html, tsis-01\site\kk\projects.html, tsis-01\site\ru\projects.html -Algorithm SHA256
python tsis-01\site\build.py
Get-FileHash tsis-01\site\projects.html, tsis-01\site\kk\projects.html, tsis-01\site\ru\projects.html -Algorithm SHA256
``
Then check those pages’ image `src` values and compare each `alt` to its language’s `imageAlt` in `en.json`, `kk.json`, and `ru.json`. Finally, in each language, search `StrikeZone` (only that card should remain), search `zzz` (localized no-results message should appear), then reset (both cards should return). The filtering behavior is in `projects.js`.

I have not applied the proposal; files remain unchanged.
```
### My evaluation

<!-- Write below this line -->
Moving the screenshot markup into a helper would make the project-card loop easier to read. I would check the change by rebuilding all three language versions and comparing the generated HTML. In this exchange, I reviewed the proposal and left the code unchanged.
---

## Exchange 6

| | |
| --- | --- |
| Phase (planning / implementation / testing / debugging / refactoring / review) | planning |
| Tool and model | GitHub Copilot in VS Code, Agent mode. Model: not displayed. |
| Date | 2026-12-12 |
| Context given (files, requirements, constraints) | I gave Copilot report.md, ai-evidence.md, submission.yml and the checker result of 25 passed, 1 failed and 0 errors. I asked it to plan the remaining work on A1, submission validation and final Git checks, and to leave the files unchanged. |
### Prompt

```text
Read tsis-01/report.md, tsis-01/ai-evidence.md and tsis-01/submission.yml. Plan the remaining steps for my final submission using the latest checker result of 25 passed, 1 failed and 0 errors. Prioritize the outstanding A1 evidence, validation of submission.yml and the final Git checks. Distinguish what is already complete from what still needs verification. Leave all files unchanged.
```

### Response

```text
## Already complete

- The latest course checker run is **25 PASS, 1 FAIL, 0 ERROR**. Its sole failure is **A1**: only 2 complete AI exchanges; it requires 6 and all six phases. The checker identifies planning, debugging, refactoring and review as uncovered.
- `report.md` records the requirements, tests, peer test, review decisions, deployment and a 505-word reflection. The deployed checks in §9.2 are all marked PASS.
- Git HEAD is `5abe339`; tag `tsis-01-release` points to that commit. The branch is tracking `origin/tsis-01`.
- In `submission.yml`, D1 and D13 currently pass: schema/assignment and the three review findings are present.

## Remaining steps, in priority order

1. **Complete A1 evidence in `ai-evidence.md`.** The checker requires phase, tool, date, context, a prompt of at least 10 words, a response of at least 30 words, and a personal evaluation of at least 20 words for each complete exchange. Keep the two exchanges the checker already counts as complete; complete genuine records for planning, debugging, refactoring and review. Use actual dates/tool details and your own evaluations—don’t fill gaps by guessing. There is also a duplicated `## Exchange 2` heading; remove the duplicate when editing, since the checker splits exchanges at each such heading and its incomplete-exchange numbers are consequently offset.
2. **Bring the report’s known-fail record into line.** §9.3 is blank, but A1 currently fails. Record `A1` and its reason while that failure remains; after a clean checker run, record `none`.
3. **Finish submission metadata using verified facts.** The separate validator currently reports **2 PASS, 12 FAIL**. Student name/group/ID/GitHub, assistant tool/model, counts, checker numbers/commit, and honesty answers are blank; `known_fails` is currently `[]` despite A1 failing. The submission’s `site.final_commit` is `0e25496`, while report §9.1 and current HEAD say `5abe339`. Confirm the correct deployed commit and reconcile it. Fill personal declarations and honesty fields yourself; don’t infer them.
4. **Rerun the checks after the evidence is complete.** From `tsis-01`, run:
   ``powershell
   python tests\check_tsis.py --json
   python tests\validate_submission.py
   ``
   Copy the final measured counts and commit into `submission.yml`; set `known_fails` to the actual remaining IDs. Confirm the report’s §9.3 agrees. The validator also requires the counts and checker result to match a run made now.
5. **Do final Git checks and stage selectively.** The worktree currently has modified `report.md` and `ai-evidence.md`, untracked `submission.yml`, and other untracked items including `node_modules/`, `sis-04/`, `sis-05/`, and `week-09/` through `week-11/`. Review `git status --short`, `git diff --check`, the intended TSIS diff, `git rev-parse --short HEAD`, and the release tag target. Stage only the intended TSIS submission files—avoid `git add -A`—then verify the final status and commit.

No files were changed during this review or the checker/validator runs.
```

### My evaluation

<!-- Write below this line -->
The plan clarified why I still had work to do after 25 of 26 checks passed. The project checker and the submission validator check different things. It makes sense to finish the evidence first, then rerun both tools so the counts in submission.yml match the final results.