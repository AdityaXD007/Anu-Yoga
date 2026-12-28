import { Classes } from "@/components/home/Classes";
import { Community } from "@/components/home/Community";
import { Contact } from "@/components/home/Contact";
import { Gallery } from "@/components/home/Gallery";
import { Hero } from "@/components/home/Hero";
import { Newsletter } from "@/components/home/Newsletter";
import { Notices } from "@/components/home/Notices";
import { Practice } from "@/components/home/Practice";
import { Teachers } from "@/components/home/Teachers";
import { Testimonials } from "@/components/home/Testimonials";
import { Welcome } from "@/components/home/Welcome";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <Community />
      <Practice />
      <Classes />
      <Teachers />
      <Notices />
      <Testimonials />
      <Gallery />
      <Newsletter />
      <Contact />
    </>
  );
}
