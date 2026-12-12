# TSIS #01 — Report: Vibe-Coded Personal Website

**Name:**Kabyl Daryn
**Group:**Monday 16:00-19:00
**Date:**07-12-2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
---

## 1. Setup

| | |
| --- | --- |
| Vibe-coding platform and plan (`free` and its name) | Planning: ChatGPT Plus. Free platform for prototype generation: to be selected before CP3. |
| Assistant (tool) | Codex in ChatGPT for planning. |
| Exact model (with its version, or `not displayed`) | not displayed |
| Stack (HTML/CSS/JS, PHP, React…, and any CSS framework) | Planned: HTML, CSS and vanilla JavaScript, without a CSS framework. |
| Languages of the site (Kazakh, Russian, English; a mother tongue in place of one: say which) | Kazakh (`kk`), Russian (`ru`) and English (`en`). |
| Hosting (InfinityFree, the subdomain) | InfinityFree free hosting. The HTTPS subdomain will be recorded after deployment. |

---

## 2. Task 1 — requirements baseline and Agile plan

### 2.1 Baseline

| | |
| --- | --- |
| Target audience | KBTU classmates, instructors and visitors interested in my work. |
| User goals | Learn what I study, explore a project and find my GitHub profile in a preferred language. |
| Scope | A multilingual portfolio with a home menu, a searchable Projects page featuring MatchUp and StrikeZone, an Exploring IT page about career interests, and a Beyond Coding page about football. |
| Constraints | Support Kazakh, Russian and English on desktop and mobile. Deploy over HTTPS on a free InfinityFree subdomain. |
| Risks | Switching languages could lose the current page. Longer translated labels could overflow on small screens. A project description could accidentally expose private information. |
| Exclusions | No student ID, grades, personal documents, home address or phone number. No visitor accounts or private uploads. |

### 2.2 Requirements

At least 8 functional requirements:

| ID | Functional requirement |
| --- | --- |
| FR-01 | Home shall introduce my studies at KBTU and link to Projects, Exploring IT and Beyond Coding. |
| FR-02 | Projects shall present MatchUp and StrikeZone, describe my contribution to each, and include a short note on how this portfolio was built and tested. |
| FR-03 | Visitors shall be able to navigate from Home to Project and back in the current language. |
| FR-04 | Both pages shall offer a language switch for Kazakh, Russian and English. Switching shall open the same page in the selected language. |
| FR-05 | Each language version shall provide translated navigation, buttons, feedback messages, page titles and descriptions. |
| FR-06 | The Projects page shall let visitors filter projects by title, display a localized message when no titles match, and restore the full list when the filter is cleared. |
| FR-07 | The contact section shall link to my public GitHub profile at https://github.com/KabylDaryn. |
| FR-08 | The home page shall include a privacy statement explaining whether the site stores search terms or collects contact details. |

At least 6 non-functional requirements. **Quality:** responsiveness, usability, accessibility,
privacy, security, performance, maintainability: all seven covered between them.

| ID | Quality | Non-functional requirement (measurable) |
| --- | --- | --- |
| NFR-01 | Responsiveness | Both pages shall fit viewport widths of 320, 390 and 1440 pixels without horizontal scrolling in any of the three languages. |
| NFR-02 | Usability | From either page, visitors shall be able to reach the other page in one click or tap without changing language. |
| NFR-03 | Accessibility | Every link, language control and filter control shall be reachable by keyboard, have a visible focus indicator and be operable without a mouse. |
| NFR-04 | Privacy | The published files and subdomain shall contain zero student IDs, home addresses, phone numbers, grades or personal documents. |
| NFR-05 | Security | Every public page and every asset it loads shall use HTTPS. The browser shall report zero mixed-content errors. |
| NFR-06 | Performance | On a first load with the browser cache disabled, each page shall transfer at most 500 KB of site-owned HTML, CSS, JavaScript and images combined. |
| NFR-07 | Maintainability | Each of the three languages shall use the same set of translation keys. A key comparison shall report zero missing keys. |

### 2.3 User stories and acceptance criteria

At least 6 stories:

