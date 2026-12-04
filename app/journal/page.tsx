import type { Metadata } from "next";
import { JOURNAL_POSTS } from "@/lib/journal";
import { JournalBrowser } from "@/components/journal-browser";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Field notes, stories, and perspectives from Melo Kaji on building products, business systems, technology, and AI.",
};

export default function JournalPage() {
  return (
    <div className="page-shell container">
      <div className="page-intro">
        <p className="eyebrow">THE JOURNAL</p>
        <h1>
          Thinking out loud.<br />
          <em>Learning in public.</em>
        </h1>
        <p className="page-lede">
          Honest stories and simple lessons from building projects, working with new tech, and turning ideas into real things people can use.
        </p>
      </div>

      <JournalBrowser posts={JOURNAL_POSTS} />

      <div className="journal-principle">
        <span>01</span>
        <p>
          Every note here comes from real work—things we tested at Fortex Forge, lessons from building Wagora and Socialli, and real talks with other builders.
        </p>
      </div>
    </div>
  );
}
