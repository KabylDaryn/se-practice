# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6.2 / Plus | Read-only risk review (Task 4) | none — "do not modify files" |
| ChatGPT | GPT-6.2 / Plus | Baseline implementation, agent instructions and pattern evaluation | expense_tracker.py, main.py, test_expense_tracker.py, README.md, AGENTS.md |
| ChatGPT | GPT-6.2 / Plus | Risk mitigation, regression tests and documentation assistance | expense_tracker.py, main.py, test_expense_tracker.py, report.md, AI_USAGE.md, submission.yml |

The assistant provided code and documentation suggestions through
the chat. I manually applied the changes in my local repository.

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

The assistant had no direct access to my local repository.
Git status showed the same report.md modification before and
after the investigation. No functional project files were changed.

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes / no

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**

I pasted it.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** no

The assistant helped identify weaknesses, suggest risk scores,
evaluate the design pattern and prepare the report. I performed
local verification and reviewed the proposed mitigations.

**Every output in report.md was pasted from a real run, unedited:** yes / no

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->
I accepted the AI's suggestion in `expense_tracker.py` to treat JSON file corruption as a data integrity risk. I understood that corrupted JSON could prevent the application from loading expenses, but I did not fully understand all possible causes or how to handle this problem safely. I would need to investigate this further before implementing a solution.

Signed: Kabyl Daryn
Date: 2026-12-05
