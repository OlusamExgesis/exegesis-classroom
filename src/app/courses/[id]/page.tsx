import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { getCourseProgress } from "@/lib/progress";
import { Badge, Card, PageHeader, ProgressBar } from "@/components/ui";
import { ExamBadge } from "@/components/exam-badge";
import { getExamTheme } from "@/content/exams";
import { EnrollButton } from "../enroll-button";
import { TeacherPanel } from "./teacher-panel";
import { CertificateClaim } from "./certificate-claim";

export default async function CoursePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await requireUser();

  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      teacher: true,
      lessons: { orderBy: { position: "asc" } },
      quizzes: { include: { _count: { select: { questions: true } } } },
      assignments: { orderBy: { title: "asc" } },
    },
  });
  if (!course) notFound();

  const isOwner = course.teacherId === user.id;
  const enrollment = await prisma.enrollment.findUnique({
    where: { courseId_studentId: { courseId: course.id, studentId: user.id } },
  });
  const canView = isOwner || enrollment !== null;
  const isStudent = !isOwner && enrollment !== null;

  const outcomes = JSON.parse(course.outcomes) as string[];
  const theme = getExamTheme(course.exam);

  const [completions, attempts, submissions, certificate, progress] = await Promise.all([
    isStudent
      ? prisma.lessonCompletion.findMany({
          where: { studentId: user.id, lesson: { courseId: course.id } },
          select: { lessonId: true },
        })
      : Promise.resolve([]),
    isStudent
      ? prisma.quizAttempt.findMany({
          where: { studentId: user.id, quiz: { courseId: course.id } },
          select: { quizId: true, score: true, total: true },
        })
      : Promise.resolve([]),
    isStudent
      ? prisma.submission.findMany({
          where: { studentId: user.id, assignment: { courseId: course.id } },
          select: { assignmentId: true, grade: true },
        })
      : Promise.resolve([]),
    isStudent
      ? prisma.certificate.findUnique({
          where: { courseId_studentId: { courseId: course.id, studentId: user.id } },
        })
      : Promise.resolve(null),
    isStudent ? getCourseProgress(course.id, user.id) : Promise.resolve(null),
  ]);

  const completedLessons = new Set(completions.map((completion) => completion.lessonId));

  return (
    <div className="space-y-8">
      <PageHeader
        eyebrow={theme.label}
        title={course.title}
        subtitle={`${theme.tagline} · taught by ${course.teacher.name}`}
        media={<ExamBadge exam={course.exam} part={course.part} size="lg" />}
        action={
          isOwner ? (
            <Badge>You teach this part</Badge>
          ) : enrollment ? (
            <Badge tone="success">Enrolled</Badge>
          ) : undefined
        }
      />

      <Card>
        <p className="text-sm leading-relaxed text-slate-700">{course.description}</p>
        {outcomes.length > 0 ? (
          <>
            <h2 className="mt-5 text-xs font-bold uppercase tracking-widest text-red-700">
              What you will be able to do
            </h2>
            <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
              {outcomes.map((outcome) => (
                <li key={outcome} className="flex gap-2 rounded-xl bg-slate-50 px-3 py-2">
                  <span aria-hidden className="font-bold text-red-600">
                    ✓
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {!canView ? (
          <div className="mt-4">
            <p className="mb-3 text-sm text-slate-600">Enroll to unlock the lessons, quizzes and assignments.</p>
            <EnrollButton courseId={course.id} />
          </div>
        ) : null}
      </Card>

      {progress ? (
        <Card>
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="font-bold text-slate-800">Your progress</span>
            <span className="font-semibold text-red-700">{progress.percent}%</span>
          </div>
          <ProgressBar percent={progress.percent} />
          <p className="mt-3 text-xs text-slate-500">
            {progress.lessonsDone}/{progress.lessonsTotal} lessons completed ·{" "}
            {progress.quizzesAttempted}/{progress.quizzesTotal} quizzes attempted
            {progress.bestScorePercent !== null ? ` · average best score ${progress.bestScorePercent}%` : ""}
          </p>
          <div className="mt-4">
            <CertificateClaim
              courseId={course.id}
              eligible={progress.eligibleForCertificate}
              reference={certificate?.reference ?? null}
            />
          </div>
        </Card>
      ) : null}

      {canView ? (
        <>
          <Section title="Lessons" empty="No lessons yet.">
            {course.lessons.map((lesson) => (
              <Row
                key={lesson.id}
                href={`/courses/${course.id}/lessons/${lesson.id}`}
                title={lesson.title}
                meta={completedLessons.has(lesson.id) ? "Completed" : lesson.summary || undefined}
              />
            ))}
          </Section>

          <Section title="Quizzes and practice tests" empty="No quizzes yet.">
            {course.quizzes.map((quiz) => {
              const best = attempts
                .filter((attempt) => attempt.quizId === quiz.id && attempt.total > 0)
                .map((attempt) => `${attempt.score}/${attempt.total}`)
                .at(0);
              const parts = [`${quiz._count.questions} questions`];
              if (quiz.timeLimit) parts.push(`${quiz.timeLimit} min`);
              if (best) parts.push(`best ${best}`);
              return (
                <Row
                  key={quiz.id}
                  href={`/courses/${course.id}/quizzes/${quiz.id}`}
                  title={quiz.title}
                  meta={parts.join(" · ")}
                />
              );
            })}
          </Section>

          <Section title="Assignments" empty="No assignments yet.">
            {course.assignments.map((assignment) => {
              const submission = submissions.find((item) => item.assignmentId === assignment.id);
              const meta = submission
                ? submission.grade === null
                  ? "Submitted — awaiting grade"
                  : `Graded ${submission.grade}/100`
                : assignment.dueAt
                  ? `Due ${assignment.dueAt.toDateString()}`
                  : undefined;
              return (
                <Row
                  key={assignment.id}
                  href={`/courses/${course.id}/assignments/${assignment.id}`}
                  title={assignment.title}
                  meta={meta}
                />
              );
            })}
          </Section>
        </>
      ) : null}

      {isOwner ? <TeacherPanel courseId={course.id} /> : null}
    </div>
  );
}

function Section({ title, empty, children }: { title: string; empty: string; children: React.ReactNode[] }) {
  return (
    <section>
      <h2 className="mb-4 flex items-center gap-3 text-lg font-bold text-slate-900">
        {title}
        <span className="h-px flex-1 bg-slate-200" />
        <span className="text-xs font-semibold text-slate-400">{children.length}</span>
      </h2>
      {children.length === 0 ? <Card>{empty}</Card> : <div className="space-y-2">{children}</div>}
    </section>
  );
}

function Row({ href, title, meta }: { href: string; title: string; meta?: string }) {
  return (
    <Link
      href={href}
      className="card-hover flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4 text-sm shadow-sm hover:border-red-300"
    >
      <span className="font-semibold text-slate-800">{title}</span>
      {meta ? <span className="shrink-0 text-xs font-medium text-slate-500">{meta}</span> : null}
    </Link>
  );
}
