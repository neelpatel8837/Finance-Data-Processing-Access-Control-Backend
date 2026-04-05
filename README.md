# Finance Dashboard API

A role-based finance data management backend built with Node.js, Express, Prisma ORM, and MySQL. Designed to serve a finance dashboard frontend with user management, financial records, access control, summary analytics, and API documentation.

---

## Tech Stack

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
finance-dashboard-api/
├── prisma/
│   └── schema.prisma
├── src/
│   ├── config/
│   │   ├── jwt.js
│   │   └── swagger.js
│   ├── middlewares/
│   │   ├── auth.middleware.js
│   │   ├── rbac.middleware.js
│   │   └── error.middleware.js
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.routes.js
│   │   │   ├── auth.service.js
│   │   │   └── auth.schema.js
│   │   ├── users/
│   │   │   ├── user.routes.js
│   │   │   ├── user.service.js
│   │   │   └── user.schema.js
│   │   ├── records/
│   │   │   ├── record.routes.js
│   │   │   ├── record.service.js
│   │   │   └── record.schema.js
│   │   └── dashboard/
│   │       ├── dashboard.routes.js
│   │       └── dashboard.service.js
│   └── app.js
├── tests/
│   └── auth.test.js
├── .env.example
├── .gitignore
├── README.md
├── server.js
└── package.json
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
- Postman (for testing)

### Steps

**1. Clone the repository**
```bash
git clone https://github.com/your-username/finance-dashboard-api.git
cd finance-dashboard-api
```

**2. Install dependencies**
```bash
npm install
```

**3. Create the database**

Open XAMPP → Start MySQL → Open phpMyAdmin → Create database named `finance_dashboard`

**4. Setup environment variables**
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

**5. Run Prisma migration**
```bash
npx prisma migrate dev --name init
```

**6. Start the server**
```bash
npm run dev
```

Server starts at `http://localhost:3003`

**7. Open API documentation**

Visit `http://localhost:3003/api/docs` for interactive Swagger UI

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
```bash
npm run dev          # Start with nodemon
npm run start        # Start normally
npm test             # Run test suite
npx prisma studio    # Open Prisma GUI
npx prisma migrate dev --name <name>  # Run migration
```

---

## Assumptions

- Soft delete is used for both users and records — data is never permanently removed
- Role assignment during registration is open for demo purposes
- Dashboard analytics are computed at request time
- Rate limiting is set to 100 requests per 15 minutes globally, 10 requests per 15 minutes on auth routes

## Tradeoffs

| Decision | Reason |
|----------|--------|
| Prisma over raw SQL | Faster development, clean migrations, type safety |
| Zod over express-validator | Schema-first approach, cleaner error messages |
| Soft delete | Data integrity and audit trail |
| MySQL over SQLite | More realistic production-like environment |
| JWT over sessions | Stateless, scalable for API clients |
| Module-based structure | Separation of concerns, easy to scale |
