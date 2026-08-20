import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/auth";
import { getCourseProgress } from "@/lib/progress";
import { Badge, Card, PageHeader, ProgressBar } from "@/components/ui";
import { ExamBadge } from "@/components/exam-badge";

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
        <PageHeader
          eyebrow="Teacher"
          title="Certificates issued"
          subtitle="Students who have completed one of your parts"
        />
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
        eyebrow="Your record"
        title="Achievements"
        subtitle="Your progress through the programme and the certificates you have earned"
      />

      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900">Certificates of achievement</h2>
        {earned.length === 0 ? (
          <Card>
            You have not earned a certificate yet. Complete every lesson and quiz in a part, averaging at least
            70%, and claim it from that part&apos;s page.
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {earned.map(({ course, certificate }) => (
              <Card
                key={course.id}
                className="border-amber-200 bg-gradient-to-br from-white via-amber-50/60 to-red-50 ring-1 ring-inset ring-amber-100"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Image src="/logo.png" alt="" width={52} height={52} className="h-12 w-12 object-contain" />
                    <p className="text-[10px] font-bold uppercase tracking-widest text-red-700">
                      Exegesis Adullam Educational Consult
                    </p>
                  </div>
                  <ExamBadge exam={course.exam} part={course.part} size="sm" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-amber-700">
                  Certificate of Achievement
                </p>
                <p className="mt-3 text-xl font-bold text-slate-900">{user.name}</p>
                <p className="mt-1 text-sm text-slate-700">has successfully completed {course.title}</p>
                <p className="mt-5 border-t border-amber-100 pt-3 text-xs text-slate-500">
                  Reference {certificate!.reference} · average score {certificate!.score}% · issued{" "}
                  {certificate!.issuedAt.toDateString()}
                </p>
              </Card>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="mb-4 text-lg font-bold text-slate-900">Progress by part</h2>
        <div className="space-y-3">
          {rows.map(({ course, progress, certificate }) => (
            <Card key={course.id} className="p-5">
              <div className="flex items-center gap-4">
                <ExamBadge exam={course.exam} part={course.part} size="sm" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/courses/${course.id}`}
                      className="text-sm font-bold text-slate-800 transition hover:text-red-700"
                    >
                      {course.title}
                    </Link>
                    <span className="text-xs font-semibold text-slate-500">
                      {certificate ? "Certificate earned" : `${progress.percent}% complete`}
                    </span>
                  </div>
                  <div className="mt-2.5">
                    <ProgressBar percent={progress.percent} />
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
