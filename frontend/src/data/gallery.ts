import { photoOf } from "@/data/classPages";

export const galleryPhotos = [
  {
    image: "/images/gallery/studio-interior.jpg",
    alt: "Sunlit yoga studio with mats, bolsters and plants",
  },
  {
    image: "/images/classes/yoga-class.jpg",
    alt: "Students practising a lunge together",
  },
  {
    image: "/images/classes/yoga-welcome.jpg",
    alt: "Woman in a seated side stretch on a yoga mat",
  },
];

export type GalleryPhoto = {
  title: string;
  image: string;
  alt: string;
  /** Which part of the photo stays visible when it is cropped. */
  imagePosition?: string;
  /** Height on the desktop page, where every photo is 386px wide. */
  height: number;
};

export const studioRoom = {
  image: "/images/gallery/studio-room.jpg",
  alt: "Yoga studio with shelves of rolled mats, plants and a bolster on a mat",
};

/** The Gallery page, in reading order. */
export const studioPhotos: GalleryPhoto[] = [
  { title: "Studio interior", ...studioRoom, height: 316 },
  { title: "Yoga class", ...photoOf("/classes/virtual"), height: 234 },
  {
    title: "Teacher portrait",
    image: "/images/teachers/teacher-03.jpg",
    alt: "Teacher in an olive T-shirt sitting cross-legged on a mat",
    imagePosition: "50% 0%",
    height: 265,
  },
  {
    title: "Community event",
    image: "/images/community/studio-friends.jpg",
    alt: "Four people laughing and talking together in the studio",
    imagePosition: "50% 0%",
    height: 220,
  },
  {
    title: "Workshop",
    image: "/images/how-to-book/step-6.jpg",
    alt: "Teacher greeting four students who have arrived with their yoga mats",
    // This photo is very wide: show the teacher and the student beside her.
    imagePosition: "68% 50%",
    height: 285,
  },
  {
    title: "Studio details",
    image: "/images/testimonials-studio.jpg",
    alt: "Sunlit studio with yoga mats, bolsters and plants, and mountains outside the windows",
    height: 244,
  },
  { title: "Family yoga", ...photoOf("/classes/kids-family"), height: 250 },
  { title: "Group practice", ...photoOf("/classes/hatha"), height: 225 },
];
