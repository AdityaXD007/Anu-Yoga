type SectionHeadingProps = {
  label: string;
  title: string;
  /** Section number, for example "01". */
  number?: string;
  description?: string;
  /** Use on dark green sections. */
  onDark?: boolean;
};

export function SectionHeading({
  label,
  title,
  number,
  description,
  onDark = false,
}: SectionHeadingProps) {
  return (
    <div className="max-w-3xl">
      <p className={`label ${onDark ? "text-mist" : "text-forest"}`}>
        {number && `${number} / `}
        {label}
      </p>
      <h2 className={`mt-4 text-section ${onDark ? "text-white" : ""}`}>{title}</h2>
      {description && (
        <p className={`mt-5 max-w-2xl ${onDark ? "text-mist" : ""}`}>{description}</p>
      )}
    </div>
  );
}
