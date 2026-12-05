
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

I used ChatGPT in a regular chat without direct access to my
local repository. I pasted the contents of AGENTS.md,
expense_tracker.py, main.py and test_expense_tracker.py.

The assistant was instructed to review the project without
modifying the code. No repository files were changed during
the review.


What you sent, exactly:

```text
Analyze the Expense Tracker project and identify potential security, data integrity, and reliability risks. Consider invalid user inputs, negative or non-numeric expense amounts, invalid deletion indexes, JSON file corruption, unsafe file handling, and possible data loss. Evaluate the likelihood and impact of each risk, explain how it could affect the application, and recommend practical mitigation measures without modifying the code.
```

The answer, pasted unedited:

```text
# **Read-only AI Risk Review — Expense Tracker**

**Review mode:** Read-only\
**Assistant:** ChatGPT (GPT-6.2)\
**Date:** 2026-12-05\
**Scope:** `expense_tracker.py`, `main.py`, `test_expense_tracker.py`, `AGENTS.md`

The review follows the restrictions defined in `AGENTS.md`. No files have been modified, no dependencies have been installed, and no commands have been executed.

## **1. Risk findings**

### **R1 — Invalid expense amount validation**

High risk

Correctness

**Component:** `project/expense_tracker.py`, `add_expense()`

```
"amount": float(amount),
```

The method converts the provided amount to a floating-point number without checking whether it is positive or finite.

Potential consequences:

- Negative expenses can incorrectly reduce the total.
- Zero-value expenses can be recorded.
- Non-numeric input can raise a `ValueError`.
- Values such as `NaN` and `Infinity` can produce invalid totals.

**Recommendation:** Validate that the amount is numeric, finite and greater than zero. Handle invalid input without terminating the application.

**Likelihood:** 3 — likely\
**Impact:** 3 — serious\
**Risk score:** 9/9

### **R2 — Invalid deletion indexes**

High risk

Correctness

**Component:** `project/expense_tracker.py`, `delete_expense()` and `project/main.py`, lines 45–51.

```
index = int(input("Expense number: ")) - 1tracker.delete_expense(index)
```

```
def delete_expense(self, index):    self.expenses.pop(index)
```

Python supports negative list indexes. If the user enters `0`, the application converts it to `-1`, potentially deleting the last expense instead of rejecting the input.

An out-of-range index can also raise an `IndexError`.

**Recommendation:** Validate that the index is within the valid range before deleting an expense. Handle invalid and non-numeric input in the CLI.

**Likelihood:** 3 — likely\
**Impact:** 3 — serious\
**Risk score:** 9/9

### **R3 — Corrupted JSON file**

Medium risk

Correctness / reliability

**Component:** `project/expense_tracker.py`, `load()`

```
self.expenses = json.loads(    path.read_text(encoding="utf-8"))
```

The application does not handle malformed JSON or validate the structure of loaded data.

A corrupted file could prevent the application from starting. Valid JSON with an incorrect structure could also cause errors during expense operations.

**Recommendation:** Handle JSON decoding errors, validate the loaded data structure and preserve corrupted files for recovery instead of silently overwriting them.

**Likelihood:** 2 — possible\
**Impact:** 3 — serious\
**Risk score:** 6/9

### **R4 — Non-atomic file saving**

Medium risk

Correctness / data integrity

**Component:** `project/expense_tracker.py`, `save()`

```
Path(filename).write_text(    json.dumps(self.expenses, indent=4),    encoding="utf-8")
```

The existing JSON file is overwritten directly. An interruption during writing, such as a power failure or unexpected process termination, could leave the file incomplete.

This may result in permanent data loss because there is no recovery mechanism.

**Recommendation:** Write the data to a temporary file and replace the original file only after the write completes successfully. Consider maintaining a backup.

**Likelihood:** 2 — possible\
**Impact:** 3 — serious\
**Risk score:** 6/9

### **R5 — Unrestricted file paths**

Low risk

Security

**Component:** `project/expense_tracker.py`, `save()` and `load()`

```
def save(self, filename="expenses.json"):
```

Both methods accept arbitrary file paths. A future caller could accidentally read or overwrite files outside the intended data directory, subject to operating system permissions.

However, the current CLI does not allow users to supply a filename. Therefore, direct exploitation through the current menu is not demonstrated.

**Recommendation:** Restrict file operations to an approved data directory or a controlled storage location.

**Likelihood:** 1 — unlikely\
**Impact:** 3 — serious\
**Risk score:** 3/9

### **R6 — Insufficient automated test coverage**

Medium risk

Maintainability

**Component:** `project/test_expense_tracker.py`

The four existing tests cover adding, deleting, filtering and calculating expenses. They do not cover invalid inputs, deletion boundaries, JSON persistence or corrupted data.

A coding agent could introduce regressions that would not be detected by the existing tests.

**Recommendation:** Add regression tests, boundary tests, invalid-input tests and persistence tests using temporary files.

**Likelihood:** 3 — likely\
**Impact:** 2 — moderate\
**Risk score:** 6/9

### **R7 — Missing automated quality gates**

Low risk

Agent operations

**Component:** Missing automated CI quality gate for the supplied project.

The provided project has manual test and syntax-check commands, but no project-specific automated quality gate was supplied for review.

A background coding agent could propose changes without automatically demonstrating that all checks pass.

**Recommendation:** Configure automated tests and syntax checks for proposed changes and require human review before merging.

**Likelihood:** 2 — possible\
**Impact:** 2 — moderate\
**Risk score:** 4/9

## **2. Risk assessment summary**

Risk score — Likelihood × Impact

R1 — Invalid expense amounts

9/9

R2 — Invalid deletion indexes

9/9

R3 — Corrupted JSON file

6/9

R4 — Non-atomic saving

6/9

R6 — Insufficient test coverage

6/9

R7 — Missing quality gates

4/9

R5 — Unrestricted file paths

3/9

| ID | Category         | L | I | Score |
| -- | ---------------- | - | - | ----- |
| R1 | Correctness      | 3 | 3 | 9     |
| R2 | Correctness      | 3 | 3 | 9     |
| R3 | Correctness      | 2 | 3 | 6     |
| R4 | Correctness      | 2 | 3 | 6     |
| R5 | Security         | 1 | 3 | 3     |
| R6 | Maintainability  | 3 | 2 | 6     |
| R7 | Agent operations | 2 | 2 | 4     |

## **3. Recommended mitigation priorities**

The two highest-priority risks are:

**R1 — Invalid expense amount validation.** Financial calculations depend on valid expense amounts. Invalid values can compromise the application's primary functionality.

**R2 — Invalid deletion indexes.** Incorrect index handling can cause unintended deletion of saved financial records.

Both risks should be reproduced with regression tests before implementing their mitigations.

## **4. Preliminary release decision**

**NO-GO — pending verification and mitigation.**

The application should not be considered ready for unrestricted release until the highest-priority risks are verified and addressed.

## **5. Review limitations**

This assessment is based on static inspection of the supplied source code and agent instructions. The likelihood and impact scores are preliminary estimates, not measured incident frequencies.

No runtime experiments have been performed during this review. The existence of repository-level CI configuration could not be determined from the supplied files. All findings must be independently checked by the repository owner and classified as `confirmed`, `plausible` or `unsupported` before finalizing the risk register.

**Files modified: 0.**
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Invalid expense amounts | correctness | Ran add_expense() with -500, abc and nan. | confirmed | Negative amount was accepted and reduced the total to 500.0. Non-numeric input raised ValueError. NaN produced Total: nan. |
| 2 | Invalid deletion indexes | correctness | Inspected main.py and ran delete_expense() with -1 and 99. | confirmed | expense_tracker.py:19 uses list.pop without validation. Index 99 on an empty tracker raised IndexError. main.py converts menu input 0 to -1. |
| 3 | Corrupted JSON | correctness | Created an invalid JSON file in a temporary directory and called load(). | confirmed | JSONDecodeError was raised at expense_tracker.py:43. |
| 4 | Non-atomic file saving | correctness | Inspected expense_tracker.py:33–37. | plausible | write_text() directly overwrites the file. Actual interruption and data loss were not reproduced. |
| 5 | Unrestricted file paths | security | Inspected expense_tracker.py:33–45. | plausible | save() and load() accept arbitrary paths, but the current CLI does not expose filename input. |
| 6 | Insufficient test coverage | maintainability | Ran Select-String on test_expense_tracker.py using the pattern "def test_". | confirmed | Only four tests exist, at lines 11, 15, 20 and 29. Invalid input and persistence are not tested. |
| 7 | Missing CI quality gates | agent operations | Ran git ls-files .github/workflows sis-05. | confirmed | No tracked CI workflow was listed for the reviewed repository. |

The investigation was performed locally using Python and PowerShell.
Temporary files were used for the corrupted JSON experiment.

No functional project files were modified during the review.
The git status command showed only report.md as modified,
both before and after the investigation.

---

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | Missing amount validation → invalid values are accepted → incorrect financial totals or application errors. | project/expense_tracker.py | Negative amount accepted; Total: 500.0; ValueError for abc; Total: nan. | confirmed | 3 | 3 | 9 | Validate positive finite amounts and handle invalid input. | Developer | Add R1 regression tests for invalid amounts and run all existing tests. |
| R2 | correctness | Missing index validation → invalid deletion request → unintended deletion or application error. | project/expense_tracker.py | Line 19 uses list.pop; IndexError reproduced with index 99. | confirmed | 3 | 3 | 9 | Validate deletion indexes and handle invalid CLI input. | Developer | Add R2 regression tests for negative and out-of-range indexes. |
| R3 | correctness | Missing JSON error handling → corrupted file is loaded → application cannot start normally. | project/expense_tracker.py | JSONDecodeError reproduced at line 43. | confirmed | 2 | 3 | 6 | Handle JSON errors and validate loaded data. | Developer | Test loading malformed JSON using temporary files. |
| R4 | correctness | Direct file overwrite → interrupted write → possible data loss. | project/expense_tracker.py | Lines 33–37 use write_text directly. | plausible | 2 | 3 | 6 | Use atomic file replacement and consider backups. | Developer | Test interrupted writes using temporary files. |
| R5 | security | Unrestricted filename parameter → unintended file access → possible overwrite of unrelated files. | project/expense_tracker.py | Lines 33 and 39 accept custom filenames. | plausible | 1 | 3 | 3 | Restrict production file operations to an approved storage location. | Developer | Test allowed and disallowed paths in a temporary directory. |
| R6 | maintainability | Limited test coverage → defects remain undetected → future regressions. | project/test_expense_tracker.py | Four baseline tests only; no invalid input or persistence tests. | confirmed | 3 | 2 | 6 | Add regression, boundary and persistence tests. | Developer | Inspect test coverage and run the expanded test suite. |
| R7 | agent operations | No tracked CI workflow → checks are not automatically enforced → unverified changes may be accepted. | missing: CI quality gate | git ls-files returned no .github/workflows files. | confirmed | 2 | 2 | 4 | Configure CI and require human review. | Developer | Verify CI execution and repository review requirements. |


### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — Score 9 (L=3, I=3). Negative amounts were accepted and reduced the total to 500.0, while NaN produced an invalid total. Invalid input is likely during normal use and seriously affects calculation accuracy.
2. **R2** — Score 9 (L=3, I=3). The experiment showed Before: 1 and After: 0 when deleting with index -1. Invalid indexes are likely during normal use and can cause unintended data loss.

---


---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | python -m unittest -v runs all four baseline tests. |
| 1b | Lint or type check | no | No dedicated linter or static type checker is configured. |
| 1c | Build or run from a clean copy | yes | Exported the committed project to a temporary directory using git archive. Tests, syntax check and application startup succeeded. |
| 1d | Pinned dependencies | yes | The project uses only the Python standard library. No third-party dependencies are required. |
| 2a | README accurate | yes | The commands documented in project/README.md work as written. |
| 2b | Reproducible setup | yes | project/README.md explains the Python requirements and commands for running and testing the application. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | project/AGENTS.md contains all seven required sections and four mandatory restrictions. |
| 3a | CI | no | git ls-files .github/workflows returned no tracked workflow files. |
| 3b | Logging an agent can read | yes | Python tracebacks and unittest output provide readable error and test information. |
| 3c | Security safeguards | no | Input validation is incomplete, and no automated secret scanning or dependency audit is configured. |
| 3d | Review gate before merge | no | AGENTS.md does not explicitly require human approval before merging. Repository branch protection was not verified. |

### 7.2 The level and the missing evidence

**Level:** 0

Level 1: 3/4 (75%)
Level 2: 3/3 (100%)
Level 3: 1/4 (25%)

The project does not reach Level 1 because only 75% of
its requirements are satisfied. The required threshold
is at least 80%.

Although all Level 2 requirements are satisfied, Level 2
cannot be reached until Level 1 is completed.

**Missing evidence for the next level:**

- Row 1b: A configured lint or static type-checking tool
  with a documented command and successful execution.

---



## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I added amount validation to the add_expense() method.
The method now accepts only positive and finite numeric
amounts. Invalid values raise ValueError.

I also added exception handling to the CLI so that invalid
input does not terminate the application.

I used Python's standard math module instead of introducing
additional dependencies. No major architectural changes
were needed. I did not reject the core validation proposal.

I inspected the changes using git diff before committing.

Commit: 94f41c3

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) ... 
  test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount=-500) ... FAIL
  test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount=0) ... FAIL
  test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount='nan') ... FAIL
  test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount='inf') ... FAIL
  test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount='-inf') ... FAIL
test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) ... FAIL
test_R1_valid_amount (test_expense_tracker.TestExpenseTracker.test_R1_valid_amount) ... ok
test_add_expense (test_expense_tracker.TestExpenseTracker.test_add_expense) ... ok
test_delete_expense (test_expense_tracker.TestExpenseTracker.test_delete_expense) ... ok
test_filter_by_category (test_expense_tracker.TestExpenseTracker.test_filter_by_category) ... ok
test_total_expenses (test_expense_tracker.TestExpenseTracker.test_total_expenses) ... ok

======================================================================
FAIL: test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount=-500)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 37, in test_R1_invalid_amounts
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount=0)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 37, in test_R1_invalid_amounts
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount='nan')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 37, in test_R1_invalid_amounts
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount='inf')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 37, in test_R1_invalid_amounts
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) (amount='-inf')
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 37, in test_R1_invalid_amounts
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 42, in test_R1_invalid_amounts
    self.assertEqual(self.tracker.get_expenses(), [])
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: Lists differ: [{'name': 'Invalid', 'amount': -500.0, 'ca[237 chars]od'}] != []

First list contains 5 additional elements.
First extra element 0:
{'name': 'Invalid', 'amount': -500.0, 'category': 'Food'}

+ []
- [{'amount': -500.0, 'category': 'Food', 'name': 'Invalid'},
-  {'amount': 0.0, 'category': 'Food', 'name': 'Invalid'},
-  {'amount': nan, 'category': 'Food', 'name': 'Invalid'},
-  {'amount': inf, 'category': 'Food', 'name': 'Invalid'},
-  {'amount': -inf, 'category': 'Food', 'name': 'Invalid'}]

----------------------------------------------------------------------
Ran 6 tests in 0.008s

FAILED (failures=6)

```