| ID | As a … I want … so that … |
| --- | --- |
| US-01 | As a classmate, I want to read a short introduction so that I can learn what the author studies and what they enjoy outside university. |
| US-02 | As an instructor, I want to open the project from the home page so that I can see how the website was built and tested. |
| US-03 | As a multilingual visitor, I want to change the language while reading a project so that I can continue reading the same project. |
| US-04 | As a mobile visitor, I want the text and navigation to fit my screen so that I can browse without scrolling sideways. |
| US-05 | As a keyboard user, I want to filter the project list and clear my search so that I can find a project and recover from an unsuccessful search. |
| US-06 | As a visitor, I want to read the privacy statement and find the author's public profile so that I know what the site collects and where to get in touch. |

At least one criterion per story, in Given / When / Then:

| ID | Story | Given | When | Then |
| --- | --- | --- | --- | --- |
| AC-01 | US-01 | I open Home in any supported language | I read the introduction and follow Beyond Coding | Home identifies my studies at KBTU, and Beyond Coding opens in the same language and mentions my interest in football. |
| AC-02 | US-02 | I am on the home page | I follow the Project link | The project opens in the same language and describes the implementation and one test that was run. |
| AC-03 | US-02 | I am on the project page | I follow the Home link | The home page opens in the same language in one click or tap. |
| AC-04 | US-03 | I am on either page | I switch to each of the other two languages | The same logical page stays open. Its heading, navigation, browser title, description and HTML language attribute match the selected language. |
| AC-05 | US-04 | The viewport is set to 320, 390 or 1440 pixels wide | I open both pages in each language | The document width fits the viewport, and all navigation and language controls remain visible and usable. |
| AC-06 | US-05 | The project list is visible | I use the keyboard to filter by an existing project title | Focus remains visible and the matching project appears in the results. |
| AC-07 | US-05 | I have entered a title that matches no project | I apply the filter and then clear it using the keyboard | A no-results message appears in the selected language. Clearing the filter restores the full list. |
| AC-08 | US-06 | I am on the home page | I read the privacy statement and follow the GitHub link | The statement explains whether search terms or contact details are stored, and the link opens the KabylDaryn GitHub profile. |

### 2.4 Backlog

**Priority:** `must`, `should` or `could`. **Iteration:** 1, 2, … (at least two).

| Item | Stories / requirements | Priority | Iteration | Status |
| --- | --- | --- | --- | --- |
| Draft the introduction, project scope, contact method and privacy inventory. | US-01, US-02, US-06; FR-01, FR-02, FR-07, FR-08 | must | 1 | In progress |
| Design the sitemap, desktop and mobile wireframes, and two UML diagrams. | US-02, US-03, US-04; FR-03, FR-04, NFR-01 | must | 1 | Planned |
| Build the first Home and Project pages and preserve the original prompt and output. | US-01, US-02; FR-01, FR-02, FR-03 | must | 1 | Planned |
| Complete the three translations and verify that switching retains the current page. | US-03; FR-04, FR-05, NFR-07 | must | 2 | Planned |
| Implement the keyboard-accessible project filter, no-results message and reset behavior. | US-05; FR-06, NFR-03 | must | 2 | Planned |
| Test the acceptance criteria, run a peer test, review the code and record corrections. | US-01–US-06; NFR-01–NFR-07 | must | 2 | Planned |
| Deploy to InfinityFree, verify the public HTTPS pages, capture screenshots and tag the tested release. | FR-01–FR-08; NFR-04, NFR-05, NFR-06 | must | 3 | Planned |


### 2.5 Checkpoints

The commit you pushed for each checkpoint, and what changed since the previous one. *Questions asked*
is optional: a question you asked me, and the answer, if any.

| Checkpoint | Date | Commit | Questions asked | | Checkpoint | Date | Commit | Questions asked | What changed |
| --- | --- | --- | --- | --- |
| CP1 Requirements | 2026-12-11 | `642b912` | | Defined the scope, requirements, user stories, acceptance criteria, backlog and privacy inventory. |
| CP2 Design | 2026-12-11 | `8b15405` | | Added the sitemap, desktop and mobile wireframes, a language-switch sequence diagram and a component diagram. |
| CP3 Prototype | 2026-12-11 | `91cefc9` | | Committed the first AI-generated prototype unchanged: four pages in each of three languages, shared templates and a project filter. |
| CP4 Quality | 2026-12-12 | `0e25496` | | Added project screenshots and localized descriptions, fixed same-language navigation, and recorded filter, keyboard and responsive layout tests. |
| CP5 Launch | 2026-12-12 | `90f51fd` | | Recorded the public InfinityFree URL and added desktop, mobile and three language screenshots. |
---

