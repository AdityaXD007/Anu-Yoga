import { allClasses } from "@/data/classes";
import { answerPlaceholder } from "@/data/pricing";

export type EnquiryField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  /** A tall box over the full width, for longer text. */
  multiline?: boolean;
};

export type ClassPage = {
  title: string;
  /** Short text for search engines. */
  metaDescription: string;
  intro: string;
  photo: Photo;
  steps: {
    label: string;
    title: string;
    /** White on some pages, cream on the others. */
    onWhite?: boolean;
    items: {
      title: string;
      description: string;
      link?: { label: string; href: string };
    }[];
  };
  why: { title: string; description: string; photo: Photo };
  questions?: {
    label: string;
    title: string;
    items: { question: string; answer: string }[];
  };
  /** Classes arranged by enquiry have a form. The others link to booking. */
  enquiry?: { title: string; fields: EnquiryField[] };
  /** Title of the last section. */
  closingTitle: string;
};

type Photo = { image: string; alt: string; imagePosition?: string };

/** Reuses the photo, description and crop of a card on the Classes page. */
function photoOf(href: string): Photo {
  const item = allClasses.find((yogaClass) => yogaClass.href === href);
  if (!item) throw new Error(`No class with the address ${href}`);
  return { image: item.image, alt: item.alt, imagePosition: item.imagePosition };
}

const photos = {
  virtual: photoOf("/classes/virtual"),
  private: photoOf("/classes/private"),
  hatha: photoOf("/classes/hatha"),
  vinyasa: photoOf("/classes/vinyasa"),
  stretch: photoOf("/classes/stretch"),
  yin: photoOf("/classes/yin"),
  corporate: photoOf("/classes/corporate"),
  kidsFamily: photoOf("/classes/kids-family"),
};

const fullName: EnquiryField = {
  name: "name",
  label: "Full Name",
  autoComplete: "name",
  required: true,
};
const email: EnquiryField = {
  name: "email",
  label: "Email Address",
  type: "email",
  autoComplete: "email",
  required: true,
};
const phone: EnquiryField = {
  name: "phone",
  label: "Phone Number",
  type: "tel",
  autoComplete: "tel",
};
const details: EnquiryField = {
  name: "details",
  label: "Additional Details",
  multiline: true,
};

export const virtualPage: ClassPage = {
  title: "Practice with us from anywhere",
  metaDescription:
    "Join live yoga classes on Zoom from home, streamed from the AnuYoga studio in Nepal. See how to reserve a place and set up your practice space.",
  intro: "Join a live Zoom class streamed from our Nepal studio.",
  photo: photos.virtual,
  steps: {
    label: "Online · All levels",
    title: "How virtual classes work",
    onWhite: true,
    items: [
      {
        title: "Reserve a place",
        description: "Use the studio’s booking page to reserve an online class.",
      },
      {
        title: "Find your Zoom link",
        description:
          "Use the Join Virtual Class button in your confirmation email or open My Schedule.",
      },
      {
        title: "Set up your practice space",
        description:
          "Set out your mat and props. The meeting opens 10 minutes before class.",
      },
    ],
  },
  why: {
    title: "Less travel, more time to practice",
    description: "Keep up your routine from home while joining the studio live.",
    photo: photos.hatha,
  },
  questions: {
    label: "Using Zoom",
    title: "Virtual class questions",
    items: [
      { question: "Where is my join link?", answer: answerPlaceholder },
      { question: "What should I bring?", answer: answerPlaceholder },
      { question: "What if I join late?", answer: answerPlaceholder },
    ],
  },
  closingTitle: "Make time for your practice",
};

