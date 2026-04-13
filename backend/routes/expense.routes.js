// expense.routes.js
// ---------------------------------------------------------------
// Defines HTTP routes for expense CRUD operations.
// Each route maps a METHOD + PATH to a controller function.
// Business logic lives in expense.controller.js — not here.
// ---------------------------------------------------------------

const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/expense.controller');

// POST   /api/expenses        — Save a new expense
router.post('/', controller.addExpense);

// GET    /api/expenses        — List all expenses (optional ?category= filter)
router.get('/', controller.getExpenses);

// DELETE /api/expenses/:id    — Delete one expense by its MongoDB _id
router.delete('/:id', controller.deleteExpense);

// PUT    /api/expenses/:id    — Update one expense (TODO for contributors)
// router.put('/:id', controller.updateExpense);

module.exports = router;
