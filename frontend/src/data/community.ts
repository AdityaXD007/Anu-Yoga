import { photoOf } from "@/data/classPages";

export const communityHero = photoOf("/classes/virtual");

export const waysToGetTogether = [
  {
    title: "Events and workshops",
    description:
      "Follow the studio for upcoming workshops, wellbeing events and class updates.",
    tone: "cream" as const,
  },
  {
    title: "Group activities",
    description:
      "Spend time together through group practice and family-friendly sessions.",
  },
  {
    title: "Giving back",
    description:
      "Read about our free family yoga initiative and register for updates.",
    link: { label: "Pay it forward", href: "/pay-it-forward" },
  },
];

/** "Moments from our community". Each photo opens the gallery. */
export const communityPhotos = [
  photoOf("/classes/virtual"),
  {
    image: "/images/community/studio-friends.jpg",
    alt: "Four people laughing and talking together in the studio",
    imagePosition: "50% 0%",
  },
  photoOf("/classes/kids-family"),
];
