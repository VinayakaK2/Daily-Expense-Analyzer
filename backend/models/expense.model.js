// expense.model.js
// ---------------------------------------------------------------
// Mongoose schema that defines the shape of one "expense" document
// stored in MongoDB.
//
// Every field has:
//   - A type (String, Number, Boolean, Date)
//   - Validation rules (required, min, enum, etc.)
//   - A comment explaining why it exists
// ---------------------------------------------------------------

const mongoose = require('mongoose');

const expenseSchema = new mongoose.Schema(
  {
    // Short description of what this expense was for
    title: {
      type:     String,
      required: [true, 'Title is required'],
      trim:     true,          // Remove accidental whitespace from both ends
      maxlength: [100, 'Title must be 100 characters or fewer'],
    },

    // Amount spent, always stored as a positive number
    amount: {
      type:     Number,
      required: [true, 'Amount is required'],
      min:      [0.01, 'Amount must be greater than 0'],
    },

    // Category used for grouping and filtering in analysis
    // The enum list must match the options in the frontend <select>
    category: {
      type:    String,
      enum:    ['food', 'transport', 'subscription', 'utilities', 'other'],
      default: 'other',
    },

    // Date the expense occurred, stored as "YYYY-MM-DD" string.
    // Storing as a string (not Date) avoids timezone conversion issues
    // when the frontend and server are in different timezones.
    date: {
      type:     String,
      required: [true, 'Date is required'],
      match:    [/^\d{4}-\d{2}-\d{2}$/, 'Date must be in YYYY-MM-DD format'],
    },

    // True for expenses that happen every month (rent, Netflix, etc.)
    // Used by the recurring detection and due-date logic
    isRecurring: {
      type:    Boolean,
      default: false,
    },
  },
  {
    // Automatically adds createdAt and updatedAt fields to every document
    timestamps: true,
  }
);

module.exports = mongoose.model('Expense', expenseSchema);
