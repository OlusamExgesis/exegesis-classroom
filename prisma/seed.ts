import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import { curriculum } from "../src/content";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@exegesisadullam.com" },
    update: {},
    create: {
      email: "teacher@exegesisadullam.com",
      name: "Exegesis Adullam Faculty",
      role: "TEACHER",
      passwordHash,
    },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@exegesisadullam.com" },
    update: {},
    create: {
      email: "student@exegesisadullam.com",
      name: "Tunde Adeyemi",
      role: "STUDENT",
      passwordHash,
    },
  });

  for (const part of curriculum) {
    const course = await prisma.course.upsert({
      where: { slug: part.slug },
      update: {
        part: part.part,
        exam: part.exam,
        title: part.title,
        description: part.description,
        outcomes: JSON.stringify(part.outcomes),
        teacherId: teacher.id,
      },
      create: {
        slug: part.slug,
        part: part.part,
        exam: part.exam,
        title: part.title,
        description: part.description,
        outcomes: JSON.stringify(part.outcomes),
        teacherId: teacher.id,
      },
    });

    for (const [position, lesson] of part.lessons.entries()) {
      const data = {
        title: lesson.title,
        summary: lesson.summary,
        objectives: JSON.stringify(lesson.objectives),
        videos: JSON.stringify(lesson.videos),
        content: lesson.content,
        position,
      };
      await prisma.lesson.upsert({
        where: { courseId_slug: { courseId: course.id, slug: lesson.slug } },
        update: data,
        create: { ...data, slug: lesson.slug, courseId: course.id },
      });
    }

    for (const quiz of part.quizzes) {
      const record = await prisma.quiz.upsert({
        where: { courseId_slug: { courseId: course.id, slug: quiz.slug } },
        update: {
          title: quiz.title,
          description: quiz.description,
          timeLimit: quiz.timeLimit ?? null,
        },
        create: {
          slug: quiz.slug,
          courseId: course.id,
          title: quiz.title,
          description: quiz.description,
          timeLimit: quiz.timeLimit ?? null,
        },
      });

      await prisma.question.deleteMany({ where: { quizId: record.id } });
      await prisma.question.createMany({
        data: quiz.questions.map((question, position) => ({
          quizId: record.id,
          prompt: question.prompt,
          options: JSON.stringify(question.options),
          correctIndex: question.correctIndex,
          explanation: question.explanation,
          position,
        })),
      });
    }

    for (const assignment of part.assignments) {
      const data = {
        title: assignment.title,
        instructions: assignment.instructions,
        modelAnswer: assignment.modelAnswer,
      };
      await prisma.assignment.upsert({
        where: { courseId_slug: { courseId: course.id, slug: assignment.slug } },
        update: data,
        create: { ...data, slug: assignment.slug, courseId: course.id },
      });
    }

    await prisma.enrollment.upsert({
      where: { courseId_studentId: { courseId: course.id, studentId: student.id } },
      update: {},
      create: { courseId: course.id, studentId: student.id },
    });
  }

  const lessons = await prisma.lesson.count();
  const quizzes = await prisma.quiz.count();
  const questions = await prisma.question.count();
  const assignments = await prisma.assignment.count();

  console.log(
    `Seeded ${curriculum.length} curriculum parts: ${lessons} lessons, ${quizzes} quizzes, ${questions} questions, ${assignments} assignments`,
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
