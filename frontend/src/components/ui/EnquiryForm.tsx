"use client";

import { useId, useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import type { EnquiryField } from "@/data/formFields";
import { isValidEmail } from "@/lib/email";

type EnquiryFormProps = {
  title: string;
  fields: EnquiryField[];
  submitLabel?: string;
  tone?: keyof typeof tones;
};

const tones = { white: "bg-white", cream: "bg-cream" };

/** Returns what is wrong with a field, or undefined when it is fine. */
function findError(field: EnquiryField, value: string): string | undefined {
  if (field.required && value.trim() === "") {
    return field.options
      ? `Please choose a ${field.label.toLowerCase()}.`
      : `Please enter your ${field.label.toLowerCase()}.`;
  }
  if (field.type === "email" && value.trim() !== "" && !isValidEmail(value)) {
    return "Please enter a valid email address, like you@example.com.";
  }
  if (field.wholeNumber && value.trim() !== "" && !/^[1-9]\d*$/.test(value.trim())) {
    return "Please enter a whole number, like 4.";
  }
}

export function EnquiryForm({
  title,
  fields,
  submitLabel = "Submit enquiry",
  tone = "white",
}: EnquiryFormProps) {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [message, setMessage] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const found: Record<string, string> = {};
    for (const field of fields) {
      const error = findError(field, String(data.get(field.name) ?? ""));
      if (error) found[field.name] = error;
    }
    setErrors(found);

    const firstWrong = fields.find((field) => found[field.name]);
    if (firstWrong) {
      setMessage("");
      document.getElementById(`${id}-${firstWrong.name}`)?.focus();
      return;
    }

    // TODO: send the enquiry to a real service here. Only show a success
    // message after that service confirms it.
    setMessage(
      "No message has been sent. Studio contact details will be added before launch.",
    );
  }

  function clearError(name: string) {
    setMessage("");
    if (errors[name]) setErrors({ ...errors, [name]: "" });
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className={`rounded-card border border-line p-5 md:p-[26px] ${tones[tone]}`}
    >
      <h2 id={`${id}-title`} className="text-[2.125rem] md:text-[2.5rem]">
        {title}
      </h2>
      <div className="mt-4 grid gap-x-3.5 gap-y-[18px] md:grid-cols-2">
        {fields.map((field) => {
          const error = errors[field.name];
          const placeholder = `Enter ${field.label.toLowerCase()}`;
          const inputProps = {
            id: `${id}-${field.name}`,
            name: field.name,
            autoComplete: field.autoComplete,
            "aria-required": field.required,
            "aria-invalid": Boolean(error),
            "aria-describedby": error ? `${id}-${field.name}-error` : undefined,
            onChange: () => clearError(field.name),
          };
          // 16px text on phones and tablets stops iPhones from zooming in.
          const inputClass = `block w-full rounded-card border bg-white px-[15px] text-base text-ink transition-colors duration-200 placeholder:text-body lg:text-xs ${
            error ? "border-error" : "border-line-active hover:border-sage"
          }`;

          return (
            <div
              key={field.name}
              className={field.multiline || field.wide ? "md:col-span-2" : ""}
            >
              <label
                htmlFor={inputProps.id}
                className="mb-[7px] block text-xs leading-[18px] font-semibold text-ink"
              >
                {field.label}
              </label>
              {field.multiline ? (
                <textarea
                  {...inputProps}
                  placeholder={placeholder}
                  className={`${inputClass} min-h-[110px] resize-y py-3.5`}
                />
              ) : field.options ? (
                <div className="relative">
                  <select
                    {...inputProps}
                    defaultValue=""
                    className={`${inputClass} h-[47px] appearance-none pr-10`}
                  >
                    <option value="">{placeholder}</option>
                    {field.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-4 size-2.5 -translate-y-1/2 text-ink"
                  >
                    <path d="m1.5 3.75 4.5 4.5 4.5-4.5" />
                  </svg>
                </div>
              ) : (
                <input
                  {...inputProps}
                  placeholder={placeholder}
                  type={field.type ?? "text"}
                  inputMode={field.wholeNumber ? "numeric" : undefined}
                  className={`${inputClass} h-[47px]`}
                />
              )}
              {error && (
                <p id={`${id}-${field.name}-error`} className="mt-1.5 text-sm text-error">
                  {error}
                </p>
              )}
            </div>
          );
        })}
      </div>
      <SubmitButton className="mt-[17px]">{submitLabel}</SubmitButton>
      <p role="status" className="text-sm text-ink not-empty:mt-3">
        {message}
      </p>
      <p className="mt-4 text-[0.6875rem] leading-4">
        This prototype does not send or store your information.
      </p>
    </form>
  );
}
