// Initialize expenses array from localStorage
let expenses = JSON.parse(localStorage.getItem('expenses')) || [];
let currentFilter = 'All';

// DOM Elements
const expenseDesc = document.getElementById('expenseDesc');
const expenseAmount = document.getElementById('expenseAmount');
const expenseCategory = document.getElementById('expenseCategory');
const addBtn = document.getElementById('addBtn');
const expenseList = document.getElementById('expenseList');
const totalAmount = document.getElementById('totalAmount');
const filterBtns = document.querySelectorAll('.filter-btn');

// Event Listeners
addBtn.addEventListener('click', addExpense);
expenseDesc.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addExpense();
});
filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentFilter = e.target.dataset.filter;
        displayExpenses();
    });
});

// Add Expense Function
function addExpense() {
    const desc = expenseDesc.value.trim();
    const amount = parseFloat(expenseAmount.value);
    const category = expenseCategory.value;

    // Validation
    if (!desc || !amount || amount <= 0) {
        alert('Please fill all fields with valid values');
        return;
    }

    // Create expense object
    const expense = {
        id: Date.now(),
        desc,
        amount,
        category,
        date: new Date().toLocaleDateString()
    };

    // Add to expenses array
    expenses.push(expense);

    // Save to localStorage
    localStorage.setItem('expenses', JSON.stringify(expenses));

    // Clear inputs
    expenseDesc.value = '';
    expenseAmount.value = '';
    expenseCategory.value = 'Food';

    // Update display
    displayExpenses();
    updateTotal();
}

// Delete Expense Function
function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    displayExpenses();
    updateTotal();
}

// Display Expenses Function
function displayExpenses() {
    expenseList.innerHTML = '';

    const filteredExpenses = currentFilter === 'All' 
        ? expenses 
        : expenses.filter(expense => expense.category === currentFilter);

    if (filteredExpenses.length === 0) {
        expenseList.innerHTML = '<li style="text-align: center; color: #999; padding: 20px;">No expenses found</li>';
        return;
    }

    filteredExpenses.forEach(expense => {
        const li = document.createElement('li');
        li.className = 'expense-item';
        li.innerHTML = `
            <div class="expense-info">
                <div class="expense-desc">${expense.desc}</div>
                <div class="expense-category">${expense.category} • ${expense.date}</div>
            </div>
            <div class="expense-amount">₹${expense.amount.toFixed(2)}</div>
            <button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button>
        `;
        expenseList.appendChild(li);
    });
}

// Update Total Function
function updateTotal() {
    const total = expenses.reduce((sum, expense) => sum + expense.amount, 0);
    totalAmount.textContent = total.toFixed(2);
}

// Initial Display
displayExpenses();
updateTotal();
