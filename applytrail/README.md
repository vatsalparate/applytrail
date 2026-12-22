# ApplyTrail

A full-stack tracker for internship and job applications, built with MongoDB, Express, React and Node.js.

## The problem

Students applying to many companies lose track of where each application stands, what they sent, and when to follow up. Spreadsheets get stale and offer no reminders. ApplyTrail keeps every application in one place and shows the whole pipeline at a glance.

## Features

- Register and sign in (JWT authentication, bcrypt-hashed passwords).
- Add, edit and delete applications: company, role, location, job link, applied date, follow-up date, notes.
- Move an application along the route (Wishlist → Applied → Interview → Offer) by clicking a stage on its card, or close it out and reopen it later.
- Dashboard summary: count per stage, interview rate, and number of follow-ups due.
- Overdue follow-ups are flagged on the card.
- Search by company, role or location, and sort by recent update, follow-up date or company name.
- Each user only ever sees their own data.
- Validation on both client and server, with clear error messages for every failure case.

## Tech stack

| Layer | Tools |
| --- | --- |
| Database | MongoDB, Mongoose |
| API | Node.js, Express, Zod (validation), JSON Web Tokens, bcryptjs, helmet, express-rate-limit |
| Frontend | React 18, React Router, Vite, plain CSS |
| Tests | Node test runner + Supertest + mongodb-memory-server (API); Vitest + Testing Library (UI) |

## Architecture

```
applytrail/
├── server/
│   ├── src/
│   │   ├── config/        env + database connection
│   │   ├── models/        User, Application (Mongoose schemas, indexes)
│   │   ├── validators/    Zod schemas for every request body and query
│   │   ├── middleware/    auth, validate, error handler
│   │   ├── controllers/   request logic (auth, applications, stats)
│   │   ├── routes/        URL → middleware → controller wiring
│   │   ├── utils/         AppError, asyncHandler
│   │   ├── app.js         builds the Express app (importable by tests)
│   │   └── index.js       connects to MongoDB and starts listening
│   └── tests/             API integration tests
└── client/
    └── src/
        ├── api.js         the only place that calls fetch
        ├── context/       AuthContext (session state)
        ├── hooks/         useApplications (data + optimistic updates)
        ├── pages/         AuthPage, Dashboard
        └── components/    RouteMap, Board, ApplicationCard, ApplicationForm
```

Request flow: `route → requireAuth → validate(zod) → controller → Mongoose → JSON`. Any failure goes to one error handler that returns `{ message, errors? }`.

### API

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Create account, returns token |
| POST | `/api/auth/login` | Sign in, returns token |
| GET | `/api/auth/me` | Current user |
| GET | `/api/applications?search=&sort=&status=` | List own applications |
| POST | `/api/applications` | Create |
| GET | `/api/applications/stats` | Counts per stage, interview rate, follow-ups due |
| GET / PUT / DELETE | `/api/applications/:id` | Read, update, delete one |
| PATCH | `/api/applications/:id/status` | Move to another stage |
| GET | `/api/health` | Liveness check |

Status codes used: 200, 201, 204, 400 (validation, bad id), 401 (no or bad token, wrong credentials), 404, 409 (email taken), 429 (rate limit), 500.

## Setup

Requirements: Node.js 18+ and a MongoDB instance (local install or a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster).

```bash
git clone <your-repo-url>
cd applytrail
npm run install:all

cp server/.env.example server/.env
# edit server/.env: set MONGO_URI and a long random JWT_SECRET
```

## Run

```bash
npm run dev
```

- Web app: http://localhost:5173
- API: http://localhost:5000 (the Vite dev server proxies `/api` to it)

Production build of the client: `npm run build`.

## Tests

```bash
npm test
```

- **API (17 tests):** registration and login rules, auth protection, CRUD, validation failures, malformed ids, search/filter/sort, data isolation between users, and stats. By default the tests start an in-memory MongoDB. To use your own instance instead, run `TEST_MONGO_URI=mongodb://127.0.0.1:27017/applytrail_test npm test --prefix server`.
- **UI (10 tests):** stage movement, delete confirmation, overdue follow-up flag, form validation and server-error display.

## Screenshots

> Add your own after running the app: `docs/screenshots/dashboard.png`, `docs/screenshots/add-application.png`, `docs/screenshots/login.png`, then embed them here, e.g. `![Dashboard](docs/screenshots/dashboard.png)`.

## Known limitations

- The JWT is stored in `localStorage` for simplicity. A production system should use an httpOnly cookie with CSRF protection.
- No pagination; fine for a personal tracker, not for thousands of rows.
- No password reset, email verification or refresh tokens.
- Reminders are shown in the app only; there are no email notifications.
- "Closed" combines rejected and withdrawn applications.

More notes on design decisions are in [docs/UNDERSTANDING.md](docs/UNDERSTANDING.md).

## AI development experience: Code0

> **TODO before submitting: replace every `[...]` below with what actually happened in your own Code0 sessions.** Only list tasks you really did with Code0, and describe your real prompts, its real output and your own checks. Evaluators read this section closely, so specific and honest beats polished.

I used the Code0 VS Code extension throughout development as an assistant for [describe overall how you used it: for example understanding unfamiliar code, generating first drafts, debugging, writing tests].

### Task 1: [short title]
- **What I asked Code0:** [your prompt or goal]
- **How it helped:** [what it produced or explained]
- **What I verified myself:** [tests you ran, edge cases you tried, code you read and changed]
- **Outcome:** [what ended up in the repo, and anything you rejected or fixed]

### Task 2: [short title]
- **What I asked Code0:**
- **How it helped:**
- **What I verified myself:**
- **Outcome:**

### Task 3: [short title]
- **What I asked Code0:**
- **How it helped:**
- **What I verified myself:**
- **Outcome:**

*(Add a Task 4 and 5 if you used it that much; the brief asks for 3 to 5.)*

### What I learned about working with an AI tool
[One short paragraph: where it was reliable, where you had to correct it, how you decided what to trust.]
