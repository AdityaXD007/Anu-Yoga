import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { virtualPage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Virtual Yoga Classes",
  description: virtualPage.metaDescription,
};

export default function VirtualPage() {
  return <ClassDetail page={virtualPage} />;
}
