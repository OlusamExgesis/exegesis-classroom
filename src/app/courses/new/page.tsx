import { requireTeacher } from "@/lib/auth";
import { PageHeader } from "@/components/ui";
import { NewCourseForm } from "./new-course-form";

export default async function NewCoursePage() {
  await requireTeacher();

  return (
    <div className="mx-auto max-w-xl">
      <PageHeader title="New course" subtitle="Students can enroll as soon as you create it" />
      <NewCourseForm />
    </div>
  );
}
