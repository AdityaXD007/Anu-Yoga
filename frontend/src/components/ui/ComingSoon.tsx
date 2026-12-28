import { ButtonLink } from "@/components/ui/Button";

/** Shown by every page that is not built yet. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <section className="container-page section-space">
      <p className="label text-forest">Coming soon</p>
      <h1 className="mt-4 text-section">{title}</h1>
      <p className="mt-5 max-w-xl">
        We are still working on this page. Please check back soon.
      </p>
      <ButtonLink href="/" className="mt-8">
        Back to home
      </ButtonLink>
    </section>
  );
}
