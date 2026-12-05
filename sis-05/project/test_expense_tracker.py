
import unittest
from expense_tracker import ExpenseTracker


class TestExpenseTracker(unittest.TestCase):

    def setUp(self):
        self.tracker = ExpenseTracker()

    def test_add_expense(self):
        self.tracker.add_expense("Lunch", 2500, "Food")
        self.assertEqual(len(self.tracker.get_expenses()), 1)

    def test_total_expenses(self):
        self.tracker.add_expense("Lunch", 2500, "Food")
        self.tracker.add_expense("Bus", 500, "Transport")
        self.assertEqual(self.tracker.get_total(), 3000)

    def test_filter_by_category(self):
        self.tracker.add_expense("Lunch", 2500, "Food")
        self.tracker.add_expense("Bus", 500, "Transport")

        result = self.tracker.filter_by_category("Food")

        self.assertEqual(len(result), 1)
        self.assertEqual(result[0]["name"], "Lunch")

    def test_delete_expense(self):
        self.tracker.add_expense("Lunch", 2500, "Food")
        self.tracker.delete_expense(0)

        self.assertEqual(len(self.tracker.get_expenses()), 0)
    def test_R1_invalid_amounts(self):
        for amount in [-500, 0, "abc", "nan", "inf", "-inf"]:
            with self.subTest(amount=amount):
                with self.assertRaises(ValueError):
                    self.tracker.add_expense(
                        "Invalid", amount, "Food"
                    )

        self.assertEqual(self.tracker.get_expenses(), [])

    def test_R1_valid_amount(self):
        self.tracker.add_expense("Lunch", "2500", "Food")
        self.assertEqual(self.tracker.get_total(), 2500)    

if __name__ == "__main__":
    unittest.main()
