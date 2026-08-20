import { getExamTheme } from "@/content/exams";

const sizes = {
  sm: "h-10 w-10 text-[9px]",
  md: "h-14 w-14 text-[11px]",
  lg: "h-20 w-20 text-sm",
} as const;

export function ExamBadge({
  exam,
  part,
  size = "md",
}: {
  exam: string;
  part?: number;
  size?: keyof typeof sizes;
}) {
  const theme = getExamTheme(exam);

  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${theme.gradient} ${sizes[size]} font-bold uppercase tracking-tight text-white shadow-md ring-4 ${theme.ring}`}
    >
      <span className="px-1 text-center leading-none">{theme.mark}</span>
      {part ? (
        <span className="absolute -bottom-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white bg-white text-[10px] font-semibold text-slate-700 shadow">
          {part}
        </span>
      ) : null}
    </span>
  );
}

export function ExamChip({ exam }: { exam: string }) {
  const theme = getExamTheme(exam);
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide ${theme.chip}`}>
      {theme.label}
    </span>
  );
}
