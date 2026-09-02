# Finance Dashboard

A full-stack role-based finance data management application with a React frontend and Node.js/Express backend. Features user management, financial records tracking, access control, summary analytics, and responsive dashboards for different user roles.

---

## Tech Stack

### Frontend
| Layer | Technology |
|-------|-----------|
| Framework | React 18 |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Charts | Recharts |
| HTTP Client | Axios |
| State Management | React Context (Theme) |
| Routing | React Router |

### Backend
| Layer | Technology |
|-------|-----------|
| Runtime | Node.js |
| Framework | Express.js |
| ORM | Prisma |
| Database | MySQL (via XAMPP) |
| Validation | Zod |
| Authentication | JWT (JSON Web Tokens) |
| Password Hashing | bcryptjs |
| API Docs | Swagger (swagger-jsdoc + swagger-ui-express) |
| Rate Limiting | express-rate-limit |
| Testing | Jest + Supertest |

---

## Project Structure
```
finance-project/
├── finance-dashboard-api/          # Backend
│   ├── prisma/
│   │   └── schema.prisma
│   ├── src/
│   │   ├── config/
│   │   │   ├── jwt.js
│   │   │   └── swagger.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js
│   │   │   ├── rbac.middleware.js
│   │   │   └── error.middleware.js
│   │   ├── modules/
│   │   │   ├── auth/
│   │   │   ├── users/
│   │   │   ├── records/
│   │   │   └── dashboard/
│   │   └── app.js
│   ├── tests/
│   ├── .env.example
│   ├── .gitignore
│   ├── server.js
│   └── package.json
├── finance-dashboard-client/       # Frontend
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   │   └── axios.js
│   │   ├── components/
│   │   │   ├── Layout.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ThemeToggle.jsx
│   │   │   ├── RecordsTable.jsx
│   │   │   ├── AdminRecordsTable.jsx
│   │   │   ├── UserManagement.jsx
│   │   │   ├── SummaryCards.jsx
│   │   │   ├── TrendsChart.jsx
│   │   │   ├── CategoryBreakdown.jsx
│   │   │   ├── RecentRecords.jsx
│   │   │   └── RecordModal.jsx
│   │   ├── context/
│   │   │   └── ThemeContext.jsx
│   │   ├── pages/
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ViewerDashboard.jsx
│   │   │   ├── AnalystDashboard.jsx
│   │   │   └── AdminDashboard.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── .gitignore
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

---

## Roles and Permissions

| Action | VIEWER | ANALYST | ADMIN |
|--------|--------|---------|-------|
| View financial records | ✔️ | ✔️ | ✔️ |
| Filter and search records | ✔️ | ✔️ | ✔️ |
| Create / update / delete records | ❌ | ❌ | ✔️ |
| View dashboard summary and trends | ❌ | ✔️ | ✔️ |
| Manage users | ❌ | ❌ | ✔️ |

---

## Local Setup

### Prerequisites
- Node.js v18+
- XAMPP with MySQL running
- Git

### Steps

**1. Clone the repository**
```bash
git clone https://github.com/your-username/finance-dashboard.git
cd finance-project
```

**2. Setup Backend**

Navigate to the backend directory:
```bash
cd finance-dashboard-api
```

Install dependencies:
```bash
npm install
```

Create the database:
- Open XAMPP → Start MySQL → Open phpMyAdmin
- Create database named `finance_dashboard`

Setup environment variables:
```bash
cp .env.example .env
```

Edit `.env` with your values:
```env
DATABASE_URL="mysql://root:@localhost:3307/finance_dashboard"
JWT_SECRET="secret_key"
JWT_EXPIRES_IN="7d"
PORT=3000
```

Run Prisma migration:
```bash
npx prisma migrate dev --name init
```

Start the backend server:
```bash
npm run dev
```

Backend starts at `http://localhost:3003`

Open API documentation at `http://localhost:3003/api/docs`

**3. Setup Frontend**

Navigate to the frontend directory (from project root):
```bash
cd finance-dashboard-client
```

Install dependencies:
```bash
npm install
```

Start the frontend development server:
```bash
npm run dev
```

Frontend starts at `http://localhost:5173`

**4. Access the Application**

Open your browser and navigate to `http://localhost:5173`

- Register a new account
- Login with your credentials
- Access role-based dashboard based on your assigned role

---

## Features

