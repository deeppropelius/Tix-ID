# TIX ID Development Rules Checklist

Track compliance with [DEVELOPMENT_RULES.md](./DEVELOPMENT_RULES.md) across `tix-id/`.

---

## 1. Semantic Versioning & Dependencies (`package.json`)
- [x] Follow `MAJOR.MINOR.PATCH` in `package.json` (`"version": "0.1.0"`)
- [x] Use exact versions in `dependencies` (no `^` or `~`)
- [x] Remove `^` from `devDependencies` (`@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `typescript`)
- [x] Run `npm config set save-prefix=""` so future `npm install` commands save exact versions
- [ ] Commit `package-lock.json` and use `npm ci` for clean installs

---

## 2. Environment Variables (`.env.local` & `.env.sample`)
- [x] Keep real Supabase keys/URLs in `.env.local` (not hardcoded in source files)
- [ ] Create `.env.sample` with key names only (`NEXT_PUBLIC_SUPABASE_URL=`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=`)
- [ ] Verify `.gitignore` ignores `.env*` while allowing `!.env.sample`

---

## 3. Constants Management (`constants/`)
- [ ] Create `constants/messages.ts` for reusable success and error messages
- [ ] Create `constants/statusCodes.ts` for HTTP status codes (`200`, `201`, `400`, `401`, `404`, `500`)
- [ ] Replace hardcoded messages in `components/auth/signin.tsx`, `components/auth/signup.tsx`, and `app/(admin)/movies/page.tsx` with `constants/messages.ts`

---

## 4. Error Handling & Logging (`utils/logger.ts` & `logs/`)
- [x] Wrap `createMovie` submission in `try / catch / finally` (`app/(admin)/movies/page.tsx`)
- [ ] Wrap auth & data calls in `try / catch` (`signin.tsx`, `signup.tsx`, `carouselwrapper.tsx`, `carouselbanner.tsx`)
- [ ] Create `utils/logger.ts` (e.g., Winston or structured server logger) writing error logs to `logs/app.log`
- [ ] Include `functionName` in every error log (never log passwords, tokens, or secrets)
- [ ] Add `logs/` to `.gitignore`

---

## 5. Controllers & API Versioning (`controllers/` & `app/api/v1/`)
- [ ] Create `controllers/<module>/` folders (e.g., `controllers/user/create.ts`, `controllers/movies/create.ts`)
- [ ] Create central barrel file `controllers/index.ts` exporting all controllers
- [ ] Create versioned API routes under `app/api/v1/<module>/<action>/route.ts` (e.g., `/api/v1/movies/create`)
- [ ] Move business logic into `services/` as modules grow
