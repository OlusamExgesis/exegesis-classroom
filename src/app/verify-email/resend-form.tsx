"use client";

import { useActionState } from "react";
import { resendVerification } from "@/app/actions/auth";
import { Honeypot } from "@/components/honeypot";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export function ResendForm({ email }: { email: string }) {
  const [state, formAction, pending] = useActionState(resendVerification, {});

  return (
    <form action={formAction} className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
      <Honeypot />
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state.success ? <Alert tone="success">{state.success}</Alert> : null}
      <Field label="Email">
        <input className={inputClass} type="email" name="email" required defaultValue={email} autoComplete="email" />
      </Field>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Sending…" : "Resend confirmation link"}
      </Button>
    </form>
  );
}
