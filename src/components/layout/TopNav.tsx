"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useDictionary } from "@/context/DictionaryContext";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function TopNav() {
  const { dict } = useDictionary();
  const { profile, navItems, ui } = dict;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, [navItems]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="site-nav">
        <a href="#" className="site-nav__brand">
          <span className="site-nav__mark" aria-hidden>
            {profile.name.first.charAt(0)}
            {profile.name.last.charAt(0)}
          </span>
          {profile.name.full.split(" ").slice(-1)[0]}
        </a>

        <nav className="site-nav__links" aria-label={ui.mainContent}>
          {navItems.slice(0, 5).map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-nav__actions">
          <LanguageSwitcher className="!mt-0 hidden sm:flex" />
          <a href={`mailto:${profile.email}`} className="site-nav__cta">
            {ui.contactMe}
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </a>
          <button
            type="button"
            className="site-nav__burger"
            aria-label={ui.mainContent}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {open && (
        <div className="site-menu" role="dialog" aria-modal="true">
          <div className="site-menu__inner">
            <LanguageSwitcher className="!mt-0" />
            <ul>
              {navItems.map((item, i) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} onClick={() => setOpen(false)}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${profile.email}`}
              className="btn-pill"
              onClick={() => setOpen(false)}
            >
              {ui.contactMe}
              <ArrowUpRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      )}
    </>
  );
}
