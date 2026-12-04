import Link from "next/link";
import Image from "next/image";
import { ProjectCard } from "@/components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { JOURNAL_POSTS } from "@/lib/journal";

const featuredNotes = JOURNAL_POSTS.slice(0, 3);

export default function HomePage() {
  return (
    <>
      <section className="hero container">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> ENTREPRENEUR · TECHNOLOGIST · FUTURE FORGER</p>
          <h1>I build ideas into things that move <em>the world forward.</em></h1>
          <p className="hero-intro">I&apos;m Melo Kaji. I build businesses, develop digital solutions and explore the intersection of technology, creativity and systems.</p>
          <div className="button-row">
            <Link className="button button-dark" href="/work">Explore my work <span>↗</span></Link>
            <Link className="button button-light" href="/about">A little about me</Link>
          </div>
          <p className="hero-footnote">Building businesses and ideas with clarity, systems and intention.</p>
        </div>
        <div className="portrait-frame" aria-label="Portrait photograph of Melo Kaji">
          <div className="portrait-container">
            <Image
              src="/assets/aistudio/1aaa_2_c286830d.jpg"
              alt="Melo Kaji - Entrepreneur, Technologist & Future Forger"
              width={700}
              height={700}
              priority
              className="portrait-image"
            />
          </div>
          <div className="portrait-index">01 / THE PERSON BEHIND THE WORK</div>
        </div>
      </section>

      <section className="intro-band">
        <div className="container intro-grid">
          <p className="eyebrow">A LITTLE ABOUT ME <span>01</span></p>
          <div>
            <h2>I don&apos;t just want to have ideas. <em>I want to build them.</em></h2>
            <p className="large-copy">I&apos;m driven by curiosity, a desire to solve meaningful problems and the conviction that great ideas deserve more than imagination. My work spans entrepreneurship, technology, brand building and digital innovation.</p>
            <Link className="text-link" href="/about">More about me <span>↗</span></Link>
          </div>
        </div>
      </section>

      <section className="section container">
        <SectionHeading eyebrow="02 / SELECTED WORK" title="Things I'm building." description="A growing collection of ventures, products and experiments. Some are operating businesses. Others are works in progress. Each one is part of the process." />
        <div className="project-grid">
          <ProjectCard number="01" name="Fortex Forge" category="Creative technology company" description="A creative technology company helping businesses build with clarity and intention." status="Operating business" href="https://fortexforge.com" external />
          <ProjectCard number="02" name="Wagora" category="AI sales technology" description="An AI-powered sales agent exploring smarter ways for businesses to manage sales opportunities." status="Product venture" href="https://getwagora.com" external />
          <div className="project-card project-card-muted">
            <div className="project-card-top"><span className="project-number">03</span><span className="project-status">Exploration</span></div>
            <div className="project-card-main"><p className="eyebrow">AI &amp; SOCIAL MEDIA</p><h3>Socialli<span className="blue-dot">.</span></h3><p>An exploration of AI-powered social media management and workflow automation.</p></div>
            <div className="project-card-bottom"><span>More details coming as it develops</span><span className="arrow">↗</span></div>
          </div>
        </div>
        <div className="section-end"><Link className="text-link" href="/work">Explore all work <span>↗</span></Link></div>
      </section>

      <section className="services-strip">
        <div className="container services-grid">
          <div><p className="eyebrow">03 / HOW I CAN HELP</p><h2>Thoughtful work.<br /><em>Practical outcomes.</em></h2><p className="muted-copy">I bring together strategy, design, development and AI-assisted workflows to help turn business needs into useful digital experiences.</p><Link className="text-link" href="/services">Explore services <span>↗</span></Link></div>
          <div className="service-list">
            {["Brand strategy & identity", "Website design & development", "AI-assisted digital solutions", "Business & digital consulting"].map((item, i) => <div className="service-list-item" key={item}><span>0{i + 1}</span><strong>{item}</strong><span>↗</span></div>)}
          </div>
        </div>
      </section>

      <section className="section container journal-section">
        <SectionHeading eyebrow="04 / FROM THE JOURNAL" title="Notes from the building process." description="Honest stories and simple lessons from building businesses, figuring out tech, and turning ideas into things that work." />
        <div className="journal-list">
          {featuredNotes.map((post) => (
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
        <Link className="text-link" href="/journal">Read all notes in the journal <span>↗</span></Link>
      </section>

      <section className="currently-band">
        <div className="container currently-grid"><p className="eyebrow">05 / CURRENTLY</p><div><h2>Always building.<br /><em>Always exploring.</em></h2><p className="large-copy">Exploring new ideas, learning emerging technologies, developing products and finding better ways to turn possibilities into reality.</p><p className="currently-status"><span className="status-dot" /> Open to thoughtful collaborations and interesting conversations.</p></div></div>
      </section>

      <section className="contact-cta container">
        <p className="eyebrow">06 / LET&apos;S CONNECT</p>
        <h2>Have an idea worth <em>building?</em></h2>
        <p>I&apos;m interested in meaningful conversations, ambitious projects and collaborations with people who are serious about creating something worthwhile.</p>
        <Link className="button button-dark" href="/contact">Start a conversation <span>↗</span></Link>
      </section>
    </>
  );
}
