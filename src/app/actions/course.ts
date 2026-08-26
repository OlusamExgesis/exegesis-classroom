"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { requireTeacher, requireUser } from "@/lib/auth";
import { getCourseProgress } from "@/lib/progress";

export type FormState = { error?: string; message?: string };

function slugify(value: string): string {
  const base = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return base.length > 0 ? base : "item";
}

async function uniqueSlug(base: string, exists: (slug: string) => Promise<boolean>): Promise<string> {
  let slug = base;
  let suffix = 2;
  while (await exists(slug)) {
    slug = `${base}-${suffix}`;
    suffix++;
  }
  return slug;
}

const courseSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export async function createCourse(_prev: FormState, formData: FormData): Promise<FormState> {
  const teacher = await requireTeacher();
  const parsed = courseSchema.safeParse({
    title: formData.get("title"),
    description: formData.get("description"),
  });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const slug = await uniqueSlug(
    slugify(parsed.data.title),
    async (candidate) => (await prisma.course.findUnique({ where: { slug: candidate } })) !== null,
  );

  const course = await prisma.course.create({
    data: { ...parsed.data, slug, teacherId: teacher.id },
  });
  redirect(`/courses/${course.id}`);
}

export async function enroll(courseId: string): Promise<void> {
  const user = await requireUser();
  await prisma.enrollment.upsert({
    where: { courseId_studentId: { courseId, studentId: user.id } },
    create: { courseId, studentId: user.id },
    update: {},
  });
  revalidatePath(`/courses/${courseId}`);
  revalidatePath("/dashboard");
}

async function requireCourseOwner(courseId: string) {
  const teacher = await requireTeacher();
  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course || course.teacherId !== teacher.id) redirect("/dashboard");
  return course;
}

export async function createLesson(_prev: FormState, formData: FormData): Promise<FormState> {
  const courseId = String(formData.get("courseId"));
  await requireCourseOwner(courseId);

  const parsed = z
    .object({
      title: z.string().min(3, "Title must be at least 3 characters"),
      content: z.string().min(10, "Lesson content must be at least 10 characters"),
    })
    .safeParse({ title: formData.get("title"), content: formData.get("content") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const count = await prisma.lesson.count({ where: { courseId } });
  const slug = await uniqueSlug(
    slugify(parsed.data.title),
    async (candidate) =>
      (await prisma.lesson.findUnique({ where: { courseId_slug: { courseId, slug: candidate } } })) !== null,
  );
  await prisma.lesson.create({ data: { ...parsed.data, slug, courseId, position: count } });
  revalidatePath(`/courses/${courseId}`);
  return { message: "Lesson added" };
}

export async function createAssignment(_prev: FormState, formData: FormData): Promise<FormState> {
  const courseId = String(formData.get("courseId"));
  await requireCourseOwner(courseId);

  const dueRaw = String(formData.get("dueAt") ?? "");
  const parsed = z
    .object({
      title: z.string().min(3, "Title must be at least 3 characters"),
      instructions: z.string().min(10, "Instructions must be at least 10 characters"),
    })
    .safeParse({ title: formData.get("title"), instructions: formData.get("instructions") });
  if (!parsed.success) return { error: parsed.error.issues[0].message };

  const slug = await uniqueSlug(
    slugify(parsed.data.title),
    async (candidate) =>
      (await prisma.assignment.findUnique({ where: { courseId_slug: { courseId, slug: candidate } } })) !== null,
  );

  await prisma.assignment.create({
    data: { ...parsed.data, slug, courseId, dueAt: dueRaw ? new Date(dueRaw) : null },
  });
  revalidatePath(`/courses/${courseId}`);
  return { message: "Assignment added" };
}

export async function createQuiz(_prev: FormState, formData: FormData): Promise<FormState> {
  const courseId = String(formData.get("courseId"));
  await requireCourseOwner(courseId);

  const title = String(formData.get("title") ?? "");
  if (title.trim().length < 3) return { error: "Quiz title must be at least 3 characters" };

  const questions: { prompt: string; options: string[]; correctIndex: number }[] = [];
  for (let i = 0; formData.get(`prompt-${i}`) !== null; i++) {
    const prompt = String(formData.get(`prompt-${i}`)).trim();
    const options = [0, 1, 2, 3]
      .map((j) => String(formData.get(`option-${i}-${j}`) ?? "").trim())
      .filter((option) => option.length > 0);
    const correctIndex = Number(formData.get(`correct-${i}`) ?? 0);

    if (!prompt) continue;
    if (options.length < 2) return { error: `Question ${i + 1} needs at least two options` };
    if (correctIndex >= options.length) return { error: `Question ${i + 1} has an invalid correct answer` };
    questions.push({ prompt, options, correctIndex });
  }

  if (questions.length === 0) return { error: "Add at least one question" };

  const slug = await uniqueSlug(
    slugify(title),
    async (candidate) =>
      (await prisma.quiz.findUnique({ where: { courseId_slug: { courseId, slug: candidate } } })) !== null,
  );

  await prisma.quiz.create({
    data: {
      courseId,
      slug,
      title: title.trim(),
      questions: {
        create: questions.map((question, position) => ({
          prompt: question.prompt,
          options: JSON.stringify(question.options),
          correctIndex: question.correctIndex,
          position,
        })),
      },
    },
  });

  revalidatePath(`/courses/${courseId}`);
  return { message: "Quiz created" };
}

export async function submitQuiz(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const quizId = String(formData.get("quizId"));

  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },
    include: { questions: { orderBy: { position: "asc" } } },
  });
  if (!quiz) return { error: "Quiz not found" };

  const timeExpired = formData.get("timeExpired") !== null;
  const answers: Record<string, number> = {};
  let score = 0;
  for (const question of quiz.questions) {
    const raw = formData.get(`question-${question.id}`);
    if (raw === null && !timeExpired) return { error: "Answer every question before submitting" };
    const answer = raw === null ? -1 : Number(raw);
    answers[question.id] = answer;
    if (answer === question.correctIndex) score++;
  }

  await prisma.quizAttempt.create({
    data: {
      quizId,
      studentId: user.id,
      answers: JSON.stringify(answers),
      score,
      total: quiz.questions.length,
    },
  });

  revalidatePath(`/courses/${quiz.courseId}/quizzes/${quizId}`);
  revalidatePath(`/courses/${quiz.courseId}`);
  revalidatePath("/achievements");
  return { message: `You scored ${score}/${quiz.questions.length}` };
}

