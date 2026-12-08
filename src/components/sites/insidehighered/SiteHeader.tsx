"use client";

import { useEffect, useState } from "react";
import { categoryNav, offCanvasCategories, linkTo } from "./data";
import { ArrowRightIcon, ArrowUpRightIcon, CloseIcon, MenuIcon, SearchIcon } from "./icons";

function cx(...parts: Array<string | false | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

function OffCanvasMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className={cx("fixed inset-0 z-50", !open && "pointer-events-none")} aria-hidden={!open}>
      <div
        className={cx(
          "absolute inset-0 bg-black/50 transition-opacity duration-300",
          open ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />
      <aside
        className="absolute right-0 top-0 h-full w-[320px] max-w-[85vw] overflow-y-auto bg-[#333333] px-5 py-6 text-white"
        style={{
          transform: open ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.3s ease",
        }}
      >
        <div className="flex items-center justify-between">
          <span className="font-arial text-[13px] font-bold uppercase tracking-[0.08em] text-[#868686]">Menu</span>
          <button type="button" onClick={onClose} aria-label="Close menu" className="p-1 leading-none">
            <CloseIcon />
          </button>
        </div>

        <ul className="mt-4 border-b border-white/25">
          <li className="border-b border-white/10">
            <a href={linkTo("/subscription")} className="block py-[14px] text-[17px]">
              Subscribe
            </a>
          </li>
          <li>
            <a
              href="https://careers.insidehighered.com/"
              className="flex items-center justify-between py-[14px] text-[17px]"
            >
              Find a Job
              <ArrowUpRightIcon className="text-[#ee7523]" />
            </a>
          </li>
        </ul>

        <p className="mb-1 mt-7 font-arial text-[13px] font-bold uppercase tracking-[0.08em] text-[#868686]">
          News
        </p>
        <ul>
          {offCanvasCategories.map((item) => (
            <li key={item.label} className="border-b border-white/10 last:border-b-0">
              <a
                href={linkTo(item.href)}
                className="flex items-center justify-between py-[14px] text-[17px]"
              >
                {item.label}
                <ArrowRightIcon className="shrink-0 text-[#ee7523]" />
              </a>
            </li>
          ))}
        </ul>
      </aside>
    </div>
  );
}

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cx(
        "sticky top-0 z-40 bg-[#333333] text-white transition-[height] duration-200",
        scrolled ? "h-[70px]" : "h-[70px] md:h-[79px]",
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-full max-w-screen-2xl items-center justify-between px-3 md:px-12 xl:px-[60px]"
      >
        <a href={linkTo("/")} rel="home" className="shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sites/insidehighered/images/logo.svg" alt="Inside Higher Ed Home" width={90} height={44} />
        </a>

        <div className="flex items-center gap-5 md:gap-7">
          <a href={linkTo("/search")} aria-label="Search" className="hover:text-[#ee7523]">
            <SearchIcon />
          </a>

          <div
            className={cx(
              "flex items-center gap-4 transition-opacity duration-200 md:gap-7",
              scrolled && "hidden",
            )}
          >
            <a
              href={linkTo("/subscription")}
              className="rounded-lg border border-[#d9d9d9] px-4 py-[7px] text-[15px] leading-tight transition-all hover:border-[#ee7523] hover:opacity-95 md:text-[17px]"
            >
              Subscribe
            </a>
            <button type="button" className="text-[15px] md:text-[17px]">
              Log In
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Menu"
            aria-expanded={menuOpen}
            className="p-1"
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {/* Screen-reader-accessible quick nav mirroring the white category bar (hidden on mobile, like the source). */}
      <nav aria-label="Sections" className="sr-only">
        <ul>
          {categoryNav.map((item) => (
            <li key={item.label}>
              <a href={linkTo(item.href)}>{item.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <OffCanvasMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
