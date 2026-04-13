// api.js
// ---------------------------------------------------------------
// Central module for ALL backend communication.
// Every fetch() call in this project lives here.
// Other JS files import functions from here — they never call
// fetch() directly. This makes it easy to change the API URL
// or add headers in a single place.
// ---------------------------------------------------------------

// Base URL of the Express backend server.
// Change this if the server runs on a different port or host.
const API_BASE_URL = 'http://localhost:5000/api';


// ---------------------------------------------------------------
// EXPENSE ENDPOINTS
// ---------------------------------------------------------------

/**
 * Sends a new expense object to the backend and saves it.
 * @param {Object} expenseData - { title, amount, category, date, isRecurring }
 * @returns {Promise<Object>} The saved expense document from MongoDB
 */
async function addExpense(expenseData) {
  const response = await fetch(`${API_BASE_URL}/expenses`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(expenseData),
  });

  if (!response.ok) {
    // Throw an error so the calling function can show the user a message
    const errorBody = await response.json();
    throw new Error(errorBody.error || 'Failed to add expense');
  }

  return response.json();
}

/**
 * Fetches all expenses from the backend.
 * Optional: pass a category string to filter (e.g. "food").
 * @param {string} [category] - Optional category filter
 * @returns {Promise<Array>} Array of expense documents
 */
async function getAllExpenses(category) {
  // Build query string only if a category filter is provided
  const query = category && category !== 'all' ? `?category=${category}` : '';

  const response = await fetch(`${API_BASE_URL}/expenses${query}`);

  if (!response.ok) {
    throw new Error('Failed to fetch expenses');
  }

  return response.json();
}

/**
 * Deletes a single expense by its MongoDB _id.
 * @param {string} id - The expense _id from MongoDB
 * @returns {Promise<Object>} Confirmation message from the backend
 */
async function deleteExpense(id) {
  const response = await fetch(`${API_BASE_URL}/expenses/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error('Failed to delete expense');
  }

  return response.json();
}


// ---------------------------------------------------------------
// ANALYSIS ENDPOINTS
// ---------------------------------------------------------------

/**
 * Fetches monthly spending totals and category breakdown.
 * @returns {Promise<Array>} Array of monthly analysis objects
 */
async function getMonthlyAnalysis() {
  const response = await fetch(`${API_BASE_URL}/analysis/monthly`);

  if (!response.ok) {
    throw new Error('Failed to fetch monthly analysis');
  }

  return response.json();
}

/**
 * Fetches expenses detected as recurring by the backend.
 * @returns {Promise<Array>} Array of recurring expense summaries
 */
async function getRecurringExpenses() {
  const response = await fetch(`${API_BASE_URL}/analysis/recurring`);

  if (!response.ok) {
    throw new Error('Failed to fetch recurring expenses');
  }

  return response.json();
}

/**
 * Fetches upcoming and overdue payment reminders.
 * @returns {Promise<Array>} Array of due-date objects with title and date
 */
async function getUpcomingDues() {
  const response = await fetch(`${API_BASE_URL}/analysis/dues`);

  if (!response.ok) {
    throw new Error('Failed to fetch upcoming dues');
  }

  return response.json();
}
