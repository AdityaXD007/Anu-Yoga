import { photoOf } from "@/data/classPages";

export const topics = ["Yoga", "Mindfulness", "Fitness", "Wellness"] as const;
export type Topic = (typeof topics)[number];

type ArticlePhoto = {
  image: string;
  alt: string;
  /** Which part of the photo stays visible when it is cropped. */
  imagePosition?: string;
};

export type Article = {
  /** The last part of the address: /blog/slug */
  slug: string;
  title: string;
  topic: Topic;
  summary: string;
  author: string;
  date: string;
  photo: ArticlePhoto;
  /** Wide photo on the article page, when it is not the same as on the card. */
  widePhoto?: ArticlePhoto;
  /** TODO: add the full text. Until then the page says that it will follow. */
  fullText?: {
    readingTime: string;
    intro: string;
    sections: { heading: string; text: string }[];
  };
  /** Two articles to read next. */
  related: { slug: string; photo?: ArticlePhoto }[];
};

const author = "Studio editorial team";

const photos = {
  group: photoOf("/classes/virtual"),
  resting: photoOf("/classes/private"),
  warrior: photoOf("/classes/hatha"),
  lunge: photoOf("/classes/vinyasa"),
  sideStretch: photoOf("/classes/stretch"),
};

const slugs = {
  firstClass: "what-to-expect-from-your-first-class",
  morningEvening: "morning-vs-evening-yoga",
  tenReasons: "10-reasons-your-experience-may-look-different",
  lifestyle: "which-type-of-yoga-is-right-for-your-lifestyle",
  online: "why-more-people-are-choosing-yoga-classes-online",
  beginners: "a-beginners-guide-to-getting-started",
};

/**
 * Newest first. The first one is the featured article. The blog page shows
 * them all: add page numbers when there are more than 9.
 */
export const articles: Article[] = [
  {
    slug: slugs.firstClass,
    title: "Yoga Studio Nepal: What to Expect From Your First Class",
    topic: "Yoga",
    summary:
      "A look at class structure, what to bring and how to feel more at ease on your first visit.",
    author,
    date: "12 Dec 2026",
    photo: photos.sideStretch,
    widePhoto: photos.resting,
    fullText: {
      readingTime: "6 min read",
      intro:
        "Your first visit can feel easier when you know how the class is structured. Allow a little extra time to find the entrance, meet your teacher and get settled.",
      sections: [
        {
          heading: "Before you arrive",
          text: "Check the class level, book ahead and let the teacher know if you’re new. AnuYoga provides mats and props, so you can bring your own mat or use one at the studio.",
        },
        {
          heading: "During your first class",
          text: "Expect a combination of breathing, movement and relaxation. Listen to the instructions and take a break or ask about an option if a posture doesn’t feel comfortable.",
        },
        {
          heading: "After class",
          text: "Notice how you feel, ask the teacher any questions and give yourself time to find a style you enjoy. A steady Hatha or gentle stretch class is a good place to start.",
        },
      ],
    },
    // The design shows other photos here than on the blog page.
    related: [
      { slug: slugs.beginners, photo: photos.group },
      { slug: slugs.lifestyle, photo: photos.sideStretch },
    ],
  },
  {
    slug: slugs.morningEvening,
    title:
      "Morning vs Evening Yoga: Which Yoga Class Nepal Routine Works Best for You?",
    topic: "Fitness",
    summary: "Choosing a practice time that fits your schedule, energy and goals.",
    author,
    date: "12 Dec 2026",
    photo: photos.resting,
    related: [{ slug: slugs.lifestyle }, { slug: slugs.online }],
  },
  {
    slug: slugs.tenReasons,
    title:
      "10 Reasons Your Experience with a Yoga Class in Nepal May Look Different From Someone Else’s",
    topic: "Mindfulness",
    summary:
      "How expectations, energy levels and the room itself can shape the way a class feels.",
    author,
    date: "9 Nov 2026",
    photo: photos.lunge,
    related: [{ slug: slugs.firstClass }, { slug: slugs.lifestyle }],
  },
  {
    slug: slugs.lifestyle,
    title: "Yoga Class in Nepal: Which Type of Yoga Is Right for Your Lifestyle?",
    topic: "Wellness",
    summary: "Compare what slower, flowing and more restorative practices offer.",
    author,
    date: "9 Nov 2026",
    photo: photos.group,
    related: [{ slug: slugs.online }, { slug: slugs.morningEvening }],
  },
  {
    slug: slugs.online,
    title:
      "No Commute, No Pressure: Why More People Are Choosing Yoga Classes online",
    topic: "Wellness",
    summary: "How practicing at home can make yoga easier to fit around a full week.",
    author,
    date: "10 Sep 2026",
    photo: photos.sideStretch,
    related: [{ slug: slugs.lifestyle }, { slug: slugs.morningEvening }],
  },
  {
    slug: slugs.beginners,
    title:
      "Yoga Class Nepal: A Beginner’s Guide to Getting Started Without Feeling Overwhelmed",
    topic: "Yoga",
    summary: "Small steps to find a beginner-friendly teacher and build confidence.",
    author,
    date: "10 Sep 2026",
    photo: photos.warrior,
    related: [{ slug: slugs.firstClass }, { slug: slugs.lifestyle }],
  },
];

export function findArticle(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}
