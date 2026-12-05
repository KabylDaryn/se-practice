
from expense_tracker import ExpenseTracker


def show_expenses(expenses):
    if not expenses:
        print("No expenses found.")
        return

    for index, expense in enumerate(expenses, start=1):
        print(
            f"{index}. {expense['name']} | "
            f"{expense['amount']:.2f} KZT | "
            f"{expense['category']}"
        )


def main():
    tracker = ExpenseTracker()
    tracker.load()

    while True:
        print("\n=== EXPENSE TRACKER ===")
        print("1. Add expense")
        print("2. View expenses")
        print("3. Delete expense")
        print("4. Filter by category")
        print("5. Total expenses")
        print("6. Exit")

        choice = input("Choose an option: ")

        if choice == "1":
            name = input("Expense name: ")
            amount = input("Amount: ")
            category = input("Category: ")

            try:
                tracker.add_expense(name, amount, category)
                tracker.save()
                print("Expense added.")
            except ValueError as e:
                print(f"Error: {e}")

        elif choice == "2":
            show_expenses(tracker.get_expenses())

        elif choice == "3":
            show_expenses(tracker.get_expenses())

            try:
                index = int(input("Expense number: ")) - 1
                tracker.delete_expense(index)
            except ValueError as e:
                print(f"Error: {e}")
                continue

            tracker.save()
            print("Expense deleted.")

        elif choice == "4":
            category = input("Category: ")
            show_expenses(tracker.filter_by_category(category))

        elif choice == "5":
            print(f"Total: {tracker.get_total():.2f} KZT")

        elif choice == "6":
            print("Goodbye!")
            break

        else:
            print("Invalid option.")


if __name__ == "__main__":
    main()
