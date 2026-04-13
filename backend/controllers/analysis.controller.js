// analysis.controller.js
// ---------------------------------------------------------------
// Business logic for the three analysis features:
//   1. Monthly spending breakdown by category
//   2. Recurring expense detection
//   3. Upcoming / overdue due dates
//
// Each function fetches data from MongoDB, then delegates to the
// utility functions in /utils/ for the actual computation.
// ---------------------------------------------------------------

const Expense              = require('../models/expense.model');
const { detectRecurring }  = require('../utils/recurring');
const { computeNextDueDates } = require('../utils/dateHelper');

// ---------------------------------------------------------------
// MONTHLY ANALYSIS — GET /api/analysis/monthly
// ---------------------------------------------------------------
/**
 * Returns total spending per month and category breakdown.
 *
 * Example response:
 * [
 *   {
 *     month: "2025-03",
 *     total: 3500,
 *     breakdown: { food: 1200, transport: 800, subscription: 998, other: 502 }
 *   }
 * ]
 */
async function getMonthlyAnalysis(req, res) {
  try {
    // Fetch all expenses — we need all data to aggregate properly
    const expenses = await Expense.find().sort({ date: 1 });

    // Group expenses by "YYYY-MM" month string
    const monthMap = {};

    for (const expense of expenses) {
      const month = expense.date.slice(0, 7); // Extract "YYYY-MM" from "YYYY-MM-DD"

      // Initialize this month's entry if it doesn't exist yet
      if (!monthMap[month]) {
        monthMap[month] = { month, total: 0, breakdown: {} };
      }

      // Add to the month's running total
      monthMap[month].total += expense.amount;

      // Add to the category subtotal within this month
      const cat = expense.category || 'other';
      monthMap[month].breakdown[cat] = (monthMap[month].breakdown[cat] || 0) + expense.amount;
    }

    // Convert the map to a sorted array (oldest month first)
    const result = Object.values(monthMap).sort((a, b) =>
      a.month.localeCompare(b.month)
    );

    res.status(200).json(result);

  } catch (error) {
    console.error('[getMonthlyAnalysis Error]', error.message);
    res.status(500).json({ error: 'Failed to compute monthly analysis' });
  }
}

// ---------------------------------------------------------------
// RECURRING EXPENSES — GET /api/analysis/recurring
// ---------------------------------------------------------------
/**
 * Returns a list of expenses detected as recurring.
 * Delegates the actual detection logic to utils/recurring.js.
 */
async function getRecurringExpenses(req, res) {
  try {
    const expenses = await Expense.find();

    // Pass the raw expense array to the utility function
    const recurringList = detectRecurring(expenses);

    res.status(200).json(recurringList);

  } catch (error) {
    console.error('[getRecurringExpenses Error]', error.message);
    res.status(500).json({ error: 'Failed to detect recurring expenses' });
  }
}

// ---------------------------------------------------------------
// UPCOMING DUES — GET /api/analysis/dues
// ---------------------------------------------------------------
/**
 * Returns upcoming and overdue payment reminders for recurring expenses.
 * Delegates the date computation to utils/dateHelper.js.
 */
async function getUpcomingDues(req, res) {
  try {
    const expenses = await Expense.find();

    // First detect which expenses are recurring
    const recurringList = detectRecurring(expenses);

    // Then compute the next due date for each recurring expense
    const dues = computeNextDueDates(recurringList, expenses);

    res.status(200).json(dues);

  } catch (error) {
    console.error('[getUpcomingDues Error]', error.message);
    res.status(500).json({ error: 'Failed to compute upcoming dues' });
  }
}

module.exports = { getMonthlyAnalysis, getRecurringExpenses, getUpcomingDues };
