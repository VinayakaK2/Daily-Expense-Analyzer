# 💰 Daily Expense Analyzer (DEA)

A beginner-friendly web application to track daily expenses, analyze spending patterns, detect recurring payments, and show upcoming due dates.

**Stack**: HTML + CSS + Vanilla JavaScript (Frontend) | Node.js + Express (Backend) | MongoDB (Database)

---

## 📁 Project Structure

```
daily-expense-analyzer/
├── frontend/
│   ├── index.html          # Dashboard
│   ├── add-expense.html    # Add expense form
│   ├── css/styles.css      # Global styles
│   └── js/
│       ├── api.js          # All fetch() calls
│       ├── dashboard.js    # Dashboard logic
│       └── add-expense.js  # Form logic
│
└── backend/
    ├── server.js           # Express entry point
    ├── db.js               # MongoDB connection
    ├── models/
    │   └── expense.model.js
    ├── routes/
    │   ├── expense.routes.js
    │   └── analysis.routes.js
    ├── controllers/
    │   ├── expense.controller.js
    │   └── analysis.controller.js
    └── utils/
        ├── recurring.js    # Recurring detection logic
        └── dateHelper.js   # Due date computation
```

---

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer)
- [MongoDB](https://www.mongodb.com/try/download/community) running locally, or a free [MongoDB Atlas](https://www.mongodb.com/atlas) account

### 2. Install backend dependencies
```bash
cd backend
npm install
```

### 3. Set up environment variables
```bash
# Copy the example file
cp .env.example .env

# Open .env and set your MongoDB connection string
```

### 4. Start the backend server
```bash
# Development mode (auto-restarts on file change)
npm run dev

# OR production mode
npm start
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running at http://localhost:5000
```

### 5. Open the frontend
Simply open `frontend/index.html` in your browser — no build step required.

---

## 🌐 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/expenses` | Add a new expense |
| GET | `/api/expenses` | Get all expenses |
| GET | `/api/expenses?category=food` | Filter by category |
| DELETE | `/api/expenses/:id` | Delete an expense |
| GET | `/api/analysis/monthly` | Monthly totals + category breakdown |
| GET | `/api/analysis/recurring` | Detected recurring expenses |
| GET | `/api/analysis/dues` | Upcoming and overdue payments |
| GET | `/health` | Server health check |

---

## 🧩 Contributing

See the [Foundation Guide](../DEA_foundation_guide.md) for:
- Beginner-level tasks (good first issues)
- Medium difficulty features
- Advanced contributions

### Rules for Contributors
- One responsibility per file
- Comment every function
- Test your route in Postman before wiring to the frontend
- Always use a separate Git branch (e.g. `feature/chart-visualization`)
- Update this README if you add a new feature or endpoint
