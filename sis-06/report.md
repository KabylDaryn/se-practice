# SIS #06 — Report

**Name:** Kabyl Daryn<br>
**Group:** Monday 16:00<br>
**Date:** 2026-12-12

> AI-authored worked example. All judgments and the sample reflection are from Codex. Pending independent student review.

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Seat Check for a fictional print workshop |
| The feature (one line) | Check whether one group fits the remaining seats |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript, HTML and CSS without a framework |
| Low-code platform and plan | SurveyJS Form Library 3.3.1, free MIT edition |
| Assistant (tool) | OpenAI Codex |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Environment (OS, browser, editor, runtime versions) | Windows, Chrome 158.0.8127.108, Codex editor, Node 24.13.1, Python 3.14.3 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->

A volunteer at a campus print workshop answers questions from groups arriving together. The workshop allows groups of up to four people, but only three seats remain in the current session. A group of four is therefore a valid request that the volunteer cannot accommodate. If the interface treats that case like a typing mistake, the volunteer may keep correcting a perfectly valid entry.

Seat Check lets the volunteer enter one group size and check whether the group fits. A successful check displays Available. A valid request that exceeds current capacity displays Not enough seats. Invalid entries get a short instruction explaining how to correct the input. The volunteer can repeat the check for another group without undoing the previous one.

This exercise uses one fictional session and a fixed snapshot of its remaining capacity. Checking availability never reserves a place, collects a name, changes the seat count or promises admission. There is no login, waitlist, payment, live inventory feed or coordination between devices. The comparison measures whether two local interfaces give the same answer to the same question.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | 1 through 3 show Available | normal | Check both ends and 2 |
| AC2 | Empty or non-digit input shows Enter 1 to 4 | invalid input | Clear the field and try text |
| AC3 | 0 and 5 show Enter 1 to 4 | invalid input | Try each adjacent value |
| AC4 | 4 shows Not enough seats | failure | Request the maximum |
| AC5 | Checking 2 twice gives Available both times | normal | Repeat without changing capacity |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Single-line text, one ASCII digit 1 through 4 |
| Outputs | Available or Not enough seats for valid requests |
| Rules | Compare the validated size to three. No writes or holds. |
| Error feedback | Enter 1 to 4 for all invalid entries |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | 2 | Available |
| 2 | 1 | Available |
| 3 | 4 | Not enough seats |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/app.js validate | Checks one ASCII digit and returns a number or null |
| Core logic | code/app.js checkSeats | Compares group size with the remaining capacity |
| User-facing output | code/app.js showResult | Sets fixed text and feedback color |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
Start-Process .\code\index.html
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->

![Two seats are available](evidence/code-demo.png)

The screenshot shows a successful two-seat check in Chrome.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | "complete practice full" | Request for the full exercise |
| 2 | decision | Codex chose a fixed capacity of three | Separates a failure from malformed input |
| 3 | edit | Codex cleared old feedback on input | Reproduced stale success after changing 2 to 4 |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | SurveyJS Form Library 3.3.1 |
| Plan (`free` and its name) | free MIT-licensed local runtime |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | form.json, build.cjs and README.md |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Required text question size with a numeric range in the title |
| Rules | Required and regex validators share the correction message |
| Outputs | The final page contains a fixed heading for each valid outcome |
| Sample data | T1 through T3 use 2, 1 and 4 in the same field |
| Expressions | ^[1-4]$ checks syntax. {size} > 3 selects the capacity failure. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Completion replaces the input question | Check another group reloads the local form for T8 and T9. |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->

All rules ran in Chrome. No simulated outcomes. The schema was authored directly in SurveyJS JSON. Visual editing in a drag-and-drop builder was not performed, so that part of the workflow remains unverified.

![Group size entered](evidence/lowcode-input.png)
![SurveyJS completion](evidence/lowcode-demo.png)

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | 2 | Available | Available | PASS | Available | PASS |
| T2 | boundary | 1 | Available | Available | PASS | Available | PASS |
| T3 | boundary | 4 | Not enough seats | Not enough seats | PASS | Not enough seats | PASS |
| T4 | boundary | 0 | Enter 1 to 4 | Enter 1 to 4 | PASS | Enter 1 to 4 | PASS |
| T5 | boundary | 5 | Enter 1 to 4 | Enter 1 to 4 | PASS | Enter 1 to 4 | PASS |
| T6 | invalid | empty | Enter 1 to 4 | Enter 1 to 4 | PASS | Enter 1 to 4 | PASS |
| T7 | invalid | 2.5 | Enter 1 to 4 | Enter 1 to 4 | PASS | Enter 1 to 4 | PASS |
| T8 | repeated | 2 twice | Available twice | Available then Available | PASS | Available then Available | PASS |
| T9 | error | 4 after 3 | Available then Not enough seats | Available then Not enough seats | PASS | Available then Not enough seats | PASS |
| T10 | invalid | two | Enter 1 to 4 | Enter 1 to 4 | PASS | Enter 1 to 4 | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

