import Link from "next/link";

const links = [
  { href: "/projets", label: "Projets" },
  { href: "/blog", label: "Blog" },
  { href: "/a-propos", label: "À propos" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#1f1f1f] bg-black/70 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-mono text-sm font-medium tracking-tight">
          cianney<span className="text-[#3ecf8e]">.dev</span>
        </Link>
        <ul className="flex items-center gap-6 text-sm text-zinc-400">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                className="transition-colors hover:text-white"
              >
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href="https://github.com/cianney"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-400 transition-colors hover:text-white"
              aria-label="GitHub"
            >
              GitHub
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}