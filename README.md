# ApplyTrail 🚀
### Your job search, organized in one place.

**ApplyTrail** is a simple, single-user job and internship application tracker built to make the job-hunting process easier to manage.

Keeping track of company names, job roles, application stages, interview progress, and important notes across multiple spreadsheets can quickly become confusing. ApplyTrail brings everything together in one organized dashboard.

> Apply to opportunities. Track your progress. Stay organized.

[Features](#-features) · [Tech Stack](#-tech-stack) · [Getting Started](#-getting-started) · [Code0 Development](#-development-workflow-with-code0) · [Testing](#-testing)

---

## 📸 Application Preview

![ApplyTrail Application Preview](docs/app.png)

*ApplyTrail dashboard – application tracking interface.*

---

## ✨ Features

- **Application Management:** Add, edit, view, and delete job or internship applications.
- **Application Status Tracking:** Organize opportunities into five stages:
  - 📝 Wishlist
  - 📤 Applied
  - 🎯 Interview
  - 🎉 Offer
  - ❌ Rejected
- **Organized Application List:** View applications grouped by their current status.
- **Application Details:** Store company name, role, location, job URL, and personal notes.
- **Form Validation:** Prevent invalid or incomplete application information.
- **Error Handling:** Clear validation messages and API error responses.
- **Confirmation Before Deletion:** Avoid accidentally deleting an application.
- **Responsive Interface:** A clean interface designed for everyday use.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object modelling |
| JavaScript (ES Modules) | Application development |
| CSS | Interface styling |
| Supertest | API testing |
| Node.js Test Runner | Automated backend tests |
| Git & GitHub | Version control and project hosting |

### 🏗️ Architecture

ApplyTrail follows a simple MERN architecture.

```text
       USER
         |
         v
  REACT FRONTEND
    (Vite)
         |
         | HTTP Requests
         v
   EXPRESS REST API
         |
         v
     MIDDLEWARE
  (Validation, Errors)
         |
         v
    CONTROLLERS
         |
         v
      MODELS
     (Mongoose)
         |
         v
    MONGODB ATLAS
```

**Backend organization:**

- `config/` – Environment and database configuration.
- `models/` – MongoDB data models.
- `controllers/` – Application business logic.
- `routes/` – API endpoint definitions.
- `middleware/` – Authentication-independent validation and error handling.
- `validators/` – Request validation schemas.
- `utils/` – Reusable error and asynchronous handling utilities.

---

## 📂 Project Structure

```text
applytrail/
│
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   └── ...
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── src/
│   │   ├── config/
│   │   │   ├── db.js
│   │   │   └── env.js
│   │   │
│   │   ├── controllers/
│   │   │   ├── applicationController.js
│   │   │   └── authController.js
│   │   │
│   │   ├── middleware/
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── validate.js
│   │   │
│   │   ├── models/
│   │   │   └── Application.js
│   │   │
│   │   ├── routes/
│   │   │   └── applicationRoutes.js
│   │   │
│   │   ├── utils/
│   │   ├── validators/
│   │   ├── app.js
│   │   └── index.js
│   │
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── docs/
│   ├── UNDERSTANDING.md
│   └── app.png
│
├── package.json
├── package-lock.json
└── README.md
```

---

## ⚙️ Getting Started

Follow these instructions to run ApplyTrail locally.

### 1. Prerequisites

Make sure you have installed:

- [Node.js (LTS)](https://nodejs.org/)
- npm (included with Node.js)
- [Git](https://git-scm.com/)
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account

Verify your installation:

```bash
node --version
npm --version
git --version
```

### 2. Clone the repository

```bash
git clone https://github.com/vatsalparate/applytrail.git
```

Navigate into the project:

```bash
cd applytrail
```

### 3. Set up MongoDB Atlas (Free Tier)

ApplyTrail uses MongoDB Atlas to store application information.

You can start with the free MongoDB Atlas tier.

**Create your free database:**

1. Visit https://www.mongodb.com/cloud/atlas
2. Create a MongoDB account or sign in.
3. Create a new project.
4. Create a free shared cluster (M0, if available in your region).
5. Create a database user with a username and password.
6. Configure Network Access to allow your development machine's IP address.
7. Open your cluster and select **Connect → Drivers**.
8. Select Node.js and copy the connection string.

**MongoDB connection string format:**

```env
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/applytrail?retryWrites=true&w=majority
```

Replace:

- `USERNAME` with your MongoDB database username.
- `PASSWORD` with your database user's password.
- `CLUSTER` with your actual Atlas cluster hostname.

This is a connection-string template, not a pre-created database or shared credential. Your free Atlas account supplies the actual connection string.

### 4. Configure backend environment variables

Navigate to the server directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create your environment file:

**Windows PowerShell:**

```powershell
Copy-Item .env.example .env
```

**macOS / Linux:**

```bash
cp .env.example .env
```

Open `server/.env` and configure the values using the variable names in `.env.example`.

Example:

```env
PORT=5000
MONGO_URI=mongodb+srv://USERNAME:PASSWORD@CLUSTER.mongodb.net/applytrail?retryWrites=true&w=majority
```

Keep your actual `.env` private. Never upload database credentials to GitHub.

### 5. Start the backend

From the `server` directory:

```bash
node src/index.js
```

The backend should connect to MongoDB Atlas and start the Express server on the configured port.

### 6. Install frontend dependencies

Open a second terminal and navigate to the client:

```bash
cd applytrail/client
```

Install dependencies:

```bash
npm install
```

### 7. Start the frontend

```bash
npm run dev
```

Open the local Vite URL:

**http://localhost:5173**

You should now be able to use ApplyTrail in your browser.

---

## 🔌 API Endpoints

The backend exposes REST API endpoints for application management.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| POST | `/api/applications` | Create an application |
| GET | `/api/applications/:id` | Retrieve one application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

### Application Data Model

Each application stores information such as:

| Field | Description |
|---|---|
| company | Company name (required, max 80 characters) |
| role | Job or internship role (required, max 80 characters) |
| status | Current application stage |
| location | Job location |
| jobUrl | Job posting URL |
| notes | Additional information (max 2000 characters) |
| timestamps | Creation and update timestamps |

Supported statuses:

`wishlist`, `applied`, `interview`, `offer`, `rejected`

---

## 🧠 Development Workflow with Code0

Code0 was used throughout the development process as part of the coding workflow, from understanding the project structure and planning the backend to reviewing code, building the frontend, and preparing tests.

Rather than implementing everything at once, the development was divided into smaller, structured tasks.

### Development Process

| Phase | Code0 Mode / Agent | Development Activity |
|---|---|---|
| 1. Backend Planning | Planned Mode | Planned the MERN backend architecture, model, routes, and folder structure. |
| 2. Validation | Planned Mode | Planned input validation, error handling, and API responses. |
| 3. Backend Review | Normal Mode | Reviewed server code for bugs, missing validation, and possible crashes. |
| 4. Frontend Development | Planned Mode | Planned and developed the React and Vite frontend with API integration. |
| 5. API Testing | Test Writer Agent | Prepared backend API tests using Node's test runner, Supertest, and MongoDB Memory Server. |
| 6. Final Review | PR Reviewer Agent | Reviewed the implementation for bugs, missing tests, and potential improvements. |
| 7. Debugging | Bug Hunter | Used when needed to investigate specific errors and identify their root causes. |

### 1. Backend Architecture Planning

The first development task focused on designing the backend before implementation.

The requirements included:

- Creating the Application Mongoose model.
- Defining the five application statuses.
- Implementing CRUD API endpoints.
- Separating controllers, routes, models, and middleware.
- Configuring MongoDB Atlas and environment variables.
- Keeping the backend modular and easy to understand.

### 2. Validation and Error Handling

The next stage focused on making the API more reliable.

The planned validation requirements included:

- Rejecting missing company and role fields.
- Rejecting invalid application statuses.
- Validating job URLs.
- Rejecting unexpected fields.
- Handling malformed MongoDB ObjectIds.
- Returning appropriate 400 and 404 responses.
- Centralizing error handling.

### 3. Backend Code Review

A separate review stage focused on identifying:

- Unhandled asynchronous errors.
- Missing validation.
- Potential server crashes.
- Invalid data entering MongoDB.
- Inconsistent API responses.

The intention was to review findings before applying fixes instead of blindly changing code.

### 4. React Frontend Development

The frontend was developed around the existing backend API.

The requirements included:

- An application creation form.
- Applications grouped by status.
- Edit and delete functionality.
- Status updates through dropdowns.
- Client-side validation.
- Loading and empty states.
- Clear API error messages.
- Centralized API calls in `api.js`.
- A clean interface without a UI component library.

### 5. Automated API Testing

The testing stage used the Test Writer agent.

The planned test coverage included:

- Creating an application.
- Missing required fields.
- Invalid application status.
- Listing applications.
- Updating an application.
- Deleting an application.
- Malformed application IDs.
- Applications that do not exist.

The testing stack included Node.js's built-in test runner, Supertest, and MongoDB Memory Server.

### 6. Final Review

The PR Reviewer agent was used as part of the final review workflow.

The review requirements included:

- Identifying potential bugs.
- Checking error handling.
- Reviewing test coverage.
- Identifying unclear or risky implementation choices.
- Prioritizing issues before submission.

### 7. Debugging

The Bug Hunter agent was reserved for situations where something broke during development.

The debugging approach was to provide the exact error, investigate its root cause, and identify the smallest appropriate fix.

---

## 🧪 Testing

The project includes backend test files under:

```text
server/tests/
├── applications.test.js
├── auth.test.js
└── helpers.js
```

To execute the backend test suite:

```bash
cd server
npm install
npm test
```

The test environment uses MongoDB Memory Server where configured, allowing tests to run against an isolated database rather than the production database.

**Manual testing checklist:**

- [ ] Create a new application.
- [ ] Edit an existing application.
- [ ] Change an application's status.
- [ ] Delete an application.
- [ ] Submit an empty form.
- [ ] Enter invalid data.
- [ ] Check application grouping.
- [ ] Test API error handling.
- [ ] Test frontend behavior when the backend is unavailable.

*Record actual test results before marking these checks as completed.*

---

## ⚠️ Known Limitations

- No user authentication or multi-user support; designed as a single-user application.
- Requires a configured MongoDB database connection.
- Production deployment and production security configuration are separate from the local development setup.
- Additional features such as notifications, analytics, and interview scheduling are potential future enhancements.

---

## 🔮 Future Improvements

Some ideas for future versions:

- Dashboard with application statistics.
- Search, sorting, and advanced filtering.
- Interview scheduling and reminders.
- Application deadline notifications.
- Resume and document attachments.
- Data export to CSV.
- Authentication and multi-user support.
- Cloud deployment.

---

## 👨‍💻 Author

**Vatsal Parate**

- GitHub: [@vatsalparate](https://github.com/vatsalparate)
- Project: [ApplyTrail](https://github.com/vatsalparate/applytrail)

---

## 📄 License

This project is available for educational and personal development purposes. Add a formal open-source license if you intend to grant specific reuse and distribution rights.

---

<p align="center">
  **ApplyTrail** – Every application has a story. Keep yours organized. 🚀
</p>
## System Architecture

![ApplyTrail Architecture](docs/applytrail-architecture.png)


## Application Dashboard

![ApplyTrail Dashboard](docs/app.png)