Before the mitigation, five invalid amount subtests failed.
The final assertion also failed because invalid expenses
were added to the list.

After the mitigation, all six tests passed.

Evidence:
- evidence/R1-before.txt
- evidence/R1-after.txt

The diff (`git diff`):

```diff
diff --git a/sis-05/project/expense_tracker.py b/sis-05/project/expense_tracker.py
index 61f2213..a3843ce 100644
--- a/sis-05/project/expense_tracker.py
+++ b/sis-05/project/expense_tracker.py
@@ -1,4 +1,4 @@
-
+import math
 import json
 from pathlib import Path
 
@@ -8,11 +8,22 @@ class ExpenseTracker:
         self.expenses = []
 
     def add_expense(self, name, amount, category):
+        try:
+            amount = float(amount)
+        except (ValueError, TypeError, OverflowError):
+            raise ValueError("Amount must be a valid number.")
+
+        if not math.isfinite(amount) or amount <= 0:
+            raise ValueError(
+                "Amount must be positive and finite."
+            )
+
         expense = {
             "name": name,
-            "amount": float(amount),
+            "amount": amount,
             "category": category
         }
+
         self.expenses.append(expense)
 
     def delete_expense(self, index):
diff --git a/sis-05/project/main.py b/sis-05/project/main.py
index 8d41cde..f0b74b4 100644
--- a/sis-05/project/main.py
+++ b/sis-05/project/main.py
@@ -35,9 +35,12 @@ def main():
             amount = input("Amount: ")
             category = input("Category: ")
 
-            tracker.add_expense(name, amount, category)
-            tracker.save()
-            print("Expense added.")
+            try:
+                tracker.add_expense(name, amount, category)
+                tracker.save()
+                print("Expense added.")
+            except ValueError as e:
+                print(f"Error: {e}")
 
         elif choice == "2":
             show_expenses(tracker.get_expenses())
diff --git a/sis-05/project/test_expense_tracker.py b/sis-05/project/test_expense_tracker.py
index 033da85..c1028e1 100644
--- a/sis-05/project/test_expense_tracker.py
+++ b/sis-05/project/test_expense_tracker.py
@@ -31,7 +31,19 @@ class TestExpenseTracker(unittest.TestCase):
         self.tracker.delete_expense(0)
 
         self.assertEqual(len(self.tracker.get_expenses()), 0)
-
+    def test_R1_invalid_amounts(self):
+        for amount in [-500, 0, "abc", "nan", "inf", "-inf"]:
+            with self.subTest(amount=amount):
+                with self.assertRaises(ValueError):
+                    self.tracker.add_expense(
+                        "Invalid", amount, "Food"
+                    )
+
+        self.assertEqual(self.tracker.get_expenses(), [])
+
+    def test_R1_valid_amount(self):
+        self.tracker.add_expense("Lunch", "2500", "Food")
+        self.assertEqual(self.tracker.get_total(), 2500)    
 
 if __name__ == "__main__":
     unittest.main()

```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I added index type and bounds validation to delete_expense().

