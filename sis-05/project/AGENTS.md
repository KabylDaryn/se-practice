
# AGENTS.md

## Purpose

Expense Tracker is a small command-line application for recording,
viewing, filtering and calculating daily expenses.

## Architecture

- main.py: command-line interface and user interaction.
- expense_tracker.py: business logic and JSON persistence.
- test_expense_tracker.py: automated unit tests.
- expenses.json: local runtime data, excluded from Git.

Keep business logic separate from the command-line interface.

## Setup

Python 3.10 or newer is required.
No external dependencies are needed.

Run all project commands from sis-05/project/.

## Safe commands

Run tests:

    python -m unittest -v

Check Python syntax:

    python -m compileall -q .

Run the application:

    python main.py

Inspect repository changes:

    git status --short
    git diff

There is no dedicated linter or packaging build configured.

## Coding conventions

- Follow PEP 8.
- Use snake_case for functions and variables.
- Use descriptive names.
- Keep changes small and focused.
- Avoid unnecessary abstractions.
- Use the Python standard library whenever possible.
- Validate user input at appropriate boundaries.

## Test expectations

- All existing tests must continue to pass.
- Add regression tests when fixing defects.
- Reproduce a defect before implementing its fix.
- Test invalid inputs and boundary conditions.
- Use temporary files for persistence tests.
- Never invent test results.

## Forbidden actions

- Never commit secrets, passwords, tokens or personal data.
- Never deploy to production.
- Never run destructive commands.
- Never make unreviewed dependency changes.
- Do not edit the provided SIS checker or validator.
- Do not modify files outside sis-05 without approval.
- Do not commit generated caches or runtime expense data.
