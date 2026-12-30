import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Stretch Yoga" };

export default function StretchPage() {
  return <ComingSoon title="Stretch Yoga" />;
}
