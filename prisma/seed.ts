import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await bcrypt.hash("password123", 10);

  const teacher = await prisma.user.upsert({
    where: { email: "teacher@example.com" },
    update: {},
    create: { email: "teacher@example.com", name: "Ada Balogun", role: "TEACHER", passwordHash },
  });

  const student = await prisma.user.upsert({
    where: { email: "student@example.com" },
    update: {},
    create: { email: "student@example.com", name: "Tunde Adeyemi", role: "STUDENT", passwordHash },
  });

  const existing = await prisma.course.findFirst({ where: { title: "Introduction to Web Development" } });
  if (existing) {
    console.log("Seed data already present");
    return;
  }

  const course = await prisma.course.create({
    data: {
      title: "Introduction to Web Development",
      description:
        "Learn how the web works, then build your first pages with HTML, CSS and a little JavaScript.",
      teacherId: teacher.id,
      lessons: {
        create: [
          {
            position: 0,
            title: "How the web works",
            content:
              "A browser sends an HTTP request to a server, the server responds with HTML, and the browser renders it.\n\nEvery page you visit is the result of that request/response cycle, repeated for images, stylesheets and scripts.",
          },
          {
            position: 1,
            title: "Structuring a page with HTML",
            content:
              "HTML describes structure: headings, paragraphs, lists, links and images.\n\nUse one <h1> per page, nest content in semantic elements such as <header>, <main> and <footer>, and always give images alt text.",
          },
        ],
      },
      assignments: {
        create: [
          {
            title: "Build a personal profile page",
            instructions:
              "Write the HTML for a single page about yourself. Include a heading, two paragraphs, a list of three interests and one link. Paste your HTML below.",
          },
        ],
      },
    },
  });

  await prisma.quiz.create({
    data: {
      courseId: course.id,
      title: "Web basics check",
      questions: {
        create: [
          {
            position: 0,
            prompt: "What does HTML stand for?",
            options: JSON.stringify([
              "HyperText Markup Language",
              "Home Tool Markup Language",
              "Hyperlink Text Management Layer",
            ]),
            correctIndex: 0,
          },
          {
            position: 1,
            prompt: "Which protocol does a browser use to fetch a web page?",
            options: JSON.stringify(["FTP", "HTTP", "SMTP", "SSH"]),
            correctIndex: 1,
          },
          {
            position: 2,
            prompt: "Which element should appear only once per page?",
            options: JSON.stringify(["<p>", "<div>", "<h1>", "<span>"]),
            correctIndex: 2,
          },
        ],
      },
    },
  });

  await prisma.enrollment.create({ data: { courseId: course.id, studentId: student.id } });

  console.log("Seeded demo teacher, student and course");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
