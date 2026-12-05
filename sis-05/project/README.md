
# Expense Tracker

A simple command-line application for managing daily expenses.

## Features

- Add and delete expenses
- View all expenses
- Calculate total expenses
- Filter expenses by category
- Save and load expenses using JSON

## Requirements

Python 3.10 or newer.
No external dependencies are required.

## Run

    python main.py

## Tests

    python -m unittest -v

## Syntax check

    python -m compileall -q .

## Architecture

- expense_tracker.py: business logic and data storage
- main.py: command-line interface
- test_expense_tracker.py: automated unit tests
