import type { Metadata } from "next";
import Image from "next/image";
import "./globals.css";
import { Nav } from "@/components/nav";

export const metadata: Metadata = {
  title: "Exegesis Adullam Educational Consult — International Exam Preparation Classroom",
  description:
    "Practical preparation for the Duolingo English Test, IELTS, TOEFL iBT, CELPIP and GRE: strategies, model answers, practice exercises, mock tests and certificates.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="brand-surface min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Nav />
        <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">{children}</main>
        <footer className="mt-16 border-t border-slate-200 bg-white">
          <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 text-xs text-slate-500 sm:grid-cols-[auto,1fr] sm:px-6">
            <Image src="/logo.png" alt="" width={56} height={56} className="h-14 w-14 object-contain" />
            <div>
              <p className="text-sm font-bold uppercase tracking-wide text-slate-800">
                Exegesis Adullam Educational Consult
              </p>
              <p className="mt-1">
                International English &amp; Graduate Exam Preparation · DET • IELTS • TOEFL • CELPIP • GRE
              </p>
              <p className="mt-3 max-w-3xl leading-relaxed">
                Exam formats and scoring rules change. Always confirm the current structure and score requirements
                with the official test provider and with the institution receiving your scores before you register.
              </p>
              <p className="mt-3">
                © {new Date().getFullYear()} Exegesis Adullam Educational Consult. All rights reserved. Course
                materials, practice questions and model answers are proprietary and may not be copied, redistributed
                or republished without written permission.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
