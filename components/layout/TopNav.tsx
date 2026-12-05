"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "./ThemeToggle";

type Item = { id: string; label: string };

type TopNavProps = {
  name: string;
  role: string;
  /** Sections of the home page, such as Projects, How I Work and Contact. */
  sections: Item[];
  resume: string;
};

/**
 * A slim bar across the top: name on the left, section tabs and the theme
 * switch on the right. On phones the tabs fold into a menu button.
 * On the home page the tab for the section in view is underlined.
 */
export function TopNav({ name, role, sections, resume }: TopNavProps) {
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!home) {
      setActive(null);
      return;
    }
    const targets = sections
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    const onScroll = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const target of targets) {
        if (target.getBoundingClientRect().top <= line) current = target.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home, sections]);

  // Close the phone menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const href = (id: string) => (home ? `#${id}` : `/#${id}`);

  const tabs = (mobile: boolean) => (
    <>
      {sections.map((item) => (
        <li key={item.id}>
          <Link
            href={href(item.id)}
            onClick={() => setOpen(false)}
            aria-current={active === item.id ? "true" : undefined}
            className={cn(
              "relative block transition-colors hover:text-ink",
              mobile ? "py-3 text-lg" : "py-1 text-[14px]",
              active === item.id ? "text-ink" : "text-muted",
              !mobile && active === item.id &&
                "after:absolute after:inset-x-0 after:-bottom-[18px] after:h-[2px] after:bg-accent",
            )}
          >
            {item.label}
          </Link>
        </li>
      ))}
      <li>
        <a
          href={resume}
          target="_blank"
          rel="noreferrer"
          className={cn(
            "block text-muted transition-colors hover:text-ink",
            mobile ? "py-3 text-lg" : "py-1 text-[14px]",
          )}
        >
          Resume <span aria-hidden className="text-accent">&#8599;</span>
        </a>
      </li>
    </>
  );

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/85 backdrop-blur">
      <div className="px-gutter sm:px-gutter-lg">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-6">
        <Link href={home ? "#top" : "/"} className="flex min-w-0 items-baseline gap-3">
          <span className="text-[15px] font-medium tracking-[-0.01em] text-ink">{name}</span>
          <span className="type-label hidden text-[10px] text-dim sm:inline">{role}</span>
        </Link>

        <nav aria-label="Sections" className="flex items-center gap-2">
          <ul className="hidden items-center gap-7 md:flex">{tabs(false)}</ul>
          <span className="mx-2 hidden h-4 w-px bg-line md:block" aria-hidden />
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-9 place-items-center text-ink transition-colors hover:bg-panel md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" />
              )}
            </svg>
          </button>
        </nav>
      </div>
      </div>

      {open ? (
        <ul
          id="mobile-nav"
          className="border-t border-line bg-bg px-gutter pb-6 pt-2 md:hidden"
        >
          {tabs(true)}
        </ul>
      ) : null}
    </header>
  );
}
