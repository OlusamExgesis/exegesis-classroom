"use client";

import { useActionState } from "react";
import { register } from "@/app/actions/auth";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, {});

  return (
    <form action={formAction} className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <Field label="Full name">
        <input className={inputClass} name="name" required autoComplete="name" />
      </Field>
      <Field label="Email">
        <input className={inputClass} type="email" name="email" required autoComplete="email" />
      </Field>
      <Field label="Password">
        <input className={inputClass} type="password" name="password" required minLength={8} autoComplete="new-password" />
      </Field>
      <Field label="I am a">
        <select className={inputClass} name="role" defaultValue="STUDENT">
          <option value="STUDENT">Student</option>
          <option value="TEACHER">Teacher</option>
        </select>
      </Field>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
