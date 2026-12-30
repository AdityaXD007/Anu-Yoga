import { email, fullName, phone, type EnquiryField } from "@/data/formFields";

// The three teachers on the homepage.
// PLACEHOLDERS: add real names and photos. Teachers 02 and 03 use a photo of
// the empty studio so that nobody is shown under the wrong name.
export const teachers = [
  {
    name: "Teacher 01",
    role: "Founder, yoga and Reformer Pilates teacher",
    image: "/images/teachers/yoga-teacher.jpg",
    alt: "Yoga teacher seated cross-legged and smiling in the studio",
    imagePosition: "50% 20%",
  },
  {
    name: "Teacher 02",
    role: "Yoga and sound bowls teacher",
    image: "/images/gallery/studio-interior.jpg",
    alt: "Studio with plants beside tall windows",
    imagePosition: "0% 50%",
  },
  {
    name: "Teacher 03",
    role: "Yoga and sound bowls teacher",
    image: "/images/gallery/studio-interior.jpg",
    alt: "Studio shelf with folded blankets and plants",
    imagePosition: "100% 50%",
  },
];

export type TeacherProfile = {
  name: string;
  role: string;
  shortBiography: string;
  qualifications: string;
  specialties: string[];
  fullBiography: string;
  image: string;
  alt: string;
  imagePosition: string;
};

// PLACEHOLDERS: the same for every teacher until the studio sends real text.
const toBeAdded = {
  shortBiography:
    "Add a short biography describing the teacher’s background, approach and classes.",
  qualifications: "[Add current teaching credentials and relevant training.]",
  fullBiography: "Full biography to be added.",
};

/** The seven teachers on the Teachers page. */
export const teacherProfiles: TeacherProfile[] = [
  {
    ...toBeAdded,
    name: "Teacher 01",
    role: "Founder · Registered yoga teacher",
    specialties: ["Hatha", "Vinyasa", "Kids yoga", "Reformer Pilates", "Sound"],
    image: "/images/teachers/teacher-01.jpg",
    alt: "Teacher in green yoga clothes standing in a sunny studio",
    imagePosition: "50% 0%",
  },
  {
    ...toBeAdded,
    name: "Teacher 02",
    role: "Certified yoga and sound bowls teacher",
    specialties: ["Hatha", "Vinyasa", "Breathwork", "Sound"],
    image: "/images/teachers/teacher-02.jpg",
    alt: "Smiling teacher in a white top beside shelves of mats and blankets",
    imagePosition: "50% 0%",
  },
  {
    ...toBeAdded,
    name: "Teacher 03",
    role: "Certified yoga and sound bowls teacher",
    specialties: ["Mindful practice", "Accessible yoga", "Sound"],
    image: "/images/teachers/teacher-03.jpg",
    alt: "Teacher in an olive T-shirt sitting cross-legged on a mat",
    imagePosition: "50% 0%",
  },
  {
    ...toBeAdded,
    name: "Teacher 04",
    role: "Certified yoga teacher",
    specialties: ["Mindfulness", "Breathwork", "Relaxation"],
    image: "/images/teachers/teacher-04.jpg",
    alt: "Smiling teacher in a cream top sitting cross-legged among plants",
    imagePosition: "50% 15%",
  },
  {
    ...toBeAdded,
    name: "Teacher 05",
    role: "Certified yoga teacher",
    specialties: ["Hatha", "Slow flow", "Yin"],
    image: "/images/teachers/teacher-05.jpg",
    alt: "Teacher in green yoga clothes standing with hands together",
    imagePosition: "50% 0%",
  },
  {
    ...toBeAdded,
    name: "Teacher 06",
    role: "Certified yoga teacher · Emotion Code therapist",
    specialties: ["Mobility", "Flexibility", "Breath"],
    image: "/images/teachers/teacher-06.jpg",
    alt: "Teacher with long braids sitting on a mat beside tall windows",
    imagePosition: "50% 45%",
  },
  {
    ...toBeAdded,
    name: "Teacher 07",
    role: "Certified yoga teacher · Retreat facilitator",
    specialties: ["Vinyasa", "Beginner guidance", "Meditation", "Retreats"],
    image: "/images/teachers/teacher-07.jpg",
    alt: "Smiling teacher in a cream top wearing long wooden beads",
    imagePosition: "50% 0%",
  },
];

export const workingTogether = [
  {
    title: "Teaching opportunities",
    description:
      "Tell us which classes you teach, when you’re available and what you would bring to the studio.",
  },
  {
    title: "Qualifications and expectations",
    description:
      "Share your yoga teaching credentials, specialties and relevant experience. We value clear guidance and thoughtful adaptations.",
  },
  {
    title: "A supportive studio",
    description:
      "Teach in a boutique environment that makes room for different bodies and levels of experience.",
  },
];

export const applicationFields: EnquiryField[] = [
  fullName,
  email,
  phone,
  { name: "qualifications", label: "Training and Qualifications" },
  { name: "experience", label: "Teaching Experience", multiline: true },
  { name: "availability", label: "Availability", wide: true },
];
