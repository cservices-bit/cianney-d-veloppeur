import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export const metadata = { title: "Blog" };

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <section className="py-16">
      <p className="mb-2 font-mono text-xs uppercase tracking-widest text-[#3ecf8e]">
        Blog
      </p>
      <h1 className="mb-12 text-4xl font-semibold tracking-tight">Écrits</h1>
      {posts.length === 0 ? (
        <p className="text-zinc-500">Aucun article pour l&apos;instant.</p>
      ) : (
        <ul className="space-y-6">
          {posts.map((p) => (
            <li key={p.slug} className="border-b border-[#1f1f1f] pb-6">
              <Link href={`/blog/${p.slug}`} className="group block">
                <div className="mb-1 font-mono text-xs text-zinc-500">
                  {p.date}
                </div>
                <h2 className="mb-2 text-lg font-medium transition-colors group-hover:text-[#3ecf8e]">
                  {p.title}
                </h2>
                <p className="text-sm text-zinc-400">{p.summary}</p>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}