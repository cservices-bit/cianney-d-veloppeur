import Link from "next/link";
import { projects } from "@/lib/projects";

export const metadata = { title: "Projets" };

export default function ProjetsPage() {
  return (
    <section className="py-16">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#3ecf8e]">
        Projets
      </p>
      <h1 className="mb-12 text-4xl font-semibold tracking-tight">
        Ce que j&apos;ai construit
      </h1>
      <ul className="space-y-4">
        {projects.map((p) => (
          <li
            key={p.slug}
            id={p.slug}
            className="rounded-lg border border-[#1f1f1f] bg-[#0a0a0a] p-6 transition-colors hover:border-[#2e2e2e]"
          >
            <div className="mb-2 flex items-baseline justify-between">
              <h2 className="text-lg font-medium">{p.title}</h2>
              <span className="font-mono text-xs text-zinc-500">{p.year}</span>
            </div>
            <p className="mb-4 text-sm text-zinc-400">{p.description}</p>
            <div className="mb-4 flex flex-wrap gap-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="rounded border border-[#1f1f1f] bg-black px-2 py-0.5 font-mono text-[11px] text-zinc-500"
                >
                  {s}
                </span>
              ))}
            </div>
            <div className="flex gap-4 text-sm">
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Démo →
                </a>
              )}
              {p.repo && (
                <a
                  href={p.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="text-zinc-400 transition-colors hover:text-white"
                >
                  Code →
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}