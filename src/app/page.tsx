import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Card } from "@/components/ui";

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <div className="space-y-10">
      <section className="text-center">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900">
          Your classroom, online
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-600">
          Log in to read course materials, take quizzes that grade themselves, and turn in assignments.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/register" className="rounded-lg bg-indigo-600 px-5 py-2.5 text-white hover:bg-indigo-700">
            Create an account
          </Link>
          <Link href="/login" className="rounded-lg border border-slate-300 px-5 py-2.5 hover:bg-slate-100">
            Log in
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          { title: "Course materials", body: "Lessons organised per course and readable in the browser." },
          { title: "Quizzes", body: "Multiple-choice quizzes scored instantly with your attempt history." },
          { title: "Assignments", body: "Submit written work, get a grade and feedback from your teacher." },
        ].map((item) => (
          <Card key={item.title}>
            <h2 className="font-medium text-slate-900">{item.title}</h2>
            <p className="mt-1 text-sm text-slate-600">{item.body}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}
