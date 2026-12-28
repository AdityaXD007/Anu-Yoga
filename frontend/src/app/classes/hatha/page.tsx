import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Hatha Yoga" };

export default function HathaPage() {
  return <ComingSoon title="Hatha Yoga" />;
}