Negative indexes, non-integer indexes and indexes outside
the list now raise ValueError before any expense is removed.

I also added exception handling to the CLI. Invalid deletion
requests return the user to the menu without saving changes.

I kept the original list-based storage and deletion method.
I did not reject the core validation proposal or introduce
unnecessary architectural changes.

I inspected the changes using git diff before committing.

Commit: 2564109

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) ... ok
test_R1_valid_amount (test_expense_tracker.TestExpenseTracker.test_R1_valid_amount) ... ok
test_R2_empty_tracker (test_expense_tracker.TestExpenseTracker.test_R2_empty_tracker) ... ERROR
test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) ... 
  test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=-1) ... FAIL
  test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=-2) ... ERROR
  test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=2) ... ERROR
  test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=99) ... ERROR
test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) ... FAIL
test_R2_valid_index (test_expense_tracker.TestExpenseTracker.test_R2_valid_index) ... ok
test_add_expense (test_expense_tracker.TestExpenseTracker.test_add_expense) ... ok
test_delete_expense (test_expense_tracker.TestExpenseTracker.test_delete_expense) ... ok
test_filter_by_category (test_expense_tracker.TestExpenseTracker.test_filter_by_category) ... ok
test_total_expenses (test_expense_tracker.TestExpenseTracker.test_total_expenses) ... ok

