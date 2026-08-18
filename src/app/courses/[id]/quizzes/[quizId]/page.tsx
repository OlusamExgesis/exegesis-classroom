import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { Badge, Card, PageHeader } from "@/components/ui";
import { QuizForm } from "./quiz-form";

export default async function QuizPage({ params }: { params: Promise<{ id: string; quizId: string }> }) {
  const { id, quizId } = await params;
  const user = await requireUser();

  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: { course: true, questions: { orderBy: { position: "asc" } } },
  });
  if (!quiz || quiz.courseId !== id) notFound();

  const isOwner = quiz.course.teacherId === user.id;
  const enrollment = await prisma.enrollment.findUnique({
    where: { courseId_studentId: { courseId: id, studentId: user.id } },
  });
  if (!isOwner && !enrollment) redirect(`/courses/${id}`);

  const attempts = await prisma.quizAttempt.findMany({
    where: isOwner ? { quizId } : { quizId, studentId: user.id },
    orderBy: { submittedAt: "desc" },
    include: { student: true },
  });

  const questions = quiz.questions.map((question) => ({
    id: question.id,
    prompt: question.prompt,
    options: JSON.parse(question.options) as string[],
  }));

  const latest = isOwner ? null : attempts[0];
  const latestAnswers = latest ? (JSON.parse(latest.answers) as Record<string, number>) : null;

  return (
    <div className="space-y-8">
      <PageHeader
        title={quiz.title}
        subtitle={`${quiz.course.title}${quiz.timeLimit ? ` · timed: ${quiz.timeLimit} minutes` : ""}`}
      />

      {quiz.description ? (
        <Card>
          <p className="text-sm text-slate-700">{quiz.description}</p>
        </Card>
      ) : null}

      {isOwner ? (
        <Card>
          <p className="text-sm text-slate-600">
            You teach this part, so you can review results below instead of taking the quiz.
          </p>
        </Card>
      ) : (
        <QuizForm quizId={quiz.id} questions={questions} timeLimit={quiz.timeLimit} />
      )}

      {latestAnswers ? (
        <section>
          <h2 className="mb-3 text-lg font-medium">
            Answer key and explanations — last attempt: {latest!.score}/{latest!.total}
          </h2>
          <div className="space-y-3">
            {quiz.questions.map((question, index) => {
              const options = JSON.parse(question.options) as string[];
              const chosen = latestAnswers[question.id];
              const correct = chosen === question.correctIndex;
              return (
                <Card key={question.id} className={correct ? "border-emerald-200" : "border-rose-200"}>
                  <p className="font-medium text-slate-800">
                    {index + 1}. {question.prompt}
                  </p>
                  <p className="mt-2 text-sm text-slate-700">
                    Correct answer: <span className="font-medium">{options[question.correctIndex]}</span>
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    Your answer: {chosen >= 0 && chosen < options.length ? options[chosen] : "not answered"}{" "}
                    {correct ? "✓" : "✗"}
                  </p>
                  {question.explanation ? (
                    <p className="mt-2 text-sm text-slate-600">{question.explanation}</p>
                  ) : null}
                </Card>
              );
            })}
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="mb-3 text-lg font-medium">{isOwner ? "Student results" : "Your attempts"}</h2>
        {attempts.length === 0 ? (
          <Card>No attempts yet.</Card>
        ) : (
          <div className="space-y-2">
            {attempts.map((attempt) => (
              <div
                key={attempt.id}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm shadow-sm"
              >
                <span className="text-slate-700">
                  {isOwner ? attempt.student.name : attempt.submittedAt.toLocaleString()}
                </span>
                <Badge>
                  {attempt.score}/{attempt.total}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </section>

      <Link href={`/courses/${id}`} className="inline-block text-sm text-indigo-700 hover:underline">
        ← Back to this part
      </Link>
    </div>
  );
}
