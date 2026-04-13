// analysis.routes.js
// ---------------------------------------------------------------
// Defines HTTP routes for the analysis features:
//   - Monthly spending totals and category breakdown
//   - Recurring expense detection
//   - Upcoming due dates
// All routes are GET — they only read data, never modify it.
// ---------------------------------------------------------------

const express    = require('express');
const router     = express.Router();
const controller = require('../controllers/analysis.controller');

// GET /api/analysis/monthly    — Returns monthly totals + category breakdown
router.get('/monthly', controller.getMonthlyAnalysis);

// GET /api/analysis/recurring  — Returns list of detected recurring expenses
router.get('/recurring', controller.getRecurringExpenses);

// GET /api/analysis/dues       — Returns upcoming and overdue payment reminders
router.get('/dues', controller.getUpcomingDues);

module.exports = router;
