import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Card, PageHeader } from "@/components/ui";
import { Markdown } from "@/components/markdown";
import type { Resource } from "@/content";
import { LessonCompleteButton } from "./lesson-complete";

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

  const isOwner = lesson.course.teacherId === user.id;
  const enrollment = await prisma.enrollment.findUnique({
    where: { courseId_studentId: { courseId: id, studentId: user.id } },
  });
  if (!isOwner && !enrollment) redirect(`/courses/${id}`);

  const objectives = JSON.parse(lesson.objectives) as string[];
  const videos = JSON.parse(lesson.videos) as Resource[];

  const [completion, siblings] = await Promise.all([
    prisma.lessonCompletion.findUnique({
      where: { lessonId_studentId: { lessonId, studentId: user.id } },
    }),
    prisma.lesson.findMany({
      where: { courseId: id },
      orderBy: { position: "asc" },
      select: { id: true, title: true, position: true },
    }),
  ]);

  const index = siblings.findIndex((item) => item.id === lesson.id);
  const previous = index > 0 ? siblings[index - 1] : null;
  const next = index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null;

  return (
    <div className="space-y-6">
      <PageHeader title={lesson.title} subtitle={lesson.course.title} />

      {lesson.summary || objectives.length > 0 ? (
        <Card className="border-indigo-100 bg-indigo-50/40">
          {lesson.summary ? <p className="text-sm text-slate-700">{lesson.summary}</p> : null}
          {objectives.length > 0 ? (
            <>
              <h2 className="mt-4 text-xs font-semibold uppercase tracking-wide text-indigo-700">
                Learning objectives
              </h2>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
                {objectives.map((objective) => (
                  <li key={objective}>{objective}</li>
                ))}
              </ul>
            </>
          ) : null}
        </Card>
      ) : null}

      <Card>
        <Markdown>{lesson.content}</Markdown>
      </Card>

      {videos.length > 0 ? (
        <Card>
          <h2 className="text-sm font-semibold text-slate-900">Practical videos and official resources</h2>
          <ul className="mt-2 space-y-1 text-sm">
            {videos.map((video) => (
              <li key={video.url}>
                <a href={video.url} target="_blank" rel="noreferrer" className="text-indigo-700 hover:underline">
                  {video.title}
                </a>
              </li>
            ))}
          </ul>
        </Card>
      ) : null}

      {isOwner ? null : <LessonCompleteButton lessonId={lesson.id} done={completion !== null} />}

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        {previous ? (
          <Link href={`/courses/${id}/lessons/${previous.id}`} className="text-indigo-700 hover:underline">
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/courses/${id}/lessons/${next.id}`} className="text-indigo-700 hover:underline">
            {next.title} →
          </Link>
        ) : null}
      </div>

      <Link href={`/courses/${id}`} className="inline-block text-sm text-slate-600 hover:underline">
        Back to this part
      </Link>
    </div>
  );
}
