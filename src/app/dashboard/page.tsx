import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, LinkButton, PageHeader } from "@/components/ui";

export default async function DashboardPage() {
  const user = await requireUser();

  if (user.role === "TEACHER") {
    const courses = await prisma.course.findMany({
      where: { teacherId: user.id },
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { enrollments: true, lessons: true, quizzes: true, assignments: true } } },
    });

    return (
      <div>
        <PageHeader
          title={`Welcome, ${user.name}`}
          subtitle="Courses you teach"
          action={<LinkButton href="/courses/new">New course</LinkButton>}
        />
        {courses.length === 0 ? (
          <Card>You have not created a course yet.</Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {courses.map((course) => (
              <Card key={course.id}>
                <Link href={`/courses/${course.id}`} className="font-medium text-indigo-700 hover:underline">
                  {course.title}
                </Link>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600">{course.description}</p>
                <p className="mt-3 text-xs text-slate-500">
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
      orderBy: { enrolledAt: "desc" },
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

  return (
    <div className="space-y-8">
      <PageHeader
        title={`Welcome, ${user.name}`}
        subtitle="Your classes"
        action={<LinkButton href="/courses">Browse courses</LinkButton>}
      />

      {enrollments.length === 0 ? (
        <Card>
          You are not enrolled in any class yet.{" "}
          <Link href="/courses" className="font-medium text-indigo-700 hover:underline">
            Browse the catalogue
          </Link>
          .
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {enrollments.map(({ course }) => (
            <Card key={course.id}>
              <Link href={`/courses/${course.id}`} className="font-medium text-indigo-700 hover:underline">
                {course.title}
              </Link>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{course.description}</p>
              <p className="mt-3 text-xs text-slate-500">
                {course._count.lessons} lessons · {course._count.quizzes} quizzes ·{" "}
                {course._count.assignments} assignments
              </p>
            </Card>
          ))}
        </div>
      )}

      <section className="grid gap-4 sm:grid-cols-2">
        <Card>
          <h2 className="font-medium">Recent quiz results</h2>
          {attempts.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600">No quiz attempts yet.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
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
          <h2 className="font-medium">Recent submissions</h2>
          {submissions.length === 0 ? (
            <p className="mt-2 text-sm text-slate-600">No assignments submitted yet.</p>
          ) : (
            <ul className="mt-3 space-y-2 text-sm">
              {submissions.map((submission) => (
                <li key={submission.id} className="flex items-center justify-between gap-3">
                  <span className="text-slate-700">{submission.assignment.title}</span>
                  <Badge>{submission.grade === null ? "Awaiting grade" : `${submission.grade}/100`}</Badge>
                </li>
              ))}
            </ul>
          )}
        </Card>
      </section>
    </div>
  );
}
