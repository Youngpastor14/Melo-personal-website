"use client";

import { useState } from "react";
import Link from "next/link";
import type { JournalCategory, JournalPost } from "@/lib/journal";

const CATEGORIES: Array<"All" | JournalCategory> = [
  "All",
  "Building",
  "Technology",
  "Entrepreneurship",
  "Business",
];

type Props = {
  posts: JournalPost[];
};

export function JournalBrowser({ posts }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | JournalCategory>("All");

  const filteredPosts =
    selectedCategory === "All"
      ? posts
      : posts.filter((post) => post.category === selectedCategory);

  const featuredPost =
    selectedCategory === "All"
      ? filteredPosts.find((p) => p.featured) || filteredPosts[0]
      : null;

  const listPosts = featuredPost
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div className="journal-filter-bar" role="tablist" aria-label="Filter journal entries by topic">
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setSelectedCategory(cat)}
              className={`journal-filter-tab ${isActive ? "journal-filter-tab-active" : ""}`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Lead Story */}
      {featuredPost ? (
        <Link href={`/journal/${featuredPost.slug}`} className="journal-featured-card">
          <div className="journal-featured-meta">
            <span className="journal-featured-label">Featured essay</span>
            <span aria-hidden="true">·</span>
            <span>{featuredPost.category}</span>
            <span aria-hidden="true">·</span>
            <span>{featuredPost.date}</span>
            <span aria-hidden="true">·</span>
            <span>{featuredPost.readTime}</span>
          </div>
          <h2>{featuredPost.title}</h2>
          <p className="journal-featured-deck">{featuredPost.hook}</p>
          <div className="journal-featured-footer">
            <span>Read the full story</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </div>
        </Link>
      ) : null}

      {/* Numbered Story Index */}
      <div className="journal-list">
        {listPosts.map((post) => (
          <Link href={`/journal/${post.slug}`} className="journal-row journal-row-rich" key={post.slug}>
            <span className="journal-index">{post.number}</span>
            <div className="journal-row-body">
              <div className="journal-meta-line">
                <span>{post.category}</span>
                <span aria-hidden="true">·</span>
                <span>{post.readTime}</span>
              </div>
              <h3>{post.title}</h3>
              <p className="journal-row-hook">{post.hook}</p>
            </div>
            <span className="journal-date">{post.date}</span>
            <span className="arrow" aria-hidden="true">↗</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
