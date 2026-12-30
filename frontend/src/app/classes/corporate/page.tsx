import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { corporatePage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Corporate Yoga Classes",
  description: corporatePage.metaDescription,
};

export default function CorporatePage() {
  return <ClassDetail page={corporatePage} />;
}
