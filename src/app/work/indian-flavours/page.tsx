import type { Metadata } from "next";
import Link from "next/link";
import { ArchitectureMap } from "@/components/ArchitectureMap";
import { Block } from "@/components/CaseStudy";
import { ErpMockup } from "@/components/ErpMockup";
import { FlowStepper } from "@/components/FlowStepper";
import { Reveal, Spotlight } from "@/components/motion";
import { Arrow, ButtonLink, Chip, Container } from "@/components/ui";
import { indianFlavours as p } from "@/data/resume";

export const metadata: Metadata = {
  title: "Indian Flavours case study",
  description:
    "How Nizamuddin works on Indian Flavours, a commerce and food-manufacturing ERP with a Next.js storefront, a staff dashboard and an Express API.",
};

export default function IndianFlavoursCaseStudy() {
  const meta: [string, string][] = [
    ["Company", p.company],
    ["Role", p.role],
    ["Apps", "Storefront, ERP, API"],
    ["Repo", "pnpm monorepo"],
  ];

  return (
    <article>
      <header className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[460px] w-[800px] -translate-x-1/2 rounded-full bg-amber-500/10 blur-[120px]" />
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
                <h1 className="mt-4 text-5xl font-semibold tracking-tight sm:text-7xl">{p.name}</h1>
                <p className="mt-4 text-2xl tracking-tight text-pretty text-muted sm:text-3xl">{p.tagline}</p>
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
              <ErpMockup />
              <p className="mt-12 text-center font-mono text-[10px] text-muted">Illustration, not a product screenshot</p>
            </Reveal>
          </div>
        </Container>
      </header>

      <Block eyebrow="01 · Overview" title="The product">
        <p className="text-lg leading-relaxed text-pretty text-muted">{p.description}</p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {p.apps.map((a) => (
            <Spotlight key={a.name} className="rounded-2xl border border-line bg-card p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-accent">{a.tech}</p>
              <h3 className="mt-2 font-semibold tracking-tight">{a.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{a.body}</p>
            </Spotlight>
          ))}
        </div>
      </Block>

      <Block eyebrow="02 · Architecture" title="Three channels, four stores">
        <p className="mb-8 max-w-2xl text-lg text-pretty text-muted">
          Each client talks to its own API channel with its own security rules. Behind them, each kind of data lives in
          the store that suits it best.
        </p>
        <ArchitectureMap />
      </Block>

      <Block eyebrow="03 · The core flow" title="From farm to doorstep">
        <p className="mb-8 max-w-2xl text-lg text-pretty text-muted">
          The ERP follows raw materials all the way to a customer&apos;s order, and every lot can be traced to the batch,
          the pack and the order it ended up in. Press play, or click any step.
        </p>
        <FlowStepper />
      </Block>

      <Block eyebrow="04 · Engineering" title="How it's built">
        <div className="grid gap-4 sm:grid-cols-2">
          {p.practices.map((x, i) => (
            <Spotlight key={x.title} className="rounded-2xl border border-line bg-card p-6">
              <span className="font-mono text-xs text-muted">0{i + 1}</span>
              <h3 className="mt-3 font-semibold tracking-tight">{x.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{x.body}</p>
            </Spotlight>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {p.stack.map((t) => (
            <Chip key={t} active>
              {t}
            </Chip>
          ))}
        </div>
      </Block>

      <section className="border-t border-line py-20">
        <Container className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Want to talk about how this was built?</h2>
            <p className="mt-2 text-muted">I&apos;m happy to go deeper on the architecture or any part of the flow.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/#contact">
              Get in touch <Arrow />
            </ButtonLink>
            <ButtonLink href="/work/skilldeck" variant="ghost">
              Skilldeck case study
            </ButtonLink>
          </div>
        </Container>
      </section>
    </article>
  );
}
