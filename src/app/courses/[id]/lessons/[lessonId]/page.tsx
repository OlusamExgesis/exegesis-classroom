import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Card, PageHeader } from "@/components/ui";
import { ExamBadge } from "@/components/exam-badge";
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
      <PageHeader
        eyebrow={`Lesson ${index + 1} of ${siblings.length}`}
        title={lesson.title}
        subtitle={lesson.course.title}
        media={<ExamBadge exam={lesson.course.exam} part={lesson.course.part} />}
      />

      {lesson.summary || objectives.length > 0 ? (
        <Card className="border-red-100 bg-gradient-to-br from-red-50/70 to-amber-50/50">
          {lesson.summary ? <p className="text-sm leading-relaxed text-slate-700">{lesson.summary}</p> : null}
          {objectives.length > 0 ? (
            <>
              <h2 className="mt-5 text-xs font-bold uppercase tracking-widest text-red-700">
                Learning objectives
              </h2>
              <ul className="mt-3 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
                {objectives.map((objective) => (
                  <li key={objective} className="flex gap-2 rounded-xl bg-white/70 px-3 py-2">
                    <span aria-hidden className="font-bold text-red-600">
                      ✓
                    </span>
                    {objective}
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </Card>
      ) : null}

      <Card className="sm:p-8">
        <Markdown>{lesson.content}</Markdown>
        <p className="mt-8 border-t border-slate-100 pt-4 text-xs text-slate-400">
          © {new Date().getFullYear()} Exegesis Adullam Educational Consult · licensed to {user.email} · not for
          redistribution
        </p>
      </Card>

      {videos.length > 0 ? (
        <Card>
          <h2 className="text-sm font-bold text-slate-900">Practical videos and official resources</h2>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {videos.map((video) => (
              <li key={video.url}>
                <a
                  href={video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-red-300 hover:text-red-700"
                >
                  <span aria-hidden className="text-red-600">
                    ▶
                  </span>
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
          <Link href={`/courses/${id}/lessons/${previous.id}`} className="text-red-700 hover:underline">
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/courses/${id}/lessons/${next.id}`} className="text-red-700 hover:underline">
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
