let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

const form = document.getElementById("expense-form");
const nameInput = document.getElementById("expense-name");
const amountInput = document.getElementById("expense-amount");
const expenseList = document.getElementById("expense-list");
const totalDisplay = document.getElementById("total");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (!name || !Number.isFinite(amount) || amount <= 0) {
        return;
    }

    const expense = {
        id: Date.now(),
        name: name,
        amount: amount
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();

    form.reset();
});

function renderExpenses() {

    expenseList.innerHTML = "";

    let total = 0;

    for (let i = 0; i < expenses.length; i++) {

        const expense = expenses[i];

        total += expense.amount;

        const li = document.createElement("li");

        const expenseInfo = document.createElement("span");
        expenseInfo.textContent =
            `${expense.name} — Rs. ${expense.amount}`;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.classList.add("delete-btn");

        deleteButton.addEventListener("click", function() {

            deleteExpense(expense.id);

        });

        li.appendChild(expenseInfo);
        li.appendChild(deleteButton);

        expenseList.appendChild(li);
    }

    totalDisplay.textContent = `Rs. ${total.toFixed(2)}`;
}

function deleteExpense(id) {

    expenses = expenses.filter(function(expense) {

        return expense.id !== id;

    });

    localStorage.setItem("expenses", JSON.stringify(expenses));

    renderExpenses();
}

renderExpenses();
