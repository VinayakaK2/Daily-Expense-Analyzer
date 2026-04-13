# 📌 Product Requirements Document (PRD)
## Product: Daily Expense Analyzer (DEA)

---

# 1. 🧠 Product Overview

## 1.1 Vision
Build a simple but intelligent web application that helps users:
- Track daily expenses
- Analyze spending patterns
- Detect recurring payments
- Receive reminders before upcoming expenses

## 1.2 Problem Statement
Users (students / salaried individuals) often:
- Forget recurring payments (rent, subscriptions, bills)
- Lack visibility into spending patterns
- Overspend due to lack of insights

## 1.3 Goal
Provide:
- Awareness (tracking)
- Insight (analysis)
- Prevention (reminders)

---

# 2. 🎯 Target Users

- Students managing pocket money
- Early professionals managing monthly expenses
- Users with recurring payments (rent, OTT, EMI)

---

# 3. ⚙️ Tech Stack

## Frontend
- HTML
- CSS
- JavaScript (Vanilla)

## Backend (Selected)
- Node.js + Express.js

## Database
- MongoDB (preferred)
  OR
- SQLite (simpler for beginners)

## Optional (later scaling)
- React (frontend)
- JWT Authentication
- Cron jobs for reminders

---

# 4. 🧩 Core Features

---

## 4.1 User Authentication (Basic)

### Features:
- Register
- Login
- Logout

### Data:
- username
- email
- password (hashed)

---

## 4.2 Expense Management

### Features:
- Add expense
- Edit expense
- Delete expense
- View expense list

### Fields:
- amount
- category (food, rent, etc.)
- date
- description

---

## 4.3 Categories System

### Features:
- Predefined categories
- Optional custom category

---

## 4.4 Expense Analysis

### Features:
- Monthly total spending
- Category-wise breakdown
- Spending trends

### Output:
- Total expenses this month
- Highest spending category
- Comparison with last month

---

## 4.5 Recurring Expense Detection (CORE FEATURE)

### Logic (Rule-based):
Detect recurring expense if:
- Same amount
- Same category
- Occurs at regular intervals (±2–3 days tolerance)

### Example:
- ₹199 every month → subscription
- ₹5000 every 1st → rent

### Output:
- Mark expense as "Recurring"
- Store recurrence pattern

---

## 4.6 Reminder System

### Features:
- Notify before upcoming recurring expense
- Configurable reminder (1–3 days before)

### Implementation:
- Backend scheduled check (cron job OR interval)
- Simple notification:
  - UI alert
  - OR console/email (basic level)

---

## 4.7 Dashboard

### Features:
- Total expense summary
- Recent transactions
- Recurring alerts

---

# 5. 🧱 System Architecture

Frontend (HTML/CSS/JS)
    ↓ (Fetch API)
Backend (Node.js + Express)
    ↓
Database (MongoDB)

---

# 6. 🔌 API Design

## Auth APIs
POST /api/register  
POST /api/login  

## Expense APIs
GET    /api/expenses  
POST   /api/expenses  
PUT    /api/expenses/:id  
DELETE /api/expenses/:id  

## Analysis APIs
GET /api/analysis/monthly  
GET /api/analysis/category  

## Recurring APIs
GET /api/recurring  
POST /api/recurring/detect  

---

# 7. 🗄️ Database Schema

## Users
- id
- username
- email
- password

## Expenses
- id
- userId
- amount
- category
- date
- description
- isRecurring (boolean)

## RecurringPatterns
- id
- userId
- amount
- category
- interval (days)
- nextDueDate

---

# 8. 🎨 UI Pages

1. Login Page
2. Register Page
3. Dashboard
4. Add Expense Page
5. Expense List Page
6. Analytics Page

---

# 9. 📊 Acceptance Criteria

## Must Have (MVP)
- Add/view/delete expenses
- Monthly analysis
- Basic recurring detection
- Dashboard working

## Good to Have
- Reminder system
- Better UI
- Graphs (Chart.js)

## Not Required (for now)
- AI/ML
- Complex prediction models

---

# 10. ⚠️ Constraints

- Must use Vanilla JS (no React initially)
- No over-engineering
- Keep logic simple and functional

---

# 11. 🚀 Future Scope

- React frontend
- Mobile app
- Bank API integration
- AI-based predictions
- Smart budgeting suggestions

---

# 12. 🧠 Key Success Criteria

Project is successful if:
- Users can track expenses easily
- Recurring expenses are detected automatically
- Users receive reminders before payments
- UI is simple and usable

---

# END OF PRD
