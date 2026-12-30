import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { stretchPage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Stretch Yoga",
  description: stretchPage.metaDescription,
};

export default function StretchPage() {
  return <ClassDetail page={stretchPage} />;
}
