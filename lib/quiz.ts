import { allSigns, findTopic, type Sign } from "@/data/signs";

export const MIXED = "mixed";
const MIXED_LENGTH = 10;
const OPTION_COUNT = 4;

export type Question = {
  kind: "word" | "sign"; // what the learner picks
  answer: Sign;
  options: Sign[];
};

export const shuffle = <T,>(items: T[]): T[] => {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const poolFor = (topicId: string) =>
  topicId === MIXED ? allSigns : (findTopic(topicId)?.signs ?? []);

export const quizLength = (topicId: string) =>
  topicId === MIXED ? MIXED_LENGTH : poolFor(topicId).length;

export function buildQuiz(topicId: string): Question[] {
  const pool = poolFor(topicId);
  return shuffle(pool)
    .slice(0, quizLength(topicId))
    .map((answer, i) => {
      const others = shuffle(pool.filter((s) => s.id !== answer.id));
      return {
        kind: i % 2 === 0 ? "word" : "sign",
        answer,
        options: shuffle([answer, ...others.slice(0, OPTION_COUNT - 1)]),
      };
    });
}
