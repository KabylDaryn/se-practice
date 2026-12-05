
# AI Usage Disclosure — Week 12

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6.2 / Plus | The code-based build, with the deck's implementation prompt (Task 3) | app/src/App.tsx, app/src/index.css, app/src/validation.ts, app/src/availability.ts, app/src/availability.test.ts |
| Google Sheets | Free (Personal), no built-in AI used | The low-code build (Task 4) | lowcode/smart-campus.xlsx |
| ChatGPT | GPT-6.2 / Plus | Assistance with Google Sheets formulas, configuration and debugging (Task 4) | lowcode/smart-campus.xlsx, indirectly through manual configuration |
| ChatGPT | GPT-6.2 / Plus | The comparison, with the deck's comparison prompt (Part 8) | none — a chat |
| ChatGPT | GPT-6.2 / Plus | Documentation assistance, security review, checker errors and submission preparation | lab-report.md, submission.yml, AI_USAGE.md |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.4):** yes

**The contract and T1–T8's expected results were committed before either build:** yes

**No booking rule was changed to make one build pass:** yes

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes

**I tested only my own builds and my own account in §8:** yes

**I labelled every claim in §9.3 after checking it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** no

ChatGPT was also used to explain errors, debug spreadsheet
formulas, interpret checker results and assist with documentation.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**Anything I accepted from the AI without fully understanding it:**

Some of the more complex Google Sheets validation formulas,
particularly the regular expressions and the combined overlap
conditions, required AI assistance. I verified their behaviour
by manually running the acceptance test cases.

Development time was estimated retrospectively using Git
commit timestamps, screenshots and conversation history,
rather than measured with a stopwatch.

Signed: Kabyl Daryn
Date: 2026-12-06
