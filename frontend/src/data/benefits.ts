export type BenefitIconName =
  | "balance"
  | "strength"
  | "heart"
  | "breath"
  | "focus"
  | "moon";

export const benefits: {
  title: string;
  description: string;
  icon: BenefitIconName;
}[] = [
  {
    title: "Physical wellbeing",
    description: "Explore balance, body awareness and coordination.",
    icon: "balance",
  },
  {
    title: "Flexibility and strength",
    description:
      "Practise a comfortable range of motion and build strength at your pace.",
    icon: "strength",
  },
  {
    title: "Mental wellbeing",
    description: "Use breathing and movement to make space for how you feel.",
    icon: "heart",
  },
  {
    title: "Stress reduction",
    description: "Pause and settle the breath during an unhurried class.",
    icon: "breath",
  },
  {
    title: "Mindfulness and concentration",
    description: "Bring your attention back to movement and breathing.",
    icon: "focus",
  },
  {
    title: "Better sleep habits",
    description: "A quiet evening sequence may help you wind down.",
    icon: "moon",
  },
];
