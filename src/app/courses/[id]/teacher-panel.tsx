"use client";

import { useActionState, useState } from "react";
import { createAssignment, createLesson, createQuiz } from "@/app/actions/course";
import { Alert, Button, Card, Field, inputClass } from "@/components/ui";

type Tab = "lesson" | "quiz" | "assignment";

export function TeacherPanel({ courseId }: { courseId: string }) {
  const [tab, setTab] = useState<Tab>("lesson");

  return (
    <section>
      <h2 className="mb-3 text-lg font-medium">Add course content</h2>
      <div className="mb-3 flex gap-2 text-sm">
        {(["lesson", "quiz", "assignment"] as Tab[]).map((value) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={`rounded-lg border px-3 py-1.5 capitalize ${
              tab === value ? "border-indigo-600 bg-indigo-600 text-white" : "border-slate-300 text-slate-700"
            }`}
          >
            {value}
          </button>
        ))}
      </div>
      <Card>
        {tab === "lesson" ? <LessonForm courseId={courseId} /> : null}
        {tab === "quiz" ? <QuizForm courseId={courseId} /> : null}
        {tab === "assignment" ? <AssignmentForm courseId={courseId} /> : null}
      </Card>
    </section>
  );
}

function Status({ state }: { state: { error?: string; message?: string } }) {
  if (state.error) return <Alert tone="error">{state.error}</Alert>;
  if (state.message) return <Alert tone="success">{state.message}</Alert>;
  return null;
}

function LessonForm({ courseId }: { courseId: string }) {
  const [state, formAction, pending] = useActionState(createLesson, {});

  return (
    <form action={formAction} className="space-y-4">
      <Status state={state} />
      <input type="hidden" name="courseId" value={courseId} />
      <Field label="Lesson title">
        <input className={inputClass} name="title" required />
      </Field>
      <Field label="Lesson content">
        <textarea className={inputClass} name="content" rows={6} required />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add lesson"}
      </Button>
    </form>
  );
}

function AssignmentForm({ courseId }: { courseId: string }) {
  const [state, formAction, pending] = useActionState(createAssignment, {});

  return (
    <form action={formAction} className="space-y-4">
      <Status state={state} />
      <input type="hidden" name="courseId" value={courseId} />
      <Field label="Assignment title">
        <input className={inputClass} name="title" required />
      </Field>
      <Field label="Instructions">
        <textarea className={inputClass} name="instructions" rows={5} required />
      </Field>
      <Field label="Due date (optional)">
        <input className={inputClass} type="date" name="dueAt" />
      </Field>
      <Button type="submit" disabled={pending}>
        {pending ? "Saving…" : "Add assignment"}
      </Button>
    </form>
  );
}

function QuizForm({ courseId }: { courseId: string }) {
  const [state, formAction, pending] = useActionState(createQuiz, {});
  const [questionCount, setQuestionCount] = useState(1);

  return (
    <form action={formAction} className="space-y-5">
      <Status state={state} />
      <input type="hidden" name="courseId" value={courseId} />
      <Field label="Quiz title">
        <input className={inputClass} name="title" required />
      </Field>

      {Array.from({ length: questionCount }, (_, i) => (
        <fieldset key={i} className="space-y-3 rounded-lg border border-slate-200 p-4">
          <legend className="px-1 text-sm font-medium text-slate-700">Question {i + 1}</legend>
          <Field label="Prompt">
            <input className={inputClass} name={`prompt-${i}`} required />
          </Field>
          <div className="grid gap-3 sm:grid-cols-2">
            {[0, 1, 2, 3].map((j) => (
              <Field key={j} label={`Option ${j + 1}${j < 2 ? "" : " (optional)"}`}>
                <input className={inputClass} name={`option-${i}-${j}`} required={j < 2} />
              </Field>
            ))}
          </div>
          <Field label="Correct option">
            <select className={inputClass} name={`correct-${i}`} defaultValue="0">
              {[0, 1, 2, 3].map((j) => (
                <option key={j} value={j}>
                  Option {j + 1}
                </option>
              ))}
            </select>
          </Field>
        </fieldset>
      ))}

      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setQuestionCount((count) => count + 1)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100"
        >
          Add question
        </button>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Create quiz"}
        </Button>
      </div>
    </form>
  );
}
