import { notFound } from "next/navigation";
import Link from "next/link";
import { getPost, getAllPosts } from "@/lib/posts";
import { MDXRemote } from "next-mdx-remote/rsc";

export async function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post?.meta.title ?? "Article" };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <article className="py-16">
      <Link
        href="/blog"
        className="mb-8 inline-block text-sm text-zinc-500 transition-colors hover:text-white"
      >
        ← Blog
      </Link>
      <p className="mb-2 font-mono text-xs text-zinc-500">{post.meta.date}</p>
      <h1 className="mb-8 text-4xl font-semibold tracking-tight">
        {post.meta.title}
      </h1>
      <div className="prose prose-invert max-w-none">
        <MDXRemote source={post.content} />
      </div>
    </article>
  );
}