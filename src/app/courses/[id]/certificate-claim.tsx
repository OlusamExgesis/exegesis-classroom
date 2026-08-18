"use client";

import Link from "next/link";
import { useActionState } from "react";
import { claimCertificate } from "@/app/actions/course";
import { Alert, Button } from "@/components/ui";

export function CertificateClaim({
  courseId,
  eligible,
  reference,
}: {
  courseId: string;
  eligible: boolean;
  reference: string | null;
}) {
  const [state, formAction, pending] = useActionState(claimCertificate, {});

  if (reference) {
    return (
      <p className="text-sm text-slate-700">
        Certificate issued ({reference}).{" "}
        <Link href="/achievements" className="font-medium text-indigo-700 hover:underline">
          View it on your achievements page
        </Link>
        .
      </p>
    );
  }

  return (
    <form action={formAction} className="space-y-3">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state.message ? <Alert tone="success">{state.message}</Alert> : null}
      <input type="hidden" name="courseId" value={courseId} />
      <Button type="submit" disabled={pending || !eligible}>
        {pending ? "Issuing…" : "Claim certificate"}
      </Button>
      {!eligible ? (
        <p className="text-xs text-slate-500">
          Complete every lesson, attempt every quiz and average at least 70% to unlock your certificate.
        </p>
      ) : null}
    </form>
  );
}
