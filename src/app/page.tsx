import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Card, Stat } from "@/components/ui";
import { ExamBadge } from "@/components/exam-badge";
import { curriculum } from "@/content";
import { getExamTheme } from "@/content/exams";

const pillars = [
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
];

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
    <div className="space-y-16">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-[1.4fr,1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-red-700">
              Exegesis Adullam Educational Consult
            </p>
            <h1 className="mt-4 text-4xl font-black leading-tight tracking-tight text-slate-900 sm:text-5xl">
              The Complete International{" "}
              <span className="bg-gradient-to-r from-red-600 to-amber-600 bg-clip-text text-transparent">
                Exam Preparation
              </span>{" "}
              Classroom
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600">
              Practical strategies, questions, answers and expert tips for the Duolingo English Test, IELTS, TOEFL
              iBT, CELPIP and GRE — for students and professionals preparing for international study, work or
              immigration.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:from-red-700 hover:to-red-800"
              >
                Create an account
              </Link>
              <Link
                href="/login"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-red-300 hover:text-red-700"
              >
                Log in
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {(["DET", "IELTS", "TOEFL", "CELPIP", "GRE"] as const).map((exam) => (
                <span
                  key={exam}
                  className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${getExamTheme(exam).chip}`}
                >
                  {exam}
                </span>
              ))}
            </div>
          </div>
          <div className="flex justify-center">
            <div className="rounded-3xl bg-gradient-to-br from-red-50 to-amber-50 p-10 ring-1 ring-red-100">
              <Image
                src="/logo.png"
                alt="Exegesis Adullam Educational Consult"
                width={200}
                height={200}
                priority
                className="h-44 w-44 object-contain"
              />
            </div>
          </div>
        </div>
        <div className="grid gap-4 border-t border-slate-200 bg-slate-50/70 p-6 sm:grid-cols-4 sm:p-8">
          <Stat value={curriculum.length} label="Parts" />
          <Stat value={lessons} label="Lessons" />
          <Stat value={questions} label="Practice questions" />
          <Stat value={assignments} label="Graded assignments" />
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-3">
        {pillars.map((item, index) => (
          <Card key={item.title} hover>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-red-600 to-amber-600 text-sm font-bold text-white">
              {index + 1}
            </span>
            <h2 className="mt-4 text-base font-bold text-slate-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
          </Card>
        ))}
      </section>

      <section>
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">The curriculum</h2>
          <p className="mt-2 text-sm text-slate-600">
            Twelve parts, each with lessons, quizzes, mock tests and a certificate at the end.
          </p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {curriculum.map((part) => {
            const theme = getExamTheme(part.exam);
            return (
              <Card key={part.slug} hover className="flex flex-col">
                <div className="flex items-start gap-4">
                  <ExamBadge exam={part.exam} part={part.part} size="sm" />
                  <div>
                    <h3 className="text-sm font-bold leading-snug text-slate-900">{part.title}</h3>
                    <p className={`mt-1.5 inline-block rounded-full px-2 py-0.5 text-[11px] font-semibold ${theme.chip}`}>
                      {theme.label}
                    </p>
                  </div>
                </div>
                <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-600">{part.description}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  {part.lessons.length} lessons · {part.quizzes.length} quizzes · {part.assignments.length} assignments
                </p>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-red-700 via-red-800 to-amber-800 px-8 py-12 text-center text-white sm:px-12">
        <h2 className="text-2xl font-bold sm:text-3xl">Start preparing today</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-red-50">
          Create a free account, enrol in the parts that match your exam, and work through lessons, practice
          exercises and full mock tests at your own pace.
        </p>
        <Link
          href="/register"
          className="mt-7 inline-block rounded-xl bg-white px-7 py-3 text-sm font-bold text-red-700 shadow-lg transition hover:bg-red-50"
        >
          Create an account
        </Link>
      </section>
    </div>
  );
}
