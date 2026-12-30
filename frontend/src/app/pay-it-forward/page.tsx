import type { Metadata } from "next";
import { ComingSoon } from "@/components/ui/ComingSoon";

export const metadata: Metadata = { title: "Pay It Forward" };

export default function PayItForwardPage() {
  return <ComingSoon title="Pay It Forward" />;
}