======================================================================
ERROR: test_R2_empty_tracker (test_expense_tracker.TestExpenseTracker.test_R2_empty_tracker)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 61, in test_R2_empty_tracker
    self.tracker.delete_expense(0)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\expense_tracker.py", line 30, in delete_expense
    self.expenses.pop(index)
    ~~~~~~~~~~~~~~~~~^^^^^^^
IndexError: pop from empty list

======================================================================
ERROR: test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=-2)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 54, in test_R2_invalid_indexes
    self.tracker.delete_expense(index)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\expense_tracker.py", line 30, in delete_expense
    self.expenses.pop(index)
    ~~~~~~~~~~~~~~~~~^^^^^^^
IndexError: pop index out of range

======================================================================
ERROR: test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=2)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 54, in test_R2_invalid_indexes
    self.tracker.delete_expense(index)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\expense_tracker.py", line 30, in delete_expense
    self.expenses.pop(index)
    ~~~~~~~~~~~~~~~~~^^^^^^^
IndexError: pop index out of range

======================================================================
ERROR: test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=99)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 54, in test_R2_invalid_indexes
    self.tracker.delete_expense(index)
    ~~~~~~~~~~~~~~~~~~~~~~~~~~~^^^^^^^
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\expense_tracker.py", line 30, in delete_expense
    self.expenses.pop(index)
    ~~~~~~~~~~~~~~~~~^^^^^^^
