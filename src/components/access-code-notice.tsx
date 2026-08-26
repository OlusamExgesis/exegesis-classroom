import Image from "next/image";

export function AccessCodeNotice() {
  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <Image
        src="/access-code.png"
        alt="Reach out to Exegesis Adullam Educational Consult on WhatsApp 07018655255 or email exegesisadullam@gmail.com for your access code before you sign up."
        width={1122}
        height={1402}
        className="h-auto w-full rounded-2xl"
        priority
      />
      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        <a
          href="https://wa.me/2347018655255"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-green-700"
        >
          WhatsApp 070 1865 5255
        </a>
        <a
          href="mailto:exegesisadullam@gmail.com"
          className="rounded-xl bg-orange-600 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-700"
        >
          exegesisadullam@gmail.com
        </a>
      </div>
    </aside>
  );
}
