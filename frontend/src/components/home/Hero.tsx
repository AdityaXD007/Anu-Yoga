import Image from "next/image";
import { HeroVideo } from "@/components/home/HeroVideo";
import { ButtonLink } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="hero-size relative flex overflow-hidden bg-cream md:items-center">
      <HeroVideo>
        <Image
          src="/images/hero/hero-poster.jpg"
          alt=""
          fill
          sizes="(max-width: 767px) 797px, (max-width: 1280px) 1280px, 100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover"
        />
      </HeroVideo>
      <div className="hero-overlay" />

      <div className="container-page relative z-10 px-5 pt-62 pb-18 md:px-6 md:py-8">
        <div className="md:max-w-[min(50%,37.5rem)]">
          <p className="label text-ink">Nepal / Yoga for every body</p>
          <h1 className="mt-4 text-hero leading-[1.05] whitespace-nowrap">
            Find Your Balance.
            <br />
            Discover Your Peace.
          </h1>
          <p className="mt-5 max-w-[28.75rem] text-[1.0625rem] leading-[1.6] text-ink lg:text-lg lg:leading-[1.6]">
            A welcoming yoga studio in Nepal. Move with intention, breathe a little
            deeper and take your practice at your own pace.
          </p>
          <div className="mt-8 flex flex-col gap-3 md:flex-row">
            <ButtonLink href="/classes" className="md:max-lg:px-4">
              Explore Our Classes
            </ButtonLink>
            <ButtonLink href="/book" variant="light" className="md:max-lg:px-4">
              Book a Class
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