IndexError: pop index out of range

======================================================================
FAIL: test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) (index=-1)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 53, in test_R2_invalid_indexes
    with self.assertRaises(ValueError):
         ~~~~~~~~~~~~~~~~~^^^^^^^^^^^^
AssertionError: ValueError not raised

======================================================================
FAIL: test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "C:\Users\Kabyl Daryn\se-practice\sis-05\project\test_expense_tracker.py", line 56, in test_R2_invalid_indexes
    self.assertEqual(len(self.tracker.get_expenses()), 2)
    ~~~~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: 1 != 2

----------------------------------------------------------------------
Ran 9 tests in 0.012s

FAILED (failures=2, errors=4)

```

Before the mitigation, the test suite reported two failures
and four errors.

The negative index removed an existing expense, and invalid
indexes raised IndexError instead of the expected ValueError.

After the mitigation, all nine tests passed.

Evidence:
- evidence/R2-before.txt
- evidence/R2-after.txt

The diff (`git diff`):

```diff
diff --git a/sis-05/project/expense_tracker.py b/sis-05/project/expense_tracker.py
index a3843ce..8037cde 100644
--- a/sis-05/project/expense_tracker.py
+++ b/sis-05/project/expense_tracker.py
@@ -27,6 +27,12 @@ class ExpenseTracker:
         self.expenses.append(expense)
 
     def delete_expense(self, index):
