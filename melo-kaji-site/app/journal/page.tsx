import type { Metadata } from "next";
export const metadata: Metadata = { title: "Journal" };
const topics = ["Building", "Business", "Technology", "Perspectives"];
export default function JournalPage() {
 return <div className="page-shell container"><div className="page-intro"><p className="eyebrow">THE JOURNAL</p><h1>Thinking out loud.<br /><em>Learning in public.</em></h1><p className="page-lede">Notes, ideas, observations and lessons from the process of building businesses, exploring technology and figuring things out.</p></div><div className="topic-pills">{topics.map(t=><span key={t}>{t}</span>)}</div><div className="journal-empty"><p className="eyebrow">A NOTE ON THIS SPACE</p><h2>Good thinking takes time.</h2><p>The journal is being set up. It will bring together original writing, field notes and carefully attributed ideas worth sharing. I would rather publish something useful than fill this page for the sake of activity.</p></div><div className="journal-principle"><span>01</span><p>Original perspectives will be written in my own voice. Curated ideas will always credit their original sources and include context or commentary.</p></div></div>;
}
