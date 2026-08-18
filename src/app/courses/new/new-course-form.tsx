"use client";

import { useActionState } from "react";
import { createCourse } from "@/app/actions/course";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export function NewCourseForm() {
  const [state, formAction, pending] = useActionState(createCourse, {});

  return (
    <form action={formAction} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <Field label="Title">
        <input className={inputClass} name="title" required />
      </Field>
      <Field label="Description">
        <textarea className={inputClass} name="description" rows={4} required />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Creating…" : "Create course"}
      </Button>
    </form>
  );
}
