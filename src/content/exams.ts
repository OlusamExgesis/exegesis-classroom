import type { PartContent } from "./types";

export type Exam = PartContent["exam"];

export type ExamTheme = {
  label: string;
  mark: string;
  tagline: string;
  gradient: string;
  ring: string;
  chip: string;
};

export const examThemes: Record<Exam, ExamTheme> = {
  GENERAL: {
    label: "Exam guidance",
    mark: "EAEC",
    tagline: "Choose and plan your exam",
    gradient: "from-red-600 to-rose-800",
    ring: "ring-red-200",
    chip: "bg-red-50 text-red-700",
  },
  DET: {
    label: "Duolingo English Test",
    mark: "DET",
    tagline: "Adaptive, one hour, at home",
    gradient: "from-emerald-500 to-green-700",
    ring: "ring-emerald-200",
    chip: "bg-emerald-50 text-emerald-700",
  },
  IELTS: {
    label: "IELTS",
    mark: "IELTS",
    tagline: "Academic & General Training",
    gradient: "from-red-500 to-orange-700",
    ring: "ring-orange-200",
    chip: "bg-orange-50 text-orange-700",
  },
  TOEFL: {
    label: "TOEFL iBT",
    mark: "TOEFL",
    tagline: "Academic English, integrated tasks",
    gradient: "from-sky-500 to-blue-800",
    ring: "ring-sky-200",
    chip: "bg-sky-50 text-sky-700",
  },
  CELPIP: {
    label: "CELPIP",
    mark: "CELPIP",
    tagline: "Canadian English, computer delivered",
    gradient: "from-violet-500 to-purple-800",
    ring: "ring-violet-200",
    chip: "bg-violet-50 text-violet-700",
  },
  GRE: {
    label: "GRE",
    mark: "GRE",
    tagline: "Verbal, Quantitative, Analytical Writing",
    gradient: "from-amber-500 to-yellow-700",
    ring: "ring-amber-200",
    chip: "bg-amber-50 text-amber-800",
  },
  SKILLS: {
    label: "Core skills",
    mark: "SKILLS",
    tagline: "Vocabulary, grammar, speaking, writing",
    gradient: "from-teal-500 to-cyan-800",
    ring: "ring-teal-200",
    chip: "bg-teal-50 text-teal-700",
  },
  MOCK: {
    label: "Mock examinations",
    mark: "MOCK",
    tagline: "Full timed tests with answer keys",
    gradient: "from-slate-600 to-slate-900",
    ring: "ring-slate-300",
    chip: "bg-slate-100 text-slate-700",
  },
};

export function getExamTheme(exam: string): ExamTheme {
  return examThemes[exam as Exam] ?? examThemes.GENERAL;
}
