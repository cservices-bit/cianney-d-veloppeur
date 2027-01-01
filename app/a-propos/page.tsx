export const metadata = { title: "À propos" };

export default function AboutPage() {
  return (
    <section className="max-w-2xl py-16">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#3ecf8e]">
        À propos
      </p>
      <h1 className="mb-8 text-4xl font-semibold tracking-tight">
        Salut, moi c&apos;est Cianney.
      </h1>
      <div className="space-y-4 text-zinc-400">
        <p>
          Développeur fullstack. Je conçois et construis des applications web
          de bout en bout — du design de la base de données à l&apos;interface.
        </p>
        <p>
          J&apos;aime les outils sobres, rapides, et le code lisible. Je passe
          beaucoup de temps à lire du code open source et à comprendre comment
          les bonnes équipes construisent leurs produits.
        </p>
        <p>
          En dehors du code, je m&apos;intéresse à la typographie, aux
          interfaces minimalistes et à l&apos;artisanat logiciel.
        </p>
      </div>
      <div className="mt-12 border-t border-[#1f1f1f] pt-8">
        <p className="mb-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
          Contact
        </p>
        <ul className="space-y-2 text-sm">
          <li>
            <a href="mailto:hello@cianney.dev" className="text-zinc-400 hover:text-white">
              hello@cianney.dev
            </a>
          </li>
          <li>
            <a href="https://github.com/cianney" className="text-zinc-400 hover:text-white">
              github.com/cianney
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}