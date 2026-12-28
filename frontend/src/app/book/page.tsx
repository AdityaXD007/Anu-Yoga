import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Book a Class" };

export default function BookPage() {
  return <ComingSoon title="Book a Class" />;
}
