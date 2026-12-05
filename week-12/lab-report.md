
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
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
(paste here)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | | | | |
| T2 | 10:30, 60 min | Unavailable · `overlap` | | | | |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | | | | |
| T4 | 11:30, 0 min | validation error · `invalid_time` | | | | |
| T5 | 11:30, 121 min | validation error · `too_long` | | | | |
| T6 | 08:00, 30 min | validation error · `past_time` | | | | |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | | | | |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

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