Codex performed a same-session self-review of c13d4b9 using the prompt it posted in the conversation. It retained write access but only read source and checked Git status during review. Both status checks were empty. The prompt and answer are AI-authored.

What you sent, exactly:

```text
Review `sis-06/code` against the contract and tests for correctness, security, maintainability, testing and failure handling. Do not modify files. Identify at least five candidate findings and suggest checks.
```

The answer, pasted unedited:

```text
1. Correctness. After checking 2, change the field to 4 without submitting. The previous Available message may still appear next to a group that cannot fit.
2. Failure handling. Block app.js and reload. The active form may submit to the current page without explaining why no answer appears.
3. Maintainability. Capacity appears in both index.html and checkSeats. Compare those values before changing the session.
4. Testing. Check whether T1–T10 inspect the result between editing and submitting. A stale answer could escape every assertion.
5. Security. Try markup as input and inspect the output sink. The fixed strings and textContent suggest that a reflected script claim would be unsupported.
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Stale result | correctness | Ran tests/review.cjs before fixes | confirmed | code/app.js left Available beside 4 after editing 2 |
| 2 | Missing fallback | failure handling | Blocked app.js and reloaded | confirmed | code/index.html provided an enabled button and empty output |
| 3 | Duplicate capacity | maintainability | Compared paragraph with checkSeats | confirmed | code/index.html and code/app.js each specify 3 |
| 4 | Missed intermediate state | testing | Read tests/browser.cjs and ran the edit probe | confirmed | T9 checks after submission only. All tests passed with finding 1 present. |
| 5 | Reflected script injection | security | Submitted script markup and read showResult | unsupported | code/app.js writes a constant via textContent and displayed Enter 1 to 4 |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** Clear output when the entry changes so a previous answer cannot describe a new group. The second diff shows the follow-up refactor from a091682 to share the reset with startup.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/app.js b/sis-06/code/app.js
index d4d316b..4d5637e 100644
--- a/sis-06/code/app.js
+++ b/sis-06/code/app.js
@@ -9,6 +9,11 @@ function checkSeats(size) {
 const input = document.querySelector('#size');
 const result = document.querySelector('output');
 
+input.addEventListener('input', () => {
+  result.textContent = '';
+  delete result.dataset.state;
+});
+
 function showResult(size) {
   const available = size !== null && checkSeats(size);
   result.dataset.state = available ? 'success' : 'error';

diff --git a/sis-06/code/app.js b/sis-06/code/app.js
index 6f7e7d8..bd80b0d 100644
--- a/sis-06/code/app.js
+++ b/sis-06/code/app.js
@@ -9,10 +9,12 @@ function checkSeats(size) {
 const input = document.querySelector('#size');
 const result = document.querySelector('output');
 
-input.addEventListener('input', () => {
+function clearResult() {
   result.textContent = '';
   delete result.dataset.state;
-});
+}
+
+input.addEventListener('input', clearResult);
 
 function showResult(size) {
   const available = size !== null && checkSeats(size);
@@ -26,5 +28,5 @@ document.querySelector('form').addEventListener('submit', event => {
   showResult(validate(input.value));
 });
 
-result.textContent = '';
+clearResult();
 document.querySelector('button').disabled = false;
```

The re-test (the real output, or the T-cases run again and their results):

```text
After edit: ""
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Disable the initial button and show recovery instructions until the handler is installed.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/app.js b/sis-06/code/app.js
index 4d5637e..6f7e7d8 100644
--- a/sis-06/code/app.js
+++ b/sis-06/code/app.js
@@ -25,3 +25,6 @@ document.querySelector('form').addEventListener('submit', event => {
   event.preventDefault();
   showResult(validate(input.value));
 });
+
+result.textContent = '';
+document.querySelector('button').disabled = false;
diff --git a/sis-06/code/index.html b/sis-06/code/index.html
index cedb8c5..439bb0e 100644
--- a/sis-06/code/index.html
+++ b/sis-06/code/index.html
@@ -13,9 +13,9 @@
     <label for="size">Group size (1–4)</label>
     <div>
       <input id="size" inputmode="numeric" autocomplete="off" placeholder="1–4">
-      <button>Check availability</button>
+      <button disabled>Check availability</button>
     </div>
-    <output for="size" aria-live="polite"></output>
+    <output for="size" aria-live="polite" data-state="error">Checker unavailable. Enable JavaScript and reload.</output>
   </form>
 </main>
 </html>
```

The re-test (the real output, or the T-cases run again and their results):

