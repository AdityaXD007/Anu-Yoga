import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { yinPage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Yin Yoga",
  description: yinPage.metaDescription,
};

export default function YinPage() {
  return <ClassDetail page={yinPage} />;
}