export async function submitAssignment(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const assignmentId = String(formData.get("assignmentId"));
  const content = String(formData.get("content") ?? "").trim();
  if (content.length < 1) return { error: "Your submission cannot be empty" };

  const assignment = await prisma.assignment.findUnique({ where: { id: assignmentId } });
  if (!assignment) return { error: "Assignment not found" };

  await prisma.submission.upsert({
    where: { assignmentId_studentId: { assignmentId, studentId: user.id } },
    create: { assignmentId, studentId: user.id, content },
    update: { content, submittedAt: new Date() },
  });

  revalidatePath(`/courses/${assignment.courseId}/assignments/${assignmentId}`);
  return { message: "Submission saved" };
}

export async function gradeSubmission(_prev: FormState, formData: FormData): Promise<FormState> {
  const submissionId = String(formData.get("submissionId"));
  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: { assignment: true },
  });
  if (!submission) return { error: "Submission not found" };
  await requireCourseOwner(submission.assignment.courseId);

  const grade = Number(formData.get("grade"));
  if (!Number.isInteger(grade) || grade < 0 || grade > 100) {
    return { error: "Grade must be a whole number between 0 and 100" };
  }

  await prisma.submission.update({
    where: { id: submissionId },
    data: { grade, feedback: String(formData.get("feedback") ?? "").trim() || null },
  });

  revalidatePath(`/courses/${submission.assignment.courseId}/assignments/${submission.assignmentId}`);
  return { message: "Grade saved" };
}

export async function toggleLessonComplete(lessonId: string, done: boolean): Promise<void> {
  const user = await requireUser();
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId } });
  if (!lesson) return;

  if (done) {
    await prisma.lessonCompletion.upsert({
      where: { lessonId_studentId: { lessonId, studentId: user.id } },
      create: { lessonId, studentId: user.id },
      update: {},
    });
  } else {
    await prisma.lessonCompletion.deleteMany({ where: { lessonId, studentId: user.id } });
  }

  revalidatePath(`/courses/${lesson.courseId}/lessons/${lessonId}`);
  revalidatePath(`/courses/${lesson.courseId}`);
  revalidatePath("/achievements");
  revalidatePath("/dashboard");
}

export async function claimCertificate(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const courseId = String(formData.get("courseId"));

  const course = await prisma.course.findUnique({ where: { id: courseId } });
  if (!course) return { error: "Course not found" };

  const enrollment = await prisma.enrollment.findUnique({
    where: { courseId_studentId: { courseId, studentId: user.id } },
  });
  if (!enrollment) return { error: "Enroll in this part before claiming a certificate" };

  const progress = await getCourseProgress(courseId, user.id);
  if (!progress.eligibleForCertificate) {
    return {
      error:
        "Complete every lesson, attempt every quiz and reach an average of 70% before claiming your certificate",
    };
  }

  const reference = `EAEC-${course.part.toString().padStart(2, "0")}-${user.id.slice(-6).toUpperCase()}`;
  await prisma.certificate.upsert({
    where: { courseId_studentId: { courseId, studentId: user.id } },
    create: { courseId, studentId: user.id, reference, score: progress.bestScorePercent ?? 0 },
    update: { score: progress.bestScorePercent ?? 0 },
  });

  revalidatePath("/achievements");
  revalidatePath(`/courses/${courseId}`);
  return { message: "Certificate issued" };
}
