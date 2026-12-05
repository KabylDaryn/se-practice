
# SIS #05 — Report

**Name:** Kabyl Daryn
**Group:** CSCI-2208
**Date:** 2026-12-05

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Expense Tracker — a command-line application for managing daily expenses. |
| Language and stack | Python, JSON, unittest and Python standard library. |
| Where it comes from (my own / Smart Campus / other: say what) | My own small project, developed with AI assistance for SIS 05. |
| Baseline commit — the project brought in unchanged (§3 of the README) | cf998eb6efac8db4596dfe2a815f1e945e79785d |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6.2 |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | My computer, Windows, Visual Studio Code and PowerShell. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/main.py` — starts the application and provides a CLI menu. |
| Modules | `project/expense_tracker.py` — contains expense management logic and JSON persistence. |
| Dependencies (and where they are declared) | Python standard library modules: json, pathlib and unittest. No external dependencies. Requirements are documented in `project/README.md`. |
| Tests | `project/test_expense_tracker.py` — contains four automated unit tests. |
| Build / run scripts | Commands documented in `project/README.md`: `python main.py`, `python -m unittest -v` and `python -m compileall -q .`. |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing` or `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest -v` | test | yes | pass | All four baseline tests passed. |
| `python -m compileall -q .` | build | yes | pass | Python syntax check completed successfully. No separate packaging build is required. |
| `python main.py` | run | yes | pass | The application started successfully. I added and displayed a sample expense and checked an invalid menu option. |
| Dedicated lint command | lint | no | missing | No dedicated linter is configured in the baseline project. |
| Dedicated type checker | type | no | missing | No static type checker is configured. |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
test_add_expense (test_expense_tracker.TestExpenseTracker.test_add_expense) ... ok
test_delete_expense (test_expense_tracker.TestExpenseTracker.test_delete_expense) ... ok
test_filter_by_category (test_expense_tracker.TestExpenseTracker.test_filter_by_category) ... ok
test_total_expenses (test_expense_tracker.TestExpenseTracker.test_total_expenses) ... ok
----------------------------------------------------------------------
Ran 4 tests in 0.000s
OK
```

All four baseline tests passed. The initial PowerShell command displayed a NativeCommandError because unittest writes its results to stderr. I repeated the command through cmd and saved the output.

The syntax check also completed without errors.

Evidence:
- `evidence/baseline-tests.txt`
- `evidence/baseline-build.txt`

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Invalid expense amounts may be accepted. | `project/expense_tracker.py`, lines 1–45, `add_expense()` converts the amount to float without explicit range validation. | assumption |
| 2 | Invalid indexes may cause incorrect deletion or an exception. | `project/expense_tracker.py`, lines 1–45, `delete_expense()` uses list.pop without explicit bounds validation. | assumption |
| 3 | JSON persistence is not covered by automated tests. | `python -m unittest -v` returned four passing tests covering add, delete, filter and total only. | fact |
| 4 | No dedicated lint check is available. | `project/README.md` documents run, test and syntax-check commands but no lint command. | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | A valid expense can be added successfully. | `test_add_expense` |
| AC2 | The total amount of all expenses is calculated correctly. | `test_total_expenses` |
| AC3 | Expenses can be filtered by their category. | `test_filter_by_category` |
| AC4 | An existing expense can be deleted successfully. | `test_delete_expense` |
| AC5 | The CLI application starts and displays its menu. | `python main.py` |

---


## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` — describes the project's purpose and main features. |
| Architecture | `## Architecture` — explains the project structure and the responsibility of each module. |
| Setup | `## Setup` — describes Python requirements and the working directory. |
| Safe commands | `## Safe commands` — provides commands for running tests, checking syntax and inspecting changes. |
| Coding conventions | `## Coding conventions` — defines naming conventions, code style and development rules. |
| Test expectations | `## Test expectations` — requires regression tests, boundary checks and preservation of existing behaviour. |
| Forbidden actions | `## Forbidden actions` — prohibits secrets, production deployments, destructive commands and unreviewed dependency changes. |

---


## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->The main() function in `project/main.py` starts at line 18
and uses an if/elif chain at lines 33–60 to handle six menu
options.

Adding new features would require modifying the same function
and its menu-handling logic. This could make the application
harder to maintain as it grows.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->
I evaluated the Strategy Pattern.

Each menu operation could be moved into a separate handler.
The application would select the appropriate handler based
on the user's input.

This approach could make future features easier to add
and reduce the size of the main function.

### 4.3 My decision, before and after

**Decision:** not warranted

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->
I decided not to apply the Strategy Pattern because the project
is small and currently has only six menu options. The business
logic is already separated from the user interface.

Adding more abstractions would increase complexity without
providing a significant benefit.

Before:
- main.py — CLI menu and user interaction.
- expense_tracker.py — business logic and JSON persistence.
- test_expense_tracker.py — automated tests.

After:
- The original structure remains unchanged.
- No additional classes or dependencies were introduced.
- No functional code was modified.

The pattern may become useful if the application grows.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
test_add_expense (test_expense_tracker.TestExpenseTracker.test_add_expense) ... ok
test_delete_expense (test_expense_tracker.TestExpenseTracker.test_delete_expense) ... ok
test_filter_by_category (test_expense_tracker.TestExpenseTracker.test_filter_by_category) ... ok
test_total_expenses (test_expense_tracker.TestExpenseTracker.test_total_expenses) ... ok

----------------------------------------------------------------------
Ran 4 tests in 0.001s

OK
```

The syntax check (python -m compileall -q .) completed
without errors. The application also started successfully
and displayed all six menu options.

All acceptance criteria AC1–AC5 still hold.

Evidence: `evidence/pattern-tests.txt`.

No functional code was changed because the pattern was
considered not warranted.


---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | | | | | | | | | | | |
| R2 | | | | | | | | | | | |
| R3 | | | | | | | | | | | |
| R4 | | | | | | | | | | | |
| R5 | | | | | | | | | | | |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R?** —
2. **R?** —

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | | |
| 1b | Lint or type check | | |
| 1c | Build or run from a clean copy | | |
| 1d | Pinned dependencies | | |
| 2a | README accurate | | |
| 2b | Reproducible setup | | |
| 2c | `AGENTS.md` with safe commands and forbidden actions | | |
| 3a | CI | | |
| 3b | Logging an agent can read | | |
| 3c | Security safeguards | | |
| 3d | Review gate before merge | | |

### 7.2 The level and the missing evidence

**Level:** (0, 1, 2 or 3 — by the 80% rule)

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
-

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second mitigation

**Risk:** R?

**What I changed, and what I rejected from the assistant's proposal:**

The test that fails before the fix (or why a test is not feasible):

```text
(paste here)
```

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
(paste here)
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| | | | | | | | |
| | | | | | | | |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | |
| Isolation (branch or worktree) | |
| Allowed files | |
| Commands | |
| Time limit | |
| Prohibited operations | |
| Required artifacts | |
| Human approval, failure and rollback | |

### 9.2 Release decision

**Decision:** GO / CONDITIONAL / NO-GO

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| How I verified it | |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
