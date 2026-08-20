import type { PartContent } from "./types";
import { part01 } from "./part01";
import { part02 } from "./part02";
import { part03 } from "./part03";
import { part04 } from "./part04";
import { part05 } from "./part05";
import { part06 } from "./part06";
import { part07 } from "./part07";
import { part08 } from "./part08";
import { part09 } from "./part09";
import { part10 } from "./part10";
import { part11 } from "./part11";
import { part12 } from "./part12";
import { extraExercises } from "./extra-exercises";

const parts: PartContent[] = [
  part01,
  part02,
  part03,
  part04,
  part05,
  part06,
  part07,
  part08,
  part09,
  part10,
  part11,
  part12,
];

export const curriculum: PartContent[] = parts.map((part) => {
  const extra = extraExercises[part.slug];
  return extra ? { ...part, quizzes: [...part.quizzes, extra] } : part;
});

export const examLabels: Record<PartContent["exam"], string> = {
  GENERAL: "Exam guidance",
  DET: "Duolingo English Test",
  IELTS: "IELTS",
  TOEFL: "TOEFL iBT",
  CELPIP: "CELPIP",
  GRE: "GRE",
  SKILLS: "Core skills",
  MOCK: "Mock examinations",
};

export * from "./types";
