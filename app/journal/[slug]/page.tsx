import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JOURNAL_POSTS, getJournalPost } from "@/lib/journal";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return JOURNAL_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPost(slug);
  if (!post) {
    return { title: "Journal" };
  }
  return {
    title: post.title,
    description: post.deck,
  };
}

export default async function JournalArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const post = getJournalPost(slug);

  if (!post) {
    notFound();
  }

  const currentIndex = JOURNAL_POSTS.findIndex((p) => p.slug === post.slug);
  const nextPost = JOURNAL_POSTS[(currentIndex + 1) % JOURNAL_POSTS.length];

  return (
    <article className="page-shell container article-shell">
      <div className="article-back-row">
        <Link href="/journal" className="article-back-link">
          <span aria-hidden="true">←</span> Back to Journal
        </Link>
      </div>

      <header className="article-header">
        <div className="article-meta-line">
          <span className="article-number">{post.number}</span>
          <span aria-hidden="true">·</span>
          <span>{post.category}</span>
          <span aria-hidden="true">·</span>
          <span>{post.date}</span>
          <span aria-hidden="true">·</span>
          <span>{post.readTime}</span>
        </div>

        <h1>{post.title}</h1>
        <p className="article-deck">{post.deck}</p>
      </header>

      <div className="article-body">
        {post.sections.map((section, idx) => (
          <section className="article-section" key={idx}>
            {section.heading ? <h2>{section.heading}</h2> : null}
            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx}>{paragraph}</p>
            ))}
            {section.quote ? (
              <blockquote className="article-pullquote">
                <p>{section.quote}</p>
              </blockquote>
            ) : null}
          </section>
        ))}

        <div className="article-takeaway">
          <p className="eyebrow">KEY TAKEAWAY</p>
          <p className="article-takeaway-text">{post.takeaway}</p>
        </div>
      </div>

      <footer className="article-footer">
        <div className="article-next">
          <p className="eyebrow">NEXT IN THE JOURNAL</p>
          <Link href={`/journal/${nextPost.slug}`} className="article-next-link">
            <div>
              <span className="article-next-meta">
                {nextPost.number} · {nextPost.category} · {nextPost.readTime}
              </span>
              <h3>{nextPost.title}</h3>
            </div>
            <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        </div>

        <div className="article-cta-bar">
          <div>
            <strong>Got thoughts on this story?</strong>
            <p>I love trading ideas with builders, founders, and anyone trying to bring something real to life.</p>
          </div>
          <Link href="/contact" className="button button-dark">
            Start a conversation <span>↗</span>
          </Link>
        </div>
      </footer>
    </article>
  );
}
