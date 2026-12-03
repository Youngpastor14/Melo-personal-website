import type { Metadata } from "next";
import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="page-shell container">
      <div className="page-intro">
        <p className="eyebrow">A LITTLE ABOUT ME</p>
        <h1>
          Curious by nature.<br />
          <em>Driven to build.</em>
        </h1>
        <p className="page-lede">
          I&apos;m Melo Kaji, an entrepreneur and technologist interested in the ideas, tools and systems that help people build meaningful things.
        </p>
      </div>
      <div className="about-layout">
        <div className="about-photo">
          <div className="portrait-container">
            <Image
              src="/assets/aistudio/1aaa_2_c286830d.jpg"
              alt="Melo Kaji - Editorial Portrait"
              width={700}
              height={850}
              priority
              className="portrait-image"
            />
          </div>
        </div>
        <div className="prose">
          <h2>The person behind the projects.</h2>
          <p>
            My interests sit at the intersection of business, technology, creativity and systems. I enjoy understanding how things work, finding opportunities to make them better and turning ideas into practical outcomes.
          </p>
          <p>
            My journey is still unfolding. I&apos;m building businesses, exploring digital products, learning through experimentation and documenting the lessons that come with the process.
          </p>
          <h2>Why “Melo Kaji”?</h2>
          <p>
            Melo Kaji represents the idea of a future forger: someone who shapes what comes next through curiosity, deliberate action and the willingness to make things real.
          </p>
          <h2>How I think about building.</h2>
          <p>
            <strong>Clarity before complexity.</strong> Understand the problem before reaching for a solution.
          </p>
          <p>
            <strong>Systems create consistency.</strong> Good ideas need structures that help them survive execution.
          </p>
          <p>
            <strong>Intention matters.</strong> Build for a reason, create value and keep learning.
          </p>
        </div>
      </div>
      <section className="page-bottom-note">
        <SectionHeading
          eyebrow="THE WORK IN PROGRESS"
          title="I'm still becoming."
          description="This website is a living record of the work, the experiments and the lessons along the way. It will grow as the work grows."
        />
      </section>
    </div>
  );
}
