"use client";

import { useState } from "react";

const INQUIRY_TYPES = [
  "Ventures & Digital Products",
  "Brand & Identity Design",
  "AI & Systems Advisory",
  "General Conversation",
];

const TIMELINE_OPTIONS = [
  "Immediate (< 1 month)",
  "1–3 months",
  "Flexible / Exploratory",
];

type Props = {
  defaultEmail?: string;
};

type CopyState = "idle" | "copied" | "failed";

function copyTextFallback(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.appendChild(textarea);
  textarea.select();
  let success = false;
  try {
    success = document.execCommand("copy");
  } catch {
    success = false;
  } finally {
    document.body.removeChild(textarea);
  }
  return success;
}

export function ContactForm({ defaultEmail }: Props) {
  const publicEmail =
    defaultEmail || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "themelokaji@gmail.com";

  const [inquiryType, setInquiryType] = useState(INQUIRY_TYPES[0]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [forwardedViaServer, setForwardedViaServer] = useState(false);
  const [copyEmailState, setCopyEmailState] = useState<CopyState>("idle");
  const [copyBriefState, setCopyBriefState] = useState<CopyState>("idle");

  const formattedBrief = `Name: ${name}\nEmail: ${email}\nFocus: ${inquiryType}\nTimeline: ${timeline}\n\nMessage:\n${message}`;

  const mailtoUrl = `mailto:${publicEmail}?subject=${encodeURIComponent(
    `[Inquiry] ${inquiryType} — ${name || "Project Inquiry"}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  const whatsappUrl = `https://wa.me/2349165025491?text=${encodeURIComponent(
    name || message
      ? `Hi Melo,\n\n${formattedBrief}`
      : "Hi Melo, I'd love to connect about a project or idea."
  )}`;

  const copyToClipboard = async (
    text: string,
    setState: React.Dispatch<React.SetStateAction<CopyState>>
  ) => {
    let ok = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        await navigator.clipboard.writeText(text);
        ok = true;
      } else {
        ok = copyTextFallback(text);
      }
    } catch {
      ok = copyTextFallback(text);
    }

    setState(ok ? "copied" : "failed");
    setTimeout(() => setState("idle"), 2600);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage("Please fill in your name, email address, and project brief.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, inquiryType, timeline, message }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        forwarded?: boolean;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setErrorMessage(data.error || "Unable to send your note. Please use the direct email link.");
        setStatus("error");
        return;
      }

      const wasForwarded = Boolean(data.forwarded);
      setForwardedViaServer(wasForwarded);
      setStatus("success");

      if (!wasForwarded) {
        const anchor = document.createElement("a");
        anchor.href = mailtoUrl;
        anchor.style.display = "none";
        document.body.appendChild(anchor);
        anchor.click();
        document.body.removeChild(anchor);
      }
    } catch {
      setErrorMessage("Network error while preparing your inquiry. Please open your email client directly.");
      setStatus("error");
    }
  };

  const handleReset = () => {
    setName("");
    setEmail("");
    setMessage("");
    setErrorMessage("");
    setForwardedViaServer(false);
    setStatus("idle");
  };

  return (
    <div className="contact-card">
      <div className="contact-card-header">
        <div>
          <p className="eyebrow">SEND AN INQUIRY</p>
          <h2>Tell me what you&apos;re thinking.</h2>
        </div>
        <button
          type="button"
          onClick={() => copyToClipboard(publicEmail, setCopyEmailState)}
          className="copy-email-button"
          aria-label="Copy contact email address"
        >
          <span className="copy-icon" aria-hidden="true">⎘</span>
          <span>
            {copyEmailState === "copied"
              ? "Copied to clipboard"
              : copyEmailState === "failed"
              ? "Copy blocked — use link"
              : "Copy direct email"}
          </span>
        </button>
      </div>

      {status === "success" ? (
        <div className="contact-success-state" role="status">
          <div className="success-icon-badge" aria-hidden="true">✓</div>
          <h3>
            {forwardedViaServer
              ? "Inquiry received with clarity."
              : "Your inquiry brief is ready to send."}
          </h3>
          <p className="muted-copy">
            {forwardedViaServer ? (
              <>
                Thank you, <strong>{name}</strong>. Your message has been delivered and I will respond to{" "}
                <strong>{email}</strong> within 24–48 hours.
              </>
            ) : (
              <>
                Thank you, <strong>{name}</strong>. Your email app should open with your inquiry ready to send.
                If it did not launch automatically, use one of the options below.
              </>
            )}
          </p>

          <div className="success-actions">
            <a href={mailtoUrl} className="button button-dark">
              {forwardedViaServer ? "Open copy in mail app" : "Send me a mail"} <span>↗</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="button button-light"
            >
              Chat on WhatsApp <span>↗</span>
            </a>
            <button
              type="button"
              onClick={() => copyToClipboard(formattedBrief, setCopyBriefState)}
              className="button button-light"
            >
              {copyBriefState === "copied"
                ? "Brief copied"
                : copyBriefState === "failed"
                ? "Copy unavailable"
                : "Copy formatted brief"}
            </button>
            <button type="button" onClick={handleReset} className="button button-light">
              Write another note
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="contact-form" noValidate>
          <div className="form-group">
            <label className="form-label">What are you looking to build or explore?</label>
            <div className="category-selector" role="radiogroup" aria-label="Inquiry Category">
              {INQUIRY_TYPES.map((type) => (
                <button
                  key={type}
                  type="button"
                  role="radio"
                  aria-checked={inquiryType === type}
                  onClick={() => setInquiryType(type)}
                  className={`category-pill ${inquiryType === type ? "category-pill-active" : ""}`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="contact-name" className="form-label">
                Your Name <span className="required-star">*</span>
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ada Lovelace"
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email" className="form-label">
                Email Address <span className="required-star">*</span>
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ada@domain.com"
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Ideal Timeline</label>
            <div className="timeline-selector" role="radiogroup" aria-label="Project Timeline">
              {TIMELINE_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  role="radio"
                  aria-checked={timeline === opt}
                  onClick={() => setTimeline(opt)}
                  className={`timeline-pill ${timeline === opt ? "timeline-pill-active" : ""}`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="contact-message" className="form-label">
              Project Brief or Question <span className="required-star">*</span>
            </label>
            <textarea
              id="contact-message"
              required
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell me about the venture, timeline, objectives, or idea..."
              className="form-textarea"
            />
          </div>

          {status === "error" && errorMessage ? (
            <p className="form-error" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <div className="form-actions">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="button button-dark submit-button"
            >
              {status === "submitting" ? (
                <span>Preparing note...</span>
              ) : (
                <>
                  <span>Continue to send</span>
                  <span className="arrow" aria-hidden="true">↗</span>
                </>
              )}
            </button>

            <span className="form-footnote">
              Prefer direct contact?{" "}
              <a href={mailtoUrl} className="text-link-subtle">
                Send me a mail ↗
              </a>{" "}
              ·{" "}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link-subtle"
              >
                Chat on WhatsApp ↗
              </a>
            </span>
          </div>
        </form>
      )}
    </div>
  );
}
