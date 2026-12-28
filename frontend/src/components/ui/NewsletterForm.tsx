"use client";

import { useId, useState } from "react";
import { SubmitButton } from "@/components/ui/Button";
import { isValidEmail } from "@/lib/email";

type Message = { kind: "error" | "info"; text: string };

/** Used twice: in the white newsletter section and in the footer (onDark). */
export function NewsletterForm({ onDark = false }: { onDark?: boolean }) {
  const id = useId();
  const [message, setMessage] = useState<Message | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email") ?? "");

    if (!isValidEmail(email)) {
      setMessage({
        kind: "error",
        text: "Please enter a valid email address, like you@example.com.",
      });
      document.getElementById(`${id}-email`)?.focus();
      return;
    }

    // TODO: send the address to a real email service here. Only show a success
    // message after that service confirms the sign-up.
    setMessage({
      kind: "info",
      text: "Sign-up is not connected yet, so your address was not saved.",
    });
  }

  const hasError = message?.kind === "error";
  const messageColor = onDark ? "text-white" : hasError ? "text-error" : "text-body";

  return (
    <form onSubmit={handleSubmit} noValidate className="w-full">
      <label
        htmlFor={`${id}-email`}
        className={`text-sm font-medium ${onDark ? "text-white" : "text-ink"}`}
      >
        {onDark ? "Your email address" : "Email address"}
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={hasError}
          aria-describedby={`${id}-message`}
          onChange={() => setMessage(null)}
          className={`min-h-12 w-full min-w-0 rounded-card border bg-white px-4 text-base text-ink placeholder:text-body sm:flex-1 ${
            hasError ? "border-error" : "border-[#7d8c84]"
          }`}
        />
        <SubmitButton variant={onDark ? "sage" : "dark"}>Subscribe</SubmitButton>
      </div>
      <p
        id={`${id}-message`}
        role="status"
        className={`mt-2 min-h-6 text-sm ${messageColor}`}
      >
        {message?.text}
      </p>
    </form>
  );
}
