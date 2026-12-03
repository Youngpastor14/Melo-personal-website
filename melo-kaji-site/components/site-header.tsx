import Link from "next/link";

const links = [
  ["About", "/about"],
  ["Work", "/work"],
  ["Journal", "/journal"],
  ["Services", "/services"],
  ["Contact", "/contact"],
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link className="wordmark" href="/" aria-label="Melo Kaji home">
          melo kaji<span>.</span>
        </Link>
        <nav className="main-nav" aria-label="Main navigation">
          {links.map(([label, href]) => (
            <Link href={href} key={href}>{label}</Link>
          ))}
        </nav>
        <Link className="header-cta" href="/contact">Let&apos;s talk <span>↗</span></Link>
      </div>
    </header>
  );
}
