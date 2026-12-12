# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| OpenAI Codex | GPT-6 | Application, SurveyJS definition, test automation, fixes and screenshots | code/, lowcode/, tests/*.cjs, package files, evidence/ and .gitignore |
| OpenAI Codex | GPT-6 | Same-session read-only self-review | No files changed during review |
| OpenAI Codex | GPT-6 | Worked example including criteria, verdicts, labels, threat model, decision and sample reflection | report.md, AI_USAGE.md and submission.yml |

**Built-in platform AI used?** No.

**Review technically prevented from editing?** No. Codex retained write access but only read files and checked status during review. Git status was clean before and after.

**Student independently inspected and labelled each finding?** No. Codex inspected source and ran the probes.

**Tests written first?** Yes. See e5725e6.

**Simulated results counted as passes?** No.

**Scope of testing** Local Seat Check pages only.

**Student authored the judgments and reflection?** No. The user requested a complete worked example. Codex also wrote the review prompt. The exercise still requires personal work and verification before submission.

**Recorded outputs from real runs?** Yes. Results are transcribed from local Chrome checks. Review prompt and response are from the same Codex conversation.

**Secrets and data** No credentials or real application records. Required student identification was taken from the previous SIS declaration.

**Student understanding and acceptance** Pending independent review. No personal attestation has been made.

Unsigned draft prepared 2026-12-12.
