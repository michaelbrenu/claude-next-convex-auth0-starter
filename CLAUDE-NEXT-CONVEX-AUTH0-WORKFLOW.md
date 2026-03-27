# Claude Development Workflow – Next.js 15 + Convex + Auth0
**Security-Aligned Edition** (OWASP Top 10 + CVE-2025-29927 + Convex/Auth0/Vercel standards)

**Stack**: Next.js 15 (App Router) + TypeScript + Tailwind + shadcn/ui + Convex + Auth0
**Security Posture**: Defense-in-depth, least privilege, Zod everywhere, httpOnly cookies.

## Quick Start (Every New Project)
1. Paste the Security Gate Prompt (PROMPTS/00-security-gate.md) first.
2. Follow the 8-stage workflow below.
3. Use the prompt files in the PROMPTS/ folder for every feature.

## 8-Stage Workflow (Security Built-In)
**Stage 0**: Security Gate
**Stage 1**: Master Initialization (auto-includes security blueprint)
**Stage 2**: Requirements + security acceptance criteria
**Stage 3**: Architecture (CSP, headers, rate-limiting)
**Stage 4–5**: Feature & Convex Backend (use prompts)
**Stage 6**: Local dev (`npm run dev` + `npx convex dev`)
**Stage 7**: Tests + OWASP audit
**Stage 8**: Secure deployment checklist

## Security Checklist (keep as pinned Artifact)
- [ ] Next.js ≥ 15.2.3+ (CVE-2025-29927 patched)
- [ ] Auth0: MFA/passkeys + secure rules
- [ ] Convex: env vars only, dev/prod separation
- [ ] All inputs Zod validated
- [ ] Every protected route re-validates auth
- [ ] CSP + security headers
- [ ] Rate limiting planned
- [ ] Previews protected

**Duplicate this workflow file for every new app.**
