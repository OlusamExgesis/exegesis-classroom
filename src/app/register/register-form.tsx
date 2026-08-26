"use client";

import { useActionState } from "react";
import { register } from "@/app/actions/auth";
import { Honeypot } from "@/components/honeypot";
import { Alert, Button, Field, inputClass } from "@/components/ui";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, {});

  return (
    <form action={formAction} className="mt-6 space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <Honeypot />
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      <Field label="Full name">
        <input className={inputClass} name="name" required autoComplete="name" />
      </Field>
      <Field label="Email">
        <input className={inputClass} type="email" name="email" required autoComplete="email" />
      </Field>
      <Field label="Password">
        <input className={inputClass} type="password" name="password" required minLength={10} autoComplete="new-password" />
        <p className="mt-1 text-xs text-slate-500">At least 10 characters, with upper and lower case letters and a number.</p>
      </Field>
      <Field label="Access code">
        <input className={inputClass} name="accessCode" required autoComplete="off" />
        <p className="mt-1 text-xs text-slate-500">Issued by Exegesis Adullam Educational Consult.</p>
      </Field>
      <p className="text-xs text-slate-500">
        We will email you a confirmation link — your classes unlock once you click it.
      </p>
      <Button type="submit" disabled={pending} className="w-full">
        {pending ? "Creating account…" : "Create account"}
      </Button>
    </form>
  );
}
