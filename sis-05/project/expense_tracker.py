import math
import json
from pathlib import Path


class ExpenseTracker:
    def __init__(self):
        self.expenses = []

    def add_expense(self, name, amount, category):
        try:
            amount = float(amount)
        except (ValueError, TypeError, OverflowError):
            raise ValueError("Amount must be a valid number.")

        if not math.isfinite(amount) or amount <= 0:
            raise ValueError(
                "Amount must be positive and finite."
            )

        expense = {
            "name": name,
            "amount": amount,
            "category": category
        }

        self.expenses.append(expense)

    def delete_expense(self, index):
        if type(index) is not int:
            raise ValueError("Index must be an integer.")

        if index < 0 or index >= len(self.expenses):
            raise ValueError("Invalid expense index.")

        self.expenses.pop(index)

    def get_expenses(self):
        return self.expenses

    def get_total(self):
        return sum(item["amount"] for item in self.expenses)

    def filter_by_category(self, category):
        return [
            item for item in self.expenses
            if item["category"].lower() == category.lower()
        ]

    def save(self, filename="expenses.json"):
        Path(filename).write_text(
            json.dumps(self.expenses, indent=4),
            encoding="utf-8"
        )

    def load(self, filename="expenses.json"):
        path = Path(filename)

        if path.exists():
            self.expenses = json.loads(
                path.read_text(encoding="utf-8")
            )
