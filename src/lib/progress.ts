import { prisma } from "@/lib/prisma";

export type CourseProgress = {
  lessonsTotal: number;
  lessonsDone: number;
  quizzesTotal: number;
  quizzesAttempted: number;
  bestScorePercent: number | null;
  percent: number;
  eligibleForCertificate: boolean;
};

export async function getCourseProgress(courseId: string, studentId: string): Promise<CourseProgress> {
  const [lessons, quizzes, completions, attempts] = await Promise.all([
    prisma.lesson.findMany({ where: { courseId }, select: { id: true } }),
    prisma.quiz.findMany({ where: { courseId }, select: { id: true } }),
    prisma.lessonCompletion.findMany({ where: { studentId, lesson: { courseId } }, select: { lessonId: true } }),
    prisma.quizAttempt.findMany({
      where: { studentId, quiz: { courseId } },
      select: { quizId: true, score: true, total: true },
    }),
  ]);

  const attemptedQuizIds = new Set(attempts.map((attempt) => attempt.quizId));
  const bestPerQuiz = quizzes
    .map((quiz) => {
      const quizAttempts = attempts.filter((attempt) => attempt.quizId === quiz.id && attempt.total > 0);
      if (quizAttempts.length === 0) return null;
      return Math.max(...quizAttempts.map((attempt) => (attempt.score / attempt.total) * 100));
    })
    .filter((value): value is number => value !== null);

  const bestScorePercent =
    bestPerQuiz.length === 0
      ? null
      : Math.round(bestPerQuiz.reduce((sum, value) => sum + value, 0) / bestPerQuiz.length);

  const totalSteps = lessons.length + quizzes.length;
  const doneSteps = completions.length + attemptedQuizIds.size;

  return {
    lessonsTotal: lessons.length,
    lessonsDone: completions.length,
    quizzesTotal: quizzes.length,
    quizzesAttempted: attemptedQuizIds.size,
    bestScorePercent,
    percent: totalSteps === 0 ? 0 : Math.round((doneSteps / totalSteps) * 100),
    eligibleForCertificate:
      totalSteps > 0 &&
      completions.length >= lessons.length &&
      attemptedQuizIds.size >= quizzes.length &&
      (bestScorePercent ?? 0) >= 70,
  };
}
