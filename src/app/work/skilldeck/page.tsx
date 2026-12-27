import type { Metadata } from "next";
import Link from "next/link";
import { Block } from "@/components/CaseStudy";
import { LmsMockup } from "@/components/LmsMockup";
import { Reveal, Spotlight } from "@/components/motion";
import { SkilldeckExplorer } from "@/components/SkilldeckExplorer";
import { Arrow, ButtonLink, Chip, Container } from "@/components/ui";
import { skilldeck, skilldeckLayers, skilldeckModules } from "@/data/resume";

export const metadata: Metadata = {
  title: "Skilldeck case study",
  description:
    "How Nizamuddin builds Skilldeck, a SaaS platform for training companies, across its LMS and analytics modules.",
};

export default function SkilldeckCaseStudy() {
  const meta = [
    ["Company", skilldeck.company],
    ["Role", skilldeck.role],
    ["Period", skilldeck.period],
    ["Team", skilldeck.team],
  ];

  return (
    <article>
      {/* Header */}
      <header className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[460px] w-[800px] -translate-x-1/2 rounded-full bg-accent-2/10 blur-[120px]" />
        <Container>
          <Reveal>
            <Link href="/#work" className="group inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-fg">
              <Arrow className="rotate-180" /> Back to home
            </Link>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 items-center gap-14 lg:grid-cols-[1.1fr_1fr] [&>*]:min-w-0">
            <div>
              <Reveal delay={0.05}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">Case study</p>
                <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">{skilldeck.name}</h1>
                <p className="mt-4 text-2xl tracking-tight text-muted sm:text-3xl">{skilldeck.tagline}</p>
              </Reveal>
              <Reveal delay={0.1}>
                <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-line pt-6 sm:grid-cols-4">
                  {meta.map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[10px] uppercase tracking-widest text-muted">{k}</dt>
                      <dd className="mt-1 text-sm font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
            <Reveal delay={0.15} className="px-2 pb-6 sm:px-6">
              <LmsMockup />
              <p className="mt-10 text-center font-mono text-[10px] text-muted">Illustration, not a product screenshot</p>
            </Reveal>
          </div>
        </Container>
      </header>

      <Block eyebrow="01 · Overview" title="The product">
        <div className="space-y-5 text-lg leading-relaxed text-pretty text-muted">
          <p>{skilldeck.description}</p>
          <p>
            Every module shares the same stack: React and Next.js pages, rendered on the server, talking to Node.js REST
            APIs backed by MySQL and MongoDB. That means a change to one shared API or data model can affect several
            modules, so features have to be designed together.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {skilldeck.stack.map((t) => (
            <Chip key={t} active>
              {t}
            </Chip>
          ))}
        </div>
      </Block>

      <Block eyebrow="02 · What I built" title="Three modules, three layers">
        <div className="grid gap-4 sm:grid-cols-2">
          {skilldeckModules.map((m) => (
            <Spotlight key={m.id} className="rounded-2xl border border-line bg-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">{m.area}</p>
              <h3 className="mt-2 text-lg font-semibold tracking-tight">{m.name}</h3>
              <p className="mt-1 text-sm text-muted">{m.summary}</p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {skilldeckLayers
                  .filter((l) => m.work[l.id])
                  .map((l) => (
                    <li key={l.id} className="grid grid-cols-[72px_1fr] gap-3 text-sm">
                      <span className="font-mono text-[11px] text-muted">{l.name}</span>
                      <span className="text-fg/85">{m.work[l.id]}</span>
                    </li>
                  ))}
              </ul>
            </Spotlight>
          ))}
        </div>
      </Block>

      <Block eyebrow="03 · Architecture" title="Follow a request">
        <p className="mb-8 max-w-2xl text-lg text-pretty text-muted">
          Pick a module. A request travels from the screen down to the database, and the layers I built for that module
          light up.
        </p>
        <SkilldeckExplorer />
      </Block>

      <Block eyebrow="04 · How I work" title="Beyond the features">
        <div className="grid gap-4 md:grid-cols-3">
          {skilldeck.practices.map((p, i) => (
            <Spotlight key={p.title} className="rounded-2xl border border-line bg-card p-6">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="mt-3 font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.body}</p>
            </Spotlight>
          ))}
        </div>
      </Block>

      <section className="border-t border-line py-20">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Want to talk about how this was built?</h2>
            <p className="mt-2 text-muted">I&apos;m happy to go deeper on any of these modules.</p>
          </div>
          <div className="flex gap-3">
            <ButtonLink href="/#contact">
              Get in touch <Arrow />
            </ButtonLink>
            <ButtonLink href="/#projects" variant="ghost">
              More projects
            </ButtonLink>
          </div>
        </Container>
      </section>
    </article>
  );
}
