import type { Metadata } from "next";
import { ArticleBrowser } from "@/components/blog/ArticleBrowser";
import { IntroSection } from "@/components/ui/IntroSection";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read the AnuYoga blog: articles about yoga, mindfulness, fitness and wellbeing, with guidance for your next class in Nepal.",
};

export default function BlogPage() {
  return (
    <>
      <IntroSection
        label={site.location}
        title="The AnuYoga Blog"
        description="Read about yoga, mindfulness, fitness and wellbeing, with guidance for your next class."
      />
      <section className="container-page py-14 md:py-19">
        <ArticleBrowser />
      </section>
    </>
  );
}
