import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, LinkButton, PageHeader } from "@/components/ui";
import { examLabels, type PartContent } from "@/content";
import { EnrollButton } from "./enroll-button";

export default async function CoursesPage() {
  const user = await requireUser();

  const [courses, enrollments] = await Promise.all([
    prisma.course.findMany({
      orderBy: [{ part: "asc" }, { createdAt: "asc" }],
      include: { teacher: true, _count: { select: { lessons: true, quizzes: true, assignments: true } } },
    }),
    prisma.enrollment.findMany({ where: { studentId: user.id } }),
  ]);

  const enrolledIds = new Set(enrollments.map((enrollment) => enrollment.courseId));

  return (
    <div>
      <PageHeader
        title="The Complete International Exam Preparation Classroom"
        subtitle="Twelve parts covering DET, IELTS, TOEFL iBT, CELPIP, GRE and the core skills behind them"
        action={user.role === "TEACHER" ? <LinkButton href="/courses/new">New course</LinkButton> : undefined}
      />

      {courses.length === 0 ? (
        <Card>No courses have been published yet.</Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {courses.map((course) => (
            <Card key={course.id}>
              <div className="flex items-start justify-between gap-3">
                <Link href={`/courses/${course.id}`} className="font-medium text-indigo-700 hover:underline">
                  {course.title}
                </Link>
                {enrolledIds.has(course.id) ? <Badge>Enrolled</Badge> : null}
              </div>
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-indigo-700">
                {examLabels[course.exam as PartContent["exam"]] ?? course.exam}
              </p>
              <p className="mt-1 text-sm text-slate-600">{course.description}</p>
              <p className="mt-3 text-xs text-slate-500">
                Taught by {course.teacher.name} · {course._count.lessons} lessons ·{" "}
                {course._count.quizzes} quizzes · {course._count.assignments} assignments
              </p>
              {user.role === "STUDENT" && !enrolledIds.has(course.id) ? (
                <div className="mt-4">
                  <EnrollButton courseId={course.id} />
                </div>
              ) : null}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
