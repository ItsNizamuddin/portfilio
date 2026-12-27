import { profile, skills, stats } from "@/data/resume";
import { Arrow, ButtonLink, Container } from "./ui";

/* A tiny hand-rolled syntax highlighter for the editor card. */
const K = ({ children }: { children: string }) => <span className="text-accent-2">{children}</span>;
const S = ({ children }: { children: string }) => <span className="text-accent">&quot;{children}&quot;</span>;
const P = ({ children }: { children: string }) => <span className="text-fg">{children}</span>;
const D = ({ children }: { children: string }) => <span className="text-muted">{children}</span>;

function EditorCard() {
  const lines = [
    <><D>{"// "}</D><D>nizamuddin.ts</D></>,
    <><K>export const</K> <P>developer</P> <D>=</D> <D>{"{"}</D></>,
    <>  <P>name</P><D>:</D> <S>{profile.name}</S><D>,</D></>,
    <>  <P>role</P><D>:</D> <S>{profile.role}</S><D>,</D></>,
    <>  <P>based</P><D>:</D> <S>{profile.location}</S><D>,</D></>,
    <>  <P>frontend</P><D>: [</D><S>Next.js</S><D>, </D><S>React</S><D>, </D><S>TypeScript</S><D>],</D></>,
    <>  <P>backend</P><D>: [</D><S>Node.js</S><D>, </D><S>Express</S><D>],</D></>,
    <>  <P>data</P><D>: [</D><S>PostgreSQL</S><D>, </D><S>MongoDB</S><D>, </D><S>Redis</S><D>],</D></>,
    <>  <P>shipping</P><D>: [</D><S>Indian Flavours</S><D>, </D><S>Skilldeck</S><D>],</D></>,
    <>  <P>openToWork</P><D>:</D> <span className="text-amber-500">{String(profile.openToWork)}</span><D>,</D></>,
    <><D>{"};"}</D><span className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 animate-pulse bg-accent" /></>,
  ];

  return (
    <div className="relative">
      <div className="absolute -inset-8 -z-10 rounded-[2rem] bg-gradient-to-tr from-accent/20 via-transparent to-accent-2/20 blur-3xl" />
      <div className="overflow-hidden rounded-2xl border border-line-strong bg-surface/80 shadow-2xl backdrop-blur">
        <div className="flex items-center gap-2 border-b border-line px-4 py-3">
          <span className="size-3 rounded-full bg-[#ff5f57]" />
          <span className="size-3 rounded-full bg-[#febc2e]" />
          <span className="size-3 rounded-full bg-[#28c840]" />
          <span className="ml-3 rounded-md bg-line px-2 py-0.5 font-mono text-[11px] text-muted">nizamuddin.ts</span>
        </div>
        <pre className="overflow-x-auto p-5 font-mono text-[12.5px] leading-6 sm:text-[13px]">
          {lines.map((line, i) => (
            <div key={i} className="flex">
              <span className="mr-5 w-4 shrink-0 select-none text-right text-muted/50">{i + 1}</span>
              <code className="whitespace-pre">{line}</code>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
}

function Marquee() {
  const items = Array.from(new Set(skills.flatMap((s) => s.items)));
  const row = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden border-y border-line py-5" aria-label="Technologies I use">
      <div className="flex w-max animate-marquee gap-10">
        {row.map((t, i) => (
          <span key={i} aria-hidden={i >= items.length} className="flex items-center gap-10 font-mono text-sm whitespace-nowrap text-muted">
            {t}
            <span className="size-1 rounded-full bg-line-strong" />
          </span>
        ))}
      </div>
    </div>
  );
}

/** CSS-only entrance with a stagger delay in ms. */
function FadeUp({ d = 0, className = "", children }: { d?: number; className?: string; children: React.ReactNode }) {
  return (
    <div className={`fade-up ${className}`} style={{ "--d": `${d}ms` } as React.CSSProperties}>
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 sm:pt-44">
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-accent/10 blur-[120px]" />

      <Container className="grid grid-cols-1 items-center gap-14 pb-20 lg:grid-cols-[1.15fr_1fr] [&>*]:min-w-0 lg:pb-28">
        <div>
          {profile.openToWork && (
            <FadeUp>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted backdrop-blur transition hover:border-accent/40 hover:text-fg">
                <span className="size-1.5 rounded-full bg-accent animate-pulse-dot" />
                Open to full-stack roles
              </a>
            </FadeUp>
          )}
          <FadeUp d={60}>
            <h1 className="mt-6 text-[2.5rem] leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
              I build SaaS features <span className="text-gradient">from schema to screen.</span>
            </h1>
          </FadeUp>
          <FadeUp d={120}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">{profile.intro}</p>
          </FadeUp>
          <FadeUp d={180} className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="/#work">
              See my work <Arrow />
            </ButtonLink>
            {profile.resume ? (
              <ButtonLink href={profile.resume} variant="ghost" download>
                Download résumé
              </ButtonLink>
            ) : (
              <ButtonLink href="#contact" variant="ghost">
                Get in touch
              </ButtonLink>
            )}
          </FadeUp>
          <FadeUp d={260}>
            <dl className="mt-12 grid max-w-md grid-cols-3 gap-6 border-t border-line pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</dd>
                  <dd className="mt-1 text-xs leading-snug text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>

        <FadeUp d={260}>
          <EditorCard />
        </FadeUp>
      </Container>

      <Marquee />
    </section>
  );
}
