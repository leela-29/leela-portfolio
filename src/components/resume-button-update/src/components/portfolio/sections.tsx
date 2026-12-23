import { useState, type ReactNode } from "react";
import { ArrowUpRight, Camera, Mail } from "lucide-react";
import { Rail } from "@/components/portfolio/rail";
import { ResumeButton } from "@/components/portfolio/resume-button";
import { ContactForm } from "@/components/portfolio/contact-form";
import {
  experience,
  facts,
  journey,
  links,
  moments,
  photoIntro,
  photos,
  portraitUrl,
  projects,
  skills,
  type SectionId,
} from "@/lib/portfolio-data";

function Shell({
  id,
  eyebrow,
  title,
  aside,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  aside?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-7xl px-5 py-14 sm:px-10 sm:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-primary uppercase">
            <span className="h-px w-8 bg-primary" />
            {eyebrow}
          </p>
          <h2 className="mt-2 font-display text-5xl leading-none sm:text-7xl">{title}</h2>
        </div>
        {aside}
      </div>
      {children}
    </section>
  );
}

function Originals() {
  return (
    <Shell id="originals" eyebrow="Leela Originals" title="My Projects">
      <Rail label="My Projects">
        {projects.map((p, i) => (
          <li
            key={p.title}
            className="flex w-[85vw] max-w-md shrink-0 snap-start flex-col overflow-hidden rounded-[2.5rem] rounded-tr-lg border bg-card shadow-poster transition duration-300 hover:-translate-y-1 hover:border-primary/60"
          >
            <div className="relative flex h-44 items-end rounded-br-[5rem] p-6" style={{ backgroundImage: p.tile }}>
              <span className="absolute top-5 left-6 text-xs font-semibold tracking-[0.25em] text-foreground/80 uppercase">
                Original · 0{i + 1}
              </span>
              <h3 className="font-display text-5xl leading-none">{p.title}</h3>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <p className="text-xs font-semibold tracking-wider text-primary uppercase">{p.genre}</p>
              <p className="mt-1 font-serif text-xl leading-snug">{p.tagline}</p>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {p.points.map((pt) => (
                  <li key={pt} className="flex gap-2">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-full bg-secondary px-2.5 py-1 text-xs text-secondary-foreground">
                    {t}
                  </span>
                ))}
              </div>
              {p.links.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-4 border-t pt-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-sm font-semibold hover:text-primary"
                    >
                      {l.label} <ArrowUpRight className="size-4" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </li>
        ))}
      </Rail>
    </Shell>
  );
}

function Experience() {
  return (
    <Shell id="experience" eyebrow="Now Showing" title="Experience">
      <ul className="grid gap-5 md:grid-cols-2">
        {experience.map((e, i) => (
          <li
            key={e.company}
            className={`border bg-card p-7 shadow-poster transition duration-300 hover:border-primary/60 ${i % 2 ? "leaf-alt md:rotate-1" : "leaf md:-rotate-1"}`}
          >
            <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">{e.when}</p>
            <h3 className="mt-2 font-display text-4xl leading-none">{e.role}</h3>
            <p className="mt-2 font-serif text-xl">{e.company}</p>
            <p className="mt-1 text-xs font-semibold tracking-wider text-muted-foreground uppercase">{e.where}</p>
            <p className="mt-4 text-sm text-muted-foreground">{e.text}</p>
          </li>
        ))}
      </ul>
    </Shell>
  );
}

function Moments() {
  return (
    <Shell
      id="moments"
      eyebrow="Awards Season"
      title="Top Moments"
      aside={<p className="text-sm text-muted-foreground">Certified · {moments.length} credentials</p>}
    >
      <ol className="grid gap-3 md:grid-cols-2">
        {moments.map((m, i) => (
          <li
            key={m.title}
            className="flex items-center gap-3 rounded-full border border-gold/30 bg-card py-3 pr-4 pl-5 transition hover:border-gold/70"
          >
            <span className="w-7 shrink-0 text-center font-display text-3xl leading-none text-primary select-none">
              {i + 1}
            </span>
            {m.image && (
              <img
                src={m.image}
                alt={`Certificate: ${m.title}`}
                loading="lazy"
                className="h-12 w-16 shrink-0 rounded-lg border object-cover object-top"
              />
            )}
            <div className="min-w-0 flex-1">
              <h3 className="text-sm leading-snug font-semibold">{m.title}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">
                <span className="text-gold">{m.when}</span> · {m.by}
              </p>
            </div>
            {m.image && (
              <a
                href={m.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`View certificate: ${m.title}`}
                className="inline-flex shrink-0 items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-semibold transition hover:border-primary hover:text-primary"
              >
                View <ArrowUpRight className="size-3.5" />
              </a>
            )}
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function Skills() {
  const [active, setActive] = useState("Languages");
  const current = skills.find((s) => s.name === active);
  return (
    <Shell id="skills" eyebrow="The Toolkit" title="My Skill Universe">
      <div className="grid gap-6 md:grid-cols-[16rem_minmax(0,1fr)]">
        <div role="tablist" aria-label="Skill categories" className="no-scrollbar flex gap-1 overflow-x-auto md:flex-col">
          {skills.map((s) => (
            <button
              key={s.name}
              type="button"
              role="tab"
              aria-selected={s.name === active}
              onClick={() => setActive(s.name)}
              className={`shrink-0 rounded-full border-l-2 px-5 py-3 text-left font-display text-xl tracking-wide transition ${
                s.name === active
                  ? "border-primary bg-accent text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {s.name}
              <span className="ml-2 font-sans text-xs text-muted-foreground">{s.items.length}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" className="leaf min-h-56 border bg-card p-7">
          <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">{active}</p>
          <ul className="mt-5 flex flex-wrap gap-2.5">
            {current?.items.map((item) => (
              <li
                key={item}
                className="rounded-full border bg-secondary px-4 py-2 text-sm font-medium transition hover:border-primary hover:shadow-glow"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Shell>
  );
}

function About() {
  return (
    <Shell id="about" eyebrow="The Lead" title="About Me">
      <div className="grid items-center gap-10 md:grid-cols-[minmax(0,22rem)_minmax(0,1fr)]">
        <div className="bg-portrait blob-alt relative -rotate-2 overflow-hidden border shadow-poster">
          <img
            src={portraitUrl}
            alt="Portrait of Leela Devi M"
            loading="lazy"
            className="aspect-[4/5] w-full object-cover object-top"
          />
          <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background to-transparent p-5 pt-16 pb-10 text-center">
            <p className="text-[10px] font-bold tracking-[0.3em] text-primary uppercase">Starring</p>
            <p className="font-display text-3xl leading-none">Leela Devi M</p>
          </div>
        </div>
        <div>
          <blockquote className="font-serif text-2xl leading-snug sm:text-3xl">
            “An Integrated M.Sc. Computer Science student at Pondicherry University, building web
            applications with React, TypeScript and PHP — and curious about AI-driven solutions and
            the enterprise systems that keep businesses running.”
          </blockquote>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            {facts.map((f, i) => (
              <div key={f.label} className={`border bg-card px-5 py-4 ${i % 2 ? "leaf-alt" : "leaf"}`}>
                <dt className="text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase">
                  {f.label}
                </dt>
                <dd className="mt-1.5 font-semibold">{f.value}</dd>
                <dd className="text-sm text-muted-foreground">{f.sub}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Shell>
  );
}

function Journey() {
  return (
    <Shell id="journey" eyebrow="Season 1 · The Story So Far" title="My Journey">
      <ol className="relative space-y-8 border-l border-border pl-8 sm:pl-10">
        {journey.map((j) => (
          <li key={j.ep} className="relative">
            <span className="absolute top-1.5 -left-[2.4rem] size-3 rounded-full bg-primary shadow-glow sm:-left-[2.9rem]" />
            <p className="text-xs font-semibold tracking-[0.25em] text-primary uppercase">
              {j.ep} · {j.when}
            </p>
            <h3 className="mt-1 font-display text-3xl leading-none">{j.title}</h3>
            <p className="mt-2 max-w-2xl text-muted-foreground">{j.text}</p>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

function Photos() {
  return (
    <Shell
      id="photos"
      eyebrow="Spin-off Series · Photography"
      title="Out Of Context"
      aside={
        <a
          href={links.instagram}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:shadow-glow"
        >
          <Camera className="size-4" /> Follow @outofcontext.click
        </a>
      }
    >
      <div className="-mt-2 mb-8 grid gap-5 md:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] md:items-center md:gap-10">
        <p className="font-serif text-3xl leading-tight italic">{photoIntro.tagline}</p>
        <div className="space-y-3 border-l-2 border-primary pl-5 text-muted-foreground">
          {photoIntro.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </div>
      <Rail label="Out Of Context photos">
        {photos.map((p, i) => (
          <li
            key={p.href}
            className={`w-56 shrink-0 snap-start transition duration-300 hover:rotate-0 sm:w-64 ${i % 2 ? "rotate-1" : "-rotate-1"}`}
          >
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className={`group block overflow-hidden border shadow-poster ${i % 2 ? "leaf-alt" : "leaf"}`}
            >
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105"
              />
            </a>
          </li>
        ))}
      </Rail>
    </Shell>
  );
}

export function Section({ id }: { id: SectionId }) {
  switch (id) {
    case "originals":
      return <Originals />;
    case "experience":
      return <Experience />;
    case "moments":
      return <Moments />;
    case "skills":
      return <Skills />;
    case "about":
      return <About />;
    case "journey":
      return <Journey />;
    case "photos":
      return <Photos />;
  }
}

export function Finale() {
  const more = [
    { label: "LinkedIn", href: links.linkedin },
    { label: "GitHub", href: links.github },
    { label: "Instagram", href: links.instagram },
  ];
  return (
    <section id="contact" className="bg-stage border-t px-5 py-28 text-center sm:py-36">
      <p className="text-xs font-semibold tracking-[0.4em] text-primary uppercase">Next episode</p>
      <h2 className="mt-3 font-display text-6xl leading-none sm:text-9xl">To Be Continued…</h2>
      <p className="mt-5 text-sm tracking-[0.3em] text-muted-foreground uppercase">
        Leela Devi M · Puducherry, India
      </p>
      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <a
          href={`mailto:${links.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground shadow-glow transition hover:scale-105"
        >
          <Mail className="size-4" /> Let's talk
        </a>
        <ResumeButton tone="glass" />
        {more.map((m) => (
          <a
            key={m.label}
            href={m.href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border bg-secondary px-5 py-3 text-sm font-semibold transition hover:border-foreground"
          >
            {m.label} <ArrowUpRight className="size-4" />
          </a>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted-foreground">{links.email}</p>
      <ContactForm />
    </section>
  );
}