```text
Script blocked, disabled: true message: "Checker unavailable. Enable JavaScript and reload."
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Correct group advice, a consistent capacity display and the integrity of local files |
| Trust boundaries | Volunteer input enters browser logic. The form definition and installed libraries execute with local page privileges. |
| Attack surfaces | Size field, submit handler, editable form JSON and third-party browser scripts |
| Likely misuse | Entering markup, editing the local capacity, or treating a snapshot as a confirmed reservation |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | validate and schema validators | ok | T4–T7 and T10 returned the correction message |
| Injection or XSS | Inspected textContent and completion headings | ok | Markup was rejected in tests/review.cjs. No field is interpolated into completion HTML. |
| Permissions | Local file access | issue | Anyone able to edit app.js or form.json can change capacity. No server verifies it. |
| Public sharing | Launch paths and submission handlers | ok | Local files only. Neither demo creates a public link or sends answers. |
| Secrets | Tracked code and configuration | ok | No credential fields, keys or remote service authentication in either implementation |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source without running it | Read both implementations and searched for eval, innerHTML, fetch and localStorage | No such calls in authored files. Fixed response strings only. |
| DAST | Probe the running interface with unusual input | tests/review.cjs submitted script markup, 10000 characters and negative one locally | All three displayed Enter 1 to 4 |
| SCA | Identify dependencies that need review | Inspected package-lock.json and ran npm ls --depth=0 | Standalone code has no dependencies. SurveyJS core and UI 3.3.1 and Playwright Core 1.66.0 are locked. No advisory scan performed. |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

Codex read local files, edited the assignment, launched browser tests and used approved Git and npm commands. The application never forwards group sizes to a model. Repository text and pasted logs could influence a future assistant, so inspect instructions embedded in them before granting permissions or executing commands.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 1 | 1 |
| Implementation | 1 | 1 |
| Debugging | 2 | 0 |
| Testing | 1 | 1 |

Local clock on 12 December, rounding partial minutes up. Code setup 19:38:02 to 19:38:15, implementation through 19:38:56, first test 19:39:57 to 19:40:06. Debugging including review probes and fixes 19:40:37 to 19:41:42. Low-code dependency setup started at 19:36:00 and was verified by 19:36:50. Form and build 19:39:04 to 19:39:31, first test 19:39:49 to 19:39:57. No low-code fixes. Shared test authoring and final rerun took under a minute combined. Follow-up code cleanup and testing ran from 19:44:40 to 19:44:55 within the rounded totals. These are automated work intervals including tool latency.

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 10/10 | 10/10 | Common Chrome suite in §5 |
| Customization | Input listener clears stale output | Separate completion page | Finding 1 and lowcode-demo.png |
| Maintainability | Capacity lives in two files | Title copy and condition share form.json | Finding 3 and §4.2 |
| Security controls | Disabled button on load failure | Required field and regex validation | tests/review.cjs and T6 |
| Portability / versioning | Open index.html directly | Rebuild demo.html with Node | Both sources diff as text in Git |
| Cost | Zero license spend | Free local MIT runtime | No account or hosted service in either launch path |

### 8.3 My selection

**Selected:** code-based

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

Both approaches matched all ten expected results. For a volunteer working offline, opening one HTML file avoids the dependency installation and rebuild in the SurveyJS instructions. The code also lets the volunteer correct a group size in place. Finding 1 shows why clearing the result during that edit matters.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Stale success after edits, silent script failure, duplicate capacity and a missing intermediate-state check |
| Fixes | 5aefb4b clears feedback. a091682 adds the fallback and regression probes. |
| Remaining limitations | Capacity is still duplicated and fixed. Chrome was the only tested browser. |
| Residual security risks | Local changes can falsify availability. A screenshot cannot prove a reservation. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

Use the standalone page for a supervised demonstration with three seats remaining. T8 and T9 show repeatable decisions and the two regressions now pass. Before changing sessions, verify both capacity values from finding 3. Never use this snapshot to allocate seats.


---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

**AI-written example only. The student reflection is still required.**

The most useful result of the review came from watching the gap between two submissions. The ten cases compared answers after a click, so every case passed even when the page showed Available beside a group of four. The extra browser check made that mistake easy to repeat. It also gave the fix a precise target. After editing the field, the output should be empty until the volunteer checks again.

The injection concern had a different outcome. Sending a script tag produced the same instruction as sending a word. Inspecting the output function explained the result. It selects fixed messages and writes plain text. That evidence supports a narrow conclusion about this field, while leaving other possible issues open.

The comparison also exposed a difference that the pass counts hide. SurveyJS replaces the question with a completion screen. The standalone page keeps the field visible, which helps with corrections but makes stale feedback possible. A future test plan should describe what happens during an edit as well as after submission.

**Next improvement:** Generate the displayed capacity and the comparison from one shared value.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | OpenAI Codex, 2026-12-12 |
| Exact model | GPT-6 |
| Prompt (summary) | Full practice implementation requested in this chat |
| Output I used | Standalone page, form definition and shared cases |
| Problems I found in it | Changing a checked value left stale feedback |
| Changes I made | Codex added an input listener and a browser probe |
| Verification sources | Contract section 2.3 and Chrome runs in section 5 |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | OpenAI Codex, 2026-12-12 |
| Exact model | GPT-6 |
| Prompt (summary) | Same-session read-only self-review quoted in section 6.1 |
| Output I used | Five candidate findings and verification steps |
| Problems I found in it | The reflected script hypothesis lacked supporting evidence |
| Changes I made | Codex rejected that hypothesis and fixed findings 1 and 2 |
| Verification sources | Git diff in section 6 and tests/review.cjs |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | Mechanical checks only. Student authorship and approval are outstanding. |
