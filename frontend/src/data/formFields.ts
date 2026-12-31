export type EnquiryField = {
  name: string;
  label: string;
  type?: "text" | "email" | "tel";
  autoComplete?: string;
  required?: boolean;
  /** Accepts only 1, 2, 3... and opens the number keyboard on phones. */
  wholeNumber?: boolean;
  /** Shows a dropdown with these choices. */
  options?: string[];
  /** A tall box over the full width, for longer text. */
  multiline?: boolean;
  /** One line over the full width. */
  wide?: boolean;
};

/** Fields that several forms share. */
export const fullName: EnquiryField = {
  name: "name",
  label: "Full Name",
  autoComplete: "name",
  required: true,
};

export const email: EnquiryField = {
  name: "email",
  label: "Email Address",
  type: "email",
  autoComplete: "email",
  required: true,
};

export const phone: EnquiryField = {
  name: "phone",
  label: "Phone Number",
  type: "tel",
  autoComplete: "tel",
};

export const additionalDetails: EnquiryField = {
  name: "details",
  label: "Additional Details",
  multiline: true,
};
