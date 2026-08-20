import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto h-16 w-16 object-contain" />
      <h1 className="mt-4 text-center text-2xl font-bold text-slate-900">Log in</h1>
      <p className="mt-1 text-center text-sm text-slate-600">Welcome back — pick up where you left off.</p>
      <LoginForm />
      <p className="mt-5 text-center text-sm text-slate-600">
        No account yet?{" "}
        <Link href="/register" className="font-medium text-red-700 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