## 3. Task 2 — content, privacy and ethics

### 3.1 Content inventory

Every page section, photograph, icon, certificate or external item. **kk / ru / en:** `yes` when that
language version exists (`n/a` for an image without text).

| Item | kk | ru | en | Source and owner | Licence or permission |
| --- | --- | --- | --- | --- | --- |
| Home — introduction and studies at KBTU | planned | planned | planned | My own account of my studies | I chose to share this information. |
|Beyond Coding — football interest | planned | planned | planned | My own account of my hobby | I chose to share this interest. |
| Projects — project listing, filter and feedback messages | planned | planned | planned | Original interface text for this portfolio, drafted with AI assistance | Written for this site. |
| Project — how I built and tested the portfolio | planned | planned | planned | My project files, commits and test results | I will describe my own work and link to evidence in my repository. |
| Contact — link to my GitHub profile | planned | planned | planned | My public profile, KabylDaryn; GitHub hosts the destination | Link to the profile using a text label. |
| Privacy statement | planned | planned | planned | Original text based on the site's actual behavior | Written for this site and subject to verification before launch. |
| Shared navigation, language controls, page titles and descriptions | planned | planned | planned | Original interface text for this portfolio, drafted with AI assistance | Written for this site. |

The current design uses text and CSS. No photographs, team logos, certificates or third-party illustrations are planned.

### 3.2 Personal details

| Detail | Decision | Why |
| --- | --- | --- |
| Studies at KBTU | public | Gives visitors context for my coursework and project. |
| Interest in football | public | Introduces a hobby I am comfortable sharing. |
| GitHub username and profile link | public | Gives visitors a way to find my public work. |
| Student ID, grades and academic documents | omitted | These are private academic records. |
| Home address, phone number and personal email address | omitted | The GitHub profile is sufficient for the contact section. |
| Other people's names and photographs | omitted | The portfolio can describe my work without identifying anyone else. |

### 3.3 Privacy and ethical risks

| Risk | What could go wrong on my site | What I did about it |
| --- | --- | --- |
| Oversharing | A screenshot of my editor could reveal an account detail, a local path or an unrelated open tab. | I limited the planned launch screenshots to the public website and added a check for private details before publication. |
| Copyright | A football club badge or match photograph could bring someone else's artwork into the portfolio. | I chose to describe my interest in football in my own words and use original CSS for the layout. |
| False claims | Generated text could claim I won a competition or passed a test I have not run. | I limited the content plan to facts I can confirm. Each published test result must have a corresponding test record. |
| Bias in generated text | A translation could turn a casual interest in football into a claim that I play professionally. | I chose a simple reference statement, “I am interested in football,” and scheduled a personal review of its meaning in all three languages. |
| Account security | A hosting password or access token could be included in a commit or deployment screenshot. | I excluded credentials from the repository and evidence plan. Before each push, I will inspect the staged changes. |

### 3.4 Contact method

<!-- The method, and why it exposes no unnecessary personal data. Write below this line -->

The contact section will link to my public GitHub profile at https://github.com/KabylDaryn.
Visitors can find my work there without entering their name or email address on this site.
The portfolio will have no contact form or message database.

---

## 4. Task 3 — software design and UML

### 4.1 Sitemap and wireframes

```text
Home — Daryn, so far.
├── Projects — filter projects by title
│   ├── MatchUp — project overview and my contribution
│   └── StrikeZone — Unity prototype and my contribution
├── Exploring IT — interests and possible next steps
└── Beyond Coding — football

Every page: Home link and Қазақша / Русский / English switch.
Footer: GitHub profile and privacy statement.
```

| Wireframe | File in `design/` |
| --- | --- |
| Desktop | [Desktop wireframe](design/wireframe-desktop.puml) |
| Mobile | [Mobile wireframe](design/wireframe-mobile.puml) |

### 4.2 Diagrams

| Diagram | Kind | File in `design/` |
| --- | --- | --- |
| Behaviour | Sequence diagram | [Language switch on the Projects page](design/language-switch.puml) |
| Structure | Component diagram | [Portfolio components](design/components.puml) |

