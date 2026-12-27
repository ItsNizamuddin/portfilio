import Link from "next/link";
import { profile } from "@/data/resume";
import { Container } from "./ui";

export function Footer() {
  const elsewhere = [
    { href: profile.github, label: "GitHub" },
    { href: profile.linkedin, label: "LinkedIn" },
    ...(profile.resume ? [{ href: profile.resume, label: "Résumé" }] : []),
  ];

  return (
    <footer className="border-t border-line py-14">
      <Container className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <p className="flex items-center gap-2 font-mono text-sm">
            <span className="size-2 rounded-full bg-accent" />
            nizamuddin
          </p>
          <p className="mt-3 max-w-xs text-sm text-muted">
            Full-stack developer in {profile.location}. Built with Next.js, Tailwind CSS and Motion.
          </p>
          <p className="mt-6 font-mono text-xs text-muted">
            Press <kbd className="rounded border border-line px-1">⌘K</kbd> anywhere to search.
          </p>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Pages</p>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-accent">Home</Link></li>
            <li><Link href="/work/indian-flavours" className="hover:text-accent">Indian Flavours case study</Link></li>
            <li><Link href="/work/skilldeck" className="hover:text-accent">Skilldeck case study</Link></li>
            <li><Link href="/#projects" className="hover:text-accent">Projects</Link></li>
            <li><Link href="/#contact" className="hover:text-accent">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Elsewhere</p>
          <ul className="space-y-2 text-sm">
            {elsewhere.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">{l.label} ↗</a>
              </li>
            ))}
            <li><a href={`mailto:${profile.email}`} className="hover:text-accent">Email</a></li>
          </ul>
        </div>
      </Container>
      <Container className="mt-12 flex items-center justify-between font-mono text-xs text-muted">
        <span>© {profile.name}</span>
        <a href="#main" className="hover:text-fg">Back to top ↑</a>
      </Container>
    </footer>
  );
}
