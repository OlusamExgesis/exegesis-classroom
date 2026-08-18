# Open Classroom

An online classroom where students log in to read course materials, take auto-graded quizzes and turn in assignments, and teachers publish courses and grade work.

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS
- Prisma ORM with SQLite (swap the `datasource` provider for Postgres in production)
- Session auth: bcrypt password hashing + signed JWT in an httpOnly cookie

## Getting started

```bash
npm install
cp .env.example .env    # set AUTH_SECRET to a long random string
npm run setup           # prisma generate + db push + seed demo data
npm run dev
```

Open http://localhost:3000.

### Demo accounts (from the seed)

| Role    | Email                 | Password    |
| ------- | --------------------- | ----------- |
| Teacher | teacher@example.com   | password123 |
| Student | student@example.com   | password123 |

## Features

- Register/login as a student or a teacher; every page below `/dashboard` requires a session
- Teachers: create courses, add lessons, build multiple-choice quizzes, post assignments, grade submissions with feedback
- Students: browse the catalogue, enroll, read lessons, take quizzes scored instantly, submit and revise assignment work, see grades on the dashboard

## Scripts

| Script              | Purpose                              |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Development server                   |
| `npm run build`     | Production build                     |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | TypeScript, no emit                  |
| `npm run db:push`   | Apply the Prisma schema to the DB    |
| `npm run db:seed`   | Seed demo teacher, student, course   |
