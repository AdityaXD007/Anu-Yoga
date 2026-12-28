import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Yin Yoga" };

export default function YinPage() {
  return <ComingSoon title="Yin Yoga" />;
}
