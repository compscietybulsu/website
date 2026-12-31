"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import logo from "@/assets/logo.png";
import { NAV_LINKS, SIGNUP_FORM } from "@/lib/content/site";

function isActive(pathname, href) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

// Each page mounts its own SiteShell. Release the old snapshot when the new one commits.
let pending;

function navigate(event, href, pathname, router) {
  if (href === pathname || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!document.startViewTransition) {
    pending = { href };
    return;
  }

  event.preventDefault();
  pending?.finish?.();
  document.startViewTransition(() => new Promise(resolve => {
    // Avoid holding the old view on slow or interrupted routes.
    const timer = setTimeout(finish, 700);
    function finish() {
      clearTimeout(timer);
      if (pending?.finish === finish) pending = null;
      resolve();
    }
    pending = { href, finish };
    router.push(href);
  }));
}

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const header = useRef(null);
  const toggle = useRef(null);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false);
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useLayoutEffect(() => {
    if (pending?.href !== pathname) return;
    if (pending.finish) {
      pending.finish();
    } else {
      pending = null;
      document.getElementById("content")?.animate([
        { opacity: 0, transform: "translateY(36px)" },
        { opacity: 1, transform: "none" },
      ], { duration: 420, easing: "ease-out" });
    }
  }, [pathname]);

  return (
    <header ref={header} className="nav">
      <div className="wrap">
        <div className="nav-bar">
          <Link className="brand" href="/" aria-label="CompSciety home">
            <Image src={logo} alt="" width={36} height={36} priority />
            <div>
              <b>Computer Science Society</b>
              <small>Bulacan State University</small>
            </div>
          </Link>
          <nav className="nav-links" aria-label="Main">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onNavigate={event => navigate(event, l.href, pathname, router)} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
          </nav>
          <a className="btn btn-primary" href={SIGNUP_FORM} target="_blank" rel="noopener noreferrer">
            Connect
          </a>
          <button
            ref={toggle}
            className="menu-btn"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
        {open && (
          <div className="mobile-menu" id="mobile-menu" onClick={(e) => e.target.closest("a") && setOpen(false)}>
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onNavigate={event => navigate(event, l.href, pathname, router)} aria-current={isActive(pathname, l.href) ? "page" : undefined}>
                {l.label}
              </Link>
            ))}
            <a className="btn btn-primary" href={SIGNUP_FORM} target="_blank" rel="noopener noreferrer">
              Connect with us
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
