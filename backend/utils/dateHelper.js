// dateHelper.js
// ---------------------------------------------------------------
// Utility: Computes next due dates for recurring expenses.
//
// LOGIC EXPLAINED (step by step):
//
//   Step 1 — Receive a list of recurring expense summaries.
//             Each has a title and a list of months it appeared in.
//
//   Step 2 — Find the MOST RECENT date this expense occurred.
//             We look inside the original expense records for this title.
//
//   Step 3 — Add exactly ONE MONTH to that date.
//             e.g., Last paid: 2025-03-10 → Next due: 2025-04-10
//
//   Step 4 — Compare with TODAY:
//             - Future date → status: "upcoming"
//             - Past date   → status: "overdue"
//
//   Step 5 — Return a sorted list (nearest due date first).
//
// This file contains PURE FUNCTIONS — no DB, no Express, no side-effects.
// ---------------------------------------------------------------

/**
 * Computes the next due date for each recurring expense.
 * @param {Array} recurringExpenses - From detectRecurring() in recurring.js
 * @param {Array} allExpenses       - Full expense list to find exact last-paid date
 * @returns {Array} Due date objects: { title, lastPaidDate, nextDueDate, status }
 */
function computeNextDueDates(recurringExpenses, allExpenses) {
  if (!recurringExpenses || recurringExpenses.length === 0) return [];

  const today = new Date();
  today.setHours(0, 0, 0, 0); // Ignore time — compare dates only

  const dues = recurringExpenses.map((recurring) => {
    // Step 2: Find the most recent expense with this title
    const lastPaidDate = findMostRecentDate(recurring.title, allExpenses);

    if (!lastPaidDate) return null; // Skip if we can't find a date

    // Step 3: Add one month to get the predicted next due date
    const nextDueDate = addOneMonth(lastPaidDate);

    // Step 4: Determine if it's upcoming or overdue
    const dueDate = new Date(nextDueDate);
    const status  = dueDate >= today ? 'upcoming' : 'overdue';

    return {
      title:        recurring.title,
      category:     recurring.category,
      lastPaidDate,
      nextDueDate,
      status,
    };
  });

  // Remove nulls and sort by due date (nearest first)
  return dues
    .filter(Boolean)
    .sort((a, b) => new Date(a.nextDueDate) - new Date(b.nextDueDate));
}

// ---------------------------------------------------------------
// HELPER — finds the most recent date for a given expense title
// ---------------------------------------------------------------
function findMostRecentDate(title, allExpenses) {
  const normalizedTitle = title.toLowerCase().trim();

  // Filter expenses matching this title (case-insensitive)
  const matching = allExpenses.filter(
    (e) => e.title.toLowerCase().trim() === normalizedTitle
  );

  if (matching.length === 0) return null;

  // Sort by date descending and return the first (most recent) date
  matching.sort((a, b) => new Date(b.date) - new Date(a.date));
  return matching[0].date; // "YYYY-MM-DD" string
}

// ---------------------------------------------------------------
// HELPER — adds exactly one calendar month to a "YYYY-MM-DD" string
// Returns a new "YYYY-MM-DD" string.
// ---------------------------------------------------------------
function addOneMonth(dateString) {
  const date = new Date(dateString);

  // JavaScript Date.setMonth() handles year rollover automatically
  // e.g., month 11 (December) + 1 = month 0 (January) of next year
  date.setMonth(date.getMonth() + 1);

  // Convert back to "YYYY-MM-DD" format
  return date.toISOString().split('T')[0];
}

module.exports = { computeNextDueDates };