### Frontend
- **Role-based Dashboards**: Separate dashboards for Viewer, Analyst, and Admin roles
- **Responsive Design**: Mobile-first design with card-based layouts on mobile, table views on desktop
- **Dark Mode**: Toggle between light and dark themes with persistent preference
- **Interactive Charts**: Visual trends and category breakdowns using Recharts
- **Real-time Filtering**: Search and filter financial records by type, category, and date
- **User Management**: Admin can manage user roles and activation status
- **Mobile Sidebar**: Collapsible sidebar with overlay for mobile navigation
- **Card-based Mobile Views**: Tables convert to cards on mobile for better UX

### Backend
- **JWT Authentication**: Secure token-based authentication
- **Role-based Access Control (RBAC)**: Fine-grained permissions for different user roles
- **API Documentation**: Interactive Swagger UI for API exploration
- **Rate Limiting**: Protection against API abuse
- **Data Validation**: Zod schemas for request validation
- **Soft Delete**: Data integrity with soft delete for users and records
- **RESTful API**: Clean and predictable API endpoints

---

## API Reference

### Auth

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/auth/register` | Public | Register a new user |
| POST | `/api/auth/login` | Public | Login and get JWT token |

### Users — ADMIN only

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/:id` | Get user by ID |
| PUT | `/api/users/:id` | Update user role or status |
| DELETE | `/api/users/:id` | Deactivate user (soft delete) |

### Financial Records

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/records` | All roles | Get records with filters |
| POST | `/api/records` | ADMIN | Create a record |
| PUT | `/api/records/:id` | ADMIN | Update a record |
| DELETE | `/api/records/:id` | ADMIN | Soft delete a record |

**Available query filters:**
```
?type=INCOME or EXPENSE
?category=Salary
?search=keyword
?startDate=2026-01-01T00:00:00.000Z
?endDate=2026-01-31T00:00:00.000Z
?page=1&limit=10
```

### Dashboard — ANALYST and ADMIN only

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/dashboard/summary` | Total income, expenses, net balance, category totals, recent records |
| GET | `/api/dashboard/trends` | Month-wise income and expense breakdown |

---

## Running Tests
```bash
npm test
```

Expected output:
```
PASS  tests/auth.test.js
  Auth APIs
    should register a new user
    should login with correct credentials
    should reject wrong password
    should reject invalid email format

Tests: 4 passed, 4 total
```

---

## Scripts

### Backend (finance-dashboard-api/)
```bash
npm run dev          # Start with nodemon
npm run start        # Start normally
npm test             # Run test suite
npx prisma studio    # Open Prisma GUI
npx prisma migrate dev --name <name>  # Run migration
```

### Frontend (finance-dashboard-client/)
```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

## Assumptions

- Soft delete is used for both users and records — data is never permanently removed
- Role assignment during registration is open for demo purposes
- Dashboard analytics are computed at request time
- Rate limiting is set to 100 requests per 15 minutes globally, 10 requests per 15 minutes on auth routes
- Theme preference (dark/light mode) is persisted in localStorage
- Frontend uses environment variables for API base URL configuration

## Tradeoffs

### Backend
| Decision | Reason |
|----------|--------|
| Prisma over raw SQL | Faster development, clean migrations, type safety |
| Zod over express-validator | Schema-first approach, cleaner error messages |
| Soft delete | Data integrity and audit trail |
| MySQL over SQLite | More realistic production-like environment |
| JWT over sessions | Stateless, scalable for API clients |
| Module-based structure | Separation of concerns, easy to scale |

### Frontend
| Decision | Reason |
|----------|--------|
| React over other frameworks | Large ecosystem, component reusability |
| Vite over CRA | Faster development server, optimized builds |
| Tailwind CSS over CSS modules | Rapid styling, consistent design system |
| Recharts over other chart libs | Simple API, good React integration |
| Context API over Redux | Sufficient for this app's state needs |
| Axios over fetch | Better error handling, interceptors |

---

## Deployment

### Backend Deployment
1. Set up a MySQL database (e.g., AWS RDS, PlanetScale)
2. Update environment variables with production database URL
3. Deploy to Node.js hosting (e.g., Railway, Render, Heroku)
4. Run migrations: `npx prisma migrate deploy`

### Frontend Deployment
1. Build the frontend: `npm run build`
2. Deploy the `dist/` folder to static hosting (e.g., Vercel, Netlify)
3. Configure environment variables for production API URL
4. Ensure CORS is configured on backend to allow frontend domain

---

## License

This project is licensed under the MIT License.
