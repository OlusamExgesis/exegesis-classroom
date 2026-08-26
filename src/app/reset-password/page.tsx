import Image from "next/image";
import Link from "next/link";
import { ResetForm } from "./reset-form";

export default async function ResetPasswordPage({
  searchParams,
}: {
  searchParams: Promise<{ token?: string }>;
}) {
  const { token } = await searchParams;

  return (
    <div className="mx-auto max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <Image src="/logo.png" alt="" width={64} height={64} className="mx-auto h-16 w-16 object-contain" />
      <h1 className="mt-4 text-center text-2xl font-bold text-slate-900">Choose a new password</h1>
      <p className="mt-1 text-center text-sm text-slate-600">
        Reset links expire one hour after they are sent.
      </p>
      <ResetForm token={token ?? ""} />
      <p className="mt-5 text-center text-sm text-slate-600">
        Need a new link?{" "}
        <Link href="/forgot-password" className="font-medium text-red-700 hover:underline">
          Request one
        </Link>
      </p>
    </div>
  );
}
