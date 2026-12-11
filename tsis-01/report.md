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
| CP4 Quality | | | | |
| CP5 Launch | | | | |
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
| Unused code | |
| Placeholder text | |
| Fabricated claims | |
| Exposed secrets | |
| Unnecessary packages | |

---

## 6. Task 5 — the three-language experience

### 6.1 Essential elements in every language

At least eight rows. **Kind:** `navigation`, `button`, `validation`, `metadata` or `content`: the
first four each at least once. Use the columns of your three languages.

| Element | Kind | Kazakh | Russian | English |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |
| | | | | |

### 6.2 Review and encoding

| | |
| --- | --- |
| How I reviewed the translations (and which tools assisted) | |
| How the switch keeps the visitor on the same page | |
| `lang` attribute per language | |
| UTF-8 and Kazakh letters checked on the deployed site | |

---

## 7. Task 6 — testing, security and quality

### 7.1 Traceability

Every acceptance criterion from §2.3. **Result:** `PASS` or `FAIL`.

| Criterion | Requirement(s) | Test(s) | Result |
| --- | --- | --- | --- |
| AC-01 | | | |
| AC-02 | | | |
| AC-03 | | | |
| AC-04 | | | |
| AC-05 | | | |
| AC-06 | | | |

### 7.2 Executed tests

At least 12. **Category:** navigation, language switching, responsive layout, links, forms,
accessibility, browser compatibility, error handling, deployed-site: all nine at least once.
**Result:** `PASS` or `FAIL`, as observed.

| ID | Category | Steps | Expected | Observed | Result | Environment |
| --- | --- | --- | --- | --- | --- | --- |
| T-01 | | | | | | |
| T-02 | | | | | | |
| T-03 | | | | | | |
| T-04 | | | | | | |
| T-05 | | | | | | |
| T-06 | | | | | | |
| T-07 | | | | | | |
| T-08 | | | | | | |
| T-09 | | | | | | |
| T-10 | | | | | | |
| T-11 | | | | | | |
| T-12 | | | | | | |

### 7.3 Automated checks

The tool, what it checked, and its real output or score.

| Tool | What it checked | Result |
| --- | --- | --- |
| | | |

```text
(paste here)
```

### 7.4 Manual user test

With at least one other person. Their role, not their name.

| Tester (role) | What they tried | What they found | What I corrected |
| --- | --- | --- | --- |
| | | | |

### 7.5 Security and dependability

| Area | Status | Evidence |
| --- | --- | --- |
| HTTPS | | |
| Input validation | | |
| Secret handling | | |
| Authentication (`none`, or the threat model) | | |
| Graceful failure | | |
| Backup of source files | | |

---

## 8. Task 7 — AI workflow and agentic review

### 8.1 Context engineering

What the assistant received, instead of a vague prompt.

| Context | How I gave it |
| --- | --- |
| Requirements | |
| Repository map | |
| Constraints | |
| Relevant files | |

### 8.2 The agentic review

The prompt you sent the reviewing agent, exactly. It reviews the code against your requirements,
security, accessibility and maintainability.

```text
(paste here)
```

### 8.3 Suggestions and decisions

At least 3 `accepted`, 1 `corrected` (accepted after you fixed it) and 1 `rejected`.

| # | Suggestion | Decision | Reason | Evidence |
| --- | --- | --- | --- | --- |
| 1 | | | | |
| 2 | | | | |
| 3 | | | | |
| 4 | | | | |
| 5 | | | | |

---

## 9. Task 8 — deployment and launch

### 9.1 Launch record

| | |
| --- | --- |
| Public URL (https://…) | |
| Final commit | |
| Release tag | |
| Launch date | |
| Hosting limitations | |
| Known limitations | |

### 9.2 Checks on the deployed site

**Result:** `PASS` or `FAIL`, on the public URL.

| Check | Result | Note |
| --- | --- | --- |
| Every language | | |
| Every navigation path | | |
| Every asset (images, fonts, styles) | | |
| Every form | | |
| Mobile layout | | |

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
