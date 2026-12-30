type PageHeadingProps = {
  label: React.ReactNode;
  title: string;
  description?: string;
};

/** Section heading on inner pages. The homepage uses SectionHeading. */
export function PageHeading({ label, title, description }: PageHeadingProps) {
  return (
    <>
      <p className="label-small text-forest">{label}</p>
      <h2 className="mt-3 text-[clamp(2.25rem,4vw+0.5rem,3.4375rem)]">{title}</h2>
      {description && <p className="mt-3">{description}</p>}
    </>
  );
}