+        if type(index) is not int:
+            raise ValueError("Index must be an integer.")
+
+        if index < 0 or index >= len(self.expenses):
+            raise ValueError("Invalid expense index.")
+
         self.expenses.pop(index)
 
     def get_expenses(self):
diff --git a/sis-05/project/main.py b/sis-05/project/main.py
index f0b74b4..f8a4a31 100644
--- a/sis-05/project/main.py
+++ b/sis-05/project/main.py
@@ -47,9 +47,14 @@ def main():
 
         elif choice == "3":
             show_expenses(tracker.get_expenses())
-            index = int(input("Expense number: ")) - 1
 
-            tracker.delete_expense(index)
+            try:
+                index = int(input("Expense number: ")) - 1
+                tracker.delete_expense(index)
+            except ValueError as e:
+                print(f"Error: {e}")
+                continue
+
             tracker.save()
             print("Expense deleted.")
 
diff --git a/sis-05/project/test_expense_tracker.py b/sis-05/project/test_expense_tracker.py
index c1028e1..9696433 100644
--- a/sis-05/project/test_expense_tracker.py
+++ b/sis-05/project/test_expense_tracker.py
@@ -44,6 +44,30 @@ class TestExpenseTracker(unittest.TestCase):
     def test_R1_valid_amount(self):
         self.tracker.add_expense("Lunch", "2500", "Food")
         self.assertEqual(self.tracker.get_total(), 2500)    
+    def test_R2_invalid_indexes(self):
+        self.tracker.add_expense("Lunch", 2500, "Food")
+        self.tracker.add_expense("Bus", 500, "Transport")
+
+        for index in [-1, -2, 2, 99]:
+            with self.subTest(index=index):
+                with self.assertRaises(ValueError):
+                    self.tracker.delete_expense(index)
+
+        self.assertEqual(len(self.tracker.get_expenses()), 2)
+        self.assertEqual(self.tracker.get_total(), 3000)
 
