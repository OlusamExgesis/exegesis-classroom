"use client";

import { useActionState } from "react";
import { login } from "@/app/actions/auth";
import { Honeypot } from "@/components/honeypot";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, {});

  return (
    <form action={formAction} className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Honeypot />
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <Field label="Email">
        <input className={inputClass} type="email" name="email" required autoComplete="email" />
      </Field>
      <Field label="Password">
        <input className={inputClass} type="password" name="password" required autoComplete="current-password" />
      </Field>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Logging in…" : "Log in"}
      </Button>
    </form>
  );
}
