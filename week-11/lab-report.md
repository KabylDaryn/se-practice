# Week 11 вЂ” Lab report

**Name:** Kabyl Daryn
**Group:** Monday 16:00-19:00
**Date:** 29.11.2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6.2 |
| Assistant I reviewed with (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Starting point | week-10 |
| Baseline commit вЂ” the checkpoint of Part 0 | 25fb82b |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | My computer, Windows PowerShell |
| Vitest version (the `RUN  vвЂ¦` line of a run) | 1.6.1 |

---

## 2. Task 1 вЂ” the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | All 31 baseline tests passed. |
| `npm run build` | yes | pass | TypeScript and Vite build succeeded. |
| `npm run lint` | no | missing | No lint script in package.json. |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v1.6.1 C:/Users/Kabyl Daryn/se-practice/week-11/app

 вњ“ src/booking.test.ts (31)

 Test Files  1 passed (1)
      Tests  31 passed (31)
   Start at  19:33:31
   Duration  927ms (transform 128ms, setup 0ms, collect 107ms, tests 13ms, environment 0ms, prepare 316ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | app/src/booking.ts вЂ” canBook() |
| The UI component | app/src/App.tsx вЂ” App |
| The repository instructions | app/AGENTS.md |
---

## 3. Task 2 вЂ” the feature, defined before the code

### 3.1 The user story

<!-- The deck's sentence, exactly. -->As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string, 1-60 characters | Reject empty or overly long labels after trimming. |
| `start` | input | string, HH:MM | Reject malformed times and values outside the day. |
| `end` | input | string, HH:MM | Reject malformed times and values outside the day. |
| `isAvailable` | input | boolean | Must be a boolean from canBook. |
| `reasonCode` | input | enum of six reason codes | Reject unknown codes and contradictions with isAvailable. |
| `explanation` | output | string, maximum 280 characters and two sentences | Reject empty, contradictory, overly long or invented content. |

### 3.3 Acceptance criteria and failure behaviour

F1вЂ“F5 (README В§3.4), then what the student sees in each failure:

<!-- Write below this line -->
F1 Existing availability and overlap rules remain unchanged.
F2 The explanation agrees with the deterministic result; no invented booking details.
F3 Empty, malformed or overly long input is rejected.
F4 API timeout, error or unavailable key produces a safe fallback.
F5 A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | A safe validation message without calling the adapter. |
| The model times out | A deterministic fallback explanation. |
| The model fails (error, no key) | A deterministic fallback explanation. |
| The model's answer contradicts the decision, or invents a detail | The generated answer is rejected and replaced with a safe fallback. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
Student input
    -> canBook() and availabilityReason()
    -> Confirmed availability status
    -> explainAvailability()
    -> mockAdapter
    -> Output validation
    -> Generated explanation or deterministic fallback

Only canBook decides availability.
The adapter only explains the existing decision.
```

---

## 4. Task 3 вЂ” build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
The implementation will keep the deterministic booking checker as the single source of truth. The mock adapter will only explain an existing availability decision. Input validation, output validation, timeout handling and deterministic fallback will prevent the adapter from changing or misrepresenting the booking status. No external API, additional dependencies, database, login or secrets are required.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| app/src/booking.ts | Added deterministic reason codes | accept | Existing booking rules and tests were preserved. |
| app/src/explain.ts | Added mock adapter, validation, timeout and fallback | modify | Improved output and timeout validation after review. |
| app/src/explain.test.ts | Added explanation tests | modify | Added nine regression and boundary tests. |
| app/src/App.tsx | Added explanation button and failure simulation | accept | The explanation remains separate from the confirmed status. |
| app/src/index.css | Added explanation panel styling | accept | Improves readability without changing booking logic. |
### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) |mockAdapter |
| The timeout (milliseconds) | 1000|
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | no |

---

## 5. Task 4 вЂ” prompt engineering

### 5.1 Three instructions

```text
A: Explain the room availability result in simple language for a student.
```

```text
B: Explain the deterministic availability result in no more than two sentences and 280 characters. Never change isAvailable, contradict reasonCode, invent booking details, or mention times outside the provided input.
```

```text
C: Explain the confirmed room availability decision in simple language. Never change the decision or invent details. For example, when isAvailable is false and reasonCode is overlap, respond with: The room is unavailable because the requested time overlaps an existing booking. Use no more than two sentences and 280 characters.
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
[
  {
    "roomLabel": "Room A-101",
    "start": "11:00",
    "end": "12:00",
    "isAvailable": true,
    "reasonCode": "available"
  },
  {
    "roomLabel": "Room A-101",
    "start": "10:30",
    "end": "11:30",
    "isAvailable": false,
    "reasonCode": "overlap"
  },
  {
    "roomLabel": "Room A-101",
    "start": "13:00",
    "end": "14:00",
    "isAvailable": false,
    "reasonCode": "room_blocked"
  }
]
A:The result shows whether **Room A-101 is free or occupied** during three different time periods.

### **Explanation of each result**

**1. 11:00вЂ“12:00 вЂ” Room is available**

Available

- `isAvailable: true`
- `reasonCode: "available"`

This means nobody has booked the room during this period, so a student can reserve it.

**2. 10:30вЂ“11:30 вЂ” Room is not available**

Unavailable

- `isAvailable: false`
- `reasonCode: "overlap"`

This means the requested time overlaps with another existing booking. Two bookings cannot use the same room at the same time.

**3. 13:00вЂ“14:00 вЂ” Room is not available**

Unavailable

- `isAvailable: false`
- `reasonCode: "room_blocked"`

This means the room has been blocked by an administrator, so students cannot book it during this period.

### **What do the reason codes mean?**

| Reason code    | Simple meaning                                   |
| -------------- | ------------------------------------------------ |
| `available`    | The room is free.                                |
| `overlap`      | Another booking already exists during this time. |
| `room_blocked` | The room is blocked and cannot be booked.        |

### **Short conclusion for your assignment**

The room availability system checks whether a room can be reserved at a specific time. It returns `true` if the room is available and `false` if it is unavailable. The `reasonCode` explains why the booking is accepted or rejected.

**In this example:** Only the 11:00вЂ“12:00 booking is allowed. The other two requests are rejected because of an overlapping booking and a blocked room.
B:Room A-101 is available from 11:00 to 12:00. The 10:30вЂ“11:30 slot is unavailable due to an overlap, and 13:00вЂ“14:00 is unavailable because the room is blocked.
C:Room A-101 is available from 11:00 to 12:00. The 10:30вЂ“11:30 request is unavailable because it overlaps an existing booking, and 13:00вЂ“14:00 is unavailable because the room is blocked.
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | 2 | 2 | yes | Yes, claimed that an administrator blocked the room. |
| B | 3 | 3 | yes | None |
| C | 3 | 3 | yes | None |


### 5.4 The one I chose

**Chosen:** B 

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->
I chose Prompt B because it provides clear rules and produces a short, accurate explanation. It respects the deterministic availability decision and does not invent booking details. Prompt C also performed well, but Prompt B achieves the same result with a shorter instruction. Prompt A was too verbose and introduced unsupported information about an administrator.Prompt B is stored in app/src/explain.ts as SYSTEM_INSTRUCTION. The three inputs were sent together as one JSON array in each fresh chat. Each prompt was evaluated once.
---

## 6. Task 5 вЂ” tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | Available explanation | Correct explanation | pass | E1 F2: explains an available room |
| E2 | overlap | Overlap explanation | Correct explanation | pass | E2 F2: explains an overlapping booking |
| E3 | blocked room | Blocked explanation | Correct explanation | pass | E3 F2: explains a blocked room |
| E4 | invalid time | Invalid time explanation | Correct explanation | pass | E4 F2: explains an invalid time range |
| E5 | past time | Past time explanation | Correct explanation | pass | E5 F2: explains a past time |
| E6 | empty input | Reject input | Adapter not called | pass | E6 F3: rejects an empty room label |
| E7 | long input | Reject input | Adapter not called | pass | E7 F3: rejects an overly long room label |
| E8 | timeout | Safe fallback | Fallback returned | pass | E8 F4: uses fallback after timeout |
| E9 | simulated API failure | Safe fallback | Fallback returned | pass | E9 F4: uses fallback after API failure |
| UI | the UI never changes the deterministic decision | Separate status and explanation | Status preserved in demonstrated cases | pass | Manual screenshots of available and overlapping requests |

E4 used 12:00вЂ“11:00, E5 supplied the past_time reason directly, and E7 used a 61-character label. These module-level tests do not reproduce every exact README fixture.

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v1.6.1 C:/Users/Kabyl Daryn/se-practice/week-11/app

 вњ“ src/booking.test.ts (31)
 вњ“ src/explain.test.ts (13)

 Test Files  2 passed (2)
      Tests  44 passed (44)
   Start at  19:49:07
   Duration  729ms (transform 113ms, setup 1ms, collect 169ms, tests 60ms, environment 1ms, prepare 498ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | Room A-101 is available from 11:00 to 12:00. The generated explanation is displayed separately from the confirmed status.|
| `evidence/explain-fallback.png` | The 10:30вЂ“11:30 request overlaps an existing booking. Simulated API failure produces a deterministic fallback while the status remains unavailable. |

---

## 7. Task 6 вЂ” the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->
The review was performed in a separate ChatGPT conversation using GPT-6. The reviewer received the proposed Git diff, README.md, AGENTS.md, source files, acceptance criteria and tests. It was instructed to perform a read-only review. The reviewer had no access to edit my local repository and performed static inspection rather than executing the application.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
Code Review: Week 11 вЂ” Smart Campus Room Availability
Read-only review
Changes recommended

Review scope: Correctness, security, maintainability, performance, acceptance criteria F1вЂ“F5 and AC1вЂ“AC6.

Materials inspected:
- Proposed Git diff.
- Week 11 README and feature contract.
- app/AGENTS.md repository instructions.
- Existing booking.test.ts.
- New explain.test.ts.
- App.tsx, booking.ts, explain.ts and CSS.
Verification limitation: This review is based on static inspection of the supplied repository material. I have not executed the Vitest suite, TypeScript build or browser application. Findings below distinguish directly demonstrable code behavior from hypotheses requiring runtime verification.
1. Findings summary
ID	Severity	Category	Finding	Status
V1	Medium	Correctness	Output validator rejects legitimate model-generated explanations	Confirmed
V2	Medium	Correctness	Invalid timeout configuration is not validated	Confirmed
V3	Low	Maintainability	Availability decision is calculated twice	Confirmed
V4	Low	Performance	Timed-out adapter execution is not cancelled	Hypothesis
V5	Low	Testing	Several important validation boundaries lack dedicated tests	Confirmed

No exposed API key, provider SDK, or direct provider API request was identified in the supplied frontend changes.

2. Detailed findings
V1 вЂ” Legitimate model explanations are always rejected

Medium severity
 Confirmed

Affected file: app/src/explain.ts

Category: Correctness / Functional requirements

Evidence:

The validateOutput() function ends with:
return text === messages[input.reasonCode];


This means the output is accepted only if it exactly matches one predefined sentence.

For example, for an available room, the following legitimate explanation is rejected:
The room is available because no existing booking conflicts
with the requested time.


Even though it agrees with the deterministic decision, the application replaces it with the fallback.

Why this matters:

The assignment describes an adapter that can eventually communicate with a real model. The output contract permits explanations of up to two sentences, provided they agree with the deterministic decision and do not invent facts.

Exact string matching is stricter than that contract.

Verification method:

Pass an adapter returning a different but factually correct explanation:
const adapter = async () => ({
  explanation: 'The room is available because no booking conflicts.',
});

const result = await explainAvailability(base, adapter);


Expected: the valid explanation is accepted.

Actual: the fallback is returned.

Minimal recommendation:

Replace exact-string matching with validation of:
- Maximum 280 characters.
- No empty output.
- Maximum two sentences.
- Agreement with isAvailable.
- No unsupported times or booking details.
Keep deterministic fallback as the safety mechanism.

V2 вЂ” Timeout configuration is not validated

Medium severity
 Confirmed

Affected file: app/src/explain.ts

Category: Correctness / Input validation

Evidence:
export async function explainAvailability(
  input: ExplainInput,
  adapter: ExplainAdapter = mockAdapter,
  timeoutMs = 1000
)


The timeout is passed directly to:
timer = setTimeout(() => {
  reject(new Error('Explanation timeout'));
}, timeoutMs);


There is no validation that timeoutMs is a positive, finite number.

Consequently, callers can provide:
- Negative values.
- Zero.
- NaN.
- Values outside the supported timer range.
These can cause unexpected immediate timeouts or inconsistent timeout behavior.

Verification method:

Test the function with:
await explainAvailability(base, mockAdapter, -1);
await explainAvailability(base, mockAdapter, NaN);


Observe whether the adapter's explanation is replaced by the fallback.

Minimal recommendation:

Validate the timeout before starting the adapter:
if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
  throw new Error('Invalid timeout configuration');
}


Optionally enforce a reasonable maximum timeout.

V3 вЂ” Availability is calculated twice

Low severity
 Confirmed

Affected file: app/src/App.tsx

Category: Maintainability / Performance

Evidence:

Inside check():
const ok = canBook(request);
const reasonCode = availabilityReason(request);


Both functions evaluate the same booking rules.

Furthermore, canBook() already delegates to availabilityReason():
export function canBook(request: BookingRequest): boolean {
  return availabilityReason(request) === 'available';
}


Therefore, the booking rules execute twice for each availability check.

Why this matters:

Currently, the application has only a small number of bookings, so the performance impact is negligible.

However, maintaining two calls creates unnecessary work and makes future changes harder to reason about.

Verification method:

Inspect the implementation of both functions and trace the calls made by check().

Minimal recommendation:

Calculate the reason once:
const reasonCode = availabilityReason(request);
const ok = reasonCode === 'available';


This preserves the deterministic decision and avoids duplicate evaluation.

V4 вЂ” Timed-out adapter execution is not cancelled

Low severity
 Hypothesis

Affected file: app/src/explain.ts

Category: Performance / Resource management

Evidence:
const output = await Promise.race([
  adapter({ ...safeInput }),
  timeout,
]);


Promise.race() stops waiting for the losing promise, but does not cancel its execution.

If an adapter performs a network request, that request could continue after the fallback has already been returned.

The current mock adapter does not make network requests, so this is not an observed problem with the supplied implementation.

Verification method:

Create a fake adapter that records whether its underlying operation continues after the timeout.

Check whether it is still executing after explainAvailability() returns.

Minimal recommendation:

For a future network adapter, support AbortController or another cancellation mechanism and abort the request when the timeout expires.

This is a future-proofing recommendation, not a confirmed current security vulnerability.

V5 вЂ” Validation boundary tests are incomplete

Low severity
 Confirmed

Affected file: app/src/explain.test.ts

Category: Testing / Reliability

Evidence:

The test suite covers:
- Empty room labels.
- Overly long room labels.
- Malformed time.
- API failure.
- Timeout.
- Contradictory explanations.
- Invented booking details.
- Overly long output.
However, it does not explicitly test several boundaries:
1. Room labels containing exactly 60 characters.
2. Room labels containing only whitespace.
3. Invalid timeout configuration.
4. An explanation containing more than two sentences.
5. A legitimate alternative explanation that agrees with the decision.
The last two cases are particularly important because the current output validator has stricter behavior than the assignment contract.

Verification method:

Add boundary tests to explain.test.ts and execute:
npx vitest run


Minimal recommendation:

Add focused tests for the missing boundaries, particularly the legitimate alternative explanation and the maximum sentence count.
3. Acceptance criteria assessment
Requirement	Assessment	Evidence
AC1 вЂ” Valid time range	Preserved	Original validation conditions retained
AC2 вЂ” Maximum 120 minutes	Preserved	Same duration comparison
AC3 вЂ” Blocked rooms	Preserved	Same blocked-room check
AC4 вЂ” Overlapping bookings	Preserved	Same overlap comparison
AC5 вЂ” Booking immutability	Preserved	Read-only iteration over bookings
AC6 вЂ” Additional requirement	Unverified	Exact requirement is absent from supplied instructions
F1 вЂ” Existing rules	Preserved	canBook delegates to availabilityReason
F2 вЂ” Explanation correctness	Needs improvement	Exact-string validation is overly restrictive
F3 вЂ” Input validation	Mostly implemented	Length and time-format validation
F4 вЂ” Failure handling	Implemented	Timeout, catch and fallback
F5 вЂ” Status distinction	Implemented	Separate status and explanation sections

4. Security assessment
No confirmed security vulnerabilities identified
Security check	Result
API keys in frontend	None identified
Provider SDK imports	None identified
Direct provider API requests	None identified
Model changing booking decisions	Not possible through the supplied explanation implementation
React HTML injection	No unsafe HTML rendering identified
User input handling	Room labels are trimmed and length-validated
Model output handling	Strict output allowlist prevents arbitrary text from being displayed

One important positive design decision is that the deterministic booking function remains authoritative.

The explanation feature cannot modify the booking array or change the availability result.
5. Recommended repair order
I would prioritize the following two findings for the assignment's repair section:
Priority 1 вЂ” V1
Medium

Fix output validation.

This is the most important functional issue because it prevents legitimate model-generated explanations from being accepted.


Priority 2 вЂ” V2
Medium

Validate timeout configuration.

This prevents invalid configuration values from silently producing unexpected fallback behavior.


V3 is also worth fixing, but it is a smaller optimization.
6. Final review verdict
Not ready for final acceptance
The implementation has a sound overall architecture:
- Deterministic availability decisions.
- Separate explanation module.
- Mock adapter.
- Graceful fallback.
- No browser API secrets.
- Existing booking tests retained in the supplied project.
However, I recommend fixing V1 and V2 before demonstration.

Important: The findings above are static-review findings, not claims that the complete test suite or build has failed. Runtime verification remains necessary.
Suggested final verification commands
Run these from week-11/app/:
npm install
npx vitest run
npm run build


Then verify manually:
1. Available room produces an explanation.
2. Overlapping booking remains unavailable.
3. Blocked room remains unavailable.
4. Simulated API failure produces the fallback.
5. Changing the explanation never changes the availability decision.
Overall conclusion: The architecture is good, the main booking rules appear preserved, and the most important improvement is making output validation follow the actual explanation contract rather than requiring one exact sentence.
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.
| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | Strict output matching | correctness | medium | explain.ts | Inspected exact string comparison | confirmed | reviewer |
| V2 | Missing timeout validation | correctness | medium | explain.ts | Inspected timeoutMs and setTimeout | confirmed | reviewer |
| V3 | Duplicate availability calculation | maintainability | low | App.tsx | Checked both function calls using Select-String | confirmed | reviewer |
| V4 | Adapter execution not cancelled | performance | low | explain.ts | Inspected Promise.race; no real network adapter exists | plausible | reviewer |
| V5 | Missing boundary tests | tests | low | explain.test.ts | Inspected existing test cases | confirmed | reviewer |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->
I inspected the source files and confirmed that canBook delegates to availabilityReason. I also checked the timeout implementation and existing test cases. The project does not contain a lint script. A linter might identify formatting or certain code-quality issues, but it would not reliably detect incorrect explanation semantics or missing business-rule tests.

---

## 8. Task 7 вЂ” repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:**The original validator accepted only one exact sentence for each reason code. I added a second approved explanation for every reason code, allowing safe alternative wording while preserving deterministic fallback.

**What I rejected from the assistant's proposal, and why:**I did not adopt unrestricted keyword-based validation because it could accept contradictory statements or invented booking details. The expanded allowlist is safer but still rejects arbitrary valid paraphrases.

The diff (`git diff`):

```text
commit e6a2201e1554c49f441f8f4688dcd33ff54a85d4
Author: Kabyl Daryn <daryng04t@gmail.com>
Date:   Sun Nov 29 20:15:01 2026 +0500

    week-11: fix V1 - accept safe alternative explanations

diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index cf9bed5..bf40566 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -25,6 +25,14 @@ const messages: Record<ReasonCode, string> = {
   room_blocked: 'The room is unavailable because it is blocked.',
   overlap: 'The room is unavailable because the requested time overlaps an existing booking.',
 };
+const alternativeMessages: Record<ReasonCode, string> = {
+  available: 'The room is available because no booking conflicts.',
+  invalid_time: 'The requested time range is invalid.',
+  past_time: 'The requested start time must be after the current time.',
+  too_long: 'The requested booking exceeds the 120-minute limit.',
+  room_blocked: 'The room cannot be booked because it is blocked.',
+  overlap: 'The room cannot be booked because of an existing overlapping booking.',
+};
 
 function validTime(value: unknown): boolean {
   return (
@@ -80,7 +88,12 @@ function validateOutput(
 
   // Only approved explanations are accepted.
   // This prevents contradictory or invented booking details.
-  return text === messages[input.reasonCode];
+    const normalized = text.trim();
+
+    return (
+    normalized === messages[input.reasonCode] ||
+    normalized === alternativeMessages[input.reasonCode]
+    );
 }
 
 export async function explainAvailability
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** The original function passed timeoutMs directly to setTimeout without validation. The updated function rejects invalid, non-integer, non-positive and excessively large timeout values before calling the adapter.

**What I rejected from the assistant's proposal, and why:** No part of the timeout validation proposal was rejected. I used an explicit integer check and the supported timer range. Regression tests were added to verify invalid timeout values.

The diff (`git diff`):

```diff
diff --git a/week-11/app/src/explain.ts b/week-11/app/src/explain.ts
index bf40566..116b263 100644
--- a/week-11/app/src/explain.ts
+++ b/week-11/app/src/explain.ts
@@ -2,0 +3,2 @@ import type { ReasonCode } from './booking';
+export const SYSTEM_INSTRUCTION =
+  'Explain the deterministic availability result in no more than two sentences and 280 characters. Never change isAvailable, contradict reasonCode, invent booking details, or mention times outside the provided input.';
@@ -106,0 +109,7 @@ export async function explainAvailability(
+  if (
+  !Number.isInteger(timeoutMs) ||
+  timeoutMs <= 0 ||
+  timeoutMs > 2147483647
+) {
+  throw new Error('Invalid timeout configuration.');
+}
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
RUN  v1.6.1 C:/Users/Kabyl Daryn/se-practice/week-11/app

 вњ“ src/explain.test.ts (22)
 вњ“ src/booking.test.ts (31)

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  20:10:29
   Duration  906ms (transform 177ms, setup 0ms, collect 238ms, tests 51ms, environment 1ms, prepare 703ms)
```

### 8.4 Ready for demonstration?

**Ready:** yes

**What remains unresolved:**

<!-- Write below this line -->V3 remains a minor optimization. V4 concerns cancellation in a future network adapter. V1 still uses a restricted allowlist rather than full semantic validation. AC6 could not be independently verified because its exact definition was not supplied. No real API is connected. The project also has reported dependency vulnerabilities that have not been resolved.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| L10 | The V2 fix only adds timeout validation and regression tests. The checker requires both added and removed lines, so it rejects the genuine addition-only Git diff. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
AI generated the explanation feature, including `explain.ts`, the mock adapter, input/output validation, timeout handling, fallback messages, UI changes, and new tests. I checked V1 and found that the output validator accepted only an exact predefined sentence, rejecting other explanations that could still follow the contract. I checked V2 and found that `timeoutMs` was passed to `setTimeout` without validating its value. E8 checks timeout handling using an adapter that never resolves and a short timeout; the function should return the safe fallback instead of waiting forever. I kept the mock adapter because the assignment does not require a real AI API, and the deterministic checker must remain responsible for availability. The test count increased from 31 to 53, adding 22 tests.
