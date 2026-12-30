// PLACEHOLDERS: the timetable has no real classes yet.
// To add real ones, give each day its own list in "week" below, for example:
//   { short: "Mon", name: "Monday", classes: [{ name: "Hatha Yoga", ... }] }
export type ScheduledClass = {
  name: string;
  time: string;
  /** Shown under the class name, separated by "/". */
  details: string[];
};

export type Day = { short: string; name: string; classes: ScheduledClass[] };

const sampleClasses: ScheduledClass[] = [
  {
    name: "Hatha Yoga",
    time: "Time · Duration",
    details: ["Instructor name", "In studio", "Sample row"],
  },
  {
    name: "Vinyasa Yoga",
    time: "Time · Duration",
    details: ["Instructor name", "Online", "Sample row"],
  },
  {
    name: "Yin Yoga",
    time: "Time · Duration",
    details: ["Instructor name", "In studio", "Sample row"],
  },
];

export const week: Day[] = [
  { short: "Mon", name: "Monday", classes: sampleClasses },
  { short: "Tue", name: "Tuesday", classes: sampleClasses },
  { short: "Wed", name: "Wednesday", classes: sampleClasses },
  { short: "Thu", name: "Thursday", classes: sampleClasses },
  { short: "Fri", name: "Friday", classes: sampleClasses },
  { short: "Sat", name: "Saturday", classes: sampleClasses },
  { short: "Sun", name: "Sunday", classes: sampleClasses },
];
