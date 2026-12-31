import { email, fullName, phone, type EnquiryField } from "@/data/formFields";
import { site } from "@/data/site";

export type ContactCard = {
  title: string;
  text: string;
  /** Empty while the real detail is missing in data/site.ts. */
  links: { label: string; href: string }[];
};

const phoneDigits = site.phone?.replace(/\D/g, "");

export const contactCards: ContactCard[] = [
  {
    title: "Email",
    text: site.email ?? "[Studio email]",
    links: site.email
      ? [{ label: "Email the studio", href: `mailto:${site.email}` }]
      : [],
  },
  {
    title: "Phone and WhatsApp",
    text: site.phone ?? "[Studio phone]",
    // Write the number in data/site.ts with its country code, for WhatsApp.
    links: phoneDigits
      ? [
          { label: "Call the studio", href: `tel:+${phoneDigits}` },
          { label: "Open WhatsApp", href: `https://wa.me/${phoneDigits}` },
        ]
      : [],
  },
  {
    title: "Studio address",
    text: site.address,
    links: site.directions ? [{ label: "Directions", href: site.directions }] : [],
  },
];

export const contactFields: EnquiryField[] = [
  fullName,
  email,
  phone,
  {
    name: "subject",
    label: "Subject",
    options: [
      "Class bookings",
      "Pricing and memberships",
      "Private sessions",
      "General enquiry",
    ],
    required: true,
  },
  { name: "message", label: "Message", multiline: true, required: true },
];

/** Only the profiles that have a real address in data/site.ts. */
export const socialButtons = [
  { label: "Instagram", href: site.instagram },
  { label: "Facebook", href: site.facebook },
].filter((item): item is { label: string; href: string } => item.href !== null);
