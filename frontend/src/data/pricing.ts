// PLACEHOLDERS: replace each "price" with the real amount, for example "NPR 500",
// and each "answer" with the studio's real answer.
export type Plan = {
  label: string;
  name: string;
  description: string;
  price: string;
  link: { label: string; href: string };
  tone?: "mist" | "cream";
};

const pricePlaceholder = "NPR [Editable price field]";
export const answerPlaceholder = "Answer to be added by the studio.";

const purchaseLink = { label: "View purchase options", href: "/book" };
const enquiryLink = { label: "Enquire about pricing", href: "/contact" };

export const plans: Plan[] = [
  {
    label: "Start here",
    name: "New student offer",
    description: "A way to try the studio and find the right class for you.",
    price: pricePlaceholder,
    link: purchaseLink,
    tone: "mist",
  },
  {
    label: "Plan 02",
    name: "Single class",
    description: "For a one-off visit or when you need flexibility.",
    price: pricePlaceholder,
    link: purchaseLink,
  },
  {
    label: "Plan 03",
    name: "Class pass",
    description: "A prepaid option for several visits. Check validity in the store.",
    price: pricePlaceholder,
    link: purchaseLink,
  },
  {
    label: "Plan 04",
    name: "Membership",
    description:
      "For regular practice. Confirm commitment and inclusions before purchase.",
    price: pricePlaceholder,
    link: purchaseLink,
  },
  {
    label: "Plan 05",
    name: "Private sessions",
    description: "Rates depend on the type of session and group size.",
    price: pricePlaceholder,
    link: enquiryLink,
  },
  {
    label: "Plan 06",
    name: "Kids & family yoga",
    description: "Contact the studio for programme and session pricing.",
    price: pricePlaceholder,
    link: enquiryLink,
    tone: "cream",
  },
];

export const pricingQuestions = [
  { question: "When does my pass expire?", answer: answerPlaceholder },
  { question: "Can I freeze a membership?", answer: answerPlaceholder },
  { question: "Can I book before purchasing?", answer: answerPlaceholder },
];
