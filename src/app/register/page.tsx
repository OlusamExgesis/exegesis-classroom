import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { AccessCodeNotice } from "@/components/access-code-notice";
import { RegisterForm } from "./register-form";

export default async function RegisterPage() {
  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <div className="mx-auto grid max-w-5xl items-start gap-8 lg:grid-cols-[minmax(0,28rem)_minmax(0,1fr)]">
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <Image
          src="/logo.png"
          alt=""
          width={64}
          height={64}
          className="mx-auto h-16 w-16 object-contain"
        />
        <h1 className="mt-4 text-center text-2xl font-bold text-slate-900">
          Create your account
        </h1>
        <p className="mt-1 text-center text-sm text-slate-600">
          Join as a student to take classes, or as a teacher to run them.
        </p>
        <RegisterForm />
        <p className="mt-5 text-center text-sm text-slate-600">
          Already registered?{" "}
          <Link
            href="/login"
            className="font-medium text-red-700 hover:underline"
          >
            Log in
          </Link>
        </p>
      </div>
      <AccessCodeNotice />
    </div>
  );
}
