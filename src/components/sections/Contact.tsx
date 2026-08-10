"use client";

import { ArrowUpRight } from "lucide-react";
import { useDictionary } from "@/context/DictionaryContext";

export function Contact() {
  const { dict } = useDictionary();
  const { profile, ui } = dict;

  return (
    <section id="contact" className="section-aix scroll-mt-28 pb-8">
      <p className="section-aix__label">
        <span className="section-aix__bars" aria-hidden />
        {dict.navItems.find((n) => n.id === "contact")?.label}
      </p>

      <h2 className="projects-title mt-6">
        <em>{ui.contactEm}</em>{" "}
        <span className="projects-title__outline">{ui.contactOutline}</span>{" "}
        <span className="projects-title__soft">{ui.contactSoft}</span>
      </h2>

      <div className="contact-aix">
        <div>
          <p className="contact-aix__intro">{ui.contactIntro}</p>
          <a href={`mailto:${profile.email}`} className="btn-pill btn-pill--lg mt-8 inline-flex">
            {ui.contactMe}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        </div>
        <div className="contact-aix__reach">
          <a href={`mailto:${profile.email}`} className="contact-aix__email">
            {profile.email}
          </a>
          <ul>
            <li>
              <a href={profile.social.github} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight className="inline h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a href={profile.social.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn <ArrowUpRight className="inline h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <footer className="site-footer site-footer--minimal">
        <div className="site-footer__bottom">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {profile.name.full} · {ui.footerRights}
          </p>
          <p>{profile.location}</p>
        </div>
      </footer>
    </section>
  );
}
