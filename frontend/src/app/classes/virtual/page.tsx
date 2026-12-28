import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Virtual Yoga Classes" };

export default function VirtualClassesPage() {
  return <ComingSoon title="Virtual Yoga Classes" />;
}
