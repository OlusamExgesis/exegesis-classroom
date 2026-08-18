import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Card, PageHeader } from "@/components/ui";

export default async function LessonPage({
  params,
}: {
  params: Promise<{ id: string; lessonId: string }>;
}) {
  const { id, lessonId } = await params;
  const user = await requireUser();

  const lesson = await prisma.lesson.findUnique({
    where: { id: lessonId },
    include: { course: true },
  });
  if (!lesson || lesson.courseId !== id) notFound();

  const enrollment = await prisma.enrollment.findUnique({
    where: { courseId_studentId: { courseId: id, studentId: user.id } },
  });
  if (lesson.course.teacherId !== user.id && !enrollment) redirect(`/courses/${id}`);

  return (
    <div>
      <PageHeader title={lesson.title} subtitle={lesson.course.title} />
      <Card>
        <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{lesson.content}</div>
      </Card>
      <Link href={`/courses/${id}`} className="mt-6 inline-block text-sm text-indigo-700 hover:underline">
        ← Back to course
      </Link>
    </div>
  );
}
