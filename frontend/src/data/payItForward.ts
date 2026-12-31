import {
  additionalDetails,
  email,
  phone,
  type EnquiryField,
} from "@/data/formFields";

export const familyYogaCards = [
  {
    title: "Free family yoga",
    description:
      "Outdoor sessions are typically held in local parks. Register to hear about upcoming events.",
    tone: "cream" as const,
  },
  {
    title: "A shared practice",
    description:
      "Parents and children can spend time together, learn simple breathing techniques and play through movement.",
  },
];

export const registrationFields: EnquiryField[] = [
  {
    name: "firstName",
    label: "First Name",
    autoComplete: "given-name",
    required: true,
  },
  {
    name: "lastName",
    label: "Last Name",
    autoComplete: "family-name",
    required: true,
  },
  { ...email, label: "Email" },
  { ...phone, label: "Mobile Number" },
  { name: "familyMembers", label: "Number of Family Members", wholeNumber: true },
  { name: "childrensAges", label: "Children’s Ages" },
  additionalDetails,
];
