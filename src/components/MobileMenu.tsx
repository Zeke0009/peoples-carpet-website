"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { mainNav, site } from "@/data/site";
import { cn } from "@/lib/utils";

export function MobileMenu({ open, onClose, pathname }: { open: boolean; onClose: () => void; pathname: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const focusable = panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])");
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-charcoal text-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="flex h-20 shrink-0 items-center justify-between px-5 sm:px-8">
            <span className="text-[11px] font-medium uppercase tracking-wordmark">{site.name}</span>
            <button
              ref={closeBtn}
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="-mr-3 flex h-12 w-12 items-center justify-center"
            >
              <X size={24} strokeWidth={1.25} />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 px-5 pt-6 sm:px-8">
            <ul>
              {[...mainNav, { label: "Contact", href: "/contact" }].map((item, i) => {
                const active = pathname === item.href;
                return (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.08 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-ivory/10"
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-16 items-center font-display text-4xl", active ? "text-taupe" : "text-ivory")}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 px-5 pb-10 pt-10 text-sm text-sand sm:px-8">
            <p>Bhadohi, Uttar Pradesh, India</p>
            <p className="mt-2">
              <a href={`mailto:${site.email}`} className="link-line">
                {site.email}
              </a>
            </p>
            <p className="mt-1">
              <a href={site.phoneHref} className="link-line">
                {site.phone}
              </a>
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
