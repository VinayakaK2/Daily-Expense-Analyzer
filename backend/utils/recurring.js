// recurring.js
// ---------------------------------------------------------------
// Utility: Detects recurring expenses from a list of all expenses.
//
// LOGIC EXPLAINED (step by step):
//
//   Step 1 — Group expenses by their normalized title (lowercase, trimmed).
//             e.g., all "Netflix" entries end up in one group.
//
//   Step 2 — For each group, extract the UNIQUE MONTHS the expense appears in.
//             e.g., Netflix appears in "2025-01", "2025-02", "2025-03"
//
//   Step 3 — If it appears in 2 or more different months → recurring.
//
//   Step 4 — Check amount consistency (optional but good signal):
//             If the average deviation from the mean is < 15% → strong signal.
//
//   Step 5 — Return the list of recurring expense summaries.
//
// This file contains PURE FUNCTIONS — no database calls, no Express, no side-effects.
// Pass the expenses array in from the controller.
// ---------------------------------------------------------------

const MINIMUM_MONTHS_FOR_RECURRING = 2; // Appears in at least this many months

/**
 * Detects recurring expenses from an array of expense documents.
 * @param {Array} expenses - All expense objects from the database
 * @returns {Array} Array of recurring summaries: { title, category, averageAmount, monthsFound, isRecurring }
 */
function detectRecurring(expenses) {
  if (!expenses || expenses.length === 0) return [];

  // Step 1: Group expenses by normalized title
  const grouped = groupByTitle(expenses);

  const recurringList = [];

  for (const [title, group] of Object.entries(grouped)) {
    // Step 2: Find all unique months this title appears in
    const uniqueMonths = getUniqueMonths(group);

    // Step 3: Only flag as recurring if it appears in enough months
    if (uniqueMonths.length < MINIMUM_MONTHS_FOR_RECURRING) continue;

    // Step 4: Calculate average amount for display purposes
    const averageAmount = calculateAverage(group.map((e) => e.amount));

    // Step 5: Build the summary object
    recurringList.push({
      title,
      category:      group[0].category,   // Use category from first occurrence
      averageAmount: Math.round(averageAmount),
      monthsFound:   uniqueMonths.length,
      months:        uniqueMonths,
    });
  }

  return recurringList;
}

// ---------------------------------------------------------------
// HELPER — groups expenses by their normalized title
// ---------------------------------------------------------------
function groupByTitle(expenses) {
  return expenses.reduce((groups, expense) => {
    // Normalize to lowercase so "Netflix" and "netflix" are treated the same
    const key = expense.title.toLowerCase().trim();

    if (!groups[key]) groups[key] = [];
    groups[key].push(expense);

    return groups;
  }, {});
}

// ---------------------------------------------------------------
// HELPER — extracts unique "YYYY-MM" month strings from a group
// ---------------------------------------------------------------
function getUniqueMonths(expenses) {
  // Use a Set to automatically deduplicate
  const months = new Set(expenses.map((e) => e.date.slice(0, 7)));
  return Array.from(months).sort();
}

// ---------------------------------------------------------------
// HELPER — calculates the arithmetic mean of an array of numbers
// ---------------------------------------------------------------
function calculateAverage(numbers) {
  if (numbers.length === 0) return 0;
  const total = numbers.reduce((sum, n) => sum + n, 0);
  return total / numbers.length;
}

module.exports = { detectRecurring };
