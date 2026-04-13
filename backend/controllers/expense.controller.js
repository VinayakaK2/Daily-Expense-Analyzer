// expense.controller.js
// ---------------------------------------------------------------
// Business logic for expense CRUD operations.
// Each exported function is called by a route in expense.routes.js.
//
// Pattern for every function:
//   1. Extract and validate input from req.body or req.params
//   2. Perform the database operation
//   3. Return the result with the correct HTTP status code
//   4. Catch errors and return a generic 500 — never expose raw DB errors
// ---------------------------------------------------------------

const Expense = require('../models/expense.model');

// ---------------------------------------------------------------
// ADD EXPENSE — POST /api/expenses
// ---------------------------------------------------------------
/**
 * Saves a new expense document to MongoDB.
 * Expects: { title, amount, category, date, isRecurring } in req.body
 */
async function addExpense(req, res) {
  try {
    const { title, amount, category, date, isRecurring } = req.body;

    // Manual check for required fields before hitting the database
    if (!title || !amount || !date) {
      return res.status(400).json({ error: 'title, amount, and date are required' });
    }

    // Create and save the Mongoose document — schema validations run here
    const expense = new Expense({ title, amount, category, date, isRecurring });
    const saved   = await expense.save();

    // 201 Created — successfully added a new resource
    res.status(201).json(saved);

  } catch (error) {
    // Log the real error server-side for debugging
    console.error('[addExpense Error]', error.message);

    // Return a generic message to the client — never expose DB internals
    res.status(500).json({ error: 'Failed to save expense' });
  }
}

// ---------------------------------------------------------------
// GET EXPENSES — GET /api/expenses
// ---------------------------------------------------------------
/**
 * Returns all expenses, sorted newest first.
 * Optional query param: ?category=food — filters by category.
 */
async function getExpenses(req, res) {
  try {
    // Build the MongoDB filter object — start with empty (match all)
    const filter = {};

    // If the client passed ?category=food, add it to the filter
    if (req.query.category && req.query.category !== 'all') {
      filter.category = req.query.category;
    }

    // Fetch documents sorted by date descending (newest at top)
    const expenses = await Expense.find(filter).sort({ date: -1 });

    res.status(200).json(expenses);

  } catch (error) {
    console.error('[getExpenses Error]', error.message);
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
}

// ---------------------------------------------------------------
// DELETE EXPENSE — DELETE /api/expenses/:id
// ---------------------------------------------------------------
/**
 * Deletes a single expense by its MongoDB _id.
 * The id comes from the URL: DELETE /api/expenses/abc123
 */
async function deleteExpense(req, res) {
  try {
    const { id } = req.params;

    const deleted = await Expense.findByIdAndDelete(id);

    // If no document was found, the id doesn't exist — return 404
    if (!deleted) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    res.status(200).json({ message: 'Expense deleted successfully' });

  } catch (error) {
    console.error('[deleteExpense Error]', error.message);
    res.status(500).json({ error: 'Failed to delete expense' });
  }
}

// ---------------------------------------------------------------
// UPDATE EXPENSE — PUT /api/expenses/:id  (for contributors to build)
// ---------------------------------------------------------------
/**
 * TODO: Update an existing expense.
 * Steps:
 *   1. Get the id from req.params.id
 *   2. Get the updated fields from req.body
 *   3. Use Expense.findByIdAndUpdate(id, req.body, { new: true })
 *   4. Return the updated document or 404 if not found
 */

module.exports = { addExpense, getExpenses, deleteExpense };