### 4.3 Architecture

| | |
| --- | --- |
| Page or component structure | The portfolio has four main pages: Home, Projects, Exploring IT and Beyond Coding. The Projects page presents MatchUp and StrikeZone with screenshots and notes about my contribution. All pages share a header, language switch, footer and stylesheet. |
| Navigation | Home links to the three sections. Each section provides a route back to Home. The footer contains a GitHub profile link and a link to the privacy statement. |
| Language switching | Each page links directly to its Kazakh, Russian and English equivalents. For example, the English Projects page links to /kk/projects.html in Kazakh. A build script generates these pages from shared templates and translation files. |
| Storage | The published site consists of static HTML, CSS, JavaScript and images. The project filter runs in the browser and keeps the search text in memory until the visitor leaves or reloads the page. |

### 4.4 Design decisions

At least two.

| # | Decision | Alternative considered | Trade-off |
| --- | --- | --- | --- |
| 1 | Generate a separate HTML page for each language from shared templates. | Replace the text with JavaScript after the page loads. | Each translation has a direct link and works with JavaScript disabled. Editing a translation requires rebuilding the HTML files. |
| 2 | Use Home as a short introduction and menu. Keep project screenshots on the Projects page. | Put both projects and their screenshots on Home. | Home loads fewer images and gives equal visibility to the three sections. Reaching the project details takes one extra click. |
| 3 | Place the three section links in one row on desktop and stack them on mobile. | Keep a horizontal menu at every width. | Stacked links take more vertical space but give longer Kazakh and Russian labels room to wrap. |



### 4.5 Reused components

| Component | Where it is used | Licence |
| --- | --- | --- |
| none | No third-party UI template, CSS framework, icon set or web font is planned. The layout and decorative waves will use custom styles. | Not applicable. |

---

## 5. Task 4 — vibe-coded implementation

### 5.1 The first version

**First usable output, committed unchanged:** `91cefc9`

The exact initial prompt:

```text
Build the first working version of my TSIS 01 portfolio in tsis-01/site/. Read sections 2–4 of tsis-01/report.md and the four design files in tsis-01/design/ first. Only edit site/. Leave Git commits and the report to me.

I am Daryn, an Information Systems student at KBTU. Create four pages: Home, Projects, Exploring IT and Beyond Coding. Home is a short introduction and menu with the heading “Daryn, so far.” Use a warm white background, graphite text, and orange and apricot waves along the bottom. On the Projects page, repeat the wave as a small accent under the heading. Use a horizontal layout on desktop and stack the section links on mobile.

Projects should introduce MatchUp, a coursework project with a sports venue directory, and StrikeZone, a 2D Unity prototype. Include a local title filter, a translated no-results message, and a way to restore the full list. Use original project screenshots if available. If they are missing, use text-only cards. Do not invent screenshots, features, personal contributions or test results.

Exploring IT should present business analysis as one of my interests. I am still exploring my career options. Beyond Coding should mention my interest in football. Link to my public GitHub profile at https://github.com/KabylDaryn and include a short privacy statement describing the actual behavior of the site.

Generate static HTML from shared templates and separate Kazakh, Russian and English translation files. Every page must work in all three languages. The language switch must preserve the current page. Translate the navigation, controls, feedback, page titles and descriptions. Set the correct HTML lang attribute and UTF-8 encoding. Navigation must work with JavaScript disabled.

Use semantic HTML, responsive CSS, visible keyboard focus and vanilla JavaScript for the filter. Use no paid services, trackers, external fonts, credentials or private information. Include site/README.md and site/AGENTS.md with build and preview commands, conventions and acceptance criteria. Generate the ready-to-serve pages as part of this first output. In your response, list the files created, the exact preview command, and any known limitations.
```

### 5.2 Clean-up of the generated code

What you looked for, and what you found and removed. `none found` is a result when you say how you
looked.

