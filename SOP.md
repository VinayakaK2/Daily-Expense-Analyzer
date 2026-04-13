PROJECT: DAILY EXPENSE ANALYZER (DEA)

TECH STACK (PHASE 1 - CURRENT)
Frontend: HTML, CSS, Vanilla JavaScript
Backend: Node.js (Express)
Database: MongoDB (Atlas or local)

TECH STACK (PHASE 2 - SCALE)
Frontend: React
Backend: Node.js (same)
Database: MongoDB (same)

--------------------------------------------------
1. PROJECT INITIALIZATION
--------------------------------------------------

1.1 Create GitHub Repository
- Name: dea-expense-analyzer
- Structure:

/frontend
/backend
/docs
README.md

1.2 Setup Backend
cd backend
npm init -y
npm install express mongoose cors dotenv nodemon

Create:
- server.js
- config/db.js
- models/
- routes/
- controllers/

1.3 Setup Frontend
- Inside /frontend
- Create:
  index.html
  styles.css
  script.js

--------------------------------------------------
2. DATABASE DESIGN (MongoDB)
--------------------------------------------------

Collection: users
- _id
- name
- email
- password

Collection: expenses
- _id
- userId
- title
- amount
- category
- date

Collection: recurring
- _id
- userId
- title
- amount
- category
- frequency (daily/weekly/monthly)
- nextDueDate

--------------------------------------------------
3. BACKEND IMPLEMENTATION (Node.js)
--------------------------------------------------

3.1 Basic Server Setup
- Express server
- Connect MongoDB
- Enable CORS
- JSON middleware

3.2 API ROUTES

AUTH:
POST /api/register
POST /api/login

EXPENSE:
POST /api/expense/add
GET  /api/expense/all
DELETE /api/expense/:id

ANALYSIS:
GET /api/analysis/monthly
GET /api/analysis/category

RECURRING:
POST /api/recurring/detect
GET /api/recurring/all

--------------------------------------------------
4. CORE LOGIC IMPLEMENTATION
--------------------------------------------------

4.1 Expense Tracking
- Store every expense with date
- Validate inputs

4.2 Analysis Engine
- Monthly total:
  filter expenses by current month
- Category breakdown:
  group by category

4.3 Recurring Detection (IMPORTANT)

RULE-BASED LOGIC:

IF:
- same title
- same amount
- repeated at fixed interval

THEN:
- mark as recurring

Implementation:
- Sort expenses by date
- Compare intervals between entries
- If consistent → recurring

Example:
Rent → every 30 days
Netflix → every 28–31 days

4.4 Next Due Date Calculation
nextDueDate = lastDate + interval

--------------------------------------------------
5. FRONTEND IMPLEMENTATION
--------------------------------------------------

Pages:

1. Dashboard (index.html)
- Total expenses
- Monthly summary
- Charts (optional: Chart.js)

2. Add Expense Page
- Form:
  title, amount, category, date

3. Expense List Page
- Table view
- Delete option

4. Analysis Page
- Category breakdown
- Monthly trends

5. Recurring Page
- Show detected recurring expenses
- Show next due date

--------------------------------------------------
6. FRONTEND ↔ BACKEND CONNECTION
--------------------------------------------------

Use fetch API:

POST example:
fetch('/api/expense/add', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(data)
})

GET example:
fetch('/api/expense/all')

--------------------------------------------------
7. NOTIFICATION SYSTEM (BASIC)
--------------------------------------------------

PHASE 1:
- Show alert in UI:
  “Upcoming payment in 2 days”

PHASE 2:
- Email reminders (Node mailer)
- Push notifications (optional)

Logic:
IF (today == nextDueDate - 2 days)
→ trigger alert

--------------------------------------------------
8. TASK BREAKDOWN (FOR CONTRIBUTORS)
--------------------------------------------------

EASY:
- Build UI pages (HTML/CSS)
- Create forms
- Display data

MEDIUM:
- Connect frontend to backend
- Implement API routes
- Fetch & display expenses

HARD:
- Recurring detection logic
- Analysis engine
- Notification system

--------------------------------------------------
9. GITHUB WORKFLOW
--------------------------------------------------

Branching:
- main (protected)
- contributor/<name>

Workflow:
1. Create branch
2. Work on feature
3. Push code
4. Create PR
5. Coordinator reviews
6. Merge

--------------------------------------------------
10. TESTING CHECKLIST
--------------------------------------------------

- Add expense works
- Data stored correctly
- Monthly analysis accurate
- Recurring detection works
- UI responsive
- No console errors

--------------------------------------------------
11. FINAL DEMO REQUIREMENTS
--------------------------------------------------

Must show:
- Add expense
- View dashboard
- Analysis (charts)
- Recurring detection
- Reminder logic

Judging focus:
- Functionality > Fancy UI

--------------------------------------------------
12. SCALING PLAN (IMPORTANT)
--------------------------------------------------

PHASE 2 (React Migration):
- Convert frontend to React
- Use components
- Use Axios instead of fetch

PHASE 3:
- Add authentication (JWT)
- Add real notifications
- Add AI insights (optional)

--------------------------------------------------
END OF SOP
--------------------------------------------------
