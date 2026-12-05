"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "./ThemeToggle";

type Item = { id: string; label: string; number?: string };

type SidebarProps = {
  name: string;
  role: string;
  groups: { title: string; items: Item[] }[];
  /** Sections after the projects, such as How I Work and Contact. */
  extra: Item[];
  email: string;
  linkedin: string;
  resume: string;
};

/**
 * The fixed left column on wide screens, and a top bar with a menu on phones.
 * On the home page each link scrolls to its section and the section in view is
 * highlighted. On a project page, project links open that project's page.
 */
export function Sidebar({ name, role, groups, extra, email, linkedin, resume }: SidebarProps) {
  const pathname = usePathname();
  const home = pathname === "/";
  const currentProject = pathname.startsWith("/projects/") ? pathname.split("/")[2] : null;
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Highlight the section nearest the top of the screen while scrolling the home page.
  useEffect(() => {
    if (!home) return;
    const ids = [...groups.flatMap((group) => group.items), ...extra].map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section.id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home, groups, extra]);

  // Close the phone menu after navigating.
  useEffect(() => setOpen(false), [pathname]);

  const projectHref = (id: string) => (home ? `#${id}` : `/projects/${id}`);
  const sectionHref = (id: string) => (home ? `#${id}` : `/#${id}`);
  const isActive = (id: string) => (home ? active === id : currentProject === id);

  const link = (item: Item, href: string) => (
    <li key={item.id}>
      <Link
        href={href}
        onClick={() => setOpen(false)}
        aria-current={isActive(item.id) ? "true" : undefined}
        className={cn(
          "group flex gap-3 py-1.5 text-[13.5px] leading-snug transition-colors",
          isActive(item.id) ? "font-semibold text-ink" : "text-muted hover:text-ink",
        )}
      >
        {item.number ? (
          <span
            className={cn(
              "w-5 shrink-0 pt-px font-mono text-[11px]",
              isActive(item.id) ? "text-accent" : "text-dim group-hover:text-accent",
            )}
          >
            {item.number}
          </span>
        ) : null}
        <span>{item.label}</span>
      </Link>
    </li>
  );

  const nav = (
    <nav aria-label="Projects and sections" className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="type-label mb-1.5 text-dim">{group.title}</p>
          <ul>{group.items.map((item) => link(item, projectHref(item.id)))}</ul>
        </div>
      ))}
      <ul className="border-t border-line pt-4">
        {extra.map((item) => link(item, sectionHref(item.id)))}
      </ul>
    </nav>
  );

  const footerLinks = (
    <div className="type-label flex gap-5 text-ink [&_a:hover]:text-accent">
      <a href={`mailto:${email}`} className="underline-offset-4 hover:underline">
        Email
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
        LinkedIn
      </a>
      <a href={resume} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
        Resume
      </a>
    </div>
  );

  const brand = (
    <Link href={home ? "#top" : "/"} className="block">
      <span className="block text-[1.05rem] font-black uppercase leading-tight tracking-[-0.01em] text-ink">{name}</span>
      <span className="type-label mt-1.5 block whitespace-nowrap text-[10px] text-accent">{role}</span>
    </Link>
  );

  return (
    <>
      {/* Wide screens: fixed column on the left. */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-sidebar flex-col border-r border-line bg-panel lg:flex">
        <div className="flex items-start justify-between gap-3 px-7 pb-8 pt-8">
          {brand}
          <ThemeToggle />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-7 pb-8">{nav}</div>
        <div className="border-t border-line px-7 py-5">{footerLinks}</div>
      </aside>

      {/* Phones and tablets: top bar with a menu. */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-line bg-bg/90 px-gutter backdrop-blur lg:hidden">
        {brand}
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
            className="grid size-9 place-items-center text-ink transition-colors hover:bg-panel"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden>
              {open ? (
                <path d="M4 4l10 10M14 4L4 14" stroke="currentColor" strokeWidth="1.5" />
              ) : (
                <path d="M2 5h14M2 9h14M2 13h14" stroke="currentColor" strokeWidth="1.5" />
              )}
            </svg>
          </button>
        </div>
      </header>
      {open ? (
        <div
          id="mobile-nav"
          className="fixed inset-x-0 bottom-0 top-16 z-30 overflow-y-auto bg-bg px-gutter pb-10 pt-6 lg:hidden"
        >
          {nav}
          <div className="mt-8">{footerLinks}</div>
        </div>
      ) : null}
    </>
  );
}
