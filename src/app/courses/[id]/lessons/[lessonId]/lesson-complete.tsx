"use client";

import { useTransition } from "react";
import { toggleLessonComplete } from "@/app/actions/course";

export function LessonCompleteButton({ lessonId, done }: { lessonId: string; done: boolean }) {
  const [pending, startTransition] = useTransition();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={() => startTransition(() => toggleLessonComplete(lessonId, !done))}
      className={`inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-medium transition disabled:opacity-60 ${
        done
          ? "border border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
    >
      {pending ? "Saving…" : done ? "Completed — mark as not done" : "Mark lesson complete"}
    </button>
  );
}
