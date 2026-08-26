import Image from "next/image";
import Link from "next/link";
import { getCurrentUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export async function Nav() {
  const user = await getCurrentUser();

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/85 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-3 leading-tight">
          <Image
            src="/logo.png"
            alt="Exegesis Adullam Educational Consult"
            width={48}
            height={48}
            priority
            className="h-12 w-12 object-contain"
          />
          <span>
            <span className="block text-sm font-bold uppercase tracking-wide text-red-700 sm:text-base">
              Exegesis Adullam Educational Consult
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
              DET • IELTS • TOEFL • CELPIP • GRE
            </span>
          </span>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium">
          {user ? (
            <>
              <Link href="/dashboard" className="hidden text-slate-600 transition hover:text-red-700 sm:inline">
                Dashboard
              </Link>
              <Link href="/courses" className="hidden text-slate-600 transition hover:text-red-700 sm:inline">
                Curriculum
              </Link>
              <Link href="/achievements" className="hidden text-slate-600 transition hover:text-red-700 sm:inline">
                Achievements
              </Link>
              {user.role === "TEACHER" ? (
                <Link href="/students" className="hidden text-slate-600 transition hover:text-red-700 sm:inline">
                  Students
                </Link>
              ) : null}
              <span className="hidden items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-600 lg:inline-flex">
                {user.name} · {user.role.toLowerCase()}
              </span>
              <form action={logout}>
                <button className="rounded-xl border border-slate-300 px-3.5 py-2 text-slate-700 transition hover:border-red-300 hover:text-red-700">
                  Log out
                </button>
              </form>
            </>
          ) : (
            <>
              <Link href="/login" className="text-slate-600 transition hover:text-red-700">
                Log in
              </Link>
              <Link
                href="/register"
                className="rounded-xl bg-gradient-to-r from-red-600 to-red-700 px-4 py-2 text-white shadow-sm transition hover:from-red-700 hover:to-red-800"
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
