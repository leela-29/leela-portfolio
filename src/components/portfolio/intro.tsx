import { Briefcase, Code2, Sparkles } from "lucide-react";
import { profiles, type ProfileId } from "@/lib/portfolio-data";

const icons = { recruiter: Briefcase, developer: Code2, creative: Sparkles };

export function Intro({ onPick }: { onPick: (id: ProfileId) => void }) {
  return (
    <main className="bg-stage flex min-h-screen flex-col items-center justify-center px-6 py-16 text-center">
      <p className="animate-fade-up font-display text-sm tracking-[0.5em] text-primary">
        A PORTFOLIO ORIGINAL
      </p>
      <h1 className="animate-title-in mt-3 font-display text-8xl leading-none sm:text-[10rem]">
        LEELA
      </h1>
      <p className="animate-fade-up delay-1 font-display text-lg tracking-[0.6em] text-primary">
        THE SERIES
      </p>

      <h2 className="animate-fade-up delay-2 mt-14 text-2xl font-medium sm:text-3xl">
        Who's watching?
      </h2>
      <ul className="animate-fade-up delay-2 mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-7">
        {profiles.map((p, i) => {
          const Icon = p.id === "leela" ? null : icons[p.id];
          return (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => onPick(p.id)}
                className="group flex w-32 flex-col items-center outline-hidden sm:w-36"
              >
                <span
                  className={`relative flex aspect-square w-full items-end justify-center overflow-hidden rounded-3xl border-2 border-transparent shadow-poster transition duration-200 group-hover:scale-105 group-hover:border-foreground group-focus-visible:border-foreground ${i % 2 ? "blob-alt" : "blob"}`}
                  style={{ backgroundImage: p.tile }}
                >
                  {Icon ? (
                    <Icon className="absolute inset-0 m-auto size-12 text-foreground" strokeWidth={2.2} />
                  ) : (
                    <>
                      <span className="absolute inset-0 flex items-center justify-center font-display text-8xl leading-none">
                        L
                      </span>
                      <span className="absolute top-2 right-2 rounded-full bg-primary px-2 py-0.5 text-[10px] font-bold tracking-wider text-primary-foreground">
                        NEW
                      </span>
                    </>
                  )}
                </span>
                <span className="mt-3 text-base font-medium text-muted-foreground transition group-hover:text-foreground">
                  {p.name}
                </span>
                <span className="mt-1 text-xs leading-snug text-muted-foreground">{p.note}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="animate-fade-up delay-3 mt-12 max-w-md text-sm text-muted-foreground">
        Every profile watches the same true story of Leela Devi — it only changes what plays first.
      </p>
    </main>
  );
}
