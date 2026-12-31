import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POSTS, getPost } from "@/lib/blog";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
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
    <article className="text-page">
      <p className="center muted"><Link href="/blog">Dicas de carreira</Link></p>
      <h1>{post.title}</h1>
      <p className="center muted">
        Por <Link href="/autor">{SITE.author}</Link> ·{" "}
        {post.date.split("-").reverse().join("/")}
      </p>
      {post.paragraphs.map((par, i) => (
        <p key={i}>{par}</p>
      ))}
      <div className="ad-slot">Espaço reservado para publicidade (Google AdSense)</div>
      <div className="btn-row">
        <Link className="btn" href="/vagas">Ver vagas abertas</Link>
        <a className="btn green" href={SITE.channelUrl} target="_blank" rel="noreferrer">
          Canal de vagas no WhatsApp
        </a>
      </div>
    </article>
  );
}
