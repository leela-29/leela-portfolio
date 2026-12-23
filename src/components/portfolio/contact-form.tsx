import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Send } from "lucide-react";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema } from "@/lib/contact-schema";

const field =
  "w-full border bg-background/60 px-5 py-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-primary focus-visible:outline-hidden";

export function ContactForm() {
  const send = useServerFn(submitContact);
  const [error, setError] = useState("");
  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (res) => {
      if (!res.ok) setError("Your message could not be sent. Please try again.");
    },
    onError: () => setError("Your message could not be sent. Please try again."),
  });
  const sent = mutation.isSuccess && mutation.data.ok;

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(e.currentTarget)));
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form.");
      return;
    }
    mutation.mutate({ data: parsed.data });
  };

  if (sent) {
    return (
      <p role="status" className="leaf mx-auto mt-10 max-w-xl border bg-card p-8 font-serif text-2xl">
        Thank you — your message has been sent.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="leaf mx-auto mt-10 max-w-xl space-y-4 border bg-card p-6 text-left sm:p-8">
      <p className="text-xs font-semibold tracking-[0.3em] text-primary uppercase">Send an enquiry</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            Name
          </label>
          <input id="contact-name" name="name" maxLength={100} autoComplete="name" className={`${field} rounded-full`} />
        </div>
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            maxLength={255}
            autoComplete="email"
            className={`${field} rounded-full`}
          />
        </div>
      </div>
      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-muted-foreground">
          Message
        </label>
        <textarea id="contact-message" name="message" rows={4} maxLength={2000} className={`${field} rounded-3xl`} />
      </div>
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="trap" tabIndex={-1} autoComplete="off" />
      </div>
      {error && (
        <p role="alert" className="text-sm text-primary">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={mutation.isPending}
        className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
      >
        <Send className="size-4" /> {mutation.isPending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