| Looked for | What I found and removed |
| --- | --- |
| Unused code | Reviewed the page-building logic in build.py. Removed the renderers dictionary when the build began passing the asset path directly to the Projects renderer. |
| Placeholder text | Reviewed the project cards in the browser. Both cards had project names and descriptions. The first version used text-only cards because screenshots were unavailable. I added my project screenshots in CP4. |
| Fabricated claims | Reviewed the Exploring IT introduction and the project descriptions. The introduction presents business analysis as an interest. The cards describe MatchUp as coursework and StrikeZone as a Unity prototype. |
| Exposed secrets | A scan of the complete site directory is pending. The site has no login or contact form. |
| Unnecessary packages | Reviewed the imports in build.py. The generator uses the Python standard library and requires no third-party Python packages. |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| Home link | navigation | Басты бет | Главная | Home |
| Projects link | navigation | Жобалар | Проекты | Projects |
| Exploring IT link | navigation | IT саласын зерттеу | Знакомство с IT | Exploring IT |
| Beyond Coding link | navigation | Бағдарламалаудан тыс | За пределами кода | Beyond Coding |
| Clear project filter | button | Барлық жобаны көрсету | Показать все проекты | Show all projects |
| No matching project | validation | Бұл атауға сәйкес жоба табылмады. | Проектов с таким названием не найдено. | No projects match that title. |
| Projects page title | metadata | Жобалар — Дарын | Проекты — Дарын | Projects — Daryn |
| Projects description | metadata | MatchUp курстық жобасы және StrikeZone атты Unity-дегі 2D прототипі. | Курсовой проект MatchUp и 2D-прототип StrikeZone на Unity. | Coursework project MatchUp and StrikeZone, a 2D Unity prototype. |
| Filter label | content | Жобаларды атауы бойынша сүзу | Фильтр проектов по названию | Filter projects by title |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | GitHub Copilot helped generate the first language files. I inspected the Projects page in Kazakh, Russian and English in Chrome. I checked the translated headings and filter controls, the Kazakh no-results message and both Kazakh image descriptions. A full review of the remaining pages is pending. |
| How the switch keeps the visitor on the same page | Each language link points to the equivalent page in the target language. On Projects, I followed kk → ru → en and stayed on Projects at both steps. |
| `lang` attribute per language | build.py passes the current locale to the layout: kk, ru or en. Chrome DevTools showed lang="kk" on the Kazakh page. |
| UTF-8 and Kazakh letters checked on the deployed site | Kazakh text rendered locally in Chrome, including “Қазақша” and “Бұл атауға сәйкес жоба табылмады.” Verification on the public HTTPS site is pending CP5. |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | FR-01 | T-14 | PASS |
| AC-02 | FR-02, FR-03 | T-05, T-13 | PASS |
| AC-03 | FR-03, NFR-02 | T-06 | PASS |
| AC-04 | FR-04, FR-05 | T-03, T-04, T-17 | PASS |
| AC-05 | NFR-01, NFR-02, NFR-03 | T-07, T-08, T-09, T-18 | PASS |
| AC-06 | FR-06, NFR-03 | T-16 | PASS |
| AC-07 | FR-06, NFR-03 | T-02 | PASS |
| AC-08 | FR-07, FR-08 | T-15 | PASS |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | forms | Enter StrikeZone in the project filter. | Show only the matching project. | MatchUp disappeared. StrikeZone and its screenshot remained visible. | PASS | Chrome, Windows, localhost, kk |
| T-02 | error handling | Enter zzz, then use Tab and Enter to reset the filter. | Display a localized no-results message, then restore both cards. | “Бұл атауға сәйкес жоба табылмады.” appeared. Reset cleared the field and restored both projects. | PASS | Chrome, Windows, localhost, kk |
| T-03 | language switching | On Kazakh Projects, select Русский. | Open Russian Projects with both screenshots. | /ru/projects.html opened with Russian controls and both screenshots. | PASS | Chrome, Windows, localhost, kk → ru |
| T-04 | language switching | On Russian Projects, select English and inspect both cards. | Open English Projects with both screenshots. | /projects.html opened with the correct heading. Screenshots were initially missing; both appeared after Ctrl+F5. | PASS | Chrome, Windows, localhost, ru → en |
| T-05 | navigation | From Kazakh Home, select Жобалар. | Open Projects in the same language. | /kk/projects.html opened. | PASS | Chrome, Windows, localhost, kk |
| T-06 | navigation | On Kazakh Projects, select Басты бет. | Return to Kazakh Home in one click. | /kk/index.html opened. | PASS | Chrome, Windows, localhost, kk |
| T-07 | responsive layout | Set the viewport to 320 × 554 px and open Exploring IT from Kazakh Home. | Language controls and navigation are usable at phone width. | The controls were visible, vertical scrolling worked and /kk/exploring-it.html opened. | PASS | Chrome DevTools, localhost, kk |
| T-08 | responsive layout | Compare document scrollWidth and clientWidth on Kazakh Home at 320 px. | The horizontal overflow is 0 px. | The initial comparison returned false. On retest the difference was 0 px. The original cause was not established. | PASS | Chrome DevTools, 320 × 554 px, localhost |
| T-09 | responsive layout | Measure scrollWidth minus clientWidth on Kazakh Projects at 320 px. | The difference is 0 px. | The console returned 0 px with the screenshot cards on the page. | PASS | Chrome DevTools, 320 × 554 px, localhost |
| T-10 | accessibility | Inspect the alt attributes of both project screenshots. | Both images have descriptive Kazakh text. | The console returned descriptions of the MatchUp facilities and the top-down StrikeZone scene. | PASS | Chrome DevTools, localhost, kk |
| T-11 | links | Follow the GitHub profile link in the Kazakh Projects footer. | Open the author's GitHub profile. | The browser opened https://github.com/KabylDaryn. | PASS | Chrome, Windows, localhost, kk |
| T-12 | browser compatibility | Open English Projects in Edge and enter StrikeZone in the filter. | Show only StrikeZone with its screenshot. | Edge hid MatchUp and displayed the StrikeZone card and screenshot. | PASS | Microsoft Edge, Windows, localhost, en |
| T-13 | navigation | Open Projects from Kazakh Home, then switch to Russian and English. Inspect the introduction and both project cards in each language. | Each version describes how the portfolio was built and tested and explains my contribution to both projects. | All three versions showed the HTML/JSON build note, the Chrome and Edge filter test, Add Field for MatchUp, and animation and Sorting Layers work for StrikeZone. | PASS | Chrome, Windows, localhost, kk/ru/en |
| T-14 | navigation | Open Kazakh Home, read the introduction and select Бағдарламалаудан тыс. | Home identifies my studies at KBTU, and Beyond Coding opens in Kazakh with a sentence about football. | Home mentioned KBTU and Information Systems. /kk/beyond-coding.html opened and displayed “Мен футболға қызығамын.” | PASS | Chrome, Windows, localhost, kk |
| T-15 | links | Open Kazakh Home, read the footer privacy statement and follow GitHub профилі. | The footer explains how search text is handled and links to my GitHub profile. | The statement said search text is neither sent nor stored. The link opened https://github.com/KabylDaryn. | PASS | Chrome, Windows, localhost, kk |
| T-16 | accessibility | Tab to the English project filter and type StrikeZone. | Focus stays visible and only StrikeZone appears. | The input had a visible focus outline and only the StrikeZone card remained. | PASS | Chrome, Windows, localhost |
| T-17 | language switching | From each of the 12 localized pages, switch to both other languages. Compare the destination URL, lang, heading, title, meta description and navigation labels with the target translation file. | Each switch opens the same logical page with the expected localized text and metadata. | All 24 transitions passed. | PASS | Playwright via GitHub Copilot, localhost, en/kk/ru |
| T-18 | responsive layout | Open all 12 pages at 320, 390 and 1440 px. Compare scrollWidth with clientWidth and activate all seven navigation and language links using Tab and Enter. | No horizontal overflow. Links remain visible and open the expected destinations. | All 36 page/width cases passed. All 252 keyboard activations reached the expected destination. | PASS | Playwright via GitHub Copilot, localhost, en/kk/ru |
| T-19 | deployed-site | Open the public Kazakh Projects page in Chrome and enter StrikeZone in the filter. | Only the StrikeZone card and its screenshot remain visible. | The public page displayed Kazakh controls and one matching card with the Unity screenshot. | PASS | Chrome, Windows, InfinityFree, kk |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| Python course checker (`tests/check_tsis.py`) | Scanned the site directory for prohibited files and key-like strings, checked for student ID and phone-number patterns, and inspected HTML metadata and image alt attributes. | W2, W3 and W6 passed on the local build. |

