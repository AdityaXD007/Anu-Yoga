"use client";

import { useState } from "react";
import { ClassRow } from "@/components/schedule/ClassRow";
import { week } from "@/data/schedule";

/** The seven day buttons, and the name and classes of the selected day. */
export function WeekPlanner() {
  const [selected, setSelected] = useState(0);
  const day = week[selected];

  return (
    <>
      {/* On phones this row scrolls sideways. Its padding keeps the focus
          outline from being cut off. */}
      <div
        role="group"
        aria-label="Choose a day"
        className="-mx-5 -my-2 mt-6 flex gap-2.5 overflow-x-auto px-5 py-2 md:mx-0 md:overflow-visible md:px-0"
      >
        {week.map((item, index) => (
          <button
            key={item.short}
            type="button"
            aria-label={item.name}
            aria-pressed={index === selected}
            onClick={() => setSelected(index)}
            className={`h-11 min-w-20 flex-1 rounded-card border text-[0.8125rem] font-semibold text-ink transition-colors duration-200 md:h-9 md:min-w-0 md:pointer-coarse:h-11 ${
              index === selected
                ? "border-sage bg-sage"
                : "border-line bg-white hover:border-line-active hover:bg-mist"
            }`}
          >
            {item.short}
          </button>
        ))}
      </div>

      {/* The key makes a new heading for each day, so every change fades in. */}
      <h3
        key={day.short}
        id="selected-day"
        className="mt-[34px] text-[2.125rem] transition-opacity duration-200 starting:opacity-0"
      >
        {day.name}
      </h3>
      <ul aria-labelledby="selected-day" className="mt-5 space-y-5 md:space-y-[34px]">
        {day.classes.map((item, index) => (
          <ClassRow key={index} item={item} />
        ))}
      </ul>
    </>
  );
}
