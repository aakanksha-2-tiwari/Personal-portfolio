let expenses = [];

const expenseForm = document.getElementById("expenseForm");

// ADD EXPENSE

expenseForm.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("expenseName").value.trim();
    const amount = Number(document.getElementById("expenseAmount").value);
    const category = document.getElementById("category").value;
    const paidBy = document.getElementById("paidBy").value.trim();

    if (!name || !paidBy || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter valid expense details.");
        return;
    }

    const expense = {
        id: Date.now() + Math.random(),
        name: name,
        amount: amount,
        category: category,
        paidBy: paidBy
    };

    expenses.push(expense);

    expenseForm.reset();

    updateDashboard();
});

// UPDATE DASHBOARD

function updateDashboard() {

    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    document.getElementById("totalExpense").textContent =
        "₹" + total.toFixed(2);

    renderExpenses();
}

// DISPLAY EXPENSES

function renderExpenses() {

    const list = document.getElementById("expenseList");

    list.innerHTML = "";

    if (expenses.length === 0) {
        list.innerHTML = '<p class="empty">No expenses added yet.</p>';
        return;
    }

    expenses.forEach(function(expense) {

        const item = document.createElement("div");
        item.className = "expense-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");
        title.textContent = expense.name;

        const description = document.createElement("p");
        description.textContent =
            expense.category + " • Paid by " + expense.paidBy;

        details.append(title, description);

        const right = document.createElement("div");
        right.className = "expense-right";

        const amount = document.createElement("strong");
        amount.textContent = "₹" + expense.amount.toFixed(2);

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete-btn";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            expenses = expenses.filter(function(item) {
                return item.id !== expense.id;
            });

            updateDashboard();
        });

        right.append(amount, deleteButton);
        item.append(details, right);

        list.appendChild(item);

    });

}

// SPLIT EXPENSES

document.getElementById("splitBtn").addEventListener("click", function() {

    const people = Number(document.getElementById("people").value);

    const namesInput = document.getElementById("peopleNames").value;

    const names = namesInput.split(",")
        .map(name => name.trim())
        .filter(name => name !== "");

    const total = expenses.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    const result = document.getElementById("splitResult");

    if (!Number.isInteger(people) || people < 1) {
        result.textContent = "Please enter a valid number of people.";
        return;
    }

    if (names.length !== people) {
        result.textContent =
            "Please enter exactly " + people + " names separated by commas.";
        return;
    }

    if (new Set(names.map(name => name.toLowerCase())).size !== people) {
        result.textContent = "Please enter unique names for everyone.";
        return;
    }

    if (total <= 0) {
        result.textContent = "Add some expenses before calculating the split.";
        return;
    }

    const share = total / people;

    const formattedShare = "₹" + share.toFixed(2);

    document.getElementById("totalPeople").textContent = people;

    document.getElementById("perPerson").textContent = formattedShare;

    result.innerHTML = `
        <h3>Expense Split Result</h3>
        <p>Total Expense: ₹${total.toFixed(2)}</p>
        <p>Total People: ${people}</p>
        <p><strong>Each Person Pays: ${formattedShare}</strong></p>
        <hr>
        ${names.map(name =>
            `<p>${escapeHTML(name)} : ${formattedShare}</p>`
        ).join("")}
    `;

});

// CLEAR ALL EXPENSES

document.getElementById("clearBtn").addEventListener("click", function() {

    if (expenses.length === 0) return;

    if (confirm("Are you sure you want to delete all expenses?")) {

        expenses = [];

        document.getElementById("totalPeople").textContent = "0";
        document.getElementById("perPerson").textContent = "₹0";

        document.getElementById("splitResult").textContent =
            "Your split calculation will appear here.";

        updateDashboard();
    }

});

// SAFE HTML TEXT
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, function(char) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[char];
    });
}