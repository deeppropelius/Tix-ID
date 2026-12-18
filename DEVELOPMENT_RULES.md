# Development Rules & Standards

Software development standards and best practices for building a structured, maintainable Node.js + TypeScript application.

---

## 1. Semantic Versioning (`package.json`)

The `version` field in `package.json` follows **Semantic Versioning (SemVer)**:

```json
{
  "name": "my-project",
  "version": "1.0.0"
}
```

Format: **`MAJOR.MINOR.PATCH`**

| Part | Position | Meaning | Example |
| :--- | :--- | :--- | :--- |
| **Major** | 1st number | Breaking changes (e.g., changing API payload from `username` to `email`) | `1.0.0` → `2.0.0` |
| **Minor** | 2nd number | New features without breaking existing functionality (e.g., adding Forgot/Reset Password) | `1.0.0` → `1.1.0` |
| **Patch** | 3rd number | Bug fixes / hotfixes with no new features | `1.0.0` → `1.0.1` |

---

## 2. Dependency Version Management (`package.json`)

Avoid `^` or `~` prefixes in `package.json` so every developer and environment installs the **exact** same dependency version.

```json
{
  "dependencies": {
    "express": "4.21.0",
    "bcryptjs": "2.4.3"
  }
}
```

### Commands
- **Disable `^` prefix globally in npm:**
  ```bash
  npm config set save-prefix=""
  ```
- **Install a specific exact version:**
  ```bash
  npm install express@4.21.0 --save-exact
  ```
- **Install from `package-lock.json` (CI / team sync):**
  ```bash
  npm ci
  ```

Always commit `package-lock.json` to Git for consistent dependency trees.

---

## 3. Controller Structure & Code Organization

Organize functionality by module inside `controllers/` instead of putting all logic in the main server file. Use `.ts` for backend controllers/routes (reserve `.tsx` for JSX/React components).

### Recommended Structure
```text
src/
├── controllers/
│   ├── user/
│   │   ├── create.ts
│   │   ├── get.ts
│   │   ├── update.ts
│   │   └── delete.ts
│   └── index.ts          # Barrel file exporting all controllers
├── routes/
│   └── user.routes.ts
├── constants/
│   ├── messages.ts
│   └── statusCodes.ts
├── middleware/
│   └── errorHandler.ts
├── services/             # Business logic as the project grows
├── config/
├── utils/
│   └── logger.ts
├── logs/
│   └── app.log
├── app.ts
└── server.ts
```

### A. Controller Example (`controllers/user/create.ts`)
```ts
import { Request, Response } from "express";

export const createUser = async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;

    // Business logic / database operation
    const user = { name, email };

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: user,
    });
  } catch (error) {
    console.error("Error in createUser:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};
```

### B. Barrel File (`controllers/index.ts`)
Export all controllers from one central file so imports stay clean:
```ts
export { createUser } from "./user/create";
```

### C. Routes (`routes/user.routes.ts`)
```ts
import { Router } from "express";
import { createUser } from "../controllers";

const router = Router();

router.post("/create", createUser);

export default router;
```

### D. App & Server Entry (`app.ts` and `server.ts`)
```ts
// app.ts
import express from "express";
import userRoutes from "./routes/user.routes";

const app = express();
app.use(express.json());
app.use("/api/v1/user", userRoutes);

export default app;
```

```ts
// server.ts
import app from "./app";

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Request Flow
```text
Client / Postman (POST request)
  → app.ts (receives API request)
    → Routes (matches URL & HTTP method)
      → Controller (handles request/response)
        → Database / Service (performs data operations)
          → Response to Client
