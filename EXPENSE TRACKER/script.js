document.addEventListener("DOMContentLoaded", () => {
    const expenseForm = document.getElementById("expense-form");
    const expenseList = document.getElementById("expense-list");
    const totalAmount = document.getElementById("total-amount"); // New total display

    // Load expenses from local storage when page loads
    let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
    renderExpenses();

    expenseForm.addEventListener("submit", function(event) {
        event.preventDefault();

        // Get input values
        const expenseName = document.getElementById("expense-name").value;
        const expenseAmount = parseFloat(document.getElementById("expense-amount").value);

        if (expenseName.trim() === "" || isNaN(expenseAmount) || expenseAmount <= 0) {
            alert("Please enter a valid expense name and amount.");
            return;
        }

        // Create expense object
        const expense = {
            id: Date.now(),
            name: expenseName,
            amount: expenseAmount,
            confirmed: false
        };

        // Save expense to array and local storage
        expenses.push(expense);
        localStorage.setItem("expenses", JSON.stringify(expenses));

        renderExpenses();
        expenseForm.reset();
    });

    function renderExpenses() {
        expenseList.innerHTML = ""; // Clear table before re-rendering
        let total = 0; // Reset total before recalculating

        expenses.forEach(expense => {
            const row = document.createElement("tr");
            row.classList.toggle("confirmed", expense.confirmed);

            row.innerHTML = `
                <td>${expense.name}</td>
                <td>${expense.amount.toFixed(2)}</td>
                <td>
                    <button class="confirm-btn" ${expense.confirmed ? "disabled" : ""}>Confirm</button>
                    <button class="delete-btn">Delete</button>
                </td>
            `;

            // Confirm button event
            row.querySelector(".confirm-btn").addEventListener("click", function() {
                expense.confirmed = true;
                localStorage.setItem("expenses", JSON.stringify(expenses));
                renderExpenses();
            });

            // Delete button event
            row.querySelector(".delete-btn").addEventListener("click", function() {
                const confirmation = confirm("Are you sure you want to delete this expense?");
                if (confirmation) {
                    expenses = expenses.filter(e => e.id !== expense.id);
                    localStorage.setItem("expenses", JSON.stringify(expenses));
                    renderExpenses();
                }
            });

            
            expenseList.appendChild(row);

            // Add to total if confirmed
            if (expense.confirmed) {
                total += expense.amount;
            }
        });


// (Removed duplicate addExpense and calculateTotal functions to avoid errors and conflicts)


        // Sort expenses by confirmation status

        // Update total amount display
        totalAmount.textContent = `Total Confirmed Expenses: KES ${total.toFixed(2)}`;

    }
});

