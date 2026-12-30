import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Blog" };

export default function BlogPage() {
  return <ComingSoon title="Blog" />;
}
