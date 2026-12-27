import type { ReactNode } from "react";
import { Reveal } from "./motion";
import { Container } from "./ui";

/** A numbered section of a case study page: label on the left, content on the right. */
export function Block({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-16 sm:py-20">
      <Container className="grid grid-cols-1 gap-10 lg:grid-cols-[280px_1fr] [&>*]:min-w-0">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h2>
        </Reveal>
        <Reveal delay={0.05}>{children}</Reveal>
      </Container>
    </section>
  );
}
