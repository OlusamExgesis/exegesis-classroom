"use client";

import { useActionState } from "react";
import { gradeSubmission, submitAssignment } from "@/app/actions/course";
import { Alert, Button, Field, inputClass } from "@/components/ui";

function Status({ state }: { state: { error?: string; message?: string } }) {
  if (state.error) return <Alert tone="error">{state.error}</Alert>;
  if (state.message) return <Alert tone="success">{state.message}</Alert>;
  return null;
}

export function SubmissionForm({ assignmentId, content }: { assignmentId: string; content: string }) {
  const [state, formAction, pending] = useActionState(submitAssignment, {});

  return (
    <form action={formAction} className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <Status state={state} />
      <input type="hidden" name="assignmentId" value={assignmentId} />
      <Field label="Your answer">
        <textarea className={inputClass} name="content" rows={8} defaultValue={content} required />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : content ? "Update submission" : "Turn in"}
      </Button>
    </form>
  );
}

export function GradeForm({
  submissionId,
  grade,
  feedback,
}: {
  submissionId: string;
  grade: number | null;
  feedback: string | null;
}) {
  const [state, formAction, pending] = useActionState(gradeSubmission, {});

  return (
    <form action={formAction} className="space-y-3 border-t border-slate-200 pt-4">
      <Status state={state} />
      <input type="hidden" name="submissionId" value={submissionId} />
      <div className="grid gap-3 sm:grid-cols-[120px_1fr]">
        <Field label="Grade (0-100)">
          <input className={inputClass} type="number" name="grade" min={0} max={100} defaultValue={grade ?? ""} required />
        </Field>
        <Field label="Feedback">
          <input className={inputClass} name="feedback" defaultValue={feedback ?? ""} />
        </Field>
      </div>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Save grade"}
      </Button>
    </form>
  );
}
