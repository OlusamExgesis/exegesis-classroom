export type Resource = {
  title: string;
  url: string;
};

export type LessonContent = {
  slug: string;
  title: string;
  summary: string;
  objectives: string[];
  videos: Resource[];
  content: string;
};

export type QuestionContent = {
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export type QuizContent = {
  slug: string;
  title: string;
  description: string;
  timeLimit?: number;
  questions: QuestionContent[];
};

export type AssignmentContent = {
  slug: string;
  title: string;
  instructions: string;
  modelAnswer: string;
};

export type PartContent = {
  slug: string;
  part: number;
  exam: "GENERAL" | "DET" | "IELTS" | "TOEFL" | "CELPIP" | "GRE" | "SKILLS" | "MOCK";
  title: string;
  description: string;
  outcomes: string[];
  lessons: LessonContent[];
  quizzes: QuizContent[];
  assignments: AssignmentContent[];
};
