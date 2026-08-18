import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, PageHeader } from "@/components/ui";
import { Markdown } from "@/components/markdown";
import { GradeForm, SubmissionForm } from "./forms";

export default async function AssignmentPage({
  params,
}: {
  params: Promise<{ id: string; assignmentId: string }>;
}) {
  const { id, assignmentId } = await params;
  const user = await requireUser();

  const assignment = await prisma.assignment.findUnique({
    where: { id: assignmentId },
    include: { course: true },
  });
  if (!assignment || assignment.courseId !== id) notFound();

  const isOwner = assignment.course.teacherId === user.id;
  const enrollment = await prisma.enrollment.findUnique({
    where: { courseId_studentId: { courseId: id, studentId: user.id } },
  });
  if (!isOwner && !enrollment) redirect(`/courses/${id}`);

  const submissions = await prisma.submission.findMany({
    where: isOwner ? { assignmentId } : { assignmentId, studentId: user.id },
    orderBy: { submittedAt: "desc" },
    include: { student: true },
  });

  return (
    <div className="space-y-8">
      <PageHeader
        title={assignment.title}
        subtitle={assignment.dueAt ? `Due ${assignment.dueAt.toDateString()}` : assignment.course.title}
      />

      <Card>
        <Markdown>{assignment.instructions}</Markdown>
      </Card>

      {isOwner ? (
        <section>
          {assignment.modelAnswer ? (
            <Card className="mb-6 border-indigo-100 bg-indigo-50/40">
              <h2 className="text-sm font-semibold text-slate-900">Model answer (teacher view)</h2>
              <div className="mt-3">
                <Markdown>{assignment.modelAnswer}</Markdown>
              </div>
            </Card>
          ) : null}
          <h2 className="mb-3 text-lg font-medium">Submissions</h2>
          {submissions.length === 0 ? (
            <Card>Nothing has been turned in yet.</Card>
          ) : (
            <div className="space-y-3">
              {submissions.map((submission) => (
                <Card key={submission.id}>
                  <div className="flex items-center justify-between">
                    <p className="font-medium text-slate-800">{submission.student.name}</p>
                    <Badge>{submission.grade === null ? "Ungraded" : `${submission.grade}/100`}</Badge>
                  </div>
                  <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">{submission.content}</p>
                  <div className="mt-4">
                    <GradeForm
                      submissionId={submission.id}
                      grade={submission.grade}
                      feedback={submission.feedback}
                    />
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-4">
          <h2 className="text-lg font-medium">Your work</h2>
          {submissions[0]?.grade !== undefined && submissions[0]?.grade !== null ? (
            <Card>
              <p className="text-sm font-medium text-slate-800">Grade: {submissions[0].grade}/100</p>
              {submissions[0].feedback ? (
                <p className="mt-1 text-sm text-slate-600">Feedback: {submissions[0].feedback}</p>
              ) : null}
            </Card>
          ) : null}
          <SubmissionForm assignmentId={assignmentId} content={submissions[0]?.content ?? ""} />

          {assignment.modelAnswer && submissions.length > 0 ? (
            <Card className="border-indigo-100 bg-indigo-50/40">
              <h3 className="text-sm font-semibold text-slate-900">Model answer</h3>
              <p className="mt-1 text-xs text-slate-500">
                Compare your work against this after submitting — do not copy it.
              </p>
              <div className="mt-3">
                <Markdown>{assignment.modelAnswer}</Markdown>
              </div>
            </Card>
          ) : null}
        </section>
      )}

      <Link href={`/courses/${id}`} className="inline-block text-sm text-indigo-700 hover:underline">
        ← Back to course
      </Link>
    </div>
  );
}
