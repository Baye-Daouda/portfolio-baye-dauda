"use client";

import { useDictionary } from "@/context/DictionaryContext";

export function About() {
  const { dict } = useDictionary();
  const { profile, ui } = dict;

  return (
    <section id="about" className="section-aix scroll-mt-28">
      <p className="section-aix__label">
        <span className="section-aix__bars" aria-hidden />
        {dict.navItems.find((n) => n.id === "about")?.label}
      </p>

      <p className="about-fade">
        {dict.aboutParagraphs.map((paragraph, i) => (
          <span key={i}>
            {paragraph.map((segment, j) => (
              <span
                key={j}
                className={segment.highlight ? "about-fade__hl" : undefined}
              >
                {segment.text}
              </span>
            ))}{" "}
          </span>
        ))}
      </p>

      <ul className="impact-row">
        {dict.impact.map((stat) => (
          <li key={stat.label}>
            <p className="impact-row__value">{stat.value}</p>
            <p className="impact-row__label">{stat.label}</p>
            <p className="impact-row__detail">{stat.description}</p>
          </li>
        ))}
      </ul>

      <div className="trust-aix">
        <p className="section-aix__label">{ui.trustedBy}</p>
        <p className="trust-aix__line">{profile.trustLine}</p>
        <ul>
          {profile.trustCompanies.map((c) => (
            <li key={c.name}>
              {c.url ? (
                <a href={c.url} target="_blank" rel="noopener noreferrer">
                  {c.name}
                </a>
              ) : (
                c.name
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
