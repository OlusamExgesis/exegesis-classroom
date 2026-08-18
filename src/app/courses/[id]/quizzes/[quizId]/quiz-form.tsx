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
      <Card>
        <p className="text-sm text-slate-700">
          This is a timed test: {timeLimit} minutes for {questions.length} questions. The clock starts when you
          begin and your answers are submitted automatically when it runs out.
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
        <div className="sticky top-2 z-10 rounded-lg border border-indigo-200 bg-white px-4 py-2 text-sm font-medium text-indigo-700 shadow-sm">
          Time remaining: {formatTime(Math.max(remaining, 0))}
        </div>
      ) : null}
      <input type="hidden" name="quizId" value={quizId} />
      {expired ? <input type="hidden" name="timeExpired" value="1" /> : null}

      {questions.map((question, index) => (
        <Card key={question.id}>
          <p className="font-medium text-slate-800">
            {index + 1}. {question.prompt}
          </p>
          <div className="mt-3 space-y-2">
            {question.options.map((option, optionIndex) => (
              <label key={optionIndex} className="flex items-start gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name={`question-${question.id}`}
                  value={optionIndex}
                  required={!expired}
                  className="mt-1"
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
