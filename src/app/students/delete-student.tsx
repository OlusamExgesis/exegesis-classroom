"use client";

import { useActionState } from "react";
import { deleteStudent } from "./actions";

export function DeleteStudent({ studentId, name }: { studentId: string; name: string }) {
  const [state, formAction, pending] = useActionState(deleteStudent, {});

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (
          !window.confirm(
            `Delete ${name}? Their account, enrolments, quiz attempts and certificates are removed permanently.`,
          )
        ) {
          event.preventDefault();
        }
      }}
    >
      <input type="hidden" name="studentId" value={studentId} />
      <button
        type="submit"
        disabled={pending}
        className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-red-400 hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
      {state.error ? <p className="mt-1 text-xs font-medium text-red-700">{state.error}</p> : null}
    </form>
  );
}