export const privatePage: ClassPage = {
  title: "Private Yoga Classes",
  metaDescription:
    "Private yoga at AnuYoga in Nepal: one-to-one sessions, private groups and Reformer Pilates, shaped around your experience and goals.",
  intro:
    "Work with a teacher one-to-one or share a private session with your own group.",
  photo: photos.private,
  steps: {
    label: "Personalised · By enquiry",
    title: "Choose a private session",
    onWhite: true,
    items: [
      {
        title: "One-to-one yoga",
        description:
          "Ask for guidance on alignment, mobility or building a practice at your pace.",
      },
      {
        title: "Private group yoga",
        description: "Book a shared session for friends, family or a small group.",
      },
      {
        title: "Private Reformer Pilates",
        description: "Enquire about an individual Reformer session with a teacher.",
      },
      {
        title: "Corporate sessions",
        description: "Plan a dedicated session around your team’s needs.",
        link: { label: "Explore corporate yoga", href: "/classes/corporate" },
      },
    ],
  },
  why: {
    title: "A practice shaped around you",
    description:
      "Tell us about your experience and goals so we can help you find the right session.",
    photo: photos.virtual,
  },
  enquiry: {
    title: "Private session enquiry",
    fields: [
      fullName,
      email,
      phone,
      { name: "sessionType", label: "Session Type" },
      details,
    ],
  },
  closingTitle: "Let’s find the right session",
};

export const hathaPage: ClassPage = {
  title: "Hatha Yoga",
  metaDescription:
    "Hatha Yoga at AnuYoga in Nepal: a steady, beginner-friendly class with time to explore each posture and connect it with the breath.",
  intro:
    "A steady, beginner-friendly class that gives you time to explore each posture and connect it with the breath.",
  photo: photos.hatha,
  steps: {
    label: "Steady · Beginner-friendly",
    title: "What to expect",
    items: [
      {
        title: "A slower pace",
        description:
          "Work through foundational postures with time for alignment and adjustments.",
      },
      {
        title: "Beginner-friendly teaching",
        description:
          "Let your teacher know you are new, or ask for an option that suits your body.",
      },
      {
        title: "What to expect",
        description:
          "Orient to your breath, move through accessible postures and finish with quiet relaxation.",
      },
    ],
  },
  why: {
    title: "Build a steady foundation",
    description:
      "Practise balance and strength, notice how you move and grow more confident on the mat.",
    photo: photos.hatha,
  },
  closingTitle: "Make time for Hatha Yoga",
};

export const vinyasaPage: ClassPage = {
  title: "Vinyasa Yoga",
  metaDescription:
    "Vinyasa Yoga at AnuYoga in Nepal: an energising flow that links breath and movement, for students with some yoga experience.",
  intro:
    "An energising flow that links breath and movement. Open to students with some yoga experience.",
  photo: photos.vinyasa,
  steps: {
    label: "Flow · Open level",
    title: "What to expect",
    items: [
      {
        title: "Move with your breath",
        description:
          "Flow from posture to posture, with options to pause, rest and rejoin when ready.",
      },
      {
        title: "An open-level flow",
        description:
          "Teachers offer options, but this faster-paced class is not recommended for complete beginners.",
      },
      {
        title: "Heated classes",
        description:
          "If a class is listed as heated, check the current timetable for details before booking.",
      },
    ],
  },
  why: {
    title: "Find focus through movement",
    description:
      "Build coordination and strength, then take time for a cool-down and savasana.",
    photo: photos.vinyasa,
  },
  closingTitle: "Make time for Vinyasa Yoga",
};

export const stretchPage: ClassPage = {
  title: "Stretch Yoga",
  metaDescription:
    "Stretch Yoga at AnuYoga in Nepal: a gentle, unhurried class for flexibility and mobility, open to all levels.",
  intro:
    "Take a gentler approach to flexibility and mobility with purposeful, unhurried stretches.",
  photo: photos.stretch,
  steps: {
    label: "Gentle · All levels",
    title: "What to expect",
    items: [
      {
        title: "Gentle stretching",
        description: "Work at a comfortable range without forcing a posture.",
      },
      {
        title: "Mobility and flexibility",
        description:
          "Explore movement through common areas of tightness, including hips and shoulders.",
      },
      {
        title: "What to expect",
        description:
          "Move gradually, take breaks as needed and use props for support.",
      },
    ],
  },
  why: {
    title: "Make movement feel easier",
    description:
      "Regular practice can help you explore your range of motion and become more aware of tension.",
    photo: photos.stretch,
  },
  closingTitle: "Make time for Stretch Yoga",
};

