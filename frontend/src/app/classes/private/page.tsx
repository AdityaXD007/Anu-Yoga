import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { privatePage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Private Yoga Classes",
  description: privatePage.metaDescription,
};

export default function PrivatePage() {
  return <ClassDetail page={privatePage} />;
}
