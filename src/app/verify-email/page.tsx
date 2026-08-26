import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { Alert } from "@/components/ui";
import { ResendForm } from "./resend-form";

export default async function VerifyEmailPage({
  searchParams,
}: {
  searchParams: Promise<{ email?: string; status?: string }>;
}) {
  const { email, status } = await searchParams;
  const user = await getCurrentUser();
  if (user?.emailVerified) redirect("/dashboard");

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto h-16 w-16 object-contain" />
      <h1 className="mt-4 text-center text-2xl font-bold text-slate-900">Confirm your email</h1>
      <p className="mt-2 text-center text-sm text-slate-600">
        We sent a confirmation link{email ? ` to ${email}` : ""}. Click it to activate your account — classes stay
        locked until your email is confirmed.
      </p>

      {status === "invalid" ? (
        <div className="mt-5">
          <Alert tone="error">That confirmation link is invalid or has expired. Request a new one below.</Alert>
        </div>
      ) : null}

      <ResendForm email={email ?? user?.email ?? ""} />

      <p className="mt-5 text-center text-sm text-slate-600">
        Already confirmed?{" "}
        <Link href="/login" className="font-medium text-red-700 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
