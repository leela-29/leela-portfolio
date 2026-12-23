import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Play, Plus, Users } from "lucide-react";
import { Rail } from "@/components/portfolio/rail";
import { Intro } from "@/components/portfolio/intro";
import { ResumeButton } from "@/components/portfolio/resume-button";
import { Finale, Section } from "@/components/portfolio/sections";
import { heroLinks, moments, portraitUrl, profiles, projects, roles, sectionMeta, type ProfileId } from "@/lib/portfolio-data";

const title = "Leela — The Series | Portfolio of Leela Devi M";
const description =
  "This isn't a streaming service, it's a portfolio. Projects, skills, journey and photography of Leela Devi M, a web developer and M.Sc. Computer Science student.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [profileId, setProfileId] = useState<ProfileId | null>(null);
  const profile = profiles.find((p) => p.id === profileId);

  const pick = (id: ProfileId | null) => {
    setProfileId(id);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  if (!profile) return <Intro onPick={pick} />;

  return (
    <div>
      <header className="pointer-events-none fixed inset-x-0 top-3 z-40 px-3 sm:px-6">
        <div className="glass animate-drop-in pointer-events-auto mx-auto flex max-w-5xl items-center gap-3 rounded-full py-1.5 pr-1.5 pl-5">
          <a href="#top" className="flex items-center gap-2 font-display text-2xl tracking-widest">
            <span className="text-primary">L</span>
            <span className="font-sans text-xs font-semibold tracking-[0.3em] text-muted-foreground">
              SERIES
            </span>
          </a>
          <nav className="no-scrollbar hidden min-w-0 flex-1 justify-center gap-1 overflow-x-auto text-sm text-foreground/80 md:flex">
            {[...profile.order.map((id) => ({ id, label: sectionMeta[id].label })), { id: "contact", label: "Contact" }].map(
              (item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="glass-drop shrink-0 rounded-full px-3 py-1.5 transition hover:text-foreground"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
          <button
            type="button"
            onClick={() => pick(null)}
            className="glass ml-auto inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition hover:scale-105"
          >
            <Users className="size-4" /> Switch profile
          </button>
        </div>
      </header>

      <main>
        <section id="top" className="bg-stage relative overflow-hidden">
          <div className="mx-auto grid min-h-[min(92vh,54rem)] max-w-7xl items-end px-5 pt-28 sm:px-10 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
            <div className="relative z-10 self-center pb-12">
              <p className="flex items-center gap-2 text-xs font-bold tracking-[0.35em] text-muted-foreground">
                <span className="font-display text-xl text-primary">L</span> SERIES
              </p>
              <h1 className="mt-2 font-display text-[6.5rem] leading-[0.85] sm:text-[8rem] lg:text-[11rem]">LEELA</h1>
              <p className="mt-2 font-display text-xl tracking-[0.6em] text-primary">THE SERIES</p>
              <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
                <span className="rounded-sm border px-1.5 py-0.5 text-xs font-semibold text-foreground">
                  AI · WEB
                </span>
                <span>Class of 2027</span>
                <span>·</span>
                <span>M.Sc. Computer Science</span>
                <span>·</span>
                <span>{projects.length} Originals</span>
                <span>·</span>
                <span>{moments.length} Credentials</span>
              </p>
              <p className="mt-4 text-xs font-semibold tracking-[0.3em] text-foreground/80 uppercase">
                {roles.join(" · ")}
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Leela Devi M builds web applications with React, TypeScript and PHP, experiments with
                AI-powered tools, and is now interning in the IT department at CIE Automotive, Jigani,
                in an SAP environment — with a camera never far away.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => pick(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 font-semibold text-background transition hover:bg-foreground/85"
                >
                  <Play className="size-5 fill-current" /> Play intro
                </button>
                <a
                  href="#originals"
                  className="inline-flex items-center gap-2 rounded-full bg-secondary px-6 py-3 font-semibold transition hover:bg-accent"
                >
                  <Plus className="size-5" /> My Work
                </a>
                <ResumeButton />
              </div>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
                {heroLinks.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 border-b border-primary pb-0.5 transition hover:text-primary"
                    >
                      {l.label} <ArrowUpRight className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-8 w-fit rounded-full border bg-card/70 px-4 py-2 text-sm text-muted-foreground backdrop-blur-sm">
                Now watching as <strong className="text-foreground">{profile.name}</strong> —{" "}
                {profile.playing}
              </p>
            </div>
            <div className="relative flex justify-center pb-20 md:self-center md:pb-10">
              <div className="bg-portrait absolute top-1/2 left-1/2 aspect-square w-[115%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-3xl" />
              <div className="relative w-64 rotate-2 sm:w-80 lg:w-[25rem]">
                <div className="blob absolute inset-0 translate-x-4 translate-y-4 border-2 border-primary" />
                <div className="blob-alt absolute -top-5 -left-6 size-20 bg-primary/80" />
                <img
                  src={portraitUrl}
                  alt="Leela Devi M in a dark suit"
                  width={900}
                  height={1125}
                  fetchPriority="high"
                  className="blob relative aspect-[4/5] w-full object-cover object-top shadow-poster"
                />
                <span className="absolute -bottom-4 -left-5 -rotate-6 rounded-full bg-primary px-5 py-1.5 font-display text-xl tracking-widest text-primary-foreground shadow-glow">
                  STARRING LEELA
                </span>
              </div>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background to-transparent" />
        </section>

        <section className="mx-auto max-w-7xl px-5 pt-6 sm:px-10" aria-labelledby="continue">
          <h2 id="continue" className="text-xl font-semibold">
            Continue Exploring
          </h2>
          <div className="mt-1">
          <Rail label="Continue Exploring">
            {profile.order.map((id, i) => (
              <li key={id} className="shrink-0">
                <a
                  href={`#${id}`}
                  className={`flex h-28 w-52 flex-col justify-between p-4 px-5 shadow-poster transition duration-200 hover:scale-105 hover:rotate-0 ${i % 2 ? "leaf-alt rotate-1" : "leaf -rotate-1"}`}
                  style={{ backgroundImage: sectionMeta[id].tile }}
                >
                  <span className="text-[10px] font-bold tracking-[0.25em] text-foreground/80 uppercase">
                    Episode {i + 1} · {sectionMeta[id].blurb}
                  </span>
                  <span className="font-display text-3xl leading-none">{sectionMeta[id].label}</span>
                </a>
              </li>
            ))}
          </Rail>
          </div>
        </section>

        {profile.order.map((id) => (
          <Section key={id} id={id} />
        ))}
        <Finale />
      </main>

      <footer className="border-t px-5 py-6 text-center text-xs text-muted-foreground">
        This isn't a streaming service. It's the portfolio of Leela Devi M.
      </footer>
    </div>
  );
}
