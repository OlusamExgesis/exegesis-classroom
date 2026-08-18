import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Card } from "@/components/ui";
import { curriculum, examLabels } from "@/content";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  const lessons = curriculum.reduce((total, part) => total + part.lessons.length, 0);
  const questions = curriculum.reduce(
    (total, part) => total + part.quizzes.reduce((sum, quiz) => sum + quiz.questions.length, 0),
    0,
  );
  const assignments = curriculum.reduce((total, part) => total + part.assignments.length, 0);

  return (
    <div className="space-y-12">
      <section className="text-center">
        <Image
          src="/logo.png"
          alt="Exegesis Adullam Educational Consult"
          width={140}
          height={140}
          priority
          className="mx-auto"
        />
        <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-red-700">
          Exegesis Adullam Educational Consult
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-900">
          The Complete International Exam Preparation Classroom
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-slate-600">
          Practical strategies, questions, answers and expert tips for the Duolingo English Test, IELTS, TOEFL iBT,
          CELPIP and GRE — for students and professionals preparing for international study, work or immigration.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/register" className="rounded-lg bg-red-600 px-5 py-2.5 text-white hover:bg-red-700">
            Create an account
          </Link>
          <Link href="/login" className="rounded-lg border border-slate-300 px-5 py-2.5 hover:bg-slate-100">
            Log in
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-500">
          {curriculum.length} parts · {lessons} lessons · {questions} practice questions · {assignments} graded
          assignments
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Learn the way the exam works",
            body: "Every major lesson runs Question → How to approach it → Strategy → Model answer → Explanation → Practice questions.",
          },
          {
            title: "Practise and self-score",
            body: "Auto-graded quizzes with explanations, full mock examinations, answer keys and self-scoring guides for each exam.",
          },
          {
            title: "Track progress and finish",
            body: "Mark lessons complete, watch your progress per part, and claim a certificate of achievement when you finish one.",
          },
        ].map((item) => (
          <Card key={item.title}>
            <h2 className="font-medium text-slate-900">{item.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{item.body}</p>
          </Card>
        ))}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-medium text-slate-900">The curriculum</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {curriculum.map((part) => (
            <Card key={part.slug}>
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-sm font-semibold text-slate-900">{part.title}</h3>
                <span className="shrink-0 rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-700">
                  {examLabels[part.exam]}
                </span>
              </div>
              <p className="mt-2 text-sm text-slate-600">{part.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
