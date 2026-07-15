# SkillSphere – Frontend (Phase 2)

React 18 + Vite frontend for the modules built in Phase 1: Auth, Student Portal, Admin Portal.

## Design

- **Signature element:** a literal "skill ladder" — Beginner→Expert rendered as stacked rungs, and a 5-step "readiness ladder" for placement score, echoing the idea of climbing toward job-readiness rather than a generic progress bar or gauge.
- **Palette:** deep indigo-navy (`#12172B`) + parchment surface (`#F7F5F0`) + amber signal (`#F2A93B`) + teal (approved) + rust (pending/rejected).
- **Type:** Space Grotesk (headings) + Inter (body) + JetBrains Mono (scores/data).
- Custom design system in `src/styles/global.css` — no Bootstrap/MUI dependency, built to be distinct rather than templated (the spec allows "Bootstrap 5 or Material UI"; a bespoke system was chosen instead for a less generic feel — happy to swap to Bootstrap if you'd prefer that exact stack).

## What's included

- **Auth:** Login, Register, Forgot/Reset password, protected routes by role
- **Student Portal:** Dashboard (charts via Recharts), Profile, Skills (ladder visualization), Certificates, Projects, Internships, Notifications, Placement Readiness
- **Admin Portal:** Dashboard, Students (list/search/paginate/activate-deactivate/detail view), Certificates/Projects/Internships review queues, Departments, Skill Categories, Broadcast Announcements

**Not built yet:** Courses, Learning Roadmap, Assessments, Resume Builder/PDF download, Reports pages, file upload UI (certificate/project files currently accept a URL — real multipart upload endpoints don't exist in the backend yet either).

## Setup

1. **Install dependencies:**
   ```bash
   cd skillsphere-frontend
   npm install
   ```
2. **Configure the API URL** in `.env` (already set for local dev):
   ```
   VITE_API_BASE_URL=http://localhost:8080
   ```
3. **Make sure the backend is running first** (see the backend README) — this app has no mock data; every page calls the real API.
4. **Run the dev server:**
   ```bash
   npm run dev
   ```
   Opens on `http://localhost:3000`.

## Login

Use the same accounts as the backend:
- Admin: `admin@skillsphere.com` / `Admin@123`
- Or register a new student account from `/register`

## Build for production

```bash
npm run build
```
Outputs to `dist/`. This has been verified to build cleanly (`vite build` succeeds with no errors).

## A note on one backend change

While building this, I added one small backend endpoint that didn't exist before: `GET /api/public/departments` (unauthenticated). The registration form and student profile-edit form need a list of departments, but the only existing endpoint (`/api/admin/departments`) requires admin auth — so students couldn't see department options before logging in or on their own profile. If you've already deployed the Phase 1 backend, pull the updated `PublicController.java` and `SecurityConfig.java` (also included in this delivery) before running the frontend against it.

## Known gaps / simplifications

- Certificate/project/internship "files" are plain URL fields, not real uploads.
- Forgot/reset password works end-to-end but doesn't send an email (Phase 1 backend limitation, documented there too).
