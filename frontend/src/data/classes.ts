export type YogaClass = {
  name: string;
  tag: string;
  description: string;
  detail: string;
  href: string;
  image: string;
  alt: string;
  /** Which part of the photo stays visible when it is cropped. */
  imagePosition?: string;
  /** Classes arranged by enquiry: "Book Now" opens the class page. */
  byEnquiry?: boolean;
};

// These three classes are on the homepage and on the Classes page. Their text
// is written once here; each page adds its own photo.
const hatha = {
  name: "Hatha Yoga",
  tag: "Steady · Beginner-friendly",
  description:
    "Explore foundational postures, alignment and breath at an unhurried pace.",
  detail: "Build confidence, stability and body awareness.",
  href: "/classes/hatha",
};
const vinyasa = {
  name: "Vinyasa Yoga",
  tag: "Flow · Open level",
  description: "Link movement and breath in a dynamic, flowing sequence.",
  detail: "Develop strength, coordination and focus.",
  href: "/classes/vinyasa",
};
const yin = {
  name: "Yin Yoga",
  tag: "Stillness · All levels",
  description: "Settle into supported poses held for longer periods.",
  detail: "Slow down, notice your breath and unwind.",
  href: "/classes/yin",
};

/** The three classes on the homepage. */
export const yogaClasses: YogaClass[] = [
  {
    ...hatha,
    image: "/images/classes/yoga-welcome.jpg",
    alt: "Woman seated cross-legged, stretching one arm overhead",
  },
  {
    ...vinyasa,
    image: "/images/classes/yoga-class.jpg",
    alt: "Group holding a lunge with arms raised in a bright studio",
  },
  {
    ...yin,
    // TODO: replace with a photo of a Yin class.
    image: "/images/gallery/studio-interior.jpg",
    alt: "Yoga mats with bolsters and cork blocks laid out in the studio",
  },
];

/** All eight classes on the Classes page. */
export const allClasses: YogaClass[] = [
  {
    name: "Virtual Yoga Classes",
    tag: "Online · All levels",
    description: "Practice live with the studio from home.",
    detail: "Keep your practice going wherever you are.",
    href: "/classes/virtual",
    image: "/images/classes/virtual.jpg",
    alt: "Four people practising different yoga poses in a bright studio",
    imagePosition: "50% 15%",
  },
  {
    name: "Private Yoga Classes",
    tag: "Personalised · By enquiry",
    description: "One-to-one and small group sessions shaped around your needs.",
    detail: "Work at your own pace with individual guidance.",
    href: "/classes/private",
    image: "/images/classes/private.jpg",
    alt: "Woman resting on her back over a bolster, covered with a blanket",
    imagePosition: "50% 50%",
    byEnquiry: true,
  },
  {
    ...hatha,
    image: "/images/classes/hatha.jpg",
    alt: "Woman in Warrior pose with both arms stretched out",
    imagePosition: "50% 5%",
  },
  {
    ...vinyasa,
    image: "/images/classes/vinyasa.jpg",
    alt: "Woman in a low lunge, reaching both arms up",
    imagePosition: "50% 0%",
  },
  {
    name: "Stretch Yoga",
    tag: "Gentle · All levels",
    description:
      "Move gently through stretches that support flexibility and mobility.",
    detail: "Make space for easier, more comfortable movement.",
    href: "/classes/stretch",
    image: "/images/classes/stretch.jpg",
    alt: "Woman seated cross-legged in a side stretch",
    imagePosition: "50% 15%",
  },
  {
    ...yin,
    image: "/images/classes/yin.jpg",
    alt: "Singing bowls, bolsters and blankets in a candlelit studio",
    imagePosition: "50% 55%",
  },
  {
    name: "Corporate Yoga Classes",
    tag: "Teams · By enquiry",
    description: "Bring mindful movement into your workplace or meet at the studio.",
    detail: "Create space for colleagues to pause and reconnect.",
    href: "/classes/corporate",
    image: "/images/classes/corporate.jpg",
    alt: "Five colleagues in a seated side stretch in an office",
    imagePosition: "50% 20%",
    byEnquiry: true,
  },
  {
    name: "Kids Yoga and Family Yoga",
    tag: "Families · By enquiry",
    description: "Share playful movement, breathing and quiet moments as a family.",
    detail: "Explore balance, confidence and connection.",
    href: "/classes/kids-family",
    image: "/images/classes/kids-family.jpg",
    alt: "Woman and girl balancing in Tree pose side by side",
    imagePosition: "50% 3%",
    byEnquiry: true,
  },
];
