import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { getCourseProgress } from "@/lib/progress";
import { Badge, Card, PageHeader } from "@/components/ui";

export default async function AchievementsPage() {
  const user = await requireUser();

  if (user.role === "TEACHER") {
    const certificates = await prisma.certificate.findMany({
      where: { course: { teacherId: user.id } },
      orderBy: { issuedAt: "desc" },
      include: { course: true, student: true },
    });

    return (
      <div>
        <PageHeader title="Certificates issued" subtitle="Students who have completed one of your parts" />
        {certificates.length === 0 ? (
          <Card>No certificates have been issued yet.</Card>
        ) : (
          <div className="space-y-2">
            {certificates.map((certificate) => (
              <Card key={certificate.id}>
                <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
                  <span className="font-medium text-slate-800">
                    {certificate.student.name} — {certificate.course.title}
                  </span>
                  <Badge>
                    {certificate.reference} · {certificate.score}%
                  </Badge>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    );
  }

  const enrollments = await prisma.enrollment.findMany({
    where: { studentId: user.id },
    include: { course: true },
  });
  const ordered = enrollments.sort((a, b) => a.course.part - b.course.part);

  const rows = await Promise.all(
    ordered.map(async ({ course }) => ({
      course,
      progress: await getCourseProgress(course.id, user.id),
      certificate: await prisma.certificate.findUnique({
        where: { courseId_studentId: { courseId: course.id, studentId: user.id } },
      }),
    })),
  );

  const earned = rows.filter((row) => row.certificate !== null);

  return (
    <div className="space-y-8">
      <PageHeader
        title="Achievements"
        subtitle="Your progress through the programme and the certificates you have earned"
      />

      <section>
        <h2 className="mb-3 text-lg font-medium">Certificates of achievement</h2>
        {earned.length === 0 ? (
          <Card>
            You have not earned a certificate yet. Complete every lesson and quiz in a part, averaging at least
            70%, and claim it from that part&apos;s page.
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {earned.map(({ course, certificate }) => (
              <Card key={course.id} className="border-red-200 bg-gradient-to-br from-white to-red-50">
                <div className="flex items-center gap-3">
                  <Image src="/logo.png" alt="" width={48} height={48} />
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-red-700">
                    Exegesis Adullam Educational Consult
                  </p>
                </div>
                <p className="mt-1 text-xs text-slate-500">Certificate of Achievement</p>
                <p className="mt-4 text-lg font-semibold text-slate-900">{user.name}</p>
                <p className="mt-1 text-sm text-slate-700">has successfully completed {course.title}</p>
                <p className="mt-4 text-xs text-slate-500">
                  Reference {certificate!.reference} · average score {certificate!.score}% · issued{" "}
                  {certificate!.issuedAt.toDateString()}
                </p>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-3 text-lg font-medium">Progress by part</h2>
        <div className="space-y-2">
          {rows.map(({ course, progress, certificate }) => (
            <Card key={course.id}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link href={`/courses/${course.id}`} className="text-sm font-medium text-red-700 hover:underline">
                  {course.title}
                </Link>
                <span className="text-xs text-slate-500">
                  {certificate ? "Certificate earned" : `${progress.percent}% complete`}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className="h-full rounded-full bg-red-600" style={{ width: `${progress.percent}%` }} />
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