export const yinPage: ClassPage = {
  title: "Yin Yoga",
  metaDescription:
    "Yin Yoga at AnuYoga in Nepal: slow down in supported poses held for longer, with time for stillness and relaxation. Open to all levels.",
  intro:
    "Slow down in supported poses and notice what changes when you give yourself time to be still.",
  // The Yin photo has no people in it, so the resting pose is used at the top.
  photo: photos.private,
  steps: {
    label: "Stillness · All levels",
    title: "What to expect",
    items: [
      {
        title: "A slower pace",
        description:
          "Settle into shapes and hold them for longer without forcing your range.",
      },
      {
        title: "Relaxation and stillness",
        description:
          "Use bolsters and blankets for support and bring attention back to your breath.",
      },
      {
        title: "Yin and sound bath",
        description:
          "Look for separately listed sessions that pair a slow practice with sound bowls.",
      },
    ],
  },
  why: {
    title: "Trade effort for attention",
    description:
      "Take time to rest, listen to your body and let your breathing settle.",
    photo: photos.yin,
  },
  closingTitle: "Make time for Yin Yoga",
};

export const corporatePage: ClassPage = {
  title: "Corporate Yoga Classes",
  metaDescription:
    "Corporate yoga with AnuYoga in Nepal: accessible sessions for teams, on-site or in the studio, to move, breathe and take a break together.",
  intro: "Give colleagues a chance to move, breathe and take a break together.",
  photo: photos.corporate,
  steps: {
    label: "Teams · By enquiry",
    title: "Yoga for your team",
    items: [
      {
        title: "Workplace wellness",
        description:
          "Build a regular movement break or add a session to a team wellbeing event.",
      },
      {
        title: "Private sessions for teams",
        description:
          "Choose an accessible practice shaped around your group’s experience.",
      },
      {
        title: "On-site or in the studio",
        description:
          "Discuss your space, group size and preference with the studio.",
      },
    ],
  },
  why: {
    title: "A pause in the workday",
    description:
      "Bring colleagues together through accessible movement, breath and time away from their desks.",
    photo: photos.corporate,
  },
  enquiry: {
    title: "Corporate wellness enquiry",
    fields: [
      fullName,
      { ...email, label: "Work Email" },
      { name: "organisation", label: "Organisation", autoComplete: "organization" },
      { name: "teamSize", label: "Team Size" },
      { name: "message", label: "Message", multiline: true },
    ],
  },
  closingTitle: "Let’s find the right session",
};

export const kidsFamilyPage: ClassPage = {
  title: "Kids Yoga and Family Yoga",
  metaDescription:
    "Kids yoga for ages 6–12 and family yoga at AnuYoga in Nepal: playful movement, breathing and games for children and the people who care for them.",
  intro: "Playful yoga in Nepal for children and the people who care for them.",
  photo: photos.kidsFamily,
  steps: {
    label: "Families · By enquiry",
    title: "Yoga for children and families",
    items: [
      {
        title: "Kids yoga · ages 6–12",
        description:
          "Studio classes introduce postures, breathing and relaxation through games.",
      },
      {
        title: "Family yoga",
        description:
          "Practise together through games, individual and partner poses. Ask about park or Zoom sessions.",
      },
      {
        title: "Parent participation",
        description:
          "Join the practice, share a quiet moment and try activities you can repeat together at home.",
      },
    ],
  },
  why: {
    title: "Build skills through play",
    description:
      "Explore balance, flexibility, focus and patience in a welcoming setting.",
    photo: photos.kidsFamily,
  },
  enquiry: {
    title: "Kids and family registration enquiry",
    fields: [
      { ...fullName, label: "Parent or Carer Name" },
      email,
      phone,
      { name: "childrensAges", label: "Children’s Ages" },
      details,
    ],
  },
  closingTitle: "Let’s find the right session",
};
