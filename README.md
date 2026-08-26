# Exegesis Adullam Educational Consult — The Complete International Exam Preparation Classroom

An online classroom for **DET • IELTS • TOEFL iBT • CELPIP • GRE** preparation. Students log in, work through a
twelve-part curriculum of lessons, take auto-graded quizzes and mock tests with explanations, submit assignments for
grading, track their progress and claim a certificate of achievement. Teachers publish parts, add material and grade
work.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Prisma ORM with PostgreSQL
- Session auth: bcrypt password hashing + signed JWT in an httpOnly cookie

## Getting started

```bash
npm install
cp .env.example .env    # set DATABASE_URL and a long random AUTH_SECRET
npm run setup           # prisma generate + db push + seed the full curriculum
npm run dev
```

Open http://localhost:3000. For a throwaway local database:

```bash
docker run -d --name classroom-pg -e POSTGRES_PASSWORD=postgres -e POSTGRES_DB=classroom -p 5432:5432 postgres:16-alpine
# DATABASE_URL="postgresql://postgres:postgres@localhost:5432/classroom?schema=public"
```

## Deploying to Vercel

1. Import the repository at https://vercel.com/new (Next.js is auto-detected).
2. Create a Postgres database (Vercel Postgres/Neon) and set `DATABASE_URL`; set `AUTH_SECRET` to a long random string.
3. Deploy, then load the curriculum once against the production database:
   `DATABASE_URL="<production url>" npm run db:deploy`

### Seeded accounts

The seed creates `teacher@exegesisadullam.com` and `student@exegesisadullam.com` and sets their
passwords from `SEED_TEACHER_PASSWORD` and `SEED_STUDENT_PASSWORD`; seeding fails if they are unset.
Re-running the seed resets both passwords.

### Sign-up

Registration is closed unless `STUDENT_ACCESS_CODE` is set: new users must supply that code, and
only the separate `TEACHER_ACCESS_CODE` creates a teacher account. Passwords must be at least 10
characters with upper case, lower case and a digit, and login/registration are rate limited per IP.

### Email confirmation and password reset

New accounts must confirm their email before any course page loads: registration emails a link to
`/verify-email/confirm`, which marks the account verified and signs the user in. `/forgot-password`
emails a reset link to `/reset-password`; both links are single-use, stored only as SHA-256 hashes,
and expire after 24 hours (confirmation) or 1 hour (reset).

Set `RESEND_API_KEY` (https://resend.com), `EMAIL_FROM` and `APP_URL` for mail to be delivered —
without the API key the app runs normally but sends nothing.

## Curriculum

Each part is seeded as a course with lessons, quizzes and assignments. Major lessons follow
**Question → How to approach it → Strategy → Model answer → Explanation → Practice questions**.

| Part | Focus |
| ---- | ----- |
| 1 | Understanding the exams: choosing one, comparisons, registration, scores, timetables, common mistakes |
| 2 | Duolingo English Test: current structure, adaptive testing, all task types, templates, full practice test |
| 3 | IELTS Academic & General Training: all four skills, band descriptors, model essays, full practice test |
| 4 | TOEFL iBT: current format, all four sections, note-taking, templates, full practice test |
| 5 | CELPIP-General: all four skills, email and survey tasks, eight speaking tasks, Canadian vocabulary |
| 6 | GRE: Verbal, Quantitative, Analytical Writing, question types, worked solutions, full practice test |
| 7 | Master vocabulary: academic word families, topic sets, near-synonyms, GRE contrast sets, exercises |
| 8 | Grammar masterclass: sentence structure, tenses, agreement, articles, clauses, conditionals, top errors |
| 9 | Speaking masterclass: confidence, answer frameworks, pronunciation, fluency, intonation, model responses |
| 10 | Writing masterclass: essay structures, planning, paragraphs, cohesion, register, model essays |
| 11 | Mock examinations: DET, IELTS, TOEFL, CELPIP and GRE mocks with answer keys and self-scoring guides |
| 12 | Final preparation: 30/14/7-day plans, exam-day instructions, time management, checklist, final tips |

Curriculum content lives in `src/content/part01.ts` … `part12.ts` as typed `PartContent` objects and is loaded into
the database by `prisma/seed.ts`. The seed is idempotent: edit a part and re-run `npm run db:seed`.

> Exam formats and scoring rules change. The content records the formats verified at the time of writing (including
> the DET's July 2025 removal of Read Aloud and the TOEFL iBT's 2026 move to a 1–6 scale) and links to the official
> provider pages. Always confirm the current structure and score requirements before registering.

## Features

- Register/login as a student or a teacher; every page below `/dashboard` requires a session
- Students: enroll in a part, read lessons with objectives, summaries and official video/resource links, mark
  lessons complete, take quizzes and timed mock tests, review answer keys and explanations, submit assignments and
  compare against model answers, track progress and claim certificates on `/achievements`
- Teachers: create parts, add lessons, build quizzes, post assignments, grade submissions with feedback, and see
  every certificate issued

## Scripts

| Script              | Purpose                                     |
| ------------------- | ------------------------------------------- |
| `npm run dev`       | Development server                          |
| `npm run build`     | Production build                            |
| `npm run lint`      | ESLint                                      |
| `npm run typecheck` | TypeScript, no emit                         |
| `npm run db:push`   | Apply the Prisma schema to the DB           |
| `npm run db:seed`   | Seed demo users and the full curriculum     |
| `npm run db:deploy` | Push the schema and seed a remote database  |
