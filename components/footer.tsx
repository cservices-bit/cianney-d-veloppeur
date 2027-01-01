export function Footer() {
  return (
    <footer className="mt-32 border-t border-[#1f1f1f]">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-xs">
          © {new Date().getFullYear()} Cianney — construit avec Next.js
        </p>
        <ul className="flex gap-6">
          <li>
            <a href="https://github.com/cianney" className="hover:text-white">GitHub</a>
          </li>
          <li>
            <a href="https://linkedin.com/in/cianney" className="hover:text-white">LinkedIn</a>
          </li>
          <li>
            <a href="mailto:hello@cianney.dev" className="hover:text-white">Email</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}