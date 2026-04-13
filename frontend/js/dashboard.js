// dashboard.js
// ---------------------------------------------------------------
// Controls the dashboard page (index.html).
// Responsibilities:
//   - Fetches all expenses via api.js
//   - Renders expense list with optional category filter
//   - Calculates and shows daily + monthly totals
//   - Fetches and renders upcoming dues
//   - Handles expense deletion
// ---------------------------------------------------------------

// All expenses fetched from the backend (kept in memory for filtering)
let allExpenses = [];

// ---------------------------------------------------------------
// ENTRY POINT — runs once the HTML page is fully loaded
// ---------------------------------------------------------------
document.addEventListener('DOMContentLoaded', async () => {
  await loadDashboard();

  // Re-render the list whenever the category filter changes
  document.getElementById('category-filter').addEventListener('change', (e) => {
    renderExpenseList(filterByCategory(allExpenses, e.target.value));
  });
});

// ---------------------------------------------------------------
// LOAD DASHBOARD — fetches all data and renders the page
// ---------------------------------------------------------------
async function loadDashboard() {
  try {
    // Fetch expenses and upcoming dues in parallel for speed
    const [expenses, dues] = await Promise.all([
      getAllExpenses(),
      getUpcomingDues(),
    ]);

    // Store fetched expenses globally so the filter can use them
    allExpenses = expenses;

    // Render all sections
    renderExpenseList(allExpenses);
    showDailyTotal(allExpenses);
    showMonthlyTotal(allExpenses);
    showRecurringCount(allExpenses);
    renderDuesList(dues);

  } catch (error) {
    console.error('[Dashboard] Failed to load data:', error.message);
    showGlobalError('Could not load expenses. Is the backend server running?');
  }
}

// ---------------------------------------------------------------
// RENDER EXPENSE LIST
// Turns expense objects into HTML list items and injects them.
// ---------------------------------------------------------------
function renderExpenseList(expenses) {
  const list = document.getElementById('expenses-ul');

  // Show a message if no expenses match
  if (!expenses || expenses.length === 0) {
    list.innerHTML = '<li class="placeholder-text">No expenses found.</li>';
    return;
  }

  // Build all list items as a HTML string for performance (one DOM update)
  list.innerHTML = expenses
    .map((expense) => createExpenseItemHTML(expense))
    .join('');

  // Attach delete event listeners to each delete button
  list.querySelectorAll('.btn-delete').forEach((btn) => {
    btn.addEventListener('click', () => handleDelete(btn.dataset.id));
  });
}

// Builds the HTML string for a single expense row
function createExpenseItemHTML(expense) {
  return `
    <li class="expense-item" data-id="${expense._id}">
      <div class="expense-info">
        <span class="expense-title">${escapeHTML(expense.title)}</span>
        <span class="expense-category">${expense.category}</span>
      </div>
      <div class="expense-meta">
        <span class="expense-amount">₹${expense.amount}</span>
        <span class="expense-date">${formatDate(expense.date)}</span>
        <button class="btn-delete" data-id="${expense._id}" title="Delete expense">🗑</button>
      </div>
    </li>
  `;
}

// ---------------------------------------------------------------
// HANDLE DELETE — removes expense and refreshes the list
// ---------------------------------------------------------------
async function handleDelete(expenseId) {
  const confirmed = confirm('Delete this expense?');
  if (!confirmed) return;

  try {
    await deleteExpense(expenseId);

    // Remove from in-memory array without re-fetching from server
    allExpenses = allExpenses.filter((e) => e._id !== expenseId);

    // Re-render with the current active filter
    const activeFilter = document.getElementById('category-filter').value;
    renderExpenseList(filterByCategory(allExpenses, activeFilter));

    // Recalculate totals with the updated list
    showDailyTotal(allExpenses);
    showMonthlyTotal(allExpenses);
    showRecurringCount(allExpenses);

  } catch (error) {
    console.error('[handleDelete] Error:', error.message);
    alert('Could not delete expense. Please try again.');
  }
}

// ---------------------------------------------------------------
// SUMMARY CARD CALCULATIONS
// ---------------------------------------------------------------

// Shows how much was spent today
function showDailyTotal(expenses) {
  const today = getTodayString(); // "YYYY-MM-DD"

  const dailyTotal = expenses
    .filter((e) => e.date === today)
    .reduce((sum, e) => sum + e.amount, 0);

  document.getElementById('daily-total').textContent = `₹${dailyTotal}`;
}

// Shows how much was spent in the current calendar month
function showMonthlyTotal(expenses) {
  const currentMonth = getCurrentMonthString(); // "YYYY-MM"

  const monthlyTotal = expenses
    .filter((e) => e.date.startsWith(currentMonth))
    .reduce((sum, e) => sum + e.amount, 0);

  document.getElementById('monthly-total').textContent = `₹${monthlyTotal}`;
}

// Shows the count of expenses marked as recurring
function showRecurringCount(expenses) {
  const count = expenses.filter((e) => e.isRecurring).length;
  document.getElementById('recurring-count').textContent = count;
}

// ---------------------------------------------------------------
// UPCOMING DUES LIST
// ---------------------------------------------------------------
function renderDuesList(dues) {
  const list = document.getElementById('dues-list');

  if (!dues || dues.length === 0) {
    list.innerHTML = '<li class="placeholder-text">No upcoming dues.</li>';
    return;
  }

  list.innerHTML = dues
    .map((due) => {
      const isOverdue = new Date(due.nextDueDate) < new Date();
      return `
        <li class="due-item ${isOverdue ? 'overdue' : ''}">
          <span class="due-title">${escapeHTML(due.title)}</span>
          <span class="due-date">${isOverdue ? '⚠️ Overdue' : '📅'} ${formatDate(due.nextDueDate)}</span>
        </li>
      `;
    })
    .join('');
}

// ---------------------------------------------------------------
// UTILITY HELPERS
// ---------------------------------------------------------------

// Filters expense array by category; "all" returns everything
function filterByCategory(expenses, category) {
  if (!category || category === 'all') return expenses;
  return expenses.filter((e) => e.category === category);
}

// Returns today's date as "YYYY-MM-DD"
function getTodayString() {
  return new Date().toISOString().split('T')[0];
}

// Returns the current month as "YYYY-MM"
function getCurrentMonthString() {
  return new Date().toISOString().slice(0, 7);
}

// Formats "YYYY-MM-DD" → "13 Apr 2025" for display
function formatDate(dateString) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

// Prevents XSS by escaping HTML characters in user-supplied strings
function escapeHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Shows a global error message inside the expense list section
function showGlobalError(message) {
  document.getElementById('expenses-ul').innerHTML =
    `<li class="placeholder-text" style="color:red;">⚠️ ${message}</li>`;
}
