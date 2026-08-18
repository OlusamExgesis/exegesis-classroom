"use client";

import { useActionState } from "react";
import { submitQuiz } from "@/app/actions/course";
import { Alert, Button, Card } from "@/components/ui";

type Question = { id: string; prompt: string; options: string[] };

export function QuizForm({ quizId, questions }: { quizId: string; questions: Question[] }) {
  const [state, formAction, pending] = useActionState(submitQuiz, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.error ? <Alert tone="error">{state.error}</Alert> : null}
      {state.message ? <Alert tone="success">{state.message}</Alert> : null}
      <input type="hidden" name="quizId" value={quizId} />

      {questions.map((question, index) => (
        <Card key={question.id}>
          <p className="font-medium text-slate-800">
            {index + 1}. {question.prompt}
          </p>
          <div className="mt-3 space-y-2">
            {question.options.map((option, optionIndex) => (
              <label key={optionIndex} className="flex items-center gap-2 text-sm text-slate-700">
                <input type="radio" name={`question-${question.id}`} value={optionIndex} required />
                {option}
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
