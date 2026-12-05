import Link from "next/link";

export function SiteFooter() {
  const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "themelokaji@gmail.com";
  return (
    <footer className="site-footer">
      <div className="container footer-top">
        <div>
          <Link className="wordmark footer-wordmark" href="/">melo kaji<span>.</span></Link>
          <p className="footer-note">Entrepreneur. Technologist. Future Forger.</p>
        </div>
        <div className="footer-links">
          <Link href="/about">About</Link>
          <Link href="/work">Work</Link>
          <Link href="/journal">Journal</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
          {email ? <a href={`mailto:${email}`}>Email ↗</a> : null}
          <a href="https://wa.me/2349165025491" target="_blank" rel="noopener noreferrer">
            WhatsApp ↗
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Melo Kaji. All rights reserved.</span>
        <span>Built with clarity, systems &amp; intention.</span>
      </div>
    </footer>
  );
}
