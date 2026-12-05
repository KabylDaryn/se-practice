
# Week 12 — Lab report

**Name:** Kabyl Daryn
**Group:** CSCI-2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | ede00c5b499f5ed48eca9c28d02ab39507bb9216 |
| Code-based stack (language, framework, test runner) | TypeScript, React 18.3.1, Vite 5.4.21, Vitest 1.6.1 |
| Low-code builder | Google Sheets (free plan) |
| Assistant (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6.2 |
| Where the code build ran (Bolt.new / my computer / Codespace) | My computer, Windows, VS Code and PowerShell |

---

## 2. Task 1 — the baseline


### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | 13b5c5db01a7f0d7ef7b641236a2adbea31b738d |
| The availability function (file and name) | app/src/booking.ts — availabilityReason() and canBook() |
| The booking data the page holds now | Room A-101 with one booking from 10:00 to 11:00, and Room B-204 without existing bookings. Both rooms are initially unblocked. Current time is 09:00. |
| The behaviour I expect, in one sentence | The application checks room availability using start and end times, current time, room status and existing bookings without modifying booking data. |



### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

Command: npx vitest run

```text
 RUN  v1.6.1 C:/Users/Kabyl Daryn/se-practice/week-12/app

 ✓ src/booking.test.ts (31)
 ✓ src/explain.test.ts (22)

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  00:32:52
   Duration  1.05s (transform 146ms, setup 0ms, collect 192ms, tests 55ms, environment 1ms, prepare 497ms)
```

Command: npm run build

```text
> smart-campus-availability@0.0.0 build
> tsc && vite build

vite v5.4.21 building for production...
✓ 33 modules transformed.
dist/index.html                   0.43 kB │ gzip:  0.29 kB
dist/assets/index-BHYmjukL.css    0.92 kB │ gzip:  0.46 kB
dist/assets/index-BDwby8R5.js   148.09 kB │ gzip: 47.73 kB
✓ built in 981ms
```

All 53 existing tests passed, and the production build
completed successfully before implementation changes.


### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The screenshot in evidence/baseline.png shows the original
Week 11 Smart Campus availability checker before any Week 12
implementation changes.

The baseline interface uses start and end times, a room
selector, a current-time input and a room-blocked checkbox.
Room A-101 has one existing booking from 10:00 to 11:00.
---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->
As a student, I want to check whether Room A-101 is available
for a selected start time and duration, so that I can plan
my activities without conflicting with existing bookings.

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | Compare start and now. Display past_time when start is not later than now. | Use a spreadsheet formula comparing start and now. Display past_time. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Validate whole minutes, positive duration, maximum duration and end-of-day boundary. | Use numeric validation and formulas returning invalid_time or too_long. |
| SC3 | Overlapping bookings are unavailable. | Check both fixed bookings using strict interval overlap conditions. | Compare the requested interval against B1 and B2 using spreadsheet formulas. |
| SC4 | Blocked room is unavailable. | Use a checkbox and return room_blocked when selected. | Use a Yes/No dropdown and return room_blocked when Yes is selected. |
| SC5 | Display a clear decision without changing existing bookings. | Display isAvailable, reasonCode and message. Keep bookings unchanged. | Display the three outputs in separate cells without modifying booking data. |
| SC6 | Invalid input receives understandable feedback. | Display a readable message for every reason code. | Use a formula that maps each reason code to a readable message. |


### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | Time HH:MM, same day | Time input | Time input cell |
| `durationMinutes` | Whole number of minutes | Numeric input | Numeric input cell |
| `roomBlocked` | Yes / No | Checkbox | Yes/No dropdown |
| `now` | Time HH:MM | Time input, default 09:00 | Time cell, default 09:00 |
| `bookings` | Fixed list of two intervals, never modified by checks | Constant array containing B1 10:00–11:00 and B2 14:00–15:00 | Fixed booking data in separate cells |
| `isAvailable` | Boolean true / false | Result displayed on the page | Boolean formula result |
| `reasonCode` | invalid_time, past_time, too_long, room_blocked, overlap, available | Deterministic function result | Ordered conditional formula |
| `message` | Clear text explaining the result | Text output | Formula-based text output |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | src/validation.ts — parseTime(), parseDuration() | Validates HH:MM input and positive whole-minute durations. |
| Availability calculation | src/availability.ts — checkAvailability(); src/booking.ts — availabilityReason() | Converts the contract inputs, checks the end-of-day boundary, applies the existing deterministic booking rules and returns all three outputs. |
| UI display | src/App.tsx — App(); src/index.css | Displays the input controls, availability decision, reason code, message and fixed bookings. |

### 4.2 How to run it


```text
npm ci
npm run dev
npx vitest run
npm run build
```

The project runs locally using React, TypeScript and Vite.
All 70 automated tests passed, including the 53 original
tests and 17 new tests.

The production build completed successfully.

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my local React + TypeScript project (VS Code, Vite). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I can implement this as a clean React + TypeScript + Vite application, keeping the booking logic independent of the UI.

There is one important limitation: I cannot directly access your local VS Code workspace. Upload your project as a `.zip` file so I can inspect and modify its actual source files rather than inventing your existing structure.

## **1. Acceptance criteria**

I will preserve the six availability criteria from the previous Smart Campus booking work:

| ID    | Acceptance criterion                                                   |
| ----- | ---------------------------------------------------------------------- |
| AC-01 | Booking start and end must satisfy `0 <= start < end <= 1440`.         |
| AC-02 | Booking must start later than the current time.                        |
| AC-03 | Booking duration cannot exceed 120 minutes.                            |
| AC-04 | Bookings for blocked rooms must be rejected.                           |
| AC-05 | Overlapping bookings must be rejected. Touching endpoints are allowed. |
| AC-06 | Checking availability must not modify existing booking data.           |

These are the criteria I will use as the implementation baseline, without changing their rules.

## **2. Proposed architecture**

**React presentation layer**

Room cards · Booking form · Availability results

**Availability service**

Coordinates input and deterministic validation

**Pure booking rules**

Time validation · Duration · Blocked rooms · Overlap

**Fictional data**

Rooms · Existing bookings · Room statuses

## **3. Planned project structure**

```
smart-campus/
├── src/
│   ├── domain/
│   │   ├── booking.ts
│   │   └── availability.ts
│   ├── services/
│   │   └── availabilityService.ts
│   ├── data/
│   │   └── mockData.ts
│   ├── components/
│   │   ├── RoomCard.tsx
│   │   ├── BookingForm.tsx
│   │   └── AvailabilityResult.tsx
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── tests/
│   └── availability.test.ts
├── package.json
└── vite.config.ts
```

## **4. Testing strategy**

I will provide tests covering:

- Valid booking.
- Invalid time ranges.
- Booking in the past.
- Duration exceeding 120 minutes.
- Blocked room.
- Overlapping booking.
- Touching booking endpoints.
- Original booking data remaining unchanged.

The tests will use Vitest. I will distinguish between tests written, tests executed, and tests actually passed.

## **5. Limitations**

- Fictional data only; no real student information.
- No real university database or authentication.
- No actual room reservations or backend persistence unless your existing project provides them.
- Deterministic results will not depend on UI state or random values.
- Concurrent booking protection requires backend transactions or another atomic persistence mechanism; a frontend-only implementation cannot guarantee it.

## **Next step: upload your project**

**React + TypeScript project ZIP**

Upload your Vite project, preferably excluding:

- `node_modules/`
- `dist/`
- `.git/`

Include `package.json`, `src/`, existing tests and configuration files.

Once you upload it, I can inspect the actual implementation, modify the necessary files, preserve all six acceptance criteria, and provide a clear change report with test results.
```


### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| src/validation.ts | Added separate time and duration validation functions. | accept | Invalid input is handled independently of the user interface. |
| src/availability.ts | Added the shared contract, two fixed bookings and deterministic outputs. | accept | Reuses the original booking rules and preserves their priority. |
| src/availability.test.ts | Added 17 automated tests, including T1–T8. | accept | Verifies the fixed contract, invalid inputs, rule priority and booking immutability. |
| src/App.tsx | Replaced start/end controls with start/duration controls and displayed all three required outputs. | accept | Matches the Week 12 contract and uses fixed fictional booking data. |
| src/index.css | Added responsive styling for desktop and narrow screens. | accept | Improves readability and supports mobile-width layouts. |
| Proposed domain/, services/ and components/ structure | Suggested a larger architecture in the initial AI response. | reject | Unnecessary restructuring for this small application. |
| src/booking.ts | Existing deterministic booking rules were preserved. | accept | Changing the original booking rules was unnecessary. |

No new dependencies were introduced.

The original booking and explanation modules and their
existing tests were preserved. The Week 11 mock explanation
interface was replaced with a direct deterministic message.

The assistant prepared source files from my uploaded project
archive, and I applied the update locally.


### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
The desktop screenshot shows the availability form,
the decision with all three required outputs, and both
existing bookings.

The narrow screenshot shows the same application at
390 px width. The input fields are arranged vertically,
and the check button uses the available screen width.

The responsive layout is implemented using CSS Grid
and a media query for screens up to 540 px wide.

Evidence:
- evidence/code-desktop.png
- evidence/code-narrow.png
---

## 5. Task 4 — the low-code build

### 5.1 The builder


| | |
| --- | --- |
| Builder | Google Sheets |
| Plan (must be a free one: say so) | Free personal Google account. No paid subscription required. |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | lowcode/smart-campus.xlsx — exported spreadsheet containing the input controls, formulas and fictional booking data. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Cell B4, plain-text HH:MM input. |
| Duration control | Cell B5, whole-minute input validated using a formula. |
| Room-status control | Cell B6, dropdown with No and Yes options. |
| Current-time control | Cell B7, plain-text HH:MM input, default 09:00. |
| Bookings data (where B1 and B2 live) | D5:F6. B1 is 10:00–11:00 and B2 is 14:00–15:00. |
| Availability workflow (the rules, in order) | invalid_time, past_time, too_long, room_blocked, overlap, available. |
| Expressions or scripts (paste each one) | Seven spreadsheet formulas, listed below. No Apps Script or external connectors. |

**B14 — Start minutes**

    =IFERROR(IF(REGEXMATCH(TO_TEXT(B4),"^([01][0-9]|2[0-3]):[0-5][0-9]$"),VALUE(LEFT(B4,2))*60+VALUE(RIGHT(B4,2)),-1),-1)

**B15 — Current minutes**

    =IFERROR(IF(REGEXMATCH(TO_TEXT(B7),"^([01][0-9]|2[0-3]):[0-5][0-9]$"),VALUE(LEFT(B7,2))*60+VALUE(RIGHT(B7,2)),-1),-1)

**B16 — Duration minutes**

    =IFERROR(IF(REGEXMATCH(TRIM(TO_TEXT(B5)),"^[0-9]+$"),VALUE(B5),-1),-1)

**B17 — End minutes**

    =B14+B16

**B10 — Reason code**

    =IFS(OR(B14<0,B15<0,B16<=0,B17>1440),"invalid_time",B14<=B15,"past_time",B16>120,"too_long",B6="Yes","room_blocked",OR(AND(B14<ROUND(TIMEVALUE(F5)*1440,0),B17>ROUND(TIMEVALUE(E5)*1440,0)),AND(B14<ROUND(TIMEVALUE(F6)*1440,0),B17>ROUND(TIMEVALUE(E6)*1440,0))),"overlap",TRUE,"available")

**B9 — Availability**

    =B10="available"

**B11 — Message**

    =SWITCH(B10,"invalid_time","Enter valid times and a positive whole duration ending by 24:00.","past_time","Choose a start time later than now.","too_long","A booking can last at most 120 minutes.","room_blocked","Room A-101 is blocked.","overlap","The requested time overlaps an existing booking.","available","Room A-101 is available for the requested time.","Unknown result")

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| Independent web application interface | Used formatted spreadsheet cells as input controls and result fields. |
| Automatic source-code testing with Vitest | Executed the common acceptance cases manually in Google Sheets. |

The spreadsheet implements the availability workflow using
built-in formulas. It does not provide an independent React
interface or the same automated testing infrastructure.

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
No availability results are simulated or manually entered.
The formulas calculate the results from the input cells.

The room and booking data are fictional, as required by the
contract. No real reservation is created, and no external
database is connected.

Evidence:
- evidence/lowcode-available.png
- evidence/lowcode-overlap.png
- evidence/lowcode-invalid.png
- lowcode/smart-campus.xlsx

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | true, available | PASS | TRUE, available | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | false, overlap | PASS | FALSE, overlap | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | false, room_blocked | PASS | FALSE, room_blocked | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | false, invalid_time | PASS | FALSE, invalid_time | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | false, too_long | PASS | FALSE, too_long | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | false, past_time | PASS | FALSE, past_time | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | true, available | PASS | TRUE, available | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | B1 and B2 unchanged | PASS | B1 and B2 unchanged | PASS |

Both implementations passed all eight common test cases.

The code-based implementation was tested using Vitest.
The low-code implementation was tested manually in Google Sheets.

Both implementations returned the expected availability
decisions and reason codes without modifying the existing
booking data.

No test results were simulated.

Evidence:
- app/src/availability.test.ts
- evidence/code-desktop.png
- evidence/code-narrow.png
- evidence/lowcode-available.png
- evidence/lowcode-overlap.png
- evidence/lowcode-invalid.png
- lowcode/smart-campus.xlsx

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 31 | 5 |
| Implementation | 8 | 10 |
| Debugging | 1 | 8 |
| Testing | 8 | 26 |

Total estimated time:
- Code-based: 48 minutes.
- Low-code: 49 minutes.

The phase durations were estimated retrospectively using
Git commit timestamps, screenshot timestamps, terminal
output and conversation history.

A stopwatch was not used, so these values are approximate
rather than precise measurements.

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

No unresolved functional defects were observed in the
eight acceptance cases. Security findings are discussed
separately in Section 8.

### 7.3 Review, export and version control
| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Git diff, source code inspection and automated Vitest tests. | Manual inspection of cell formulas, validation rules and calculated results. |
| How it is exported | Source files in app/ and a production build generated with npm run build. | Downloaded as lowcode/smart-campus.xlsx. |
| How it is version-controlled | Git commits with readable source-code differences. | Google Sheets version history and exported XLSX snapshots stored in Git. |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both implementations passed all eight common acceptance tests, and the code-based implementation passed 70 automated tests in total. | measured |
| Google Sheets appeared easier to configure initially, but debugging incorrect cell references and time formats made the implementation less straightforward than expected. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Tested invalid duration values and inspected how results are displayed. | ok | ok | Both implementations rejected invalid input. React displays messages as text, and Google Sheets uses formula-based output. |
| Permissions and public sharing | Inspected local application access and Google Sheets sharing settings. | n/a | ok | Code-based application runs locally and has no deployed authentication system. Google Sheets general access is Restricted. |
| Secrets | Inspected source files, environment files and spreadsheet configuration. | ok | ok | No matching secret-related strings or environment files were found in the checked code locations. No API keys are required by the spreadsheet formulas. |
| Connector access | Inspected network calls and external data connections. | n/a | n/a | The code uses local fictional booking data. Google Sheets uses local cell formulas without external connectors. |
| Dependency and platform updates (SCA) | Ran npm audit and reviewed platform maintenance responsibilities. | issue | n/a | npm audit reported vulnerable dependencies, including esbuild and tinypool. Evidence: evidence/npm-audit.txt. Google maintains the hosted Sheets platform; its internal dependencies were not audited. |
| Safe manual runtime checks (DAST) | Entered abc, -5 and an HTML injection test string into the duration field of both builds. | ok | ok | Both returned invalid_time without executing injected content or crashing. |

**Only my own builds and my own account were tested:** yes

The code-based application has known dependency
vulnerabilities. Some proposed fixes require breaking
upgrades to Vite or Vitest.

I did not apply forced dependency updates because they
could affect compatibility with the existing project.

The low-code implementation reduces direct dependency
management, but platform security is not independently
verified. Sharing permissions and formula integrity
remain the responsibility of the spreadsheet owner.

No third-party services were scanned.

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 | 8/8 | Section 6: identical acceptance tests. |
| Build and repair time | 9 minutes | 18 minutes | Section 7.1: 8 + 1 and 10 + 8 minutes. Retrospective estimates. |
| Customization | High | Limited by spreadsheet controls | React components and CSS compared with Google Sheets cells and formulas. |
| Security controls | Explicit input validation; dependency vulnerabilities remain | Formula validation and restricted sharing; platform security managed externally | Section 8 and evidence/npm-audit.txt. |
| Versioning / portability | Git source history and reproducible npm setup | Google Sheets version history and XLSX export | Repository commits and lowcode/smart-campus.xlsx. |
| Ongoing cost | No paid services used for local development | Free Google Sheets account | Neither implementation required a paid subscription. |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

The answer, unedited:

```text
# **AI Comparison — Code-Based vs Low-Code**

## **1. Comparative assessment**

Both implementations follow the same Smart Campus availability contract, use fictional booking data, and passed all eight common acceptance tests. However, passing these tests demonstrates correctness only within the tested scenarios, not complete functional equivalence or production readiness.

| Criterion          | Code-Based (React + TypeScript)                                                                       | Low-Code (Google Sheets)                                                                                                         |
| ------------------ | ----------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| Correctness        | 8/8 acceptance tests passed. 70 automated tests passed in total.                                      | 8/8 acceptance tests passed through manual testing.                                                                              |
| Maintainability    | Booking rules, validation, presentation and tests are separated. Changes can be reviewed through Git. | Formulas are accessible but become harder to maintain as business rules grow. Incorrect cell references can introduce defects.   |
| Portability        | Source code can be transferred and rebuilt in a compatible Node.js environment.                       | XLSX export is available, but formula compatibility with other spreadsheet platforms is not guaranteed.                          |
| Cost               | No paid services were required for local development.                                                 | A free Google account was sufficient for the prototype.                                                                          |
| Development effort | Approximately 48 minutes in total, including 9 minutes for implementation and debugging.              | Approximately 49 minutes in total, including 18 minutes for implementation and debugging.                                        |
| Testing            | Automated, repeatable tests using Vitest.                                                             | Manual testing requires changing input cells and inspecting results.                                                             |
| Security           | Explicit input validation exists, but npm audit identified vulnerable dependencies.                   | Formula-based validation exists, but sharing permissions, formula integrity and platform security require separate verification. |
| Scalability        | More suitable for extending the application with additional rooms, interfaces and business rules.     | Suitable for a small prototype. Larger configurations could become difficult to manage.                                          |

The time figures are retrospective estimates, not precise measurements.

## **2. Risks and observable evidence**

| Risk                                      | Implementation | Evidence needed                                                                                                             |
| ----------------------------------------- | -------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Untested boundary conditions              | Both           | Additional tests covering invalid time formats, fractional durations, midnight boundaries and conflicting validation rules. |
| Vulnerable dependencies                   | Code-Based     | `npm audit` results, dependency versions and regression tests after remediation.                                            |
| Unsafe input or output handling           | Both           | Manual runtime tests demonstrating that malformed input is rejected and displayed safely.                                   |
| Unauthorized access                       | Low-Code       | Google Sheets sharing settings and editor permissions.                                                                      |
| Accidental modification of business rules | Low-Code       | Protected formula ranges and spreadsheet version history.                                                                   |
| Export compatibility                      | Low-Code       | Open the exported XLSX in another spreadsheet application and repeat T1–T8.                                                 |
| Environment compatibility                 | Code-Based     | Successful `npm ci`, automated tests and production build on a clean environment.                                           |
| Unexpected operating costs                | Both           | Hosting requirements, subscription limits and actual operating expenses.                                                    |

## **3. Unsupported assumptions**

The available evidence does not support the following assumptions:

- Passing all eight acceptance tests means that the implementations contain no defects.
- Google Sheets is automatically more secure because Google maintains the platform.
- Exporting an XLSX file guarantees full compatibility with Microsoft Excel.
- A free prototype will remain free when deployed to a larger organization.
- The measured development experience proves that code-based development is always faster than low-code development.
- Finding no secret-related strings in source files proves that the entire project contains no secrets.

## **4. Recommendation**

I recommend the code-based implementation for the long-term development of Smart Campus because it provides better separation of responsibilities, automated regression testing, readable version control and greater customization. However, the identified dependency vulnerabilities should be addressed before production deployment.

The low-code implementation is a reasonable alternative for rapid prototyping and demonstrating simple business rules. Its suitability depends on verified sharing permissions, formula protection and export compatibility.

Both implementations achieved the same acceptance-test results, but the code-based approach provides a stronger foundation for future software evolution.

## **5. Evidence limitations**

The comparison is based on the reported Vitest results, manual Google Sheets testing, Git history, screenshots, XLSX export and npm audit output. Spreadsheet permissions, cross-platform compatibility and manual security test results have not yet been independently confirmed. Neither implementation has been demonstrated to be production-ready.
```


### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| Both implementations passed all eight common acceptance tests. | Checked the Vitest results and manually tested Google Sheets using the same eight test cases. Both passed 8/8. | confirmed |
| The code-based implementation is more suitable for extending the application with additional rooms and business rules. | Reviewed the separated TypeScript modules, automated tests and Git history. However, a larger system was not implemented or tested. | plausible |
| A free prototype will remain free when deployed to a larger organization. | Both prototypes were built without paid services, but production hosting costs, subscription limits and organizational requirements were not evaluated. | unsupported |


### 9.4 My recommendation

**Recommended:** code-based 

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

I recommend the code-based implementation for the future
development of Smart Campus. Both implementations passed
all eight acceptance tests, but the code-based solution
provides automated testing, clearer separation of business
rules and better version control.

Google Sheets is useful for small prototypes and quick
demonstrations. However, maintaining complex formulas may
become difficult as the system grows.

Before production deployment, the identified dependency
vulnerabilities should be addressed and additional security
tests should be performed.

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->

his practice helped me understand the differences between
code-based and low-code development. I initially expected
Google Sheets to be much faster, but configuring and debugging
formulas also required effort.

T7 was particularly useful because it verified that a booking
ending exactly when another booking starts is allowed. Both
implementations passed this test. T8 also confirmed that the
existing bookings remained unchanged.

I learned that defining a common contract before implementation
makes the comparison more objective. AI helped me implement
the solutions and identify risks, but its claims required
verification.

The security review showed that passing functional tests does
not guarantee security. In future projects, I would record
development time more accurately and review dependencies earlier.

