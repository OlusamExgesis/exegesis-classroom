import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { LoginForm } from "./login-form";

export default async function LoginPage() {
  if (await getCurrentUser()) redirect("/dashboard");

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-2xl font-semibold">Log in</h1>
      <p className="mt-1 text-sm text-slate-600">Welcome back — pick up where you left off.</p>
      <LoginForm />
      <p className="mt-4 text-sm text-slate-600">
        No account yet?{" "}
        <Link href="/register" className="font-medium text-indigo-700 hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
