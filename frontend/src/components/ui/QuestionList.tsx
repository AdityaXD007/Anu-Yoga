"use client";

import { useId, useState } from "react";

type Question = { question: string; answer: string };

type QuestionListProps = {
  questions: Question[];
  /** Rows 8px apart instead of 12px, with a light green hover. For long lists. */
  compact?: boolean;
};

/** Rows that open to show an answer. Several can be open at once. */
export function QuestionList({ questions, compact = false }: QuestionListProps) {
  return (
    <ul className={compact ? "space-y-2" : "space-y-3"}>
      {questions.map((item) => (
        <QuestionRow key={item.question} compact={compact} {...item} />
      ))}
    </ul>
  );
}

function QuestionRow({ question, answer, compact }: Question & { compact: boolean }) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <li className="rounded-card border border-line bg-white transition-colors duration-200 hover:border-sage">
      <h3 className="font-sans">
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={id}
          onClick={() => setIsOpen(!isOpen)}
          className={`flex min-h-[54px] w-full items-center justify-between gap-4 px-[18px] py-3 rounded-card text-left text-sm leading-5 font-semibold text-ink focus-visible:-outline-offset-2 ${
            compact ? "transition-colors duration-200 hover:bg-mist" : ""
          }`}
        >
          {question}
          <svg
            viewBox="0 0 12 12"
            stroke="currentColor"
            strokeLinecap="round"
            aria-hidden="true"
            className="mr-0.5 size-3 shrink-0 text-forest"
          >
            <path d="M1 6h10" />
            {/* The upright line shrinks away, so the plus becomes a minus. */}
            <path
              d="M6 1v10"
              className={`origin-center transition-transform duration-200 ${isOpen ? "scale-y-0" : ""}`}
            />
          </svg>
        </button>
      </h3>
      {/* Growing a grid row from 0fr to 1fr animates to the answer's own height. */}
      <div
        id={id}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ${
          isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-[18px] pb-4 text-sm leading-[22px]">{answer}</p>
        </div>
      </div>
    </li>
  );
}
