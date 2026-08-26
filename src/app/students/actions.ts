"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireTeacher } from "@/lib/auth";

export type DeleteState = { error?: string; success?: string };

export async function deleteStudent(_prev: DeleteState, formData: FormData): Promise<DeleteState> {
  const teacher = await requireTeacher();

  const studentId = formData.get("studentId");
  if (typeof studentId !== "string" || studentId.length === 0) {
    return { error: "No student selected." };
  }

  if (studentId === teacher.id) {
    return { error: "You cannot delete your own account." };
  }

  const student = await prisma.user.findUnique({
    where: { id: studentId },
    select: { id: true, name: true, role: true },
  });

  if (!student) return { error: "That account no longer exists." };
  if (student.role !== "STUDENT") return { error: "Only student accounts can be deleted here." };

  await prisma.user.delete({ where: { id: student.id } });
  revalidatePath("/students");

  return { success: `${student.name} was deleted.` };
}
