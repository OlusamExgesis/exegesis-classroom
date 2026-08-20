import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, LinkButton, PageHeader } from "@/components/ui";
import { ExamBadge } from "@/components/exam-badge";
import { getExamTheme } from "@/content/exams";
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
        eyebrow="Curriculum"
        title="The Complete International Exam Preparation Classroom"
        subtitle="Twelve parts covering DET, IELTS, TOEFL iBT, CELPIP, GRE and the core skills behind them"
        action={user.role === "TEACHER" ? <LinkButton href="/courses/new">New course</LinkButton> : undefined}
      />

      {courses.length === 0 ? (
        <Card>No courses have been published yet.</Card>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => {
            const theme = getExamTheme(course.exam);
            return (
              <Card key={course.id} hover className="flex flex-col">
                <div className="flex items-start justify-between gap-3">
                  <ExamBadge exam={course.exam} part={course.part} />
                  {enrolledIds.has(course.id) ? <Badge tone="success">Enrolled</Badge> : null}
                </div>
                <Link
                  href={`/courses/${course.id}`}
                  className="mt-4 text-base font-bold leading-snug text-slate-900 transition hover:text-red-700"
                >
                  {course.title}
                </Link>
                <p className={`mt-2 inline-block self-start rounded-full px-2.5 py-1 text-[11px] font-semibold ${theme.chip}`}>
                  {theme.label}
                </p>
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600">{course.description}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  {course._count.lessons} lessons · {course._count.quizzes} quizzes ·{" "}
                  {course._count.assignments} assignments
                </p>
                <p className="mt-1 text-xs text-slate-400">Taught by {course.teacher.name}</p>
                {user.role === "STUDENT" && !enrolledIds.has(course.id) ? (
                  <div className="mt-4">
                    <EnrollButton courseId={course.id} />
                  </div>
                ) : null}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
