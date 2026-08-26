import Image from "next/image";
import Link from "next/link";
import { ForgotForm } from "./forgot-form";

export default function ForgotPasswordPage() {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto h-16 w-16 object-contain" />
      <h1 className="mt-4 text-center text-2xl font-bold text-slate-900">Forgot your password?</h1>
      <p className="mt-1 text-center text-sm text-slate-600">
        Enter your email and we will send you a link to choose a new one.
      </p>
      <ForgotForm />
      <p className="mt-5 text-center text-sm text-slate-600">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-red-700 hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
