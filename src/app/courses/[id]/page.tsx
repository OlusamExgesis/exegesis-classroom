import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, PageHeader } from "@/components/ui";
import { EnrollButton } from "../enroll-button";
import { TeacherPanel } from "./teacher-panel";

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

  return (
    <div className="space-y-8">
      <PageHeader
        title={course.title}
        subtitle={`Taught by ${course.teacher.name}`}
        action={isOwner ? <Badge>You teach this course</Badge> : enrollment ? <Badge>Enrolled</Badge> : undefined}
      />

      <Card>
        <p className="text-sm text-slate-700">{course.description}</p>
        {!canView ? (
          <div className="mt-4">
            <p className="mb-3 text-sm text-slate-600">Enroll to unlock the lessons, quizzes and assignments.</p>
            <EnrollButton courseId={course.id} />
          </div>
        ) : null}
      </Card>

      {canView ? (
        <>
          <Section title="Lessons" empty="No lessons yet.">
            {course.lessons.map((lesson) => (
              <Row key={lesson.id} href={`/courses/${course.id}/lessons/${lesson.id}`} title={lesson.title} />
            ))}
          </Section>

          <Section title="Quizzes" empty="No quizzes yet.">
            {course.quizzes.map((quiz) => (
              <Row
                key={quiz.id}
                href={`/courses/${course.id}/quizzes/${quiz.id}`}
                title={quiz.title}
                meta={`${quiz._count.questions} questions`}
              />
            ))}
          </Section>

          <Section title="Assignments" empty="No assignments yet.">
            {course.assignments.map((assignment) => (
              <Row
                key={assignment.id}
                href={`/courses/${course.id}/assignments/${assignment.id}`}
                title={assignment.title}
                meta={assignment.dueAt ? `Due ${assignment.dueAt.toDateString()}` : undefined}
              />
            ))}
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
      <h2 className="mb-3 text-lg font-medium">{title}</h2>
      {children.length === 0 ? <Card>{empty}</Card> : <div className="space-y-2">{children}</div>}
    </section>
  );
}

function Row({ href, title, meta }: { href: string; title: string; meta?: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm shadow-sm transition hover:border-indigo-300"
    >
      <span className="font-medium text-slate-800">{title}</span>
      {meta ? <span className="text-xs text-slate-500">{meta}</span> : null}
    </Link>
  );
}
