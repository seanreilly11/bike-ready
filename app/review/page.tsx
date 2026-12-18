"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Question } from "@/types";
import { useAuth } from "@/hooks/useAuth";
import { useProgress } from "@/hooks/useProgress";
import { useAnalytics } from "@/hooks/useAnalytics";
import { useScrollToTopOn } from "@/hooks/useScrollToTopOn";
import { useUIStore } from "@/stores/uiStore";
import { X, Check, ChevronRight, ArrowLeft } from "lucide-react";
import AppShell from "@/components/layout/AppShell";
import QuestionCard from "@/components/questions/QuestionCard";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import PageBanner from "@/components/layout/PageBanner";
import UnlockCard from "@/components/layout/UnlockCard";
import modules from "@/data/modules";
import { useQuestions } from "@/hooks/useQuestions";
import { PREMIUM_ENABLED } from "@/lib/config";

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

// Review is premium. Free users see what is waiting for them (counts per
// module, no question text) and the unlock card; nothing is blurred.
function FreeReviewScreen() {
  const progress = useProgress();
  const openGate = useUIStore((s) => s.openGate);
  const mistakes = progress.getReviewQueue();
  const byModule = modules
    .map((mod) => ({ mod, count: mistakes.filter((q) => q.module === mod.id).length }))
    .filter((g) => g.count > 0);

  return (
    <AppShell wrongCount={mistakes.length}>
      <main className="min-h-dvh bg-stone-50">
        <div className="max-w-2xl mx-auto px-5 py-6 lg:py-10">
          <PageBanner
            title="Review"
            subtitle="Every question you get wrong lands here. Answer it right and it leaves the list."
          />
          {byModule.length > 0 ? (
            <>
              <p className="text-sm text-stone-900 mb-3">
                {plural(mistakes.length, "mistake", "mistakes")} waiting for you
              </p>
              <ul className="border-t border-stone-200 mb-8 [&>li:last-child]:border-b-0">
                {byModule.map(({ mod, count }) => (
                  <li
                    key={mod.id}
                    className="flex items-center justify-between py-3 border-b border-stone-200 text-sm"
                  >
                    <span className="text-stone-900">{mod.title}</span>
                    <span className="font-mono text-xs text-red-dark tabular-nums">
                      {count} to fix
                    </span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-stone-600 mb-8">
              No mistakes yet. Answer questions in the modules and anything you
              get wrong will wait here.
            </p>
          )}
          <UnlockCard
            feature="Review"
            title="Review is part of the full course"
            comingSoonTitle="Review is coming soon"
            comingSoon={!PREMIUM_ENABLED}
            onUnlock={() => openGate()}
          />
        </div>
      </main>
    </AppShell>
  );
}

export default function ReviewPage() {
  const router = useRouter();
  const { isPremium, isLoading: isAuthLoading } = useAuth();
  const progress = useProgress();
  const { track } = useAnalytics();
  const { allQuestions } = useQuestions();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState(false);
  const topRef = useScrollToTopOn(activeId);

  const queue = progress.getReviewQueue();

  const hadItemsRef = useRef(queue.length > 0);
  const questionShownAt = useRef<number>(0);

  useEffect(() => {
    if (queue.length > 0) {
      hadItemsRef.current = true;
    }
  });

  useEffect(() => {
    if (queue.length === 0 && !activeId && hadItemsRef.current) {
      track("review_cleared", {});
    }
  }, [queue.length, activeId, track]);

  useEffect(() => {
    questionShownAt.current = Date.now();
  }, [activeId]);

  if (isAuthLoading) {
    return (
      <AppShell wrongCount={0}>
        <main className="min-h-dvh bg-stone-50" />
      </AppShell>
    );
  }
  if (!PREMIUM_ENABLED || !isPremium) {
    return <FreeReviewScreen />;
  }

  // Look up from allQuestions (not queue) so the card stays mounted after a correct
  // answer removes the question from the queue before React commits hasAnswered=true.
  const activeQ = activeId
    ? (allQuestions.find((q) => q.id === activeId) ?? null)
    : null;

  function openQuestion(id: string, position: number) {
    const question = allQuestions.find((q) => q.id === id);
    if (question) {
      track("review_question_opened", {
        question_id: question.id,
        module: question.module,
        position,
      });
    }
    setActiveId(id);
    setHasAnswered(false);
  }

  function backToList() {
    setActiveId(null);
    setHasAnswered(false);
  }

  async function handleAnswer(q: Question, correct: boolean) {
    setHasAnswered(true);
    await progress.recordAnswer(q.id, correct);
    await track("question_answered", {
      question_id: q.id,
      module: q.module,
      skill: q.skill,
      difficulty: q.difficulty,
      time_to_answer_ms: Date.now() - questionShownAt.current,
      correct,
      context: "review",
    });
  }

  if (queue.length === 0 && !activeId) {
    return (
      <AppShell wrongCount={0}>
        <main className="min-h-dvh bg-stone-50">
          <div className="max-w-2xl mx-auto px-5 py-10 lg:py-16">
            <div className="text-center animate-fade-up">
              <div className="flex justify-center mb-4">
                <span className="size-12 rounded-full bg-green-light flex items-center justify-center">
                  <Check size={24} className="text-green-dark" aria-hidden="true" />
                </span>
              </div>
              <h1 className="font-display font-semibold text-2xl text-stone-900 tracking-tight mb-2">
                {progress.getTotalSeen() > 0 ? "All cleared" : "Nothing to review yet"}
              </h1>
              <p className="text-stone-600 text-sm leading-relaxed max-w-sm mx-auto mb-6">
                Any question you get wrong in the modules lands here, so you can
                try it again until it sticks.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button variant="primary" size="lg" onClick={() => router.push("/learn")}>
                  Back to practice
                </Button>
                <Button variant="secondary" size="lg" onClick={() => router.push("/test")}>
                  Take the test
                </Button>
              </div>
            </div>
          </div>
        </main>
      </AppShell>
    );
  }

  const byModule = modules
    .map((mod) => ({
      mod,
      questions: queue.filter((q) => q.module === mod.id),
    }))
    .filter((g) => g.questions.length > 0);

  const nextInModule = activeQ
    ? (queue.find((q) => q.module === activeQ.module && q.id !== activeQ.id) ?? null)
    : null;

  return (
    <AppShell wrongCount={queue.length}>
      <main className="min-h-dvh bg-stone-50">
        {/* Clears the 56px nav when opening a question scrolls here */}
        <div ref={topRef} className="max-w-2xl mx-auto px-5 py-6 lg:py-10 scroll-mt-20">
          {activeQ ? (
            <div>
              <button
                onClick={backToList}
                className="text-sm text-stone-400 hover:text-stone-900 mb-4 focus-visible:outline-none cursor-pointer py-2 -my-2 inline-flex items-center gap-1"
              >
                <ArrowLeft size={16} aria-hidden="true" /> Back to list
              </button>
              <QuestionCard
                key={activeQ.id}
                question={activeQ}
                onAnswer={(_optionId, correct) => handleAnswer(activeQ, correct)}
                answered={false}
                selectedId={null}
                hideCorrect={false}
              />
              {hasAnswered && (
                <div className="mt-4 flex flex-col gap-3">
                  {nextInModule && (
                    <Button
                      variant="primary"
                      size="lg"
                      full
                      onClick={() => openQuestion(nextInModule.id, queue.indexOf(nextInModule))}
                    >
                      Next question
                    </Button>
                  )}
                  <Button variant="secondary" size="lg" full onClick={backToList}>
                    Back to review
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <>
              <PageBanner
                title="Review"
                subtitle="Answer a question right and it leaves the list."
                right={
                  <span className="font-mono text-xs text-red-dark tabular-nums">
                    {plural(queue.length, "mistake", "mistakes")} to fix
                  </span>
                }
              />

              {byModule.map(({ mod, questions }, gi) => (
                <div
                  key={mod.id}
                  className="mb-6 animate-fade-up"
                  style={{ animationDelay: `${gi * 80}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="font-display font-semibold text-sm text-stone-900">
                      {mod.title}
                    </h2>
                    <span className="ml-auto font-mono text-xs text-red-dark tabular-nums">
                      {questions.length} to fix
                    </span>
                  </div>
                  <div className="flex flex-col gap-3">
                    {questions.map((q) => (
                      <button
                        key={q.id}
                        onClick={() => openQuestion(q.id, queue.indexOf(q))}
                        className={[
                          "group w-full text-left bg-white border border-stone-200 rounded-lg px-4 py-3 flex items-start gap-3 cursor-pointer",
                          "hover:border-stone-400 transition-colors duration-200",
                          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange focus-visible:ring-offset-2",
                        ].join(" ")}
                      >
                        <span className="flex-none mt-0.5 size-7 rounded-full bg-red-light text-red-dark flex items-center justify-center">
                          <X size={16} aria-hidden="true" />
                        </span>
                        <span className="flex-1 min-w-0">
                          <span className="block text-sm font-medium text-stone-900 leading-snug line-clamp-2">
                            {q.prompt}
                          </span>
                          <span className="flex items-center gap-2 mt-2 flex-wrap">
                            <span className="font-mono text-xs text-stone-400">{q.skill}</span>
                            <Badge variant={q.difficulty} label={q.difficulty} />
                          </span>
                        </span>
                        <ChevronRight
                          size={16}
                          className="flex-none mt-1 text-stone-400 group-hover:text-orange transition-colors duration-200"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ))}

            </>
          )}
        </div>
      </main>
    </AppShell>
  );
}
