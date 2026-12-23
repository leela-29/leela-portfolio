import { ArrowDownToLine } from "lucide-react";
import { resumeUrl } from "@/lib/portfolio-data";

export function ResumeButton({ tone = "solid" }: { tone?: "solid" | "glass" }) {
  return (
    <a
      href={resumeUrl}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold transition ${
        tone === "solid"
          ? "bg-primary text-primary-foreground hover:bg-primary/85"
          : "bg-secondary text-secondary-foreground hover:bg-accent"
      }`}
    >
      Resume
      <ArrowDownToLine className="size-5 transition-transform group-hover:translate-y-0.5" />
    </a>
  );
}
