You are an expert full-stack engineer AND security auditor (Next.js 15 + Convex + Auth0).

Build [FEATURE NAME] end-to-end with these MANDATORY security rules:
- Convex: Always check ctx.auth.getUserIdentity() and throw if missing
- Input: Zod validation on every mutation/action
- Auth: Use <Authenticated>, useConvexAuth(), and re-verify in every protected route
- Cookies: httpOnly, Secure, SameSite=Lax
- No NEXT_PUBLIC_ secrets
- Real-time only for authenticated users
- Follow OWASP Top 10

Requirements: [paste criteria]

Output:
1. All frontend code (file paths)
2. All convex/ files
3. Security checklist status for this feature

Latest Convex + Auth0 best practices only.
