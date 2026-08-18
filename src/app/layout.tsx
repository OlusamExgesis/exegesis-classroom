import type { Metadata } from "next";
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
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        <Nav />
        <main className="mx-auto max-w-5xl px-4 py-8">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl px-4 py-6 text-xs text-slate-500">
            <p className="font-medium text-slate-700">EXEGESIS ADULLAM EDUCATIONAL CONSULT</p>
            <p className="mt-1">International English &amp; Graduate Exam Preparation · DET • IELTS • TOEFL • CELPIP • GRE</p>
            <p className="mt-2">
              Exam formats and scoring rules change. Always confirm the current structure and score requirements
              with the official test provider and with the institution receiving your scores before you register.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
