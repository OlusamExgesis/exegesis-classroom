"use client";

import { useActionState } from "react";
import { resetPassword } from "@/app/actions/auth";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export function ResetForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(resetPassword, {});

  return (
    <form action={formAction} className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <input type="hidden" name="token" value={token} />
      <Field label="New password">
        <input
          className={inputClass}
          type="password"
          name="password"
          required
          minLength={10}
          autoComplete="new-password"
        />
        <p className="mt-1 text-xs text-slate-500">
          At least 10 characters, with upper and lower case letters and a number.
        </p>
      </Field>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Saving…" : "Save new password"}
      </Button>
    </form>
  );
}
