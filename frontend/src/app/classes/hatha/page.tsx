import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { hathaPage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Hatha Yoga",
  description: hathaPage.metaDescription,
};

export default function HathaPage() {
  return <ClassDetail page={hathaPage} />;
}
