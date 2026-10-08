"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Menu } from "lucide-react";
import { mainNav, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";
import Image from "next/image";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const isHome = pathname === "/";
  // On the home page the bar sits transparent over the hero until the visitor scrolls.
  const solid = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (wasOpen.current && !open) toggle.current?.focus();
    wasOpen.current = open;
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[height,background-color,color,border-color] duration-500 ease-editorial",
          scrolled ? "h-16" : "h-20 md:h-24",
          solid ? "border-b border-charcoal/10 bg-ivory/95 text-charcoal backdrop-blur-md" : "border-b border-transparent bg-transparent text-ivory",
        )}
      >
        <div className="mx-auto flex h-full max-w-page items-center justify-between px-5 sm:px-8 lg:px-14">
        <Link href="/" className="flex items-center gap-2.5" aria-label={`${site.name}, home`}>
  <span className="relative h-16 w-16 shrink-0">
    <Image src="/images/logo.png" alt="" fill className="object-contain" />
  </span>
  <span className="text-[11px] font-medium uppercase tracking-wordmark sm:text-xs">{site.name}</span>
</Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-10">
              {mainNav.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="nav-link text-xs font-medium uppercase tracking-label"
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className={cn(
                "hidden min-h-11 items-center px-6 text-xs font-medium uppercase tracking-label transition-colors duration-500 sm:inline-flex",
                solid ? "bg-charcoal text-ivory hover:bg-ink-soft" : "border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal",
              )}
            >
              Enquire
            </Link>
            <button
              ref={toggle}
              type="button"
              className="-mr-3 flex h-12 w-12 items-center justify-center xl:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
            >
              <Menu size={26} strokeWidth={1.25} />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={open} onClose={close} pathname={pathname} />
    </>
  );
}
