# SkillSphere – Backend (Phase 1)

Student Skill Management System & Growth Platform — Spring Boot 3 / Java 21 / MySQL 8 backend.

## ⚠️ Scope note

The original spec asked for **every** module (19 entities, courses, roadmaps, assessments, resume-PDF generation, full reporting, etc.) fully built out in one pass. That's a multi-week engineering project. To give you something that actually **compiles, runs, and is genuinely production-quality** rather than a wall of placeholder code, Phase 1 here implements the full vertical slice for:

- JWT Authentication (register/login/refresh/forgot/reset password), BCrypt, role-based authorization (`ROLE_ADMIN`, `ROLE_STUDENT`)
- Student Profile (CRUD)
- Skills & Skill Categories (CRUD)
- Certificates (upload, edit, delete, admin approve/reject)
- Projects (add, edit, delete, admin approve/reject)
- Internships (add, delete, admin review)
- Notifications (send, broadcast, mark-as-read)
- Departments (admin CRUD)
- Student & Admin dashboards with real aggregated stats
- Placement Readiness scoring (rule-based, AI-ready)
- Mock AI endpoints (`/api/ai/**`) with stable contracts for future ML integration
- Global exception handling, DTOs, `ApiResponse<T>` wrapper, pagination/sorting/filtering, Swagger/OpenAPI docs, sample seed data

**Not yet built** (tell me which to do next and I'll generate them the same way): Course/Enrollment module, Learning Roadmap module, Assessment module (MCQ/programming/aptitude), Resume PDF generation, Report generation, file upload endpoints (multipart), and the React frontend (Phase 2).

## Tech Stack

Java 21 · Spring Boot 3.3 · Spring Security 6 · Spring Data JPA / Hibernate · JJWT · MySQL 8 · Maven · springdoc-openapi

## Project Structure

```
src/main/java/com/skillsphere/
  config/        SecurityConfig, CorsConfig, OpenApiConfig
  controller/    AuthController, StudentController, AdminController, AIRecommendationController
  dto/request/   Request DTOs
  dto/response/  Response DTOs
  entity/        JPA entities
  exception/     Custom exceptions + GlobalExceptionHandler
  repository/    Spring Data JPA repositories
  security/      JwtUtil, JwtAuthenticationFilter, UserPrincipal, CustomUserDetailsService
  service/       Service interfaces
  service/impl/  Service implementations
  response/      ApiResponse<T>, PageResponse<T>
  util/          SecurityUtil
```

## Setup in Eclipse / Spring Tool Suite (STS)

1. **Install prerequisites**: JDK 21, MySQL 8, STS 4 (or Eclipse + Spring Tools plugin), Maven (bundled with STS).
2. **Import the project**:
   `File → Import → Maven → Existing Maven Projects` → select the `skillsphere-backend` folder → Finish.
3. **Create the database** (optional — `createDatabaseIfNotExist=true` in the JDBC URL will create it automatically on first run):
   ```sql
   CREATE DATABASE skillsphere_db;
   ```
4. **Configure MySQL credentials** in `src/main/resources/application.properties`:
   ```properties
   spring.datasource.username=root
   spring.datasource.password=root
   ```
   Update these to match your local MySQL Workbench setup.
5. **Run the app**: Right-click the project → `Run As → Spring Boot App` (or run `SkillSphereApplication.java`).
   On first run, Hibernate (`ddl-auto=update`) creates all tables, and `data.sql` seeds departments, skill categories, and a default admin account.
6. **Verify**: open `http://localhost:8080/swagger-ui.html` for interactive API docs.

## Default Admin Login

```
email:    admin@skillsphere.com
password: Admin@123
```

## Quick API Walkthrough

1. `POST /api/auth/register` — register a student → returns JWT access + refresh tokens
2. `POST /api/auth/login` — login (admin or student) → returns JWT tokens
3. Add `Authorization: Bearer <accessToken>` header to all subsequent requests
4. Student: `GET/PUT /api/student/profile`, `POST /api/student/skills`, `POST /api/student/certificates`, etc.
5. Admin: `GET /api/admin/dashboard`, `GET /api/admin/students`, `PUT /api/admin/certificates/{id}/review`, etc.

Import `SkillSphere.postman_collection.json` into Postman for ready-made requests (collection variable `baseUrl` = `http://localhost:8080`, `accessToken` auto-set after login).

## Build & Run from CLI (alternative to Eclipse)

```bash
mvn clean install
mvn spring-boot:run
```

## Next Steps

Reply with which module to build next (Courses, Learning Roadmap, Assessments, Resume PDF, Reports, file uploads) or say "continue with what's listed" and I'll keep extending Phase 1, or say "Phase 2" to move on to the React frontend for the modules already built.