```

---

## 4. API URL Structure & Versioning

Follow consistent URL naming and versioning:

```text
URL / Module name / Version number / Action
Example: http://localhost:5000/api/v1/user/create
```

| Part | Meaning |
| :--- | :--- |
| `localhost:5000` | Server address |
| `/api` | API prefix |
| `/v1` | API version 1 |
| `/user` | Module name |
| `/create` | Action / endpoint |

### Example User Endpoints
- `POST   /api/v1/user/create`
- `GET    /api/v1/user/get`
- `GET    /api/v1/user/get/:id`
- `PUT    /api/v1/user/update/:id`
- `DELETE /api/v1/user/delete/:id`

*(Standard REST resource-based URLs like `POST /api/v1/users`, `GET /api/v1/users/:id`, `PATCH /api/v1/users/:id`, `DELETE /api/v1/users/:id` are also common—follow whichever convention your team establishes.)*

**Why API versioning?** When introducing breaking changes, you can launch `/api/v2/user/create` while older clients continue using `/v1` without breaking. Note that API versioning (`/v1`, `/v2`) is independent of `package.json` versioning.

---

## 5. Error Handling & Logging

Wrap request handlers in `try/catch` and log errors **with the function name** so issues are easy to trace.

### Logger Setup (`utils/logger.ts` with Winston)
```bash
npm install winston --save-exact
```

```ts
import winston from "winston";

const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({
      filename: "logs/app.log",
      level: "error",
    }),
  ],
});

export default logger;
```

### Usage in a Controller
```ts
import logger from "../../utils/logger";

export const createUser = async (req, res) => {
  try {
    // Create user functionality
  } catch (error) {
    logger.error("Error in createUser", {
      functionName: "createUser",
      error,
    });

    return res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  }
};
```

> **Note:** Catch errors at meaningful boundaries, propagate them properly to centralized error-handling middleware in Express, and **never** log passwords, tokens, or other secrets.

---

## 6. Constants Management (`constants/`)

Define reusable messages and HTTP status codes once instead of hardcoding strings across multiple files.

### `constants/messages.ts`
```ts
export const SUCCESS_MESSAGES = {
  USER_CREATED: "User created successfully",
  USER_UPDATED: "User updated successfully",
  USER_DELETED: "User deleted successfully",
};

export const ERROR_MESSAGES = {
  USER_NOT_FOUND: "User not found",
  INVALID_PASSWORD: "Invalid password",
  INTERNAL_SERVER_ERROR: "Internal server error",
  EMAIL_ALREADY_EXISTS: "Email already exists",
};
```

### `constants/statusCodes.ts`
```ts
export const STATUS_CODES = {
  OK: 200,
  CREATED: 201,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};
```

---

## 7. Environment Variables (`.env.dev` & `.env.sample`)

Never hardcode database URLs, JWT secrets, ports, or API keys in source code.

### `.env.dev` *(Private — do NOT commit)*
Contains actual keys and values for local development:
```env
PORT=5000
DATABASE_URL=mongodb://localhost:27017/mydatabase
JWT_SECRET=my_super_secret_key
NODE_ENV=development
```

### `.env.sample` *(Template — commit to Git)*
Contains only the variable names without secrets:
```env
PORT=
DATABASE_URL=
JWT_SECRET=
NODE_ENV=
```

### Loading `.env.dev` with `dotenv`
```bash
npm install dotenv --save-exact
```

```ts
import dotenv from "dotenv";

dotenv.config({
  path: ".env.dev",
});

const PORT = process.env.PORT;
const DATABASE_URL = process.env.DATABASE_URL;
const JWT_SECRET = process.env.JWT_SECRET;
```

### `.gitignore`
```gitignore
node_modules/
.env
.env.*
!.env.sample
dist/
logs/
```

---

## 8. Quick Revision

| Rule | What to Follow |
| :--- | :--- |
| **Package version** | Follow `MAJOR.MINOR.PATCH` |
| **Dependencies** | Avoid `^` and `~`; use exact versions and `npm ci` |
| **Controllers** | Organize functionality by module (`controllers/<module>/`) |
| **Index file** | Export controllers from one central barrel file (`controllers/index.ts`) |
| **Server** | Register routes in `app.ts` and start server in `server.ts` |
| **API** | Follow consistent URL and versioning conventions (`/api/v1/...`) |
| **Error handling** | Use `try/catch` and log errors with the `functionName` |
| **Constants** | Store reusable messages and status codes in `constants/` |
| **Environment** | Keep actual secrets in `.env.dev` (gitignored) |
| **Sample env** | Keep only variable names in `.env.sample` (committed) |
