// add-expense.js
// ---------------------------------------------------------------
// Controls the Add Expense form (add-expense.html).
// Responsibilities:
//   - Sets today's date as the default in the date field
//   - Validates all form fields before submitting
//   - Sends the expense data to the backend via api.js
//   - Shows success or error feedback to the user
// ---------------------------------------------------------------

// Pre-fill the date field with today's date so the user doesn't have to type it
document.addEventListener('DOMContentLoaded', () => {
  const dateInput = document.getElementById('date');
  dateInput.value = getTodayString();
});

// Reference to the form element
const form = document.getElementById('expense-form');

// Listen for form submission
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // Stop the browser from refreshing the page

  // Clear all previous error messages before re-validating
  clearAllErrors();

  // Run validation — stop if anything is invalid
  if (!validateForm()) return;

  // Collect field values into a clean object
  const expenseData = {
    title:       document.getElementById('title').value.trim(),
    amount:      Number(document.getElementById('amount').value),
    category:    document.getElementById('category').value,
    date:        document.getElementById('date').value,
    isRecurring: document.getElementById('is-recurring').checked,
  };

  // Disable button while the request is in flight to prevent double-submit
  setSubmitLoading(true);

  try {
    await addExpense(expenseData);

    // Show success message and reset the form
    showMessage('✅ Expense saved successfully!', 'success');
    form.reset();

    // Restore today's date after reset
    document.getElementById('date').value = getTodayString();

  } catch (error) {
    console.error('[add-expense] Save failed:', error.message);
    showMessage('❌ Could not save expense. Please try again.', 'error');
  } finally {
    // Always re-enable the button whether the request succeeded or failed
    setSubmitLoading(false);
  }
});

// ---------------------------------------------------------------
// FORM VALIDATION
// Returns true if all fields are valid, false otherwise.
// Shows inline error messages next to invalid fields.
// ---------------------------------------------------------------
function validateForm() {
  let isValid = true;

  const title  = document.getElementById('title').value.trim();
  const amount = document.getElementById('amount').value;
  const date   = document.getElementById('date').value;

  // Title must not be empty
  if (!title) {
    showFieldError('title-error', 'Title is required.');
    isValid = false;
  }

  // Amount must be a positive number
  if (!amount || Number(amount) <= 0) {
    showFieldError('amount-error', 'Enter a valid amount greater than 0.');
    isValid = false;
  }

  // Date must be selected
  if (!date) {
    showFieldError('date-error', 'Please select a date.');
    isValid = false;
  }

  return isValid;
}

// ---------------------------------------------------------------
// UI HELPERS
// ---------------------------------------------------------------

// Shows an error message below a specific field
function showFieldError(elementId, message) {
  document.getElementById(elementId).textContent = message;
}

// Clears all field-level error messages
function clearAllErrors() {
  ['title-error', 'amount-error', 'date-error'].forEach((id) => {
    document.getElementById(id).textContent = '';
  });
  // Also clear the global form message
  const msg = document.getElementById('form-message');
  msg.textContent = '';
  msg.className = 'form-message';
}

// Shows a global success or error message below the submit button
function showMessage(text, type) {
  const msg = document.getElementById('form-message');
  msg.textContent = text;
  msg.className = `form-message ${type}`; // CSS class controls color
}

// Disables/enables the submit button and changes its label
function setSubmitLoading(isLoading) {
  const btn = document.getElementById('submit-btn');
  btn.disabled   = isLoading;
  btn.textContent = isLoading ? 'Saving...' : 'Save Expense';
}

// Returns today's date as "YYYY-MM-DD" for the date input default value
function getTodayString() {
  return new Date().toISOString().split('T')[0];
}
