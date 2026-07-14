"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { NAV_LINKS, BRAND_NAME } from "@/lib/constants";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BookCallLink } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const NAVBAR_TOP = "top-[62px] md:top-[66px]";

function HamburgerButton({
  open,
  onClick,
}: {
  open: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      onClick={onClick}
      className={cn(
        "mobile-menu-toggle relative grid h-10 w-10 place-items-center rounded-xl border transition-colors duration-300 lg:hidden",
        open
          ? "border-accent/40 bg-accent/15"
          : "border-white/15 bg-white/8 hover:border-white/25 hover:bg-white/12",
      )}
    >
      <span className="relative flex h-4 w-5 flex-col items-center justify-center">
        <motion.span
          className="absolute block h-[2px] w-5 origin-center rounded-full bg-white"
          animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -6 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          className="absolute block h-[2px] w-5 origin-center rounded-full bg-white"
          animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.2, ease: "easeInOut" }}
        />
        <motion.span
          className="absolute block h-[2px] w-5 origin-center rounded-full bg-white"
          animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 6 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        />
      </span>
    </button>
  );
}

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  const closeMenu = useCallback(() => setOpen(false), []);
  const toggleMenu = useCallback(() => setOpen((v) => !v), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActive(pathname);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] border-b transition-shadow duration-300",
          "border-white/10 bg-[#0b1524]/96 backdrop-blur-xl",
          scrolled && "shadow-[0_4px_24px_rgba(0,0,0,0.3)]",
          open && "border-white/15 shadow-[0_8px_32px_rgba(0,0,0,0.45)]",
        )}
      >
        <Container className="flex h-[62px] items-center justify-between md:h-[66px]">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" onClick={closeMenu}>
            <BrandLogo size={34} className="shrink-0 shadow-[0_0_16px_rgba(52,199,181,0.35)]" />
            <div className="leading-tight">
              <span className="block font-display text-[13px] font-extrabold text-white sm:text-[14px]">
                {BRAND_NAME}
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-0.5 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors",
                    isActive ? "text-white" : "text-white/65 hover:text-white",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 rounded-md bg-white/10"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-[1]">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <BookCallLink
              className="hidden rounded-lg bg-gradient-to-r from-accent to-accent-deep px-4 py-2 font-display text-[13px] font-bold text-ink shadow-[0_4px_14px_rgba(242,169,60,0.4)] transition hover:-translate-y-0.5 sm:inline-flex"
            >
              Book a Call →
            </BookCallLink>
            <HamburgerButton open={open} onClick={toggleMenu} />
          </div>
        </Container>
      </header>

      <div className="h-[62px] md:h-[66px]" aria-hidden />

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop  -  tap to close */}
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className={cn("fixed inset-0 z-[60] bg-[#030810]/70 backdrop-blur-[3px] lg:hidden", NAVBAR_TOP)}
              onClick={closeMenu}
            />

            {/* Slide-down panel  -  sits below header; hamburger stays visible above */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className={cn(
                "mobile-menu-panel fixed inset-x-0 z-[65] overflow-hidden border-b border-white/10 bg-[#0b1524]/98 shadow-[0_24px_48px_rgba(0,0,0,0.45)] backdrop-blur-2xl lg:hidden",
                NAVBAR_TOP,
              )}
            >
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-signal/5" />

              <Container className="relative py-5 pb-8">
                <div className="mb-4 flex items-center justify-between border-b border-white/8 pb-4">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-white/45">
                    Menu
                  </span>
                  <button
                    type="button"
                    onClick={closeMenu}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/12 bg-white/6 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white/75 transition hover:border-white/20 hover:bg-white/10 hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
                      <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                    </svg>
                    Close
                  </button>
                </div>

                <nav className="flex flex-col gap-1">
                  {NAV_LINKS.map((link, i) => {
                    const isActive = active === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={closeMenu}
                        className={cn(
                          "group flex items-center justify-between rounded-xl px-3 py-3.5 transition-colors",
                          isActive
                            ? "bg-white/10 text-accent"
                            : "text-white/85 hover:bg-white/6 hover:text-white",
                        )}
                      >
                        <span className="font-display text-[17px] font-bold">{link.label}</span>
                        <span
                          className={cn(
                            "grid h-8 w-8 place-items-center rounded-lg border text-sm transition",
                            isActive
                              ? "border-accent/30 bg-accent/15 text-accent"
                              : "border-white/10 bg-white/5 text-white/40 group-hover:border-white/20 group-hover:text-white/70",
                          )}
                        >
                          →
                        </span>
                      </Link>
                    );
                  })}
                </nav>

                <BookCallLink
                  onClick={closeMenu}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-accent to-accent-deep py-3.5 font-display text-[15px] font-bold text-ink shadow-[0_8px_24px_rgba(242,169,60,0.35)]"
                >
                  Book a Free Call →
                </BookCallLink>
              </Container>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
