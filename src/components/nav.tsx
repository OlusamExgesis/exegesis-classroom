import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export async function Nav() {
  const user = await getCurrentUser();

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-3 leading-tight">
          <Image src="/logo.png" alt="Exegesis Adullam Educational Consult" width={44} height={44} priority />
          <span>
            <span className="block text-base font-semibold text-red-700">Exegesis Adullam Educational Consult</span>
            <span className="block text-xs text-slate-500">DET • IELTS • TOEFL • CELPIP • GRE</span>
          </span>
        </Link>
        <div className="flex items-center gap-4 text-sm">
          {user ? (
            <>
              <Link href="/dashboard" className="text-slate-700 hover:text-red-700">
                Dashboard
              </Link>
              <Link href="/courses" className="text-slate-700 hover:text-red-700">
                Curriculum
              </Link>
              <Link href="/achievements" className="text-slate-700 hover:text-red-700">
                Achievements
              </Link>
              <span className="hidden text-slate-500 sm:inline">
                {user.name} · {user.role.toLowerCase()}
              </span>
              <form action={logout}>
                <button className="rounded-lg border border-slate-300 px-3 py-1.5 text-slate-700 hover:bg-slate-100">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-700 hover:text-red-700">
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-lg bg-red-600 px-3 py-1.5 text-white hover:bg-red-700"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
