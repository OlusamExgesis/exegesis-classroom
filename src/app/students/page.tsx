import { prisma } from "@/lib/prisma";
import { requireTeacher } from "@/lib/auth";
import { Card, PageHeader } from "@/components/ui";
import { DeleteStudent } from "./delete-student";

export const dynamic = "force-dynamic";

function formatDate(value: Date): string {
  return value.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export default async function StudentsPage() {
  await requireTeacher();

  const students = await prisma.user.findMany({
    where: { role: "STUDENT" },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      emailVerified: true,
      createdAt: true,
      _count: { select: { enrollments: true, completions: true, quizAttempts: true } },
    },
  });

  const confirmed = students.filter((student) => student.emailVerified !== null).length;
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const thisWeek = students.filter((student) => student.createdAt >= weekAgo).length;

  const stats = [
    { label: "Total sign-ups", value: students.length },
    { label: "Email confirmed", value: confirmed },
    { label: "Awaiting confirmation", value: students.length - confirmed },
    { label: "Joined in last 7 days", value: thisWeek },
  ];

  return (
    <div>
      <PageHeader
        eyebrow="Teacher"
        title="Students"
        subtitle="Everyone who has signed up with your access code. Deleting a student removes their account and all of their progress."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">{stat.label}</p>
            <p className="mt-2 text-3xl font-bold text-red-700">{stat.value}</p>
          </Card>
        ))}
      </div>

      <Card className="mt-6 overflow-x-auto p-0">
        {students.length === 0 ? (
          <p className="p-6 text-sm text-slate-600">No students have signed up yet.</p>
        ) : (
          <table className="w-full min-w-[46rem] text-left text-sm">
            <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-widest text-slate-500">
              <tr>
                <th className="px-5 py-3 font-semibold">Student</th>
                <th className="px-5 py-3 font-semibold">Status</th>
                <th className="px-5 py-3 font-semibold">Signed up</th>
                <th className="px-5 py-3 font-semibold">Parts enrolled</th>
                <th className="px-5 py-3 font-semibold">Lessons done</th>
                <th className="px-5 py-3 font-semibold">Quiz attempts</th>
                <th className="px-5 py-3 text-right font-semibold">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="align-middle">
                  <td className="px-5 py-3">
                    <span className="block font-semibold text-slate-900">{student.name}</span>
                    <span className="block text-xs text-slate-500">{student.email}</span>
                  </td>
                  <td className="px-5 py-3">
                    {student.emailVerified ? (
                      <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-semibold text-green-700">
                        Confirmed
                      </span>
                    ) : (
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
                        Awaiting email
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-slate-600">{formatDate(student.createdAt)}</td>
                  <td className="px-5 py-3 text-slate-600">{student._count.enrollments}</td>
                  <td className="px-5 py-3 text-slate-600">{student._count.completions}</td>
                  <td className="px-5 py-3 text-slate-600">{student._count.quizAttempts}</td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex justify-end">
                      <DeleteStudent studentId={student.id} name={student.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
