"use client";

import { useId, useState } from "react";
import { Arrow } from "@/components/ui/Arrow";

/** "Read more" button that opens the full biography below it. */
export function Biography({
  teacherName,
  text,
}: {
  teacherName: string;
  text: string;
}) {
  const id = useId();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-2.5">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={() => setIsOpen(!isOpen)}
        className="group inline-flex items-center gap-2.5 py-1 text-[0.8125rem] font-semibold text-forest max-md:min-h-11 pointer-coarse:min-h-11"
      >
        <span className="underline decoration-transparent underline-offset-4 transition-colors duration-200 group-hover:decoration-current">
          {isOpen ? "Show less" : "Read more"}
          <span className="sr-only">: {teacherName}</span>
        </span>
        {!isOpen && <Arrow />}
      </button>
      {/* Growing a grid row from 0fr to 1fr animates to the text's own height. */}
      <div
        id={id}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ${
          isOpen ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <p className="pt-2 text-[0.9375rem] leading-[23px]">{text}</p>
        </div>
      </div>
    </div>
  );
}
