import type { Metadata } from "next";
import { ClassDetail } from "@/components/classes/ClassDetail";
import { vinyasaPage } from "@/data/classPages";

export const metadata: Metadata = {
  title: "Vinyasa Yoga",
  description: vinyasaPage.metaDescription,
};

export default function VinyasaPage() {
  return <ClassDetail page={vinyasaPage} />;
}
