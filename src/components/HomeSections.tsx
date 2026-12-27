import Link from "next/link";
import {
  about,
  education,
  experience,
  indianFlavours,
  profile,
  projects,
  skilldeck,
  skills,
  usedIn,
  type Project,
} from "@/data/resume";
import { CopyEmail } from "./CopyEmail";
import { ErpMockup } from "./ErpMockup";
import { FlowStepper } from "./FlowStepper";
import { LmsMockup } from "./LmsMockup";
import { Reveal, Spotlight } from "./motion";
import { SkilldeckExplorer } from "./SkilldeckExplorer";
import { Arrow, ButtonLink, Card, Chip, Container, ExternalArrow, Section } from "./ui";

/* ---------------- About ---------------- */

export function About() {
  const facts = [
    { k: "Currently", v: `${skilldeck.role} at ${skilldeck.company}` },
    { k: "Working on", v: "Indian Flavours · Skilldeck" },
    { k: "Based in", v: profile.location },
    { k: "Focus", v: "Next.js, Node.js, PostgreSQL, MongoDB" },
    { k: "Education", v: "MCA, RNS Institute of Technology" },
  ];
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          I care about the whole feature, <span className="text-muted">not just my slice of it.</span>
        </>
      }
    >
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
          {about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
        <Reveal delay={0.1}>
          <Card className="divide-y divide-line">
            {facts.map((f) => (
              <div key={f.k} className="flex flex-col gap-1 px-5 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                <span className="font-mono text-xs uppercase tracking-widest text-muted">{f.k}</span>
                <span className="text-sm sm:text-right">{f.v}</span>
              </div>
            ))}
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- Featured work ---------------- */

function FeaturedCard({
  index,
  name,
  tagline,
  description,
  meta,
  stack,
  href,
  visual,
}: {
  index: string;
  name: string;
  tagline: string;
  description: string;
  meta: [string, string][];
  stack: string[];
  href: string;
  visual: React.ReactNode;
}) {
  return (
    <Spotlight className="overflow-hidden rounded-3xl border border-line bg-card">
      <div className="grid grid-cols-1 items-center gap-12 p-7 sm:p-10 lg:grid-cols-2 lg:p-12 [&>*]:min-w-0">
        <div>
          <p className="font-mono text-xs text-muted">{index}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">{name}</h3>
          <p className="mt-2 text-lg text-fg/80">{tagline}</p>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-4 border-y border-line py-5">
            {meta.map(([k, v]) => (
              <div key={k}>
                <p className="font-mono text-[10px] uppercase tracking-widest text-muted">{k}</p>
                <p className="mt-1 text-sm font-medium">{v}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 leading-relaxed text-pretty text-muted">{description}</p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {stack.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
          <Link href={href} className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent">
            Open the case study <Arrow />
          </Link>
        </div>
        <div className="px-2 pb-8 pt-4 sm:px-6">{visual}</div>
      </div>
    </Spotlight>
  );
}

function Interactive({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <Reveal className="mt-8">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 px-1">
        <div>
          <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
          <p className="mt-1 text-sm text-muted">{hint}</p>
        </div>
        <span className="rounded-full border border-line px-2.5 py-1 font-mono text-[10px] text-muted">interactive</span>
      </div>
      {children}
    </Reveal>
  );
}

export function Work() {
  return (
    <Section
      id="work"
      eyebrow="Featured work"
      title={
        <>
          Two production platforms, <span className="text-muted">built across the stack.</span>
        </>
      }
      description="A commerce and manufacturing ERP, and a SaaS platform for training companies. Both are in production, and I work on the frontend, backend and data layers of each."
    >
      <Reveal>
        <FeaturedCard
          index="01"
          name={indianFlavours.name}
          tagline={indianFlavours.tagline}
          description={indianFlavours.description}
          meta={[
            ["Role", indianFlavours.role],
            ["Apps", "Storefront · ERP · API"],
            ["Company", indianFlavours.company],
          ]}
          stack={indianFlavours.stack.slice(0, 10)}
          href={`/work/${indianFlavours.slug}`}
          visual={<ErpMockup />}
        />
      </Reveal>
      <Interactive title="From farm to doorstep" hint="Step through how raw materials become a customer order.">
        <FlowStepper />
      </Interactive>

      <Reveal className="mt-20">
        <FeaturedCard
          index="02"
          name={skilldeck.name}
          tagline={skilldeck.tagline}
          description={skilldeck.description}
          meta={[
            ["Role", skilldeck.role],
            ["Team", skilldeck.team],
            ["Since", skilldeck.period.split(" —")[0]],
          ]}
          stack={skilldeck.stack}
          href="/work/skilldeck"
          visual={<LmsMockup />}
        />
      </Reveal>
      <Interactive title="Inside the stack" hint="Pick a module to see which layers I built for it.">
        <SkilldeckExplorer />
      </Interactive>
    </Section>
  );
}

/* ---------------- Projects ---------------- */

function ProjectCover({ project }: { project: Project }) {
  const [a, b] = project.colors;
  return (
    <div
      aria-hidden="true"
      className="relative h-44 overflow-hidden border-b border-line"
      style={{ background: `radial-gradient(120% 120% at 0% 0%, ${a}33, transparent 55%), radial-gradient(120% 120% at 100% 100%, ${b}40, transparent 55%)` }}
    >
      <div className="bg-grid absolute inset-0 [mask-image:none] opacity-70" />
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="font-mono text-6xl font-semibold tracking-tighter opacity-90 transition-transform duration-500 group-hover:scale-110"
          style={{ background: `linear-gradient(135deg, ${a}, ${b})`, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
        >
          {project.name
            .split(" ")
            .map((w) => w[0])
            .join("")}
        </span>
      </div>
      <span className="absolute left-4 top-4 rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[10px] text-muted backdrop-blur">
        {project.kind}
      </span>
      <span className="absolute right-4 top-4 font-mono text-[11px] text-muted">{project.year}</span>
    </div>
  );
}

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title={
        <>
          Things I&apos;ve built <span className="text-muted">along the way.</span>
        </>
      }
      description="Projects from my MCA and BCA years, where I learned the stacks I now use at work. New ones are on the way."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.08}>
            <Spotlight id={`project-${p.slug}`} className="group flex h-full scroll-mt-28 flex-col overflow-hidden rounded-2xl border border-line bg-card transition hover:-translate-y-1 hover:border-line-strong">
              <ProjectCover project={p} />
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-lg font-semibold tracking-tight">{p.name}</h3>
                <p className="mt-1 text-sm text-fg/80">{p.tagline}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <Chip key={t}>{t}</Chip>
                  ))}
                </div>
                {(p.repo || p.demo) && (
                  <div className="mt-5 flex gap-4 border-t border-line pt-4 text-sm">
                    {p.repo && (
                      <a href={p.repo} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1 text-muted hover:text-fg">
                        Code <ExternalArrow />
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noopener noreferrer" className="group/link inline-flex items-center gap-1 text-muted hover:text-fg">
                        Live <ExternalArrow />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </Spotlight>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------- Stack ---------------- */

export function Stack() {
  // Bento layout: first two groups get more room.
  const spans = ["lg:col-span-3", "lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-2"];
  return (
    <Section
      id="stack"
      eyebrow="Stack"
      title={
        <>
          The tools I reach for, <span className="text-muted">and where I&apos;ve used them.</span>
        </>
      }
      description="Hover over a technology to see which projects it shows up in."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {skills.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05} className={spans[i]}>
            <Spotlight className="h-full rounded-2xl border border-line bg-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">{g.group}</p>
              <p className="mt-1 text-sm text-muted">{g.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {g.items.map((s) => {
                  const where = usedIn(s);
                  return (
                    <li key={s} className="group/skill relative">
                      <span
                        tabIndex={0}
                        className="inline-flex cursor-default items-center gap-1.5 rounded-lg border border-line bg-surface px-3 py-1.5 text-sm outline-none transition hover:border-accent/40 focus-visible:border-accent/60"
                      >
                        {s}
                        {where.length > 0 && <span className="size-1 rounded-full bg-accent" aria-hidden="true" />}
                      </span>
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 hidden w-max max-w-56 -translate-x-1/2 rounded-lg border border-line-strong bg-surface px-3 py-2 text-xs text-muted shadow-xl group-hover/skill:block group-focus-within/skill:block"
                      >
                        {where.length ? (
                          <>
                            Used in <span className="text-fg">{where.join(", ")}</span>
                          </>
                        ) : (
                          "Part of my toolkit"
                        )}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </Spotlight>
          </Reveal>
        ))}
        <Reveal delay={0.25} className="sm:col-span-2 lg:col-span-6">
          <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-dashed border-line p-6 sm:flex-row sm:items-center">
            <p className="text-sm text-muted">
              <span className="mr-2 inline-block size-1.5 rounded-full bg-accent align-middle" />
              A dot means I&apos;ve used it in the work on this site.
            </p>
            <Link href="/#work" className="group inline-flex items-center gap-2 font-mono text-xs text-accent">
              See it in my work <Arrow />
            </Link>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------- Experience & education ---------------- */

export function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title={
        <>
          Where I&apos;ve worked <span className="text-muted">and studied.</span>
        </>
      }
    >
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr]">
        <ol className="relative space-y-6 border-l border-line pl-8">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1}>
              <li className="relative">
                <span className={`absolute -left-[37px] top-6 size-[11px] rounded-full border-2 ${i === 0 ? "border-accent bg-accent animate-pulse-dot" : "border-line-strong bg-bg"}`} />
                <Spotlight className="rounded-2xl border border-line bg-card p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-lg font-semibold tracking-tight">
                      {job.title} <span className="text-muted">· {job.company}</span>
                    </h3>
                    <span className="font-mono text-xs text-muted">{job.period}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted">{job.summary}</p>
                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-relaxed text-fg/80">
                        <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </Spotlight>
              </li>
            </Reveal>
          ))}
        </ol>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-widest text-muted">Education</p>
          {education.map((e, i) => (
            <Reveal key={e.short} delay={0.1 + i * 0.1}>
              <Spotlight className="rounded-2xl border border-line bg-card p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs text-muted">{e.period}</p>
                    <h3 className="mt-2 font-semibold tracking-tight">{e.degree}</h3>
                    <p className="mt-1 text-sm text-muted">{e.school}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-semibold tracking-tight text-gradient">{e.grade}</p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-muted">CGPA</p>
                  </div>
                </div>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------------- Contact ---------------- */

export function Contact() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-line bg-card px-6 py-16 text-center sm:px-12 sm:py-24">
            <div className="bg-grid pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[600px] -translate-x-1/2 rounded-full bg-accent/15 blur-[100px]" />
            <div className="relative">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Contact</p>
              <h2 className="mx-auto mt-4 max-w-2xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                Let&apos;s build something people use every day.
              </h2>
              <p className="mx-auto mt-5 max-w-lg text-lg text-pretty text-muted">
                I&apos;m looking for full-stack and frontend roles on product teams. Drop me a line and I&apos;ll get back to you.
              </p>
              <div className="mt-10 flex justify-center">
                <CopyEmail email={profile.email} />
              </div>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <ButtonLink href={profile.linkedin} variant="ghost" external>
                  LinkedIn <ExternalArrow />
                </ButtonLink>
                <ButtonLink href={profile.github} variant="ghost" external>
                  GitHub <ExternalArrow />
                </ButtonLink>
                {profile.resume && (
                  <ButtonLink href={profile.resume} variant="ghost" download>
                    Résumé
                  </ButtonLink>
                )}
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
