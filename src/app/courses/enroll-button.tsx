"use client";

import { useTransition } from "react";
import { enroll } from "@/app/actions/course";
import { Button } from "@/components/ui";

export function EnrollButton({ courseId }: { courseId: string }) {
  const [pending, startTransition] = useTransition();

  return (
    <Button disabled={pending} onClick={() => startTransition(() => enroll(courseId))}>
      {pending ? "Enrolling…" : "Enroll"}
    </Button>
  );
}
