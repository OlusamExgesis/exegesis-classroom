import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, LinkButton, PageHeader, ProgressBar, Stat } from "@/components/ui";
import { ExamBadge } from "@/components/exam-badge";
import { getCourseProgress } from "@/lib/progress";

export default async function DashboardPage() {
  const user = await requireUser();

  if (user.role === "TEACHER") {
    const courses = await prisma.course.findMany({
      where: { teacherId: user.id },
      orderBy: [{ part: "asc" }, { createdAt: "asc" }],
      include: { _count: { select: { enrollments: true, lessons: true, quizzes: true, assignments: true } } },
    });

    const students = courses.reduce((total, course) => total + course._count.enrollments, 0);
    const signups = await prisma.user.count({ where: { role: "STUDENT" } });

    return (
      <div className="space-y-8">
        <PageHeader
          eyebrow="Teacher"
          title={`Welcome, ${user.name}`}
          subtitle="Parts of the programme you teach"
          action={<LinkButton href="/courses/new">New course</LinkButton>}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Link href="/students" className="block">
            <Stat value={signups} label="Students signed up" />
          </Link>
          <Stat value={courses.length} label="Parts taught" />
          <Stat value={students} label="Enrolments" />
          <Stat
            value={courses.reduce((total, course) => total + course._count.quizzes, 0)}
            label="Quizzes published"
          />
        </div>

        <Card>
          <Link href="/students" className="font-semibold text-red-700 hover:underline">
            View every student who signed up →
          </Link>
        </Card>

        {courses.length === 0 ? (
          <Card>You have not created a course yet.</Card>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
              <Card key={course.id} hover className="flex flex-col">
                <ExamBadge exam={course.exam} part={course.part} />
                <Link
                  href={`/courses/${course.id}`}
                  className="mt-4 text-base font-bold leading-snug text-slate-900 transition hover:text-red-700"
                >
                  {course.title}
                </Link>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{course.description}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  {course._count.enrollments} students · {course._count.lessons} lessons ·{" "}
                  {course._count.quizzes} quizzes · {course._count.assignments} assignments
                </p>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  const [enrollments, attempts, submissions] = await Promise.all([
    prisma.enrollment.findMany({
      where: { studentId: user.id },
      orderBy: { course: { part: "asc" } },
      include: { course: { include: { _count: { select: { lessons: true, quizzes: true, assignments: true } } } } },
    }),
    prisma.quizAttempt.findMany({
      where: { studentId: user.id },
      orderBy: { submittedAt: "desc" },
      take: 5,
      include: { quiz: true },
    }),
    prisma.submission.findMany({
      where: { studentId: user.id },
      orderBy: { submittedAt: "desc" },
      take: 5,
      include: { assignment: true },
    }),
  ]);

  const progressByCourse = new Map(
    await Promise.all(
      enrollments.map(
        async ({ course }) => [course.id, await getCourseProgress(course.id, user.id)] as const,
      ),
    ),
  );

  const overall = enrollments.length
    ? Math.round(
        enrollments.reduce((total, { course }) => total + (progressByCourse.get(course.id)?.percent ?? 0), 0) /
          enrollments.length,
      )
    : 0;
  const certificatesReady = enrollments.filter(
    ({ course }) => progressByCourse.get(course.id)?.eligibleForCertificate,
  ).length;

  return (
    <div className="space-y-10">
      <PageHeader
        eyebrow="Student"
        title={`Welcome, ${user.name}`}
        subtitle="Your preparation programme"
        action={<LinkButton href="/courses">Browse the curriculum</LinkButton>}
      />

      <div className="grid gap-4 sm:grid-cols-4">
        <Stat value={enrollments.length} label="Parts enrolled" />
        <Stat value={`${overall}%`} label="Overall progress" />
        <Stat value={attempts.length} label="Recent attempts" />
        <Stat value={certificatesReady} label="Certificates ready" />
      </div>

      {enrollments.length === 0 ? (
        <Card>
          You are not enrolled in any class yet.{" "}
          <Link href="/courses" className="font-semibold text-red-700 hover:underline">
            Browse the catalogue
          </Link>
          .
        </Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {enrollments.map(({ course }) => {
            const progress = progressByCourse.get(course.id);
            return (
              <Card key={course.id} hover className="flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <ExamBadge exam={course.exam} part={course.part} />
                  {progress?.eligibleForCertificate ? <Badge tone="success">Certificate ready</Badge> : null}
                </div>
                <Link
                  href={`/courses/${course.id}`}
                  className="mt-4 text-base font-bold leading-snug text-slate-900 transition hover:text-red-700"
                >
                  {course.title}
                </Link>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{course.description}</p>
                <p className="mt-4 text-xs font-medium text-slate-500">
                  {course._count.lessons} lessons · {course._count.quizzes} quizzes ·{" "}
                  {course._count.assignments} assignments
                </p>
                <div className="mt-4">
                  <ProgressBar percent={progress?.percent ?? 0} label={`${progress?.percent ?? 0}% complete`} />
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <section className="grid gap-5 sm:grid-cols-2">
        <Card>
          <h2 className="text-base font-bold text-slate-900">Recent quiz results</h2>
          {attempts.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600">No quiz attempts yet.</p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm">
              {attempts.map((attempt) => (
                <li key={attempt.id} className="flex items-center justify-between gap-3">
                  <span className="text-slate-700">{attempt.quiz.title}</span>
                  <Badge>
                    {attempt.score}/{attempt.total}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <Card>
          <h2 className="text-base font-bold text-slate-900">Recent submissions</h2>
          {submissions.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600">No assignments submitted yet.</p>
          ) : (
            <ul className="mt-4 space-y-3 text-sm">
              {submissions.map((submission) => (
                <li key={submission.id} className="flex items-center justify-between gap-3">
                  <span className="text-slate-700">{submission.assignment.title}</span>
                  <Badge tone={submission.grade === null ? "muted" : "success"}>
                    {submission.grade === null ? "Awaiting grade" : `${submission.grade}/100`}
                  </Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>
    </div>
  );
}
