"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const desktopLinks = [
  { label: "About", href: "/about" },
  { label: "Work", href: "/work" },
  { label: "Journal", href: "/journal" },
  { label: "Services", href: "/services" },
];

const mobileLinks = [
  { label: "Home", href: "/" },
  ...desktopLinks,
  { label: "Contact", href: "/contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPath(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="wordmark" href="/" aria-label="Melo Kaji home">
            melo kaji<span>.</span>
          </Link>

          <nav className="main-nav desktop-nav" aria-label="Main navigation">
            {desktopLinks.map(({ label, href }) => {
              const isActive = pathname === href || (href !== "/" && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className={`nav-link ${isActive ? "nav-link-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span>{label}</span>
                  {isActive && <span className="nav-active-pip" />}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            <Link
              className={`header-cta ${pathname === "/contact" ? "header-cta-active" : ""}`}
              href="/contact"
            >
              Let&apos;s talk <span>↗</span>
            </Link>

            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => setOpenForPath((prev) => (prev === pathname ? null : pathname))}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              <span className={`menu-bar ${mobileOpen ? "bar-open-top" : ""}`} />
              <span className={`menu-bar ${mobileOpen ? "bar-open-bottom" : ""}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Compact dropdown drawer + dimmed backdrop */}
      <div
        id="mobile-navigation"
        className={`mobile-nav-overlay ${mobileOpen ? "overlay-visible" : ""}`}
        aria-hidden={!mobileOpen}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpenForPath(null);
        }}
      >
        <div className="mobile-nav-panel">
          <nav className="mobile-links container" aria-label="Mobile navigation">
            {mobileLinks.map(({ label, href }, idx) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  className={`mobile-link ${isActive ? "mobile-link-active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpenForPath(null)}
                >
                  <span className="mobile-link-label">
                    {label}
                    {isActive && <span className="nav-active-pip" />}
                  </span>
                  <span className="mobile-link-index">0{idx}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </>
  );
}