```text
W2 PASS — clean, 0.2 MB
W3 PASS — no student ID or phone number found
W6 PASS — UTF-8, a title, every image with alt
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| Classmate | Read the Kazakh text on Beyond Coding and Exploring IT. | Beyond Coding felt too short. The football sentence and the IT introduction sounded unnatural to the tester. | I expanded the football section and revised the Kazakh wording on Beyond Coding and Exploring IT. I rebuilt the site and verified both updated pages on the public URL. |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | Public verification pending | Local tests used http://localhost:8000. The public InfinityFree URL must be checked after deployment. |
| Input validation | Local filter tested | T-01 found StrikeZone by title. In T-02, the unmatched query zzz displayed a Kazakh no-results message. |
| Secret handling | Automated local scan passed | W2 scanned site/ for prohibited files and key-like strings and reported: clean, 0.2 MB. |
| Authentication | No login required | The portfolio pages are public. The site has no user accounts, passwords or protected pages. |
| Graceful failure | Recovery from an empty result tested | In T-02, keyboard activation of the reset button cleared the search and restored both project cards. |
| Backup of source files | Prototype and implementation evidence pushed to GitHub | The first prototype is preserved in commit 91cefc9. Commit 8b4d7a8 contains the updated report and AI evidence. |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

| Context | How I gave it |
| --- | --- |
| Requirements | I directed Copilot to sections 2.2, 2.3 and 7 of report.md. These sections defined the requirements, acceptance criteria and tests already run. I asked it to identify gaps against specific FR, NFR or AC identifiers. |
| Repository map | I opened se-practice in VS Code and asked Copilot to inspect the current working tree under tsis-01/. The site/ directory contains the generator, templates, translations, assets and generated pages. The report and course checkers are outside site/. |
| Constraints | I requested a read-only review. Each finding needed evidence, a suggested action and a repeatable verification step. I asked the agent to distinguish browser checks from source inspection and identify anything it could not verify locally. |
| Relevant files | I named report.md, site/AGENTS.md and site/build.py. I also directed the agent to the templates, translation files, CSS, JavaScript and generated HTML so it could compare the source with what visitors actually see. |

### 8.2 The agentic review

```text
Review my current TSIS 01 portfolio as a code reviewer. Read tsis-01/report.md sections 2.2, 2.3 and 7, plus site/AGENTS.md. Inspect the local working tree, including the current CP4 changes in site/build.py, templates, translations, CSS, JavaScript and generated HTML.

