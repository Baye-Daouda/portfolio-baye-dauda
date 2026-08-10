"use client";

import { useEffect, useState } from "react";
import { useDictionary } from "@/context/DictionaryContext";
import { DisplayName } from "@/components/ui/DisplayName";
import { LanguageSwitcher } from "@/components/layout/LanguageSwitcher";

export function SideNav() {
  const { dict } = useDictionary();
  const { profile, navItems, ui } = dict;
  const [active, setActive] = useState("about");

  useEffect(() => {
    const sections = navItems.map((n) => document.getElementById(n.id)).filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => s && observer.observe(s));
    return () => observer.disconnect();
  }, [navItems]);

  return (
    <>
      <header className="sidebar-panel fixed inset-y-0 left-0 z-50 hidden lg:flex">
        <div className="flex h-full w-full flex-col justify-between px-8 py-16 xl:px-10 xl:py-20">
          <div>
            <a href="#" className="inline-block">
              <h1 className="text-[1.65rem] font-bold leading-tight tracking-tight xl:text-[1.85rem]">
                <DisplayName variant="sidebar" />
              </h1>
            </a>

            <p className="mt-5 text-lg font-semibold leading-snug text-accent">
              {profile.title}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{profile.subtitle}</p>
            <p
              className="mt-4 font-mono text-xs tracking-wide text-heading"
              aria-label={ui.expertiseDomains}
            >
              {profile.domains.join("  ·  ")}
            </p>
            <p className="mt-5 max-w-[18rem] text-sm leading-relaxed text-muted">
              {profile.sidebarBio}
            </p>
            <p className="mt-3 font-mono text-xs text-muted/80">{profile.sidebarMeta}</p>

            <nav className="mt-14" aria-label={ui.mainContent}>
              <ul className="space-y-2">
                {navItems.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className={`sidebar-nav-link ${
                          isActive ? "sidebar-nav-link--active" : ""
                        }`}
                      >
                        <span className="sidebar-nav-link__line" aria-hidden />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="space-y-6">
            <LanguageSwitcher className="!mt-0" />
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-sm text-heading underline decoration-[var(--navy-lighter)] underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              {ui.cv}
            </a>
            <ul className="flex flex-col gap-3 font-mono text-xs tracking-wide">
              <li>
                <a
                  href={profile.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--slate-light)] transition-colors hover:text-accent"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--slate-light)] transition-colors hover:text-accent"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="text-[var(--slate-light)] transition-colors hover:text-accent"
                >
                  Email
                </a>
              </li>
            </ul>
          </div>
        </div>
      </header>

      <nav
        className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-[var(--navy-lighter)] bg-[color-mix(in_srgb,var(--navy)_95%,transparent)] px-2 py-3 backdrop-blur-md lg:hidden"
        aria-label={ui.mainContent}
      >
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`max-w-[3.25rem] truncate px-1 text-center font-mono text-[9px] uppercase tracking-wider sm:max-w-none sm:text-[10px] ${
              active === item.id ? "text-accent" : "text-muted"
            }`}
          >
            {item.label}
          </a>
        ))}
      </nav>
    </>
  );
}