+    def test_R2_empty_tracker(self):
+        with self.assertRaises(ValueError):
+            self.tracker.delete_expense(0)
+
+    def test_R2_valid_index(self):
+        self.tracker.add_expense("Lunch", 2500, "Food")
+        self.tracker.add_expense("Bus", 500, "Transport")
+
+        self.tracker.delete_expense(1)
+
+        self.assertEqual(len(self.tracker.get_expenses()), 1)
+        self.assertEqual(self.tracker.get_total(), 2500)
+        
 if __name__ == "__main__":
     unittest.main()

```

### 8.3 The final checks

The real output of the final test run (and any other check you ran):

```text
test_R1_invalid_amounts (test_expense_tracker.TestExpenseTracker.test_R1_invalid_amounts) ... ok
test_R1_valid_amount (test_expense_tracker.TestExpenseTracker.test_R1_valid_amount) ... ok
test_R2_empty_tracker (test_expense_tracker.TestExpenseTracker.test_R2_empty_tracker) ... ok
test_R2_invalid_indexes (test_expense_tracker.TestExpenseTracker.test_R2_invalid_indexes) ... ok
test_R2_valid_index (test_expense_tracker.TestExpenseTracker.test_R2_valid_index) ... ok
test_add_expense (test_expense_tracker.TestExpenseTracker.test_add_expense) ... ok
test_delete_expense (test_expense_tracker.TestExpenseTracker.test_delete_expense) ... ok
test_filter_by_category (test_expense_tracker.TestExpenseTracker.test_filter_by_category) ... ok
test_total_expenses (test_expense_tracker.TestExpenseTracker.test_total_expenses) ... ok

----------------------------------------------------------------------
Ran 9 tests in 0.001s

