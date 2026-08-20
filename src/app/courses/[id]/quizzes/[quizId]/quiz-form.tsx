"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { submitQuiz } from "@/app/actions/course";
import { Alert, Button, Card } from "@/components/ui";

type Question = { id: string; prompt: string; options: string[] };

function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${(seconds % 60).toString().padStart(2, "0")}`;
}

export function QuizForm({
  quizId,
  questions,
  timeLimit,
}: {
  quizId: string;
  questions: Question[];
  timeLimit: number | null;
}) {
  const [state, formAction, pending] = useActionState(submitQuiz, {});
  const [remaining, setRemaining] = useState(timeLimit === null ? null : timeLimit * 60);
  const [started, setStarted] = useState(timeLimit === null);
  const [expired, setExpired] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!started || remaining === null || state.message) return;
    if (remaining <= 0) {
      setExpired(true);
      return;
    }
    const timer = setTimeout(() => setRemaining((value) => (value === null ? null : value - 1)), 1000);
    return () => clearTimeout(timer);
  }, [started, remaining, state.message]);

  useEffect(() => {
    if (expired) formRef.current?.requestSubmit();
  }, [expired]);

  if (timeLimit !== null && !started) {
    return (
      <Card className="border-red-100 bg-gradient-to-br from-red-50/70 to-amber-50/50">
        <p className="text-sm leading-relaxed text-slate-700">
          This is a timed test: <strong>{timeLimit} minutes</strong> for {questions.length} questions. The clock
          starts when you begin and your answers are submitted automatically when it runs out.
        </p>
        <div className="mt-4">
          <Button type="button" onClick={() => setStarted(true)}>
            Start timed test
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="space-y-4">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state.message ? <Alert tone="success">{state.message}</Alert> : null}
      {remaining !== null && !state.message ? (
        <div className="sticky top-20 z-20 flex items-center justify-between rounded-2xl border border-red-200 bg-white px-5 py-3 text-sm font-bold text-red-700 shadow-md">
          <span>Time remaining</span>
          <span className="tabular-nums">{formatTime(Math.max(remaining, 0))}</span>
        </div>
      ) : null}
      <input type="hidden" name="quizId" value={quizId} />
      {expired ? <input type="hidden" name="timeExpired" value="1" /> : null}

      {questions.map((question, index) => (
        <Card key={question.id}>
          <p className="flex gap-3 font-semibold text-slate-800">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-50 text-xs font-bold text-red-700">
              {index + 1}
            </span>
            {question.prompt}
          </p>
          <div className="mt-4 space-y-2">
            {question.options.map((option, optionIndex) => (
              <label
                key={optionIndex}
                className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 transition hover:border-red-300 hover:bg-red-50/40"
              >
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={optionIndex}
                  required={!expired}
                  className="mt-0.5 accent-red-600"
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </Card>
      ))}

      <Button type="submit" disabled={pending}>
        {pending ? "Submitting…" : "Submit answers"}
      </Button>
    </form>
  );
}
