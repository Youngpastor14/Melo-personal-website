import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Melo Kaji for venture collaborations, product design, AI solutions, or strategic advisory.",
};

export default function ContactPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "themelokaji@gmail.com";

  return (
    <div className="page-shell container">
      <div className="page-intro">
        <p className="eyebrow">DIRECT CONTACT</p>
        <h1>
          Let&apos;s make<br />
          <em>something meaningful.</em>
        </h1>
        <p className="page-lede">
          Have a project, a digital venture, a question, or an opportunity worth exploring? I read every note and respond with intention.
        </p>
      </div>

      <div className="contact-layout">
        <div className="contact-sidebar">
          <div>
            <p className="eyebrow">GOOD REASONS TO REACH OUT</p>
            <div className="contact-reasons">
              <div className="contact-reason-item">
                <span className="reason-num">01</span>
                <div>
                  <strong>Project inquiries</strong>
                  <p>Brand architecture, website design, web applications, and AI-assisted digital solutions.</p>
                </div>
              </div>
              <div className="contact-reason-item">
                <span className="reason-num">02</span>
                <div>
                  <strong>Ventures &amp; Partnerships</strong>
                  <p>Co-founding, building products, and exploring ambitious technology collaborations.</p>
                </div>
              </div>
              <div className="contact-reason-item">
                <span className="reason-num">03</span>
                <div>
                  <strong>Advisory &amp; Conversations</strong>
                  <p>Strategic sounding board for early-stage founders, systems thinking, and technical direction.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-meta-box">
            <div className="meta-row">
              <span className="meta-label">Response Time</span>
              <span className="meta-value">Direct reply within 24–48 hours</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Location</span>
              <span className="meta-value">Lagos, Nigeria (WAT / UTC+1) · Available worldwide</span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Availability</span>
              <span className="meta-value status-badge">
                <span className="status-dot" /> Open to select collaborations
              </span>
            </div>
            <div className="meta-row">
              <span className="meta-label">Direct Email</span>
              <a
                href={`mailto:${contactEmail}?subject=${encodeURIComponent("Hello Melo — Let's connect")}`}
                className="direct-email-link"
              >
                Send me a mail ↗
              </a>
            </div>
            <div className="meta-row">
              <span className="meta-label">WhatsApp</span>
              <a
                href="https://wa.me/2349165025491"
                target="_blank"
                rel="noopener noreferrer"
                className="direct-email-link"
              >
                Chat on WhatsApp ↗
              </a>
            </div>
          </div>
        </div>

        <ContactForm defaultEmail={contactEmail} />
      </div>
    </div>
  );
}