OK
```

The Python syntax check completed without errors:

    python -m compileall -q .

I also performed manual CLI verification:

- Negative expense amount: rejected.
- Deletion index 0: rejected.
- Deletion index 99: rejected.
- Non-numeric deletion input abc: rejected.
- The existing expense remained visible during subsequent
  deletion attempts.
- The application returned to its menu after invalid input.
- Exit option: worked successfully.

All five original acceptance criteria still hold.

Tests and checks I did not run, and why:

- Dedicated lint and static type checks because no such
  tools are configured.
- Automated CLI integration tests. CLI behaviour was
  checked manually.
- Automated JSON persistence and recovery tests because
  storage-related risks were outside the two selected
  mitigations.
- Interrupted-write and power-failure simulations because
  atomic file saving was not implemented.
- CI execution because no tracked CI workflow exists.
- Performance and load testing because the project is a
  small local application.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 3 | 9 | 1 | 3 | 3 | R1 regression tests failed before the fix and passed afterward. Manual CLI verification confirmed negative amount rejection. |
| R2 | 3 | 3 | 9 | 1 | 3 | 3 | R2 regression tests failed before the fix. All nine tests passed afterward. Invalid CLI indexes were rejected. |

**Remaining limitations and trade-offs:**

The probability of R1 and R2 has decreased because input
validation and regression tests are now implemented.

The potential impact remains serious if these safeguards
are bypassed or regress in future changes.

R3 remains a confirmed risk with a score of 6 because
corrupted JSON files are not handled.

R4 remains plausible with a score of 6 because files are
still overwritten directly.

R5 remains plausible with a score of 3.

R6 remains a confirmed risk with a conservative score of 6.
Although regression coverage has improved, JSON persistence
and automated CLI behaviour are still not covered.

R7 remains confirmed with a score of 4 because automated
CI quality gates are not configured.

No additional dependencies were introduced.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Investigate and mitigate R3 by adding safe JSON loading and recovery tests without changing unrelated functionality. |
| Isolation (branch or worktree) | Use a separate branch named sis-05-agent-r3 or an isolated Git worktree. Never modify main directly. |
| Allowed files | project/expense_tracker.py, project/test_expense_tracker.py, project/README.md and evidence files related to the task. |
| Commands | python -m unittest -v, python -m compileall -q ., git status --short and git diff. Persistence tests must use temporary files. |
| Time limit | Maximum 30 minutes. Stop and report incomplete work if the limit is reached. |
| Prohibited operations | No secrets, production deployments, destructive commands, unreviewed dependency changes, external network requests, real expense data modification or changes outside the approved files. |
| Required artifacts | Change summary, reviewed diff, failing and passing test logs, syntax-check result and updated risk notes. |
| Human approval, failure and rollback | The developer must review every change and test result before approving a merge. If checks fail, stop and report the failure. Reject the isolated changes or revert the reviewed commit if necessary. |


### 9.2 Release decision

**Decision:** CONDITIONAL 

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->
The Expense Tracker is suitable for limited local use with
non-sensitive sample data. All nine automated tests pass,
the syntax check succeeds, and manual CLI verification
confirms that invalid amounts and deletion indexes are
rejected.

R1 and R2 were reduced from 9 to 3 through validation and
regression testing. However, R3 remains confirmed at 6
because corrupted JSON can prevent normal startup.
R6 also remains at 6 because persistence and automated
CLI tests are incomplete.

The readiness audit resulted in Level 0 because no lint
or static type check is configured.

The developer must maintain backups of expense data,
review all proposed changes and run the existing checks.
Unrestricted release requires further persistence testing
and safer JSON handling.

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
## AI-Assisted Development Reflection

I used ChatGPT (GPT-6) to analyze the Expense Tracker project. I provided the project instructions from `AGENTS.md`, the source code from `expense_tracker.py` and `main.py`, and the existing unit tests from `test_expense_tracker.py`. This context helped the assistant understand the project architecture, coding conventions, and testing requirements.

One useful AI suggestion was to examine input validation, especially negative or non-numeric expense amounts and invalid deletion indexes. These are realistic risks because the application accepts user input directly. However, some suggestions, such as treating JSON file corruption as a confirmed vulnerability, needed further verification. A possible risk is not automatically a proven defect.

I personally reviewed the existing implementation and test cases to understand how expenses are added, deleted, calculated, and stored. I also considered whether the suggested risks were supported by the actual code. The tests helped me distinguish between existing functionality and behavior that still needed additional verification. I did not treat an AI recommendation as proof without checking the implementation or test evidence.

The `AGENTS.md` file improved the process by providing clear project instructions, defining the architecture, listing safe commands, and explaining testing expectations. It also helped keep the work focused and prevented unnecessary changes. However, the instructions could be improved by including specific risk-analysis requirements and expected test coverage.

Overall, AI was useful for identifying possible problems and organizing the analysis, but the final decisions required my own review and verification.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-05 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Analyze the Expense Tracker project and identify security, data integrity and reliability risks without modifying the code. |
| Output I used | Seven candidate risks, proposed risk scores and mitigation recommendations. |
| Problems I found in it | Some risks were based only on static code inspection. Actual data loss and unsafe file access were not reproduced. |
| Changes I made | Investigated the findings using local commands and classified R4 and R5 as plausible. |
| How I verified it | Python experiments, source code inspection, Select-String and git status. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-05 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Continue with mitigation R1 and validate expense amounts. |
| Output I used | Amount validation using math.isfinite(), exception handling and regression tests. |
| Problems I found in it | Unit tests did not automatically verify CLI behaviour or JSON persistence. |
| Changes I made | Added validation and exception handling to the application. |
| How I verified it | R1-before.txt, R1-after.txt, R1-diff.txt and manual CLI testing. |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-05 |
| Exact model | GPT-6.2 |
| Prompt (summary) | Continue with mitigation R2 and prevent invalid expense deletion. |
| Output I used | Index type and bounds validation, CLI exception handling and three regression tests. |
| Problems I found in it | Automated tests covered the business logic but not the entire CLI interaction. |
| Changes I made | Added index validation and handled invalid deletion requests. |
| How I verified it | R2-before.txt, R2-after.txt, R2-diff.txt and manual tests with 0, 99 and abc. |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | No remaining failed checks. |