Check the implementation against the actual requirements and acceptance criteria. Focus on language-preserving navigation, translated metadata and image alt text, keyboard accessibility, responsive layout, project filtering, security and maintainability.

Return a numbered list of findings. For each finding, give the relevant requirement or AC, the file or page, the evidence you observed, a suggested action and a verification step I can repeat. Distinguish checks you ran from conclusions based on reading the source. If you cannot verify something locally, say so. Leave all files unchanged.
```

### 8.3 Suggestions and decisions

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | Complete the missing language-switch evidence for AC-04. | accepted | The initial manual tests covered Projects. The criterion also applies to Home, Exploring IT and Beyond Coding. | T-17 passed all 24 transitions. It checked the destination, HTML language, heading, title, description and navigation labels against the target translation file. |
| 2 | Complete the viewport and navigation evidence for AC-05. | accepted | The manual 320 px checks left other pages, languages and widths untested. | T-18 passed all 36 page/width cases at 320, 390 and 1440 px. All 252 keyboard link activations reached their expected destinations. |
| 3 | Verify behavior on the public host and record deployment evidence. | accepted | Local tests could not establish that the uploaded site served its images and filter correctly. | In T-19, the public Kazakh Projects page displayed the StrikeZone screenshot and filtered the list to one card. Commit 90f51fd added five launch screenshots. |
| 4 | Add the author's contribution and a real build/testing example to Projects for FR-02 and AC-02. | corrected | The prototype described both projects, but a visitor could not tell which features I implemented. I added my Add Field contribution for MatchUp, my animation and Sorting Layers work for StrikeZone, and the Chrome/Edge filter example. | T-13 verified the revised content in kk, ru and en. The changes are recorded in commit 0e25496. |
| 5 | Use a green result for L4 and L9–L15 to verify that the missing acceptance traceability has been fixed. | rejected | I rejected this as the verification method for AC-04 and AC-05. L9 checks that the report links criteria to tests. Other checks in that range cover separate deliverables, including the reflection. The browser runs directly test the two criteria. | T-17 and T-18 record the browser results. In the later checker run, L9 passed while L15 still failed because the reflection was empty. |

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | https://daryn-portfolio.infinityfreeapp.com/ |
| Final commit | `5abe339` |
| Release tag | `tsis-01-release` |
| Launch date | 2026-12-12 |
| Hosting limitations | One external check returned HTTP 503. The public site subsequently opened in Chrome. |
| Known limitations | The mobile screenshot records a responsive browser viewport. Physical-device testing is unverified. |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | PASS | Opened all four pages in English, Kazakh and Russian. Across 24 language switches, the destination language and heading matched the browser test. |
| Every navigation path | PASS | Clicked 48 main-navigation links and 24 language links across the 12 pages. All 72 opened their linked destinations. |
| Every asset (images, fonts, styles) | PASS | The stylesheet and JavaScript loaded over HTTPS. Both project screenshots loaded and decoded. The browser reported HTTP 200 on the initial image requests and 304 on cached requests. |
| Every form | PASS | Tested the project filter in all three languages. Searching for StrikeZone showed one card. Searching for zzz showed the translated empty-result message. Reset restored both cards and returned focus to the search field. |
| Mobile layout | PASS | At a 390 px browser viewport, all 12 pages fit without horizontal overflow. The navigation and language links fit on screen, and all 72 tested link activations succeeded. |

### 9.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 400-600 words, in your own words, without the assistant: what changed from the first prompt to
     launch, what you verified, the remaining limitations, and the next improvement.
     Worthless: "Vibe coding was fun and the AI built my website quickly."
     Worth everything: "The first output had one HTML file per language, three copies of every
     section; T-04 failed when I changed my major in one of them. Moving the texts into
     lang/kk.json, ru.json and en.json made ..." -->

<!-- Write your reflection below this line -->
## 10. Reflection

The development of my portfolio changed significantly from the initial prompt to the published website. At the beginning, my goal was to create a simple personal portfolio introducing me as an Information Systems student at KBTU. I wanted four pages: Home, Projects, Exploring IT and Beyond Coding. I also required three languages (English, Kazakh and Russian), responsive design, a project filter and a consistent visual style.

During the implementation phase, I used GitHub Copilot in Agent mode in VS Code. Instead of creating separate websites for each language, the implementation used shared HTML templates and separate JSON translation files. This made the structure easier to maintain because the same page templates could display different content depending on the selected language. Copilot also created the build script, CSS, JavaScript filter, README.md and AGENTS.md. I kept control over Git commits and asked the agent to modify only the site directory.

The first version contained basic information about me. However, after reviewing the published website, I noticed that some sections were too short. For example, Beyond Coding originally contained only one sentence about football, while Exploring IT had only two short paragraphs. I decided to improve the personal content rather than change the entire design. I expanded these sections with information about my interests in software development, business analysis and cybersecurity, as well as football, FC Barcelona, Lionel Messi and gaming. I also prepared corresponding English, Kazakh and Russian translations.

For testing, I used GitHub Copilot with Playwright. I checked two important acceptance criteria. AC-04 covered language switching: 24 transitions were executed, and all 24 passed. The checks included URLs, HTML language attributes, headings, page titles, meta descriptions and navigation labels compared with the translation files. AC-05 covered responsive layout: 36 page and viewport combinations were tested at widths of 320, 390 and 1440 pixels. All 36 cases passed. Additionally, all 252 keyboard navigation activations reached their expected destinations. No source files were changed during this testing phase.

After implementation and local verification, I published the portfolio using InfinityFree. The website became accessible through a public URL, allowing me to review the pages outside the local development environment.

There are still some limitations. The portfolio is a static website without user accounts, a backend, a database or contact forms. The project filter works locally in the browser. The current content could also be improved with more personal details, project screenshots and a clearer presentation of my individual contributions. Furthermore, the expanded translations need to be rebuilt and tested again after integration.

My next improvement is to make the portfolio more personal by adding an About Me section, more detailed project explanations, relevant screenshots and better visual presentation. I also want to review all three language versions on the published website.

Overall, this project taught me that AI-assisted development is not simply about generating code. Writing clear requirements, reviewing AI output, testing actual functionality and making independent decisions are equally important. I learned to treat AI as a development assistant rather than blindly accepting everything it produces.