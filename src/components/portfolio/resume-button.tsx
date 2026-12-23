import { ArrowDownToLine } from "lucide-react";
import { resumeUrl } from "@/lib/portfolio-data";

/** Opens the resume PDF, styled like the tilted "STARRING LEELA" poster badge. "glass" is the see-through one. */
export function ResumeButton({ tone = "solid" }: { tone?: "solid" | "glass" }) {
  return (
    <a
      href={resumeUrl}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex -rotate-3 items-center gap-2.5 rounded-full px-6 py-2 font-display text-2xl leading-8 tracking-widest transition duration-200 hover:scale-105 hover:rotate-0 ${
        tone === "solid" ? "bg-primary text-primary-foreground shadow-glow" : "glass text-foreground"
      }`}
    >
      Resume
      <ArrowDownToLine
        className={`size-5 transition-transform group-hover:translate-y-0.5 ${tone === "solid" ? "" : "text-primary"}`}
      />
    </a>
  );
}
