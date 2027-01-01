import Link from "next/link";
import { GridBackground } from "@/components/grid-background";
import { projects } from "@/lib/projects";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-24 pb-20">
        <GridBackground />
        <div className="flex flex-col items-start gap-6">
          <span className="rounded-full border border-[#1f1f1f] bg-[#0a0a0a] px-3 py-1 font-mono text-xs text-zinc-400">
            <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-[#3ecf8e]" />
            Disponible pour missions
          </span>
          <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">
            Cianney
            <br />
            <span className="text-zinc-500">Développeur fullstack.</span>
          </h1>
          <p className="max-w-xl text-lg text-zinc-400">
            Je construis des outils web rapides et sobres — du front au back,
            avec une attention particulière à la performance et à l&apos;expérience.
          </p>
          <div className="flex gap-3">
            <Link
              href="/projets"
              className="rounded-md bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-zinc-200"
            >
              Voir les projets
            </Link>
            <a
              href="mailto:hello@cianney.dev"
              className="rounded-md border border-[#1f1f1f] bg-[#0a0a0a] px-4 py-2 text-sm transition-colors hover:border-[#2e2e2e] hover:bg-[#111]"
            >
              Me contacter →
            </a>
          </div>
        </div>
      </section>

      {/* Projets phares */}
      <section className="border-t border-[#1f1f1f] py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#3ecf8e]">
              Projets
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">
              Sélection récente
            </h2>
          </div>
          <Link
            href="/projets"
            className="group text-sm text-zinc-400 transition-colors hover:text-white"
          >
            Tout voir
            <span className="ml-1 inline-block transition-transform group-hover:translate-x-1">
              →
            </span>
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {projects.slice(0, 4).map((p) => (
            <Link
              key={p.slug}
              href={`/projets#${p.slug}`}
              className="group rounded-lg border border-[#1f1f1f] bg-[#0a0a0a] p-6 transition-colors hover:border-[#2e2e2e] hover:bg-[#111]"
            >
              <h3 className="mb-2 font-medium">{p.title}</h3>
              <p className="mb-4 text-sm text-zinc-400">{p.description}</p>
              <div className="flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded border border-[#1f1f1f] bg-black px-2 py-0.5 font-mono text-[11px] text-zinc-500"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}