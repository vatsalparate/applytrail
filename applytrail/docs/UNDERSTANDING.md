# Understanding the implementation

Notes for explaining the design choices in an interview or code review.

**Why is validation done twice (client and server)?**
Client-side checks (`ApplicationForm.jsx → validate`) give instant feedback. The server (`validators/schemas.js`, Zod) is the real gate, because anyone can call the API without the UI. Zod also trims, lowercases emails and converts date strings to `Date`, so controllers receive clean data.

**How is one user kept away from another user's data?**
`requireAuth` puts the user on `req.user`. Every query in `applicationController.js` includes `user: req.user._id`. A foreign id returns 404 (not 403), so the API doesn't reveal that the record exists. The test `keeps each user's data private` covers this.

**Why `.strict()` on the Zod schemas?**
Unknown keys are rejected, so a client cannot send `user` or `_id` and attempt mass assignment.

**Why a separate `PATCH /:id/status`?**
Moving a card is the most common action. A narrow endpoint keeps the payload tiny, lets the server stamp `appliedDate` on first move to "applied", and keeps the optimistic UI update simple.

**Why does `/stats` come before `/:id` in the router?**
Express matches in order. If `/:id` were first, "stats" would be treated as an id and cause a CastError.

**How are errors handled?**
Controllers throw or reject; `asyncHandler` forwards to one `errorHandler`, which maps Zod errors, Mongoose `CastError`, duplicate keys (11000), JWT errors and `AppError` to a single JSON shape: `{ message, errors? }`. The client's `api.js` turns that into an `ApiError`, and the UI shows `message`.

**Why bcrypt and why `select: false` on password?**
Passwords are hashed (10 salt rounds) in a `pre('save')` hook. `select: false` means no query returns the hash unless `login` explicitly asks for it. `toJSON` also strips it as a second safeguard.

**Why the search escapes regex characters**
`escapeRegex` stops input like `a.*` from becoming a regex, which avoids wrong results and regex denial-of-service.

**Why the compound index `{ user, status, updatedAt }`?**
Every dashboard query filters by user and usually status, sorted by recent update. The index supports exactly that access pattern.

**Optimistic status updates**
`useApplications.move` updates state immediately, calls the API, and restores the previous state if the call fails. The user sees no lag, and the UI is never left inconsistent.

**Known trade-offs**
- JWT is kept in `localStorage` for simplicity. It is readable by injected scripts (XSS); an httpOnly cookie plus CSRF protection is the safer production choice.
- No pagination: a personal tracker rarely exceeds a few hundred rows.
- No password reset or email verification.
