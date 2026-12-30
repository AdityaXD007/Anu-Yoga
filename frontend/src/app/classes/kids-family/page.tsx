import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { kidsFamilyPage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Kids Yoga and Family Yoga",
  description: kidsFamilyPage.metaDescription,
};

export default function KidsFamilyPage() {
  return <ClassDetail page={kidsFamilyPage} />;
}
