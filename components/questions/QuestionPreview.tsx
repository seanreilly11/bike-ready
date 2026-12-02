import { Check } from "lucide-react";
import type { Question } from "@/types";
import questionsData from "@/data/questions.json";
import modules from "@/data/modules";
import Badge from "@/components/ui/Badge";
import SignDisplay from "@/components/ui/SignDisplay";
import { optionStateClasses } from "./OptionButton";

// A static, already-answered question card used as the landing hero visual.
// Renders a real question from the bank so the hero shows the actual product.
const PREVIEW_ID = "signs_009";

const question = (questionsData as Question[]).find((q) => q.id === PREVIEW_ID);

export default function QuestionPreview() {
  if (!question) return null;
  const moduleTitle = modules.find((m) => m.id === question.module)?.title;

  return (
    <div
      aria-hidden="true"
      className="bg-white rounded-3xl p-4 shadow-xl shadow-stone-900/15 sm:p-5"
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="font-mono text-xs text-stone-400">{moduleTitle}</span>
        <Badge variant={question.difficulty} label={question.difficulty} />
      </div>

      {question.sign && <SignDisplay signId={question.sign} />}

      <p className="font-display text-base text-stone-900 leading-relaxed mb-3">
        {question.prompt}
      </p>

      <div className="flex flex-col gap-2 mb-3">
        {question.options.map((option) => {
          const correct = option.id === question.correct;
          return (
            <div
              key={option.id}
              className={[
                "flex items-center gap-3 rounded-lg border px-3 py-2 text-sm leading-snug",
                optionStateClasses[correct ? "correct" : "unselected-after-answer"],
              ].join(" ")}
            >
              <span className="font-mono text-xs uppercase text-stone-400 shrink-0 w-3">
                {option.id}
              </span>
              <span className="flex-1">{option.label}</span>
              {correct && <Check size={16} className="shrink-0" />}
            </div>
          );
        })}
      </div>

      <div className="rounded-lg bg-stone-100 px-3 py-2">
        <span className="font-mono text-xs text-stone-400 block mb-0.5">Rule</span>
        <p className="text-sm text-stone-600 leading-relaxed">
          {question.feedback.rule}
        </p>
      </div>
    </div>
  );
}
